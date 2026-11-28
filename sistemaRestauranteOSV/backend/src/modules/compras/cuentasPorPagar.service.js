'use strict';

const { QueryTypes } = require('sequelize');
const sequelize = require('../../config/database');
const { Proveedor, CuentaPorPagar, PagoProveedor, MetodoPago } = require('../../models');
const {
  ErrorCuenta, validarId, aCentavos, aDecimal, hoyLocal, calcularVencimiento, validarPago
} = require('./cuentasPorPagar.validator');

const estadoSQL = `CASE WHEN cp.saldo = 0 THEN 'PAGADA'
  WHEN cp.fecha_vencimiento < :hoy THEN 'VENCIDA' ELSE 'PENDIENTE' END`;
const camposCuenta = `CAST(cp.id AS VARCHAR(20)) AS id,
  CAST(cp.compra_id AS VARCHAR(20)) AS compra_id,
  CAST(cp.monto_original AS VARCHAR(30)) AS monto_original,
  CAST(cp.saldo AS VARCHAR(30)) AS saldo,
  CONVERT(CHAR(10), cp.fecha_vencimiento, 23) AS fecha_vencimiento,
  ${estadoSQL} AS estado, c.numero_factura, c.proveedor_id, c.sucursal_id,
  p.nombre AS proveedor_nombre`;
const relaciones = `FROM cuentas_por_pagar cp
  INNER JOIN compras c ON c.id = cp.compra_id
  INNER JOIN proveedores p ON p.id = c.proveedor_id`;

// Las fechas DATE se leen como texto ISO para evitar el desfase de zona
// horaria del parser DATEONLY de Sequelize con SQL Server.
const fechaTexto = (fecha) => fecha instanceof Date ? fecha.toISOString().slice(0, 10) : String(fecha).slice(0, 10);
const normalizarCuenta = (cuenta) => ({ ...cuenta, fecha_vencimiento: fechaTexto(cuenta.fecha_vencimiento) });

// Adan puede llamar esta funcion dentro de su transaccion de compra.
// El hook de la API tambien la llama al ejecutar Compra.create.
async function crearCuentaPorPagar(compraId, { transaction } = {}) {
  validarId(compraId, 'compra_id');
  if (!transaction || transaction.finished) {
    throw new ErrorCuenta('La cuenta debe crearse dentro de la transaccion de compra.', 409);
  }
  // Bloquear la compra serializa intentos de crear la misma cuenta.
  const [compra] = await sequelize.query(`SELECT CAST(id AS VARCHAR(20)) AS id,
    proveedor_id, condicion, CONVERT(CHAR(10), fecha, 23) AS fecha,
    CAST(total AS VARCHAR(30)) AS total
    FROM compras WITH (UPDLOCK, HOLDLOCK) WHERE id = :compraId`, {
    replacements: { compraId: String(compraId) }, type: QueryTypes.SELECT, transaction
  });
  if (!compra) throw new ErrorCuenta('La compra no existe.', 404);
  if (compra.condicion === 'CONTADO') return null;
  if (compra.condicion !== 'CREDITO') throw new ErrorCuenta('La condicion de compra no es valida.');

  const existente = await CuentaPorPagar.findOne({ where: { compra_id: compra.id }, transaction });
  if (existente) return existente;
  const proveedor = await Proveedor.findByPk(compra.proveedor_id, { transaction });
  if (!proveedor) throw new ErrorCuenta('El proveedor no existe.', 404);
  const monto = aDecimal(aCentavos(compra.total));
  const fecha = fechaTexto(compra.fecha);
  const vencimiento = calcularVencimiento(fecha, proveedor.dias_credito);
  return CuentaPorPagar.create({
    compra_id: compra.id, monto_original: monto, saldo: monto,
    fecha_vencimiento: vencimiento,
    estado: vencimiento < hoyLocal() ? 'VENCIDA' : 'PENDIENTE'
  }, { transaction });
}

async function listarCuentasPagar(filtros = {}) {
  const where = [];
  const replacements = { hoy: hoyLocal() };
  if (filtros.estado !== undefined) {
    if (!['PENDIENTE', 'VENCIDA', 'PAGADA'].includes(filtros.estado)) {
      throw new ErrorCuenta('Estado permitido: PENDIENTE, VENCIDA o PAGADA.');
    }
    where.push(`${estadoSQL} = :estado`);
    replacements.estado = filtros.estado;
  }
  for (const [campo, columna] of [['proveedor_id', 'c.proveedor_id'], ['sucursal_id', 'c.sucursal_id']]) {
    if (filtros[campo] !== undefined) {
      replacements[campo] = validarId(filtros[campo], campo, 2147483647n);
      where.push(`${columna} = :${campo}`);
    }
  }
  const pagina = Number(validarId(filtros.pagina ?? 1, 'pagina', 1000000n));
  const limite = Number(validarId(filtros.limite ?? 50, 'limite', 100n));
  replacements.offset = (pagina - 1) * limite;
  replacements.limite = limite;
  const cuentas = await sequelize.query(`SELECT ${camposCuenta} ${relaciones}
    ${where.length ? `WHERE ${where.join(' AND ')}` : ''}
    ORDER BY cp.fecha_vencimiento, cp.id
    OFFSET :offset ROWS FETCH NEXT :limite ROWS ONLY`, {
    replacements, type: QueryTypes.SELECT
  });
  return cuentas.map(normalizarCuenta);
}

async function obtenerCuentaPagar(id) {
  id = validarId(id);
  const [cuenta] = await sequelize.query(`SELECT ${camposCuenta} ${relaciones} WHERE cp.id = :id`, {
    replacements: { id, hoy: hoyLocal() }, type: QueryTypes.SELECT
  });
  if (!cuenta) throw new ErrorCuenta('La cuenta por pagar no existe.', 404);
  const pagos = await sequelize.query(`SELECT CAST(pp.id AS VARCHAR(20)) AS id,
    CAST(pp.cuenta_id AS VARCHAR(20)) AS cuenta_id, pp.fecha,
    CAST(pp.monto AS VARCHAR(30)) AS monto, pp.metodo_pago_id, mp.nombre AS metodo_pago,
    pp.referencia FROM pagos_proveedor pp
    INNER JOIN metodos_pago mp ON mp.id = pp.metodo_pago_id
    WHERE pp.cuenta_id = :id ORDER BY pp.fecha, pp.id`, {
    replacements: { id }, type: QueryTypes.SELECT
  });
  return { ...normalizarCuenta(cuenta), pagos };
}

async function pagarCuenta(id, datos) {
  id = validarId(id);
  const pago = validarPago(datos);
  return sequelize.transaction(async (transaction) => {
    // SQL Server: el segundo pago espera al primero antes de leer el saldo.
    const [cuenta] = await sequelize.query(`SELECT CAST(id AS VARCHAR(20)) AS id,
      CAST(saldo AS VARCHAR(30)) AS saldo,
      CONVERT(CHAR(10), fecha_vencimiento, 23) AS fecha_vencimiento, estado
      FROM cuentas_por_pagar WITH (UPDLOCK, HOLDLOCK) WHERE id = :id`, {
      replacements: { id }, type: QueryTypes.SELECT, transaction
    });
    if (!cuenta) throw new ErrorCuenta('La cuenta por pagar no existe.', 404);
    const saldo = aCentavos(cuenta.saldo, true);
    if (saldo === 0n || cuenta.estado === 'PAGADA') throw new ErrorCuenta('La cuenta ya esta pagada.', 409);
    const monto = aCentavos(pago.monto);
    if (monto > saldo) throw new ErrorCuenta('El abono supera el saldo pendiente.', 409);
    const metodo = await MetodoPago.findByPk(pago.metodo_pago_id, { transaction });
    if (!metodo || !metodo.activo) throw new ErrorCuenta('El metodo de pago no existe o esta inactivo.');
    if (metodo.requiere_referencia && !pago.referencia) {
      throw new ErrorCuenta('Este metodo de pago requiere una referencia.');
    }
    // El DEFAULT SYSDATETIME() registra la fecha del pago en SQL Server.
    await PagoProveedor.create({ cuenta_id: id, ...pago }, { transaction });
    const nuevoSaldo = saldo - monto;
    const estado = nuevoSaldo === 0n ? 'PAGADA' :
      fechaTexto(cuenta.fecha_vencimiento) < hoyLocal() ? 'VENCIDA' : 'PENDIENTE';
    await CuentaPorPagar.update({ saldo: aDecimal(nuevoSaldo), estado }, {
      where: { id }, transaction
    });
    return { id, saldo: aDecimal(nuevoSaldo), estado };
  });
}

module.exports = { crearCuentaPorPagar, listarCuentasPagar, obtenerCuentaPagar, pagarCuenta };
