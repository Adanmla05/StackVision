'use strict';

const sequelize = require('../../config/database');
const { QueryTypes } = require('sequelize');
const { Caja, TurnoCaja, MovimientoCaja, CierreCajaDetalle, MetodoPago, Usuario, Empleado, Rol } = require('../../models');

class ErrorCaja extends Error {
  constructor(message, estado = 400) { super(message); this.estado = estado; }
}
const idValido = x => /^(?:[1-9]\d*)$/.test(String(x)) && Number.isSafeInteger(Number(x));
const centavos = (valor, campo, aceptaCero = true) => {
  if ((typeof valor !== 'string' && typeof valor !== 'number') || !/^\d+(?:\.\d{1,2})?$/.test(String(valor))) {
    throw new ErrorCaja(`${campo} debe ser un importe no negativo con máximo dos decimales.`);
  }
  const [entero, decimales = ''] = String(valor).split('.');
  const total = BigInt(entero) * 100n + BigInt(decimales.padEnd(2, '0'));
  if (total > 999999999999n || (!aceptaCero && total === 0n)) throw new ErrorCaja(`${campo} está fuera del rango válido.`);
  return total;
};
const decimal = x => `${x < 0n ? '-' : ''}${(x < 0n ? -x : x) / 100n}.${String((x < 0n ? -x : x) % 100n).padStart(2, '0')}`;
const asegurarLimite = (x) => { if (x > 999999999999n || x < -999999999999n) throw new ErrorCaja('El total sobrepasa el límite monetario permitido.', 409); return x; };

async function usuarioActivo(usuarioId, transaction) {
  const usuario = await Usuario.findByPk(usuarioId, { include: [Rol], transaction });
  if (!usuario || !usuario.activo || !['CAJERO', 'GERENTE', 'ADMIN'].includes(String(usuario.Rol?.nombre || '').toUpperCase())) {
    throw new ErrorCaja('Usuario inactivo o sin autorización de caja.', 403);
  }
  const empleado = await Empleado.findByPk(usuario.empleado_id, { transaction });
  if (!empleado || !empleado.activo) throw new ErrorCaja('Empleado no disponible.', 403);
  return { usuario, empleado };
}

async function turnoBloqueado(id, transaction) {
  const filas = await sequelize.query(`SELECT TOP 1 id, caja_id, usuario_id, estado, monto_inicial, fecha_apertura, fecha_cierre
    FROM turnos_caja WITH (UPDLOCK, HOLDLOCK, ROWLOCK) WHERE id = :id`, {
    replacements: { id: Number(id) }, type: QueryTypes.SELECT, transaction
  });
  return filas[0] || null;
}
async function autorizarTurno(turno, usuarioId, transaction) {
  if (!turno) throw new ErrorCaja('Turno no encontrado.', 404);
  const { usuario, empleado } = await usuarioActivo(usuarioId, transaction);
  const caja = await Caja.findByPk(turno.caja_id, { transaction });
  if (!caja || Number(caja.sucursal_id) !== Number(empleado.sucursal_id)) {
    throw new ErrorCaja('El turno no pertenece a tu sucursal.', 403);
  }
  if (String(turno.usuario_id) !== String(usuarioId) && String(usuario.Rol.nombre).toUpperCase() === 'CAJERO') {
    throw new ErrorCaja('El turno pertenece a otro cajero.', 403);
  }
  return caja;
}

async function listarCajas(usuarioId) {
  const { empleado } = await usuarioActivo(usuarioId);
  const cajas = await Caja.findAll({ where: { sucursal_id: empleado.sucursal_id, activa: true }, order: [['id', 'ASC']] });
  const abiertas = await TurnoCaja.findAll({ where: { estado: 'ABIERTO', caja_id: cajas.map(x => x.id) } });
  return cajas.map(caja => ({ ...caja.toJSON(), turno_abierto: abiertas.find(t => Number(t.caja_id) === Number(caja.id))?.toJSON() || null }));
}

async function abrir(datos, usuarioId) {
  if (!idValido(datos?.caja_id)) throw new ErrorCaja('caja_id es obligatorio.');
  const inicial = centavos(datos.monto_inicial, 'monto_inicial');
  return sequelize.transaction(async transaction => {
    const { empleado } = await usuarioActivo(usuarioId, transaction);
    const caja = await Caja.findByPk(datos.caja_id, { transaction });
    if (!caja || !caja.activa || Number(caja.sucursal_id) !== Number(empleado.sucursal_id)) {
      throw new ErrorCaja('Caja inactiva o fuera de tu sucursal.', 403);
    }
    const turno = await TurnoCaja.create({ caja_id: caja.id, usuario_id: usuarioId, monto_inicial: decimal(inicial), estado: 'ABIERTO' }, { transaction });
    return turno.toJSON();
  });
}

async function listarTurnos(usuarioId) {
  const { usuario, empleado } = await usuarioActivo(usuarioId);
  const cajas = await Caja.findAll({ where: { sucursal_id: empleado.sucursal_id }, attributes: ['id'] });
  const { Op } = require('sequelize');
  const where = { caja_id: { [Op.in]: cajas.map(c => c.id) } };
  if (String(usuario.Rol.nombre).toUpperCase() === 'CAJERO') where.usuario_id = usuarioId;
  return TurnoCaja.findAll({ where, order: [['fecha_apertura', 'DESC']], limit: 100 });
}

async function registrarMovimiento(turnoId, datos, usuarioId) {
  if (!idValido(turnoId)) throw new ErrorCaja('Identificador de turno inválido.');
  if (!['INGRESO', 'RETIRO'].includes(datos?.tipo)) throw new ErrorCaja('tipo debe ser INGRESO o RETIRO.');
  if (typeof datos.concepto !== 'string' || !datos.concepto.trim() || datos.concepto.trim().length > 200) {
    throw new ErrorCaja('El concepto es obligatorio (máximo 200 caracteres).');
  }
  const monto = centavos(datos.monto, 'monto', false);
  return sequelize.transaction(async transaction => {
    const turno = await turnoBloqueado(turnoId, transaction);
    await autorizarTurno(turno, usuarioId, transaction);
    if (turno.estado !== 'ABIERTO') throw new ErrorCaja('El turno ya está cerrado.', 409);
    if (datos.tipo === 'RETIRO') {
      const resumen = await resumenInterno(turno, transaction);
      const efectivo = resumen.metodos.find(m => m.metodo.trim().toUpperCase() === 'EFECTIVO');
      if (!efectivo || centavos(efectivo.esperado, 'efectivo disponible') < monto) {
        throw new ErrorCaja('No hay suficiente efectivo disponible para este retiro.', 409);
      }
    }
    return (await MovimientoCaja.create({ turno_id: turnoId, tipo: datos.tipo, concepto: datos.concepto.trim(), monto: decimal(monto) }, { transaction })).toJSON();
  });
}

async function resumenInterno(turno, transaction) {
  const metodos = await MetodoPago.findAll({ order: [['id', 'ASC']], transaction });
  const ventas = await sequelize.query(`SELECT vp.metodo_pago_id, COALESCE(SUM(vp.monto),0) total
    FROM venta_pagos vp JOIN ventas v ON v.id = vp.venta_id
    WHERE v.turno_id = :turnoId AND v.estado = 'CONFIRMADA'
    GROUP BY vp.metodo_pago_id`, { replacements: { turnoId: Number(turno.id) }, type: QueryTypes.SELECT, transaction });
  const movimientos = await MovimientoCaja.findAll({ where: { turno_id: turno.id }, order: [['fecha','ASC'], ['id','ASC']], transaction });
  const ingresos = movimientos.filter(m => m.tipo === 'INGRESO').reduce((a,m) => a + centavos(m.monto,'monto'),0n);
  const retiros = movimientos.filter(m => m.tipo === 'RETIRO').reduce((a,m) => a + centavos(m.monto,'monto'),0n);
  const inicial = centavos(turno.monto_inicial,'monto_inicial');
  const desglose = metodos.map(m => {
    const registro = ventas.find(v => Number(v.metodo_pago_id) === m.id);
    const cobrado = centavos(registro?.total ?? 0, 'ventas');
    const esEfectivo = String(m.nombre).trim().toUpperCase() === 'EFECTIVO';
    const esperado = asegurarLimite(cobrado + (esEfectivo ? inicial + ingresos - retiros : 0n));
    return { metodo_pago_id: m.id, metodo: m.nombre, ventas: decimal(cobrado), esperado: decimal(esperado) };
  });
  if (desglose.find(x => x.metodo.toUpperCase() === 'EFECTIVO' && x.esperado.startsWith('-'))) {
    throw new ErrorCaja('El efectivo esperado es negativo: revisa los retiros.', 409);
  }
  return { turno, monto_inicial: decimal(inicial), ingresos: decimal(ingresos), retiros: decimal(retiros), metodos: desglose, movimientos };
}

async function detalle(turnoId, usuarioId) {
  if (!idValido(turnoId)) throw new ErrorCaja('Identificador de turno inválido.');
  return sequelize.transaction(async transaction => {
    const turno = await TurnoCaja.findByPk(turnoId, { transaction });
    await autorizarTurno(turno, usuarioId, transaction);
    const resumen = await resumenInterno(turno, transaction);
    if (turno.estado === 'CERRADO') {
      const cierre = await CierreCajaDetalle.findAll({ where: { turno_id: turnoId }, transaction });
      resumen.cierre = cierre.map(x => x.toJSON());
    }
    return resumen;
  });
}

async function cerrar(turnoId, datos, usuarioId) {
  if (!idValido(turnoId)) throw new ErrorCaja('Identificador de turno inválido.');
  if (!Array.isArray(datos?.conteos)) throw new ErrorCaja('Se requiere el arreglo conteos.');
  return sequelize.transaction(async transaction => {
    const turno = await turnoBloqueado(turnoId, transaction);
    await autorizarTurno(turno, usuarioId, transaction);
    if (turno.estado !== 'ABIERTO') throw new ErrorCaja('Este turno ya está cerrado.', 409);
    const resumen = await resumenInterno(turno, transaction);
    const esperados = new Map(resumen.metodos.map(m => [Number(m.metodo_pago_id), m]));
    if (datos.conteos.length !== esperados.size) throw new ErrorCaja('Debe reportarse exactamente un conteo por método de pago.');
    const vistos = new Set();
    const cierre = [];
    for (const item of datos.conteos) {
      const id = Number(item?.metodo_pago_id);
      if (!idValido(item?.metodo_pago_id) || !esperados.has(id) || vistos.has(id)) throw new ErrorCaja('Método duplicado o desconocido.');
      vistos.add(id);
      const contado = centavos(item.monto_contado, 'monto_contado');
      const esperado = centavos(esperados.get(id).esperado, 'monto_esperado');
      const fila = await CierreCajaDetalle.create({ turno_id: turno.id, metodo_pago_id: id,
        monto_esperado: decimal(esperado), monto_contado: decimal(contado), diferencia: decimal(contado - esperado) }, { transaction });
      cierre.push(fila.toJSON());
    }
    await TurnoCaja.update({ estado: 'CERRADO', fecha_cierre: sequelize.literal('SYSDATETIME()') }, { where: { id: turno.id, estado: 'ABIERTO' }, transaction });
    return { turno_id: turno.id, estado: 'CERRADO', cierre };
  });
}

module.exports = { listarCajas, abrir, listarTurnos, registrarMovimiento, detalle, cerrar, ErrorCaja, centavos, decimal };
