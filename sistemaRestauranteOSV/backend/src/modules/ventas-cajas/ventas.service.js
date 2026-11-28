
'use strict';

// Modelos necesarios para registrar una venta y controlar el inventario.
const {
  Venta,
  VentaDetalle,
  VentaPago,
  TurnoCaja,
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
  Empleado
} = require('../../models');

// Conexión de Sequelize y herramientas para consultas SQL Server.
const sequelize = require('../../config/database');
const { QueryTypes } = require('sequelize');

// Configuración pendiente de confirmar con el equipo.
// No se inventa el código del documento CCF.
const CODIGO_DOCUMENTO_CCF =
  process.env.TIPO_DOCUMENTO_CCF_CODIGO || null;

// Cantidad de dígitos que tendrá la parte numérica del documento.
const DIGITOS_CORRELATIVO =
  Number(process.env.DIGITOS_CORRELATIVO) || 8;

// Error controlado para devolver mensajes claros al Controller.
class ErrorVenta extends Error {
  constructor(mensaje, estado = 400) {
    super(mensaje);
    this.name = 'ErrorVenta';
    this.estado = estado;
  }
}

// Convierte un importe decimal a una cantidad entera de centavos.
// Evita realizar operaciones monetarias directamente con decimales de JS.
const convertirACentavos = (valor) => {
  const texto = String(valor);

  if (!/^\d+(\.\d{1,2})?$/.test(texto)) {
    throw new ErrorVenta('El importe contiene un formato inválido.');
  }

  const [entero, decimal = ''] = texto.split('.');
  return BigInt(entero) * 100n +
    BigInt(decimal.padEnd(2, '0'));
};

// Convierte una cantidad decimal a milésimas.
const convertirAMilesimas = (valor) => {
  const texto = String(valor);

  if (!/^\d+(\.\d{1,3})?$/.test(texto)) {
    throw new ErrorVenta('La cantidad contiene un formato inválido.');
  }

  const [entero, decimal = ''] = texto.split('.');
  return BigInt(entero) * 1000n +
    BigInt(decimal.padEnd(3, '0'));
};

// Redondea una división positiva al entero más cercano.
// En caso de empate, redondea hacia arriba.
const dividirRedondeando = (numerador, denominador) => {
  return (numerador + denominador / 2n) / denominador;
};

// Convierte centavos a texto con dos decimales.
const centavosATexto = (centavos) => {
  const entero = centavos / 100n;
  const decimal = (centavos % 100n).toString().padStart(2, '0');

  return `${entero}.${decimal}`;
};

// Convierte milésimas a texto con tres decimales.
const milesimasATexto = (cantidad) => {
  const entero = cantidad / 1000n;
  const decimal = (cantidad % 1000n).toString().padStart(3, '0');

  return `${entero}.${decimal}`;
};

// Comprueba que un identificador sea un entero positivo.
const esIdValido = (valor) => {
  return (
    (typeof valor === 'number' || typeof valor === 'string') &&
    /^\d+$/.test(String(valor)) &&
    Number.isSafeInteger(Number(valor)) &&
    Number(valor) > 0
  );
};

// Obtiene una fila de inventario bloqueándola durante la transacción.
// UPDLOCK evita que otra venta modifique simultáneamente esa existencia.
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

// Descuenta una cantidad de inventario y registra su movimiento.
const descontarInventario = async ({
  sucursalId,
  itemId,
  cantidad,
  usuarioId,
  referencia,
  transaction
}) => {
  // Se bloquea la existencia para evitar descuentos concurrentes.
  const inventario = await obtenerInventarioBloqueado(
    sucursalId,
    itemId,
    transaction
  );

  if (!inventario) {
    throw new ErrorVenta(
      `No existe inventario para el artículo ${itemId} en esta sucursal.`
    );
  }

  const stockActual = convertirAMilesimas(inventario.stock_actual);
  const cantidadDescontar = cantidad;

  // No se permite que el inventario quede negativo.
  if (stockActual < cantidadDescontar) {
    throw new ErrorVenta(
      `Existencias insuficientes para el artículo ${itemId}.`
    );
  }

  const nuevoStock = stockActual - cantidadDescontar;

  await InventarioSucursal.update(
    {
      stock_actual: milesimasATexto(nuevoStock)
    },
    {
      where: {
        sucursal_id: sucursalId,
        item_id: itemId
      },
      transaction
    }
  );

  // Se obtiene el costo promedio del artículo para registrar el Kardex.
  const item = await ItemInventario.findByPk(itemId, {
    transaction
  });

  if (!item) {
    throw new ErrorVenta(
      `No se encontró el artículo de inventario ${itemId}.`
    );
  }

  await MovimientoInventario.create(
    {
      sucursal_id: sucursalId,
      item_id: itemId,
      tipo: 'VENTA',
      cantidad: milesimasATexto(cantidadDescontar),
      costo_unitario: item.costo_promedio,
      referencia,
      usuario_id: usuarioId
    },
    { transaction }
  );
};

// Calcula los artículos que deben descontarse según los productos vendidos.
const calcularConsumoInventario = async (
  detalles,
  transaction
) => {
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

    const cantidadVendida = convertirAMilesimas(detalle.cantidad);

    // Los productos de reventa descuentan directamente su artículo asociado.
    if (producto.tipo === 'REVENTA') {
      if (!producto.item_id) {
        throw new ErrorVenta(
          `El producto ${producto.nombre} no tiene un artículo de inventario asociado.`
        );
      }

      consumo.set(
        producto.item_id,
        (consumo.get(producto.item_id) || 0n) + cantidadVendida
      );

      continue;
    }

    // Los productos elaborados necesitan una receta.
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
      const cantidadReceta = convertirAMilesimas(
        ingrediente.cantidad
      );

      // Multiplica la cantidad de la receta por las unidades vendidas.
      // El resultado se redondea a tres decimales para inventario.
      const cantidadExacta =
        cantidadVendida * cantidadReceta;

      const cantidadNecesaria = dividirRedondeando(
        cantidadExacta,
        1000n
      );

      consumo.set(
        ingrediente.item_id,
        (consumo.get(ingrediente.item_id) || 0n) +
          cantidadNecesaria
      );
    }
  }

  return consumo;
};

// Registra una venta completa dentro de una única transacción.
const registrarVenta = async (datos, usuarioId) => {
  if (!datos || typeof datos !== 'object' || Array.isArray(datos)) {
    throw new ErrorVenta('Los datos de la venta no tienen un formato válido.');
  }

  if (!esIdValido(usuarioId)) {
    throw new ErrorVenta(
      'Se necesita un usuario válido para registrar la venta.',
      401
    );
  }

  return sequelize.transaction(async (transaction) => {
    // 1. Verificar que el usuario exista y esté activo.
    const usuario = await Usuario.findByPk(usuarioId, { transaction });
    if (!usuario || !usuario.activo) {
      throw new ErrorVenta('El usuario no existe o está inactivo.', 403);
    }

    const empleado = await Empleado.findByPk(usuario.empleado_id, { transaction });
    if (!empleado || !empleado.activo) {
      throw new ErrorVenta('El empleado asociado al usuario no existe o está inactivo.', 403);
    }

    // 2. Verificar que el turno exista y permanezca abierto.
    const turno = await TurnoCaja.findByPk(datos.turno_id, {
      transaction
    });

    if (!turno || turno.estado !== 'ABIERTO') {
      throw new ErrorVenta('El turno de caja no existe o está cerrado.');
    }

    // 2. Verificar que la caja esté activa.
    const caja = await Caja.findByPk(turno.caja_id, {
      transaction
    });

    if (!caja || !caja.activa) {
      throw new ErrorVenta('La caja del turno no está activa.');
    }

    const sucursalId = caja.sucursal_id;
    if (Number(empleado.sucursal_id) !== Number(sucursalId)) {
      throw new ErrorVenta('El usuario no pertenece a la sucursal de la caja.', 403);
    }

    // 3. Comprobar el tipo de documento solicitado.
    const tipoDocumento = await TipoDocumento.findByPk(
      datos.tipo_documento_id,
      { transaction }
    );

    if (!tipoDocumento) {
      throw new ErrorVenta('El tipo de documento no existe.');
    }

    // 4. Determinar si el documento es un CCF mediante configuración.
    const esCCF = Boolean(
      CODIGO_DOCUMENTO_CCF &&
      tipoDocumento.codigo === CODIGO_DOCUMENTO_CCF
    );

    let clienteId = datos.cliente_id || null;

    if (esCCF) {
      if (!clienteId) {
        throw new ErrorVenta(
          'El CCF requiere un cliente registrado.'
        );
      }

      const cliente = await Cliente.findByPk(clienteId, {
        transaction
      });

      if (!cliente || !cliente.nit || !cliente.nrc) {
        throw new ErrorVenta(
          'El cliente del CCF debe tener NIT y NRC registrados.'
        );
      }
    } else if (clienteId) {
      const cliente = await Cliente.findByPk(clienteId, {
        transaction
      });

      if (!cliente) {
        throw new ErrorVenta('El cliente indicado no existe.');
      }
    }

    // 5. Obtener el correlativo de la sucursal y documento.
    // El bloqueo se mantiene hasta finalizar la transacción.
    const correlativos = await sequelize.query(
      `SELECT TOP 1 *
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

    if (correlativos.length === 0) {
      throw new ErrorVenta('No existe un correlativo activo para esta sucursal y documento.');
    }
    if (correlativos.length > 1) {
      // No se elige TOP 1 arbitrariamente: el equipo debe definir qué serie usar.
      throw new ErrorVenta('Hay varias series activas para este documento. Debe definirse la serie antes de vender.', 409);
    }
    const correlativo = correlativos[0];

    const siguienteNumero =
      BigInt(correlativo.ultimo_numero) + 1n;

    // El formato final del documento queda sujeto al acuerdo del equipo.
    const numeroDocumento =
      `${correlativo.serie}-${siguienteNumero
        .toString()
        .padStart(DIGITOS_CORRELATIVO, '0')}`;

    await Correlativo.update(
      {
        ultimo_numero: siguienteNumero.toString()
      },
      {
        where: { id: correlativo.id },
        transaction
      }
    );

    // 6. Obtener los precios oficiales desde la base de datos.
    // Nunca se utiliza un precio enviado por el frontend.
    let totalCentavos = 0n;
    const detallesCalculados = [];

    for (const detalle of datos.detalles) {
      const producto = await Producto.findByPk(
        detalle.producto_id,
        { transaction }
      );

      if (!producto || !producto.activo) {
        throw new ErrorVenta(
          `El producto ${detalle.producto_id} no existe o está inactivo.`
        );
      }

      const cantidad = convertirAMilesimas(detalle.cantidad);
      const precio = convertirACentavos(producto.precio_venta);

      // Multiplica precio por cantidad y redondea a centavos.
      const subtotalLinea = dividirRedondeando(
        precio * cantidad,
        1000n
      );

      if (subtotalLinea <= 0n) {
        throw new ErrorVenta(
          `El subtotal del producto ${producto.nombre} no es válido.`
        );
      }

      totalCentavos += subtotalLinea;

      detallesCalculados.push({
        producto_id: producto.id,
        cantidad: milesimasATexto(cantidad),
        precio_unitario: producto.precio_venta,
        subtotal: centavosATexto(subtotalLinea)
      });
    }

    if (totalCentavos <= 0n) {
      throw new ErrorVenta('El total de la venta debe ser positivo.');
    }

    // 7. Desglosar IVA cuando el tipo de documento lo aplica.
    let subtotalCentavos = totalCentavos;
    let ivaCentavos = 0n;

    if (tipoDocumento.aplica_iva) {
      // El precio del menú ya incluye IVA del 13%.
      subtotalCentavos = dividirRedondeando(
        totalCentavos * 100n,
        113n
      );

      ivaCentavos = totalCentavos - subtotalCentavos;
    }

    // 8. Comprobar que los pagos coincidan con el total.
    let totalPagosCentavos = 0n;
    const pagosCalculados = [];

    for (const pago of datos.pagos) {
      const metodoPago = await MetodoPago.findByPk(
        pago.metodo_pago_id,
        { transaction }
      );

      if (!metodoPago || !metodoPago.activo) {
        throw new ErrorVenta(
          `El método de pago ${pago.metodo_pago_id} no existe o está inactivo.`
        );
      }

      if (
        metodoPago.requiere_referencia &&
        (!pago.referencia || !String(pago.referencia).trim())
      ) {
        throw new ErrorVenta(
          `El método de pago ${metodoPago.nombre} requiere una referencia.`
        );
      }

      const monto = convertirACentavos(pago.monto);

      if (monto <= 0n) {
        throw new ErrorVenta('El monto de un pago no es válido.');
      }

      totalPagosCentavos += monto;

      pagosCalculados.push({
        metodo_pago_id: metodoPago.id,
        monto: centavosATexto(monto),
        referencia: pago.referencia || null
      });
    }

    if (totalPagosCentavos !== totalCentavos) {
      throw new ErrorVenta(
        'La suma de los pagos debe coincidir exactamente con el total de la venta.'
      );
    }

    // 9. Crear el encabezado de la venta.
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

    // 10. Registrar los detalles de la venta.
    for (const detalle of detallesCalculados) {
      await VentaDetalle.create(
        {
          venta_id: venta.id,
          ...detalle
        },
        { transaction }
      );
    }

    // 11. Registrar los pagos.
    for (const pago of pagosCalculados) {
      await VentaPago.create(
        {
          venta_id: venta.id,
          ...pago
        },
        { transaction }
      );
    }

    // 12. Calcular el consumo de inventario.
    const consumo = await calcularConsumoInventario(
      detallesCalculados,
      transaction
    );

    // 13. Descontar existencias y registrar el Kardex.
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

    // 14. Devolver el resultado de la operación.
    return {
      mensaje: 'Venta registrada correctamente.',
      venta: {
        id: venta.id,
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

// Exportar las funciones que utilizará el Controller.
module.exports = {
  registrarVenta,
  ErrorVenta
};
