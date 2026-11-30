'use strict';

const { QueryTypes } = require('sequelize');
const sequelize = require('../../../config/database');
const { Proveedor, CuentaPorPagar } = require('../../../models');
const {
  ErrorCuenta,
  validarId,
  aCentavos,
  aDecimal,
  hoyLocal,
  calcularVencimiento,
  validarReferencia
} = require('./cuentasPorPagar.validator');

const fechaTexto = (fecha) => (fecha instanceof Date ? fecha.toISOString().slice(0, 10) : String(fecha).slice(0, 10));

const estadoSQL = `CASE
  WHEN cp.saldo = 0 THEN 'PAGADA'
  WHEN cp.fecha_vencimiento < :hoy THEN 'VENCIDA'
  ELSE 'PENDIENTE'
END`;

const camposCuenta = `
  CAST(cp.id AS VARCHAR(20)) AS id,
  CAST(cp.compra_id AS VARCHAR(20)) AS compra_id,
  CAST(cp.monto_original AS VARCHAR(30)) AS monto_original,
  CAST(cp.saldo AS VARCHAR(30)) AS saldo,
  CONVERT(CHAR(10), cp.fecha_vencimiento, 23) AS fecha_vencimiento,
  ${estadoSQL} AS estado,
  c.numero_factura,
  CONVERT(CHAR(10), c.fecha, 23) AS fecha_compra,
  c.proveedor_id,
  p.nombre AS proveedor_nombre,
  p.nit AS proveedor_nit,
  c.sucursal_id,
  s.nombre AS sucursal_nombre
`;

const relaciones = `
  FROM [cuentas_por_pagar] cp
  INNER JOIN [compras] c ON c.id = cp.compra_id
  INNER JOIN [proveedores] p ON p.id = c.proveedor_id
  INNER JOIN [sucursales] s ON s.id = c.sucursal_id
`;

const crearCuentaPorPagar = async (compraId, { transaction } = {}) => {
  validarId(compraId, 'compra_id');
  if (!transaction || transaction.finished) {
    throw new ErrorCuenta('La cuenta debe crearse dentro de la transacción de compra.', 409);
  }

  // Bloquear la compra serializa intentos de crear la misma cuenta.
  const [compra] = await sequelize.query(
    `
    SELECT
      CAST(id AS VARCHAR(20)) AS id,
      proveedor_id,
      condicion,
      CONVERT(CHAR(10), fecha, 23) AS fecha,
      CAST(total AS VARCHAR(30)) AS total
    FROM [compras] WITH (UPDLOCK, HOLDLOCK)
    WHERE id = :compraId;
    `,
    {
      replacements: { compraId: String(compraId) },
      type: QueryTypes.SELECT,
      transaction
    }
  );

  if (!compra) {
    throw new ErrorCuenta('La compra no existe.', 404);
  }
  if (compra.condicion === 'CONTADO') {
    return null;
  }
  if (compra.condicion !== 'CREDITO') {
    throw new ErrorCuenta('La condición de compra no es válida.', 400);
  }

  const existente = await CuentaPorPagar.findOne({ where: { compra_id: compra.id }, transaction });
  if (existente) {
    return existente;
  }

  const proveedor = await Proveedor.findByPk(compra.proveedor_id, { transaction });
  if (!proveedor) {
    throw new ErrorCuenta('El proveedor no existe.', 404);
  }

  const monto = aDecimal(aCentavos(compra.total));
  const fecha = fechaTexto(compra.fecha);
  const vencimiento = calcularVencimiento(fecha, proveedor.dias_credito);

  return CuentaPorPagar.create(
    {
      compra_id: compra.id,
      monto_original: monto,
      saldo: monto,
      fecha_vencimiento: vencimiento,
      estado: vencimiento < hoyLocal() ? 'VENCIDA' : 'PENDIENTE'
    },
    { transaction }
  );
};

const listarCuentasPagar = async (filtros = {}) => {
  const where = [];
  const replacements = { hoy: hoyLocal() };

  if (filtros.estado !== undefined && filtros.estado !== '') {
    const estadoNorm = String(filtros.estado).toUpperCase().trim();
    if (!['PENDIENTE', 'VENCIDA', 'PAGADA'].includes(estadoNorm)) {
      throw new ErrorCuenta('Estado permitido: PENDIENTE, VENCIDA o PAGADA.', 400);
    }
    where.push(`${estadoSQL} = :estado`);
    replacements.estado = estadoNorm;
  }

  for (const [campo, columna] of [['proveedor_id', 'c.proveedor_id'], ['sucursal_id', 'c.sucursal_id']]) {
    if (filtros[campo] !== undefined && filtros[campo] !== '') {
      replacements[campo] = validarId(filtros[campo], campo, 2147483647n);
      where.push(`${columna} = :${campo}`);
    }
  }

  const pagina = Number(validarId(filtros.pagina ?? 1, 'pagina', 1000000n));
  const limite = Number(validarId(filtros.limite ?? 50, 'limite', 100n));
  replacements.offset = (pagina - 1) * limite;
  replacements.limite = limite;

  return sequelize.query(
    `
    SELECT ${camposCuenta}
    ${relaciones}
    ${where.length ? `WHERE ${where.join(' AND ')}` : ''}
    ORDER BY
      CASE WHEN cp.saldo = 0 THEN 1 ELSE 0 END ASC,
      cp.fecha_vencimiento ASC,
      cp.id ASC
    OFFSET :offset ROWS FETCH NEXT :limite ROWS ONLY;
    `,
    {
      replacements,
      type: QueryTypes.SELECT
    }
  );
};

const obtenerCuentaPagar = async (id) => {
  const cuentaId = validarId(id);

  const [cuenta] = await sequelize.query(
    `SELECT ${camposCuenta} ${relaciones} WHERE cp.id = :id;`,
    {
      replacements: { id: cuentaId, hoy: hoyLocal() },
      type: QueryTypes.SELECT
    }
  );

  if (!cuenta) {
    throw new ErrorCuenta('La cuenta por pagar no existe.', 404);
  }

  const pagos = await sequelize.query(
    `
    SELECT
      CAST(pp.id AS VARCHAR(20)) AS id,
      CAST(pp.cuenta_id AS VARCHAR(20)) AS cuenta_id,
      CONVERT(VARCHAR(19), pp.fecha, 120) AS fecha,
      CAST(pp.monto AS VARCHAR(30)) AS monto,
      pp.metodo_pago_id,
      mp.nombre AS metodo_pago,
      pp.referencia
    FROM [pagos_proveedor] pp
    INNER JOIN [metodos_pago] mp ON mp.id = pp.metodo_pago_id
    WHERE pp.cuenta_id = :id
    ORDER BY pp.fecha ASC, pp.id ASC;
    `,
    {
      replacements: { id: cuentaId },
      type: QueryTypes.SELECT
    }
  );

  return { ...cuenta, fecha_vencimiento: fechaTexto(cuenta.fecha_vencimiento), pagos };
};

const pagarCuenta = async (id, datos) => {
  const cuentaId = validarId(id);
  const montoCentavos = aCentavos(datos.monto);
  const metodoPagoId = Number(validarId(datos.metodo_pago_id, 'metodo_pago_id', 2147483647n));
  const referencia = validarReferencia(datos.referencia);

  return sequelize.transaction(async (transaction) => {
    // Bloqueo pesimista en SQL Server para serializar pagos concurrentes sobre la misma cuenta
    const [cuenta] = await sequelize.query(
      `
      SELECT
        CAST(id AS VARCHAR(20)) AS id,
        CAST(saldo AS VARCHAR(30)) AS saldo,
        CONVERT(CHAR(10), fecha_vencimiento, 23) AS fecha_vencimiento,
        estado
      FROM [cuentas_por_pagar] WITH (UPDLOCK, HOLDLOCK)
      WHERE id = :id;
      `,
      {
        replacements: { id: cuentaId },
        type: QueryTypes.SELECT,
        transaction
      }
    );

    if (!cuenta) {
      throw new ErrorCuenta('La cuenta por pagar no existe.', 404);
    }

    const saldoActualCentavos = aCentavos(cuenta.saldo, true);
    if (saldoActualCentavos === 0n || cuenta.estado === 'PAGADA') {
      throw new ErrorCuenta('La cuenta ya está pagada.', 409);
    }

    if (montoCentavos > saldoActualCentavos) {
      throw new ErrorCuenta('El abono supera el saldo pendiente.', 409);
    }

    const [metodo] = await sequelize.query(
      `SELECT id, nombre, requiere_referencia, activo FROM [metodos_pago] WHERE id = :metodo_pago_id;`,
      {
        replacements: { metodo_pago_id: metodoPagoId },
        type: QueryTypes.SELECT,
        transaction
      }
    );

    if (!metodo || !metodo.activo) {
      throw new ErrorCuenta('El método de pago no existe o está inactivo.', 400);
    }

    if (metodo.requiere_referencia && !referencia) {
      throw new ErrorCuenta(`El método de pago '${metodo.nombre}' requiere una referencia.`, 400);
    }

    // Inserta el abono; DEFAULT SYSDATETIME() asigna la fecha automáticamente en SQL Server
    const [pagoCreado] = await sequelize.query(
      `
      INSERT INTO [pagos_proveedor] (cuenta_id, monto, metodo_pago_id, referencia)
      OUTPUT
        CAST(INSERTED.id AS VARCHAR(20)) AS id,
        CAST(INSERTED.cuenta_id AS VARCHAR(20)) AS cuenta_id,
        CONVERT(VARCHAR(19), INSERTED.fecha, 120) AS fecha,
        CAST(INSERTED.monto AS VARCHAR(30)) AS monto,
        INSERTED.metodo_pago_id,
        INSERTED.referencia
      VALUES (:cuenta_id, :monto, :metodo_pago_id, :referencia);
      `,
      {
        replacements: {
          cuenta_id: cuentaId,
          monto: aDecimal(montoCentavos),
          metodo_pago_id: metodoPagoId,
          referencia
        },
        type: QueryTypes.SELECT,
        transaction
      }
    );

    const nuevoSaldoCentavos = saldoActualCentavos - montoCentavos;
    const nuevoSaldoDecimal = aDecimal(nuevoSaldoCentavos);
    const nuevoEstado = nuevoSaldoCentavos === 0n
      ? 'PAGADA'
      : (fechaTexto(cuenta.fecha_vencimiento) < hoyLocal() ? 'VENCIDA' : 'PENDIENTE');

    await sequelize.query(
      `
      UPDATE [cuentas_por_pagar]
      SET saldo = :saldo,
          estado = :estado
      WHERE id = :id;
      `,
      {
        replacements: {
          saldo: nuevoSaldoDecimal,
          estado: nuevoEstado,
          id: cuentaId
        },
        type: QueryTypes.UPDATE,
        transaction
      }
    );

    return {
      pago: pagoCreado,
      cuenta: {
        id: cuentaId,
        saldo: nuevoSaldoDecimal,
        estado: nuevoEstado
      }
    };
  });
};

module.exports = {
  crearCuentaPorPagar,
  listarCuentasPagar,
  obtenerCuentaPagar,
  pagarCuenta
};