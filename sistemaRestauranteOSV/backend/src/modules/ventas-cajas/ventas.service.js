'use strict';

// Modelos necesarios para registrar ventas y controlar el inventario.
const {
  Venta,
  VentaDetalle,
  VentaPago,
  Caja,
  Correlativo,
  TipoDocumento,
  Producto,
  Cliente,
  MetodoPago,
  InventarioSucursal,
  MovimientoInventario,
  ItemInventario,
  Receta,
  RecetaDetalle,
  Usuario,
  Rol,
  Empleado
} = require('../../models');

// Conexión de Sequelize y herramientas para SQL Server.
const sequelize = require('../../config/database');
const { QueryTypes, Op } = require('sequelize');

// El código fiscal utilizado para identificar el comprobante CCF.
const CODIGO_DOCUMENTO_CCF =
  (process.env.TIPO_DOCUMENTO_CCF_CODIGO || 'CCF').trim().toUpperCase();

// Cantidad de dígitos que se muestran en el correlativo.
const DIGITOS_CORRELATIVO =
  Number(process.env.DIGITOS_CORRELATIVO || 8);

// Error controlado para que el controller pueda responder con su estado HTTP.
class ErrorVenta extends Error {
  constructor(mensaje, estado = 400) {
    super(mensaje);
    this.name = 'ErrorVenta';
    this.estado = estado;
  }
}

// Valida identificadores enteros positivos.
const esIdValido = (valor) => {
  return (
    (typeof valor === 'number' || typeof valor === 'string') &&
    /^\d+$/.test(String(valor)) &&
    Number.isSafeInteger(Number(valor)) &&
    Number(valor) > 0
  );
};

// Convierte un decimal positivo o no negativo a una escala entera exacta.
const convertirEscalado = (
  valor,
  decimales,
  maximo,
  etiqueta,
  permitirCero = true
) => {
  const texto = String(valor);

  if (!new RegExp(`^\\d+(\\.\\d{1,${decimales}})?$`).test(texto)) {
    throw new ErrorVenta(`${etiqueta} contiene un formato inválido.`);
  }

  const [entero, decimal = ''] = texto.split('.');
  const factor = 10n ** BigInt(decimales);
  const resultado =
    BigInt(entero) * factor +
    BigInt(decimal.padEnd(decimales, '0'));

  if ((!permitirCero && resultado === 0n) || resultado > maximo) {
    throw new ErrorVenta(`${etiqueta} está fuera del rango permitido.`);
  }

  return resultado;
};

// DECIMAL(12,2): máximo 9,999,999,999.99.
const convertirACentavos = (valor, etiqueta = 'El importe') => {
  return convertirEscalado(
    valor,
    2,
    999999999999n,
    etiqueta,
    false
  );
};

// DECIMAL(12,3): máximo 999,999,999.999.
const convertirAMilesimas = (valor, etiqueta = 'La cantidad') => {
  return convertirEscalado(
    valor,
    3,
    999999999999n,
    etiqueta,
    false
  );
};

// DECIMAL(14,3): máximo 99,999,999,999.999.
// Se permite cero porque el stock puede agotarse completamente.
const convertirStockAMilesimas = (valor) => {
  return convertirEscalado(
    valor,
    3,
    99999999999999n,
    'El stock',
    true
  );
};

// Redondea una división positiva al entero más cercano.
const dividirRedondeando = (numerador, denominador) => {
  return (numerador + denominador / 2n) / denominador;
};

// Convierte centavos a texto decimal para SQL Server.
const centavosATexto = (centavos) => {
  const entero = centavos / 100n;
  const decimal = (centavos % 100n).toString().padStart(2, '0');
  return `${entero}.${decimal}`;
};

// Convierte milésimas a texto decimal para SQL Server.
const milesimasATexto = (cantidad) => {
  const entero = cantidad / 1000n;
  const decimal = (cantidad % 1000n).toString().padStart(3, '0');
  return `${entero}.${decimal}`;
};

// Obtiene y bloquea la fila de inventario para evitar descuentos simultáneos.
const obtenerInventarioBloqueado = async (
  sucursalId,
  itemId,
  transaction
) => {
  const registros = await sequelize.query(
    `SELECT TOP 1 *
     FROM inventario_sucursal WITH (UPDLOCK, ROWLOCK)
     WHERE sucursal_id = :sucursalId
       AND item_id = :itemId`,
    {
      replacements: { sucursalId, itemId },
      type: QueryTypes.SELECT,
      transaction
    }
  );

  return registros[0] || null;
};

// Descuenta existencias y registra el movimiento correspondiente en Kardex.
const descontarInventario = async ({
  sucursalId,
  itemId,
  cantidad,
  usuarioId,
  referencia,
  transaction
}) => {
  const item = await ItemInventario.findByPk(itemId, { transaction });

  if (!item || !item.activo) {
    throw new ErrorVenta(
      `El artículo de inventario ${itemId} no existe o está inactivo.`
    );
  }

  const inventario = await obtenerInventarioBloqueado(
    sucursalId,
    itemId,
    transaction
  );

  if (!inventario) {
    throw new ErrorVenta(
      `No existe inventario para el artículo ${itemId} en esta sucursal.`, 409
    );
  }

  const stockActual = convertirStockAMilesimas(inventario.stock_actual);

  if (stockActual < cantidad) {
    throw new ErrorVenta(
      `Existencias insuficientes para el artículo ${itemId}.`, 409
    );
  }

  const nuevoStock = stockActual - cantidad;

  // La cantidad consumida debe ser positiva para crear un movimiento real.
  if (cantidad <= 0n) {
    throw new ErrorVenta(
      `El consumo calculado para el artículo ${itemId} no es válido.`
    );
  }

  await InventarioSucursal.update(
    { stock_actual: milesimasATexto(nuevoStock) },
    {
      where: {
        sucursal_id: sucursalId,
        item_id: itemId
      },
      transaction
    }
  );

  await MovimientoInventario.create(
    {
      sucursal_id: sucursalId,
      item_id: itemId,
      tipo: 'VENTA',
      cantidad: milesimasATexto(cantidad),
      costo_unitario: item.costo_promedio,
      referencia,
      usuario_id: usuarioId
    },
    { transaction }
  );
};

// Calcula el consumo de inventario de todos los productos de la venta.
const calcularConsumoInventario = async (detalles, transaction) => {
  const consumo = new Map();

  for (const detalle of detalles) {
    const producto = await Producto.findByPk(detalle.producto_id, {
      transaction
    });

    if (!producto || !producto.activo) {
      throw new ErrorVenta(
        `El producto ${detalle.producto_id} no existe o está inactivo.`
      );
    }

    const cantidadVendida = convertirAMilesimas(
      detalle.cantidad,
      `La cantidad del producto ${producto.nombre}`
    );

    // Los productos de reventa descuentan su artículo asociado.
    if (producto.tipo === 'REVENTA') {
      if (!producto.item_id) {
        throw new ErrorVenta(
          `El producto ${producto.nombre} no tiene un artículo asociado.`
        );
      }

      consumo.set(
        producto.item_id,
        (consumo.get(producto.item_id) || 0n) + cantidadVendida
      );

      continue;
    }

    // Los productos elaborados descuentan los ingredientes de su receta.
    if (producto.tipo !== 'ELABORADO') {
      throw new ErrorVenta(
        `El tipo del producto ${producto.nombre} no es válido.`
      );
    }

    const receta = await Receta.findOne({
      where: { producto_id: producto.id },
      transaction
    });

    if (!receta) {
      throw new ErrorVenta(
        `El producto elaborado ${producto.nombre} no tiene receta.`
      );
    }

    const ingredientes = await RecetaDetalle.findAll({
      where: { receta_id: receta.id },
      transaction
    });

    if (ingredientes.length === 0) {
      throw new ErrorVenta(
        `La receta del producto ${producto.nombre} no tiene ingredientes.`
      );
    }

    for (const ingrediente of ingredientes) {
      const item = await ItemInventario.findByPk(
        ingrediente.item_id,
        { transaction }
      );

      if (!item || !item.activo) {
        throw new ErrorVenta(
          `El ingrediente ${ingrediente.item_id} no existe o está inactivo.`
        );
      }

      // La cantidad de receta ya está en la unidad de inventario del ítem.
      const cantidadReceta = convertirAMilesimas(
        ingrediente.cantidad,
        `La cantidad del ingrediente ${item.nombre}`
      );

      // La receta representa el consumo necesario para una unidad vendida.
      const cantidadNecesaria = dividirRedondeando(
        cantidadVendida * cantidadReceta,
        1000n
      );

      // Evita acumular consumos que, por redondeo, resulten en cero.
      if (cantidadNecesaria <= 0n) {
        throw new ErrorVenta(
          `El consumo calculado del ingrediente ${item.nombre} es menor que 0.001.`
        );
      }

      consumo.set(
        ingrediente.item_id,
        (consumo.get(ingrediente.item_id) || 0n) +
          cantidadNecesaria
      );
    }
  }

  return consumo;
};

// Obtiene y bloquea el turno de caja antes de registrar la venta.
const obtenerTurnoBloqueado = async (turnoId, transaction) => {
  const registros = await sequelize.query(
    `SELECT TOP 1
       id,
       caja_id,
       usuario_id,
       estado
     FROM turnos_caja WITH (UPDLOCK, ROWLOCK)
     WHERE id = :turnoId`,
    {
      replacements: { turnoId },
      type: QueryTypes.SELECT,
      transaction
    }
  );

  return registros[0] || null;
};

// El catálogo inicial agrupa Bitcoin y Chivo. Si existen filas separadas, se prefieren.
const nombresPago = {
  EFECTIVO: ['EFECTIVO'],
  TARJETA: ['TARJETA', 'TARJETA DE CRÉDITO/DÉBITO'],
  BITCOIN: ['BITCOIN', 'CHIVO WALLET / BITCOIN'],
  CHIVO: ['CHIVO', 'CHIVO WALLET', 'CHIVO WALLET / BITCOIN']
};

function buscarMetodo(catalogo, codigo) {
  for (const alias of nombresPago[codigo] || []) {
    const metodo = catalogo.find(fila => fila.nombre.trim().toUpperCase() === alias);
    if (metodo) return metodo;
  }
  throw new ErrorVenta('Método de pago sin configurar: ' + codigo, 409);
}

// Registra una venta completa dentro de una única transacción.
const registrarVenta = async (datos, usuarioId) => {
  if (!datos || typeof datos !== 'object' || Array.isArray(datos)) {
    throw new ErrorVenta('Los datos de la venta no tienen un formato válido.');
  }

  const detalles = datos.items ?? datos.detalles;
  if (!Array.isArray(detalles) || detalles.length === 0) {
    throw new ErrorVenta('La venta debe incluir al menos un detalle.');
  }

  if (!Array.isArray(datos.pagos) || datos.pagos.length === 0) {
    throw new ErrorVenta('La venta debe incluir al menos un pago.');
  }

  if (!esIdValido(usuarioId)) {
    throw new ErrorVenta(
      'Se necesita un usuario válido para registrar una venta.',
      401
    );
  }

  if (
    !Number.isInteger(DIGITOS_CORRELATIVO) ||
    DIGITOS_CORRELATIVO < 1 ||
    DIGITOS_CORRELATIVO > 20
  ) {
    throw new ErrorVenta(
      'La configuración DIGITOS_CORRELATIVO no es válida.',
      500
    );
  }

  if (!esIdValido(datos.turno_id) || (!datos.tipo_documento && !esIdValido(datos.tipo_documento_id))) {
    throw new ErrorVenta('El turno y el tipo de documento son obligatorios.');
  }

  if (datos.cliente_id != null && !esIdValido(datos.cliente_id)) {
    throw new ErrorVenta('El identificador del cliente no es válido.');
  }

  return sequelize.transaction(async (transaction) => {
    // 1. Verificar usuario activo y rol CAJERO.
    const usuario = await Usuario.findByPk(usuarioId, {
      include: [{ model: Rol, required: true }],
      transaction
    });

    if (!usuario || !usuario.activo) {
      throw new ErrorVenta('El usuario no existe o está inactivo.', 403);
    }

    const nombreRol = String(usuario.Rol?.nombre || '')
      .trim()
      .toUpperCase();

    if (nombreRol !== 'CAJERO') {
      throw new ErrorVenta(
        'No tiene permisos para registrar ventas. Se requiere el rol CAJERO.',
        403
      );
    }

    const empleado = await Empleado.findByPk(usuario.empleado_id, {
      transaction
    });

    if (!empleado || !empleado.activo) {
      throw new ErrorVenta(
        'El empleado asociado al usuario no existe o está inactivo.',
        403
      );
    }

    // 2. Verificar que el turno esté abierto y pertenezca al usuario.
    const turno = await obtenerTurnoBloqueado(
      datos.turno_id,
      transaction
    );

    if (!turno || turno.estado !== 'ABIERTO') {
      throw new ErrorVenta('El turno de caja no existe o está cerrado.');
    }

    if (String(turno.usuario_id) !== String(usuarioId)) {
      throw new ErrorVenta('Este turno pertenece a otro cajero.', 403);
    }

    // 3. Verificar caja y sucursal.
    const caja = await Caja.findByPk(turno.caja_id, { transaction });

    if (!caja || !caja.activa) {
      throw new ErrorVenta('La caja del turno no está activa.');
    }

    const sucursalId = caja.sucursal_id;

    if (datos.sucursal_id != null && Number(datos.sucursal_id) !== Number(sucursalId)) {
      throw new ErrorVenta('La sucursal indicada no corresponde al turno.', 403);
    }

    if (Number(empleado.sucursal_id) !== Number(sucursalId)) {
      throw new ErrorVenta(
        'El usuario no pertenece a la sucursal de la caja.',
        403
      );
    }

    // 4. Verificar tipo de documento y sus requisitos.
    const codigos = datos.tipo_documento === 'FACTURA' ? ['FCF', 'FACTURA'] : ['CCF'];
    const tipoDocumento = datos.tipo_documento
      ? await TipoDocumento.findOne({
          where: { codigo: { [Op.in]: codigos } }, order: [['id', 'ASC']], transaction
        })
      : await TipoDocumento.findByPk(datos.tipo_documento_id, { transaction });

    if (!tipoDocumento) {
      throw new ErrorVenta('El tipo de documento no existe.');
    }

    const codigoDocumento = String(tipoDocumento.codigo || '')
      .trim()
      .toUpperCase();

    const esCCF = codigoDocumento === 'CCF';

    // La configuración del código solo afecta la emisión de CCF.
    if (esCCF && CODIGO_DOCUMENTO_CCF !== 'CCF') {
      throw new ErrorVenta(
        'La configuración TIPO_DOCUMENTO_CCF_CODIGO debe ser CCF.',
        500
      );
    }

    const clienteId = datos.cliente_id || null;

    if (esCCF && !clienteId) {
      throw new ErrorVenta('El CCF requiere un cliente registrado.');
    }

    if (clienteId) {
      const cliente = await Cliente.findByPk(clienteId, { transaction });

      if (!cliente) {
        throw new ErrorVenta('El cliente indicado no existe.');
      }

      // El diseño exige NIT y NRC validados antes de emitir un CCF.
      // Aquí se comprueba presencia; la validación de formato debe
      // corresponder a las reglas fiscales aprobadas por el proyecto.
      if (
        esCCF &&
        (!String(cliente.nit || '').trim() ||
          !String(cliente.nrc || '').trim())
      ) {
        throw new ErrorVenta(
          'El cliente del CCF debe tener NIT y NRC validados.'
        );
      }
    }

    // 5. Buscar y bloquear correlativos activos de la sucursal y documento.
    const correlativos = await sequelize.query(
      `SELECT *
       FROM correlativos WITH (UPDLOCK, ROWLOCK)
       WHERE sucursal_id = :sucursalId
         AND tipo_documento_id = :tipoDocumentoId
         AND activo = 1`,
      {
        replacements: {
          sucursalId,
          tipoDocumentoId: tipoDocumento.id
        },
        type: QueryTypes.SELECT,
        transaction
      }
    );

    // Para esta versión debe existir exactamente una serie activa.
    if (correlativos.length === 0) {
      throw new ErrorVenta(
        'No existe una serie activa para esta sucursal y tipo de documento.',
        409
      );
    }

    if (correlativos.length > 1) {
      throw new ErrorVenta(
        'Hay más de una serie activa para esta sucursal y tipo de documento.',
        409
      );
    }

    const correlativo = correlativos[0];
    const ultimoNumeroTexto = String(correlativo.ultimo_numero);

    if (!/^\d+$/.test(ultimoNumeroTexto)) {
      throw new ErrorVenta(
        'El último número del correlativo no es válido.',
        500
      );
    }

    const siguienteNumero = BigInt(ultimoNumeroTexto) + 1n;

    // SQL Server BIGINT admite como máximo 9223372036854775807.
    if (siguienteNumero > 9223372036854775807n) {
      throw new ErrorVenta('El correlativo alcanzó su límite máximo.', 409);
    }

    const serie = String(correlativo.serie || '').trim();

    if (!serie || serie.length > 30) {
      throw new ErrorVenta('La serie del correlativo no es válida.', 500);
    }

    const numeroDocumento =
      `${serie}-${siguienteNumero.toString().padStart(DIGITOS_CORRELATIVO, '0')}`;

    await Correlativo.update(
      { ultimo_numero: siguienteNumero.toString() },
      {
        where: { id: correlativo.id },
        transaction
      }
    );

    // 6. Calcular detalles con precios oficiales de la base de datos.
    let totalCentavos = 0n;
    const detallesCalculados = [];

    for (const detalle of detalles) {
      if (
        !detalle ||
        !esIdValido(detalle.producto_id) ||
        detalle.cantidad == null
      ) {
        throw new ErrorVenta('Uno de los detalles de venta no es válido.');
      }

      const producto = await Producto.findByPk(
        detalle.producto_id,
        { transaction }
      );

      if (!producto || !producto.activo) {
        throw new ErrorVenta(
          `El producto ${detalle.producto_id} no existe o está inactivo.`
        );
      }

      const cantidad = convertirAMilesimas(
        detalle.cantidad,
        `La cantidad del producto ${producto.nombre}`
      );

      const precio = convertirACentavos(
        producto.precio_venta,
        `El precio del producto ${producto.nombre}`
      );

      const subtotalLinea = dividirRedondeando(
        precio * cantidad,
        1000n
      );

      if (subtotalLinea <= 0n || subtotalLinea > 999999999999n) {
        throw new ErrorVenta(
          `El subtotal del producto ${producto.nombre} está fuera del rango permitido.`
        );
      }

      totalCentavos += subtotalLinea;

      if (totalCentavos > 999999999999n) {
        throw new ErrorVenta('El total de la venta supera el máximo permitido.');
      }

      detallesCalculados.push({
        producto_id: producto.id,
        cantidad: milesimasATexto(cantidad),
        precio_unitario: centavosATexto(precio),
        subtotal: centavosATexto(subtotalLinea)
      });
    }

    if (totalCentavos <= 0n) {
      throw new ErrorVenta('El total de la venta debe ser positivo.');
    }

    // 7. Desglosar el IVA incluido en el precio cuando aplica al documento.
    let subtotalCentavos = totalCentavos;
    let ivaCentavos = 0n;

    if (tipoDocumento.aplica_iva) {
      subtotalCentavos = dividirRedondeando(
        totalCentavos * 100n,
        113n
      );

      ivaCentavos = totalCentavos - subtotalCentavos;
    }

    // 8. Validar pagos y normalizar referencias.
    let totalPagosCentavos = 0n;
    const pagosCalculados = [];

    const catalogo = datos.pagos.some(pago => pago?.metodo)
      ? await MetodoPago.findAll({ where: { activo: true }, transaction })
      : [];
    for (const pago of datos.pagos) {
      if (
        !pago ||
        (!pago.metodo && !esIdValido(pago.metodo_pago_id)) ||
        pago.monto == null
      ) {
        throw new ErrorVenta('Uno de los pagos de la venta no es válido.');
      }

      const metodoPago = pago.metodo
        ? buscarMetodo(catalogo, pago.metodo)
        : await MetodoPago.findByPk(pago.metodo_pago_id, { transaction });

      if (!metodoPago || !metodoPago.activo) {
        throw new ErrorVenta(
          `El método de pago ${pago.metodo_pago_id} no existe o está inactivo.`
        );
      }

      // Las referencias vacías se guardan como null.
      const referencia =
        typeof pago.referencia === 'string'
          ? pago.referencia.trim() || null
          : null;

      if (metodoPago.requiere_referencia && !referencia) {
        throw new ErrorVenta(
          `El método de pago ${metodoPago.nombre} requiere una referencia.`
        );
      }

      if (referencia && referencia.length > 100) {
        throw new ErrorVenta(
          'La referencia del pago no puede superar 100 caracteres.'
        );
      }

      const monto = convertirACentavos(
        pago.monto,
        `El monto del método ${metodoPago.nombre}`
      );

      totalPagosCentavos += monto;

      if (totalPagosCentavos > 999999999999n) {
        throw new ErrorVenta('La suma de los pagos supera el máximo permitido.');
      }

      pagosCalculados.push({
        metodo_pago_id: metodoPago.id,
        monto: centavosATexto(monto),
        referencia
      });
    }

    if (totalPagosCentavos !== totalCentavos) {
      throw new ErrorVenta(
        'La suma de los pagos debe coincidir exactamente con el total de la venta.', 409
      );
    }

    // 9. Crear encabezado de venta.
    const venta = await Venta.create(
      {
        sucursal_id: sucursalId,
        turno_id: turno.id,
        cliente_id: clienteId,
        tipo_documento_id: tipoDocumento.id,
        correlativo_id: correlativo.id,
        numero_documento: numeroDocumento,
        subtotal: centavosATexto(subtotalCentavos),
        iva: centavosATexto(ivaCentavos),
        total: centavosATexto(totalCentavos),
        estado: 'CONFIRMADA',
        usuario_id: usuarioId
      },
      { transaction }
    );

    // 10. Registrar las líneas de la venta.
    for (const detalle of detallesCalculados) {
      await VentaDetalle.create(
        {
          venta_id: venta.id,
          ...detalle
        },
        { transaction }
      );
    }

    // 11. Registrar los pagos asociados.
    for (const pago of pagosCalculados) {
      await VentaPago.create(
        {
          venta_id: venta.id,
          ...pago
        },
        { transaction }
      );
    }

    // 12. Calcular consumo de inventario según tipo de producto.
    const consumo = await calcularConsumoInventario(
      detallesCalculados,
      transaction
    );

    // 13. Descontar existencias y registrar movimientos de Kardex.
    for (const [itemId, cantidad] of consumo.entries()) {
      await descontarInventario({
        sucursalId,
        itemId,
        cantidad,
        usuarioId,
        referencia: numeroDocumento,
        transaction
      });
    }

    // 14. Devolver los datos principales de la venta registrada.
    return {
      mensaje: 'Venta registrada correctamente.',
      venta: {
        id: venta.id,
        fecha: venta.fecha,
        tipo_documento: codigoDocumento === 'FCF' ? 'FACTURA' : codigoDocumento,
        numero_documento: numeroDocumento,
        sucursal_id: sucursalId,
        turno_id: turno.id,
        cliente_id: clienteId,
        tipo_documento_id: tipoDocumento.id,
        subtotal: centavosATexto(subtotalCentavos),
        iva: centavosATexto(ivaCentavos),
        total: centavosATexto(totalCentavos),
        estado: 'CONFIRMADA'
      }
    };
  });
};

// Funciones públicas utilizadas por el controller.
module.exports = {
  registrarVenta,
  ErrorVenta
};
