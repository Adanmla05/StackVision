'use strict';

const { Op, fn, col, UniqueConstraintError, QueryTypes } = require('sequelize');
const sequelize = require('../../config/database');
const { Empleado, Puesto, Sucursal, Planilla, PlanillaDetalle, ParametroLegal, TramoRenta, Usuario } = require('../../models');
const { calcularLinea, redondear } = require('./nomina.calculo');

const { fallo, entero, limpiarEmpleado, periodo } = require('./rrhh.validator');

const INCLUDE_EMPLEADO = [
  { model: Puesto, attributes: ['id', 'nombre'] },
  { model: Sucursal, attributes: ['id', 'nombre'] },
];

// Los modelos del equipo no usan alias: Sequelize devuelve "Puesto" y "Sucursal".
// La API responde en minúscula (puesto, sucursal, detalle), que es lo que espera el frontend.
const empleadoJSON = (e) => {
  const { Puesto: puesto, Sucursal: sucursal, ...resto } = e.toJSON();
  return { ...resto, puesto, sucursal };
};

// alcance.sucursalId: un GERENTE solo ve y modifica su propia sucursal (null = ADMIN, todas)
function verificarSucursal(alcance, sucursalId) {
  if (alcance.sucursalId !== null && Number(sucursalId) !== Number(alcance.sucursalId)) {
    throw fallo(403, 'Solo puede gestionar la sucursal a la que pertenece');
  }
}

// ---------- Catálogos ----------
async function listarCatalogos(alcance) {
  const whereSucursal = { activa: true };
  if (alcance.sucursalId) whereSucursal.id = alcance.sucursalId;
  const [puestos, sucursales] = await Promise.all([
    Puesto.findAll({ order: [['nombre', 'ASC']] }),
    Sucursal.findAll({ where: whereSucursal, attributes: ['id', 'nombre'], order: [['nombre', 'ASC']] }),
  ]);
  return { puestos, sucursales };
}

// ---------- Empleados ----------
async function validarEmpleado(datos) {
  if (datos.puesto_id !== undefined && !(await Puesto.findByPk(datos.puesto_id))) throw fallo(400, 'El puesto no existe');
  if (datos.sucursal_id !== undefined && !(await Sucursal.findByPk(datos.sucursal_id))) throw fallo(400, 'La sucursal no existe');
}

function sucursalFiltro(solicitada, alcance) {
  const id = solicitada === undefined ? undefined : entero(solicitada, 'sucursal_id');
  if (id !== undefined) verificarSucursal(alcance, id);
  return alcance.sucursalId ?? id;
}

function traducirDuplicado(err) {
  if (!(err instanceof UniqueConstraintError)) return err;
  const detalle = String(err.parent?.message ?? err.message).toLowerCase();
  return fallo(409, detalle.includes('nit') ? 'Ya existe un empleado con ese NIT' : 'Ya existe un empleado con ese DUI');
}

async function listarEmpleados(filtros, alcance) {
  const where = {};
  const sucursal = sucursalFiltro(filtros.sucursal_id, alcance);
  if (sucursal) where.sucursal_id = Number(sucursal);
  if (filtros.puesto_id !== undefined) where.puesto_id = entero(filtros.puesto_id, 'puesto_id');
  if (filtros.activo !== undefined) {
    if (!['true', 'false'].includes(filtros.activo)) throw fallo(400, 'activo debe ser true o false');
    where.activo = filtros.activo === 'true';
  }
  const empleados = await Empleado.findAll({ where, include: INCLUDE_EMPLEADO, order: [['apellidos', 'ASC'], ['nombres', 'ASC']] });
  return empleados.map(empleadoJSON);
}

async function crearEmpleado(datos, alcance) {
  const limpio = limpiarEmpleado(datos, true);
  await validarEmpleado(limpio);
  verificarSucursal(alcance, limpio.sucursal_id);
  try {
    const empleado = await Empleado.create(limpio);
    return empleadoJSON(await Empleado.findByPk(empleado.id, { include: INCLUDE_EMPLEADO }));
  } catch (err) {
    throw traducirDuplicado(err);
  }
}

async function actualizarEmpleado(id, datos, alcance) {
  id = entero(id, 'id');
  const limpio = limpiarEmpleado(datos, false);
  await validarEmpleado(limpio);
  try {
    await sequelize.transaction(async transaction => {
      await sequelize.query('SELECT id FROM empleados WITH (UPDLOCK, HOLDLOCK) WHERE id = :id', {
        replacements: { id }, type: QueryTypes.SELECT, transaction,
      });
      const empleado = await Empleado.findByPk(id, { transaction });
      if (!empleado) throw fallo(404, 'Empleado no encontrado');
      verificarSucursal(alcance, empleado.sucursal_id);
      if (limpio.sucursal_id !== undefined) verificarSucursal(alcance, limpio.sucursal_id);
      await empleado.update(limpio, { transaction });
    });
    return empleadoJSON(await Empleado.findByPk(id, { include: INCLUDE_EMPLEADO }));
  } catch (err) { throw traducirDuplicado(err); }
}

async function eliminarEmpleado(id, alcance) {
  id = entero(id, 'id');
  const empleado = await Empleado.findByPk(id);
  if (!empleado) throw fallo(404, 'Empleado no encontrado');
  verificarSucursal(alcance, empleado.sucursal_id);

  try {
    await sequelize.transaction(async transaction => {
      await PlanillaDetalle.destroy({ where: { empleado_id: id }, transaction });
      await Usuario.destroy({ where: { empleado_id: id }, transaction });
      await Empleado.destroy({ where: { id }, transaction });
    });
    return { ok: true, id, eliminado: 'fisico', mensaje: 'Empleado eliminado correctamente.' };
  } catch (err) {
    if (
      err?.original?.number === 547 ||
      err?.parent?.number === 547 ||
      err?.name === 'SequelizeForeignKeyConstraintError'
    ) {
      await sequelize.transaction(async transaction => {
        await Usuario.update({ activo: false }, { where: { empleado_id: id }, transaction });
        await Empleado.update({ activo: false }, { where: { id }, transaction });
      });
      return { ok: true, id, eliminado: 'logico', mensaje: 'Empleado eliminado del listado activo.' };
    }
    throw err;
  }
}

// ---------- Parámetros legales vigentes ----------
const vigenteEn = (fecha) => ({
  vigente_desde: { [Op.lte]: fecha },
  [Op.or]: [{ vigente_hasta: null }, { vigente_hasta: { [Op.gte]: fecha } }],
});

async function obtenerParametros(fecha, transaction) {
  const [parametros, tramos] = await Promise.all([
    ParametroLegal.findAll({ where: { nombre: ['ISSS_LABORAL', 'AFP_LABORAL'], ...vigenteEn(fecha) }, transaction }),
    TramoRenta.findAll({ where: { periodicidad: 'QUINCENAL', ...vigenteEn(fecha) }, order: [['desde', 'ASC']], transaction }),
  ]);
  const isss = parametros.find((p) => p.nombre === 'ISSS_LABORAL');
  const afp = parametros.find((p) => p.nombre === 'AFP_LABORAL');
  if (parametros.filter(p => p.nombre === 'ISSS_LABORAL').length !== 1 ||
      parametros.filter(p => p.nombre === 'AFP_LABORAL').length !== 1 || !tramos.length) {
    throw fallo(409, 'Revise ISSS_LABORAL, AFP_LABORAL y los tramos QUINCENALES vigentes del período');
  }
  for (const p of [isss, afp]) {
    if (!Number.isFinite(Number(p.valor)) || Number(p.valor) < 0 || Number(p.valor) > 1 ||
        (p.tope !== null && (!Number.isFinite(Number(p.tope)) || Number(p.tope) < 0))) {
      throw fallo(409, 'Hay parámetros de cotización inválidos');
    }
  }
  let siguiente = 0;
  tramos.forEach((tramo, i) => {
    const inicio = Math.round(Number(tramo.desde) * 100);
    const fin = tramo.hasta === null ? null : Math.round(Number(tramo.hasta) * 100);
    if (inicio !== siguiente || (fin === null && i !== tramos.length - 1) ||
        (fin !== null && fin < inicio) || (i === tramos.length - 1 && fin !== null)) {
      throw fallo(409, 'La tabla quincenal de renta tiene huecos o vigencias superpuestas');
    }
    siguiente = fin === null ? null : fin + 1;
  });
  return { isss, afp, tramos };
}

async function listarParametrosVigentes() {
  const hoy = new Date().toLocaleDateString('en-CA', { timeZone: 'America/El_Salvador' });
  return obtenerParametros(hoy);
}

// ---------- Planillas ----------
function rangoQuincena(anio, mes, quincena) {
  const ultimoDia = new Date(Date.UTC(anio, mes, 0)).getUTCDate();
  const mm = String(mes).padStart(2, '0');
  return quincena === 1
    ? { fecha_inicio: `${anio}-${mm}-01`, fecha_fin: `${anio}-${mm}-15` }
    : { fecha_inicio: `${anio}-${mm}-16`, fecha_fin: `${anio}-${mm}-${ultimoDia}` };
}

async function generarPlanilla(datos, alcance) {
  const datosPeriodo = periodo(datos);
  verificarSucursal(alcance, datosPeriodo.sucursal_id);
  const { fecha_inicio, fecha_fin } = rangoQuincena(datosPeriodo.anio, datosPeriodo.mes, datosPeriodo.quincena);

  let planillaId;
  try {
    planillaId = await sequelize.transaction(async (t) => {
      if (!(await Sucursal.findByPk(datosPeriodo.sucursal_id, { transaction: t }))) throw fallo(404, 'Sucursal no encontrada');

      // HOLDLOCK conserva también el rango cuando todavía no existe esa quincena.
      await sequelize.query(`SELECT id FROM planillas WITH (UPDLOCK, HOLDLOCK)
        WHERE sucursal_id = :sucursal_id AND fecha_inicio = :fecha_inicio AND fecha_fin = :fecha_fin`, {
        replacements: { sucursal_id: datosPeriodo.sucursal_id, fecha_inicio, fecha_fin }, type: QueryTypes.SELECT, transaction: t,
      });
      const existente = await Planilla.findOne({
        where: { sucursal_id: datosPeriodo.sucursal_id, fecha_inicio, fecha_fin },
        transaction: t,
      });
      if (existente && existente.estado !== 'ANULADA') {
        throw fallo(409, `Ya existe la planilla de ese período (estado ${existente.estado})`);
      }

      const empleados = await Empleado.findAll({
        where: { sucursal_id: datosPeriodo.sucursal_id, activo: true, fecha_ingreso: { [Op.lte]: fecha_fin } },
        transaction: t,
      });
      if (empleados.length === 0) throw fallo(409, 'No hay empleados activos en esa sucursal para el período');

      const parametros = await obtenerParametros(fecha_fin, t);
      const lineas = empleados.map((e) => ({ empleado_id: e.id, ...calcularLinea(e.salario, parametros) }));
      const total_neto = redondear(lineas.reduce((acc, l) => acc + l.neto_pagar, 0));

      let planilla = existente;
      if (planilla) {
        // La llave única (sucursal, fecha_inicio, fecha_fin) no permite otra fila: se reutiliza la ANULADA
        await PlanillaDetalle.destroy({ where: { planilla_id: planilla.id }, transaction: t });
        await planilla.update({ estado: 'GENERADA', total_neto }, { transaction: t });
      } else {
        planilla = await Planilla.create(
          { sucursal_id: datosPeriodo.sucursal_id, fecha_inicio, fecha_fin, estado: 'GENERADA', total_neto },
          { transaction: t }
        );
      }
      await PlanillaDetalle.bulkCreate(
        lineas.map(({ base_renta, ...l }) => ({ ...l, planilla_id: planilla.id })),
        { transaction: t }
      );
      return planilla.id;
    });
  } catch (err) {
    if (err instanceof UniqueConstraintError) throw fallo(409, 'Ya existe la planilla de ese período');
    throw err;
  }

  return obtenerPlanilla(planillaId, alcance);
}

async function totalesPorPlanilla(ids) {
  if (ids.length === 0) return new Map();
  const filas = await PlanillaDetalle.findAll({
    attributes: [
      'planilla_id',
      [fn('COUNT', col('id')), 'cantidad_empleados'],
      [fn('SUM', col('salario_devengado')), 'total_devengado'],
      [fn('SUM', col('isss')), 'total_isss'],
      [fn('SUM', col('afp')), 'total_afp'],
      [fn('SUM', col('renta')), 'total_renta'],
      [fn('SUM', col('otras_deducciones')), 'total_otras'],
    ],
    where: { planilla_id: ids },
    group: ['planilla_id'],
    raw: true,
  });
  return new Map(filas.map((f) => [String(f.planilla_id), f]));
}

function armarTotales(t, totalNeto) {
  const total_isss = Number(t?.total_isss ?? 0);
  const total_afp = Number(t?.total_afp ?? 0);
  const total_renta = Number(t?.total_renta ?? 0);
  const total_otras = Number(t?.total_otras ?? 0);
  return {
    cantidad_empleados: Number(t?.cantidad_empleados ?? 0),
    total_devengado: Number(t?.total_devengado ?? 0),
    total_isss,
    total_afp,
    total_renta,
    total_deducciones: redondear(total_isss + total_afp + total_renta + total_otras),
    total_neto: Number(totalNeto),
  };
}

async function listarPlanillas(filtros, alcance) {
  const where = {};
  const sucursal = sucursalFiltro(filtros.sucursal_id, alcance);
  if (sucursal) where.sucursal_id = Number(sucursal);
  if (filtros.estado !== undefined) {
    if (!ESTADOS.includes(filtros.estado)) throw fallo(400, 'Estado de planilla inválido');
    where.estado = filtros.estado;
  }
  if (filtros.anio !== undefined) {
    const anio = entero(filtros.anio, 'anio');
    if (anio < 2020 || anio > 2100) throw fallo(400, 'Año inválido (2020 a 2100)');
    const mes = filtros.mes === undefined ? null : entero(filtros.mes, 'mes');
    if (mes !== null && mes > 12) throw fallo(400, 'Mes inválido (1 a 12)');
    const desde = mes === null ? `${anio}-01-01` : rangoQuincena(anio, mes, 1).fecha_inicio;
    const hasta = mes === null ? `${anio}-12-31` : rangoQuincena(anio, mes, 2).fecha_fin;
    where.fecha_inicio = { [Op.between]: [desde, hasta] };
  } else if (filtros.mes !== undefined) throw fallo(400, 'Indique el año para filtrar por mes');

  const planillas = await Planilla.findAll({
    where,
    include: [{ model: Sucursal, attributes: ['id', 'nombre'] }],
    order: [['fecha_inicio', 'DESC'], ['sucursal_id', 'ASC']],
  });
  const totales = await totalesPorPlanilla(planillas.map((p) => p.id));
  return planillas.map((p) => {
    const { Sucursal: sucursalP, ...resto } = p.toJSON();
    return { ...resto, sucursal: sucursalP, ...armarTotales(totales.get(String(p.id)), p.total_neto) };
  });
}

async function obtenerPlanilla(id, alcance) {
  id = entero(id, 'id', 9223372036854775807n);
  const planilla = await Planilla.findByPk(id, {
    include: [
      { model: Sucursal, attributes: ['id', 'nombre'] },
      {
        model: PlanillaDetalle,
        include: [{
          model: Empleado,
          attributes: ['id', 'nombres', 'apellidos', 'dui', 'nup_afp', 'num_isss', 'salario'],
          include: [{ model: Puesto, attributes: ['nombre'] }],
        }],
      },
    ],
    order: [[PlanillaDetalle, 'id', 'ASC']],
  });
  if (!planilla) throw fallo(404, 'Planilla no encontrada');
  verificarSucursal(alcance, planilla.sucursal_id);

  const { Sucursal: sucursal, PlanillaDetalles: filas, ...encabezado } = planilla.toJSON();
  const detalle = filas.map(({ Empleado: empleado, ...linea }) => {
    const devengado = Number(linea.salario_devengado);
    const isss = Number(linea.isss);
    const afp = Number(linea.afp);
    return {
      ...linea,
      empleado_nombre: `${empleado.nombres} ${empleado.apellidos}`,
      empleado_dui: empleado.dui,
      empleado_nup_afp: empleado.nup_afp,
      empleado_num_isss: empleado.num_isss,
      puesto: empleado.Puesto?.nombre ?? '',
      base_renta: redondear(devengado - isss - afp),
      total_deducciones: redondear(isss + afp + Number(linea.renta) + Number(linea.otras_deducciones)),
    };
  });
  const sumar = (campo) => redondear(detalle.reduce((acc, l) => acc + Number(l[campo]), 0));
  const totales = armarTotales({
    cantidad_empleados: detalle.length,
    total_devengado: sumar('salario_devengado'),
    total_isss: sumar('isss'),
    total_afp: sumar('afp'),
    total_renta: sumar('renta'),
    total_otras: sumar('otras_deducciones'),
  }, encabezado.total_neto);

  return { ...encabezado, sucursal, ...totales, detalle };
}

const ESTADOS = ['BORRADOR', 'GENERADA', 'PAGADA', 'ANULADA'];
const TRANSICIONES = { GENERADA: ['PAGADA', 'ANULADA'], BORRADOR: ['GENERADA', 'ANULADA'] };

async function cambiarEstadoPlanilla(id, estado, alcance) {
  id = entero(id, 'id', 9223372036854775807n);
  if (!ESTADOS.includes(estado)) throw fallo(400, `Estado inválido: use ${ESTADOS.join(', ')}`);
  await sequelize.transaction(async transaction => {
    await sequelize.query('SELECT id FROM planillas WITH (UPDLOCK, HOLDLOCK) WHERE id = :id', {
      replacements: { id }, type: QueryTypes.SELECT, transaction,
    });
    const planilla = await Planilla.findByPk(id, { transaction });
    if (!planilla) throw fallo(404, 'Planilla no encontrada');
    verificarSucursal(alcance, planilla.sucursal_id);
    if (!(TRANSICIONES[planilla.estado] ?? []).includes(estado)) {
      throw fallo(409, `No se puede pasar una planilla ${planilla.estado} a ${estado}`);
    }
    await planilla.update({ estado }, { transaction });
  });
  return obtenerPlanilla(id, alcance);
}

module.exports = {
  listarCatalogos, listarParametrosVigentes, listarEmpleados, crearEmpleado, actualizarEmpleado, eliminarEmpleado,
  generarPlanilla, listarPlanillas, obtenerPlanilla, cambiarEstadoPlanilla,
};
