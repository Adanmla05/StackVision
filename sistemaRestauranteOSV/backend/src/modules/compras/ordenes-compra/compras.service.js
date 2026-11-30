'use strict';

const { QueryTypes } = require('sequelize');
const sequelize = require('../../../config/database');

const crearError = (mensaje, estado = 400) => {
  const error = new Error(mensaje);
  error.estado = estado;
  return error;
};

// Catálogos activos para poblar el formulario de nueva compra en el Frontend
const obtenerCatalogosCompra = async () => {
  const [proveedores, sucursales, items, tiposDocumento, metodosPago] = await Promise.all([
    sequelize.query(
      `SELECT id, nombre, nit, nrc, dias_credito FROM [proveedores] ORDER BY nombre ASC;`,
      { type: QueryTypes.SELECT }
    ),
    sequelize.query(
      `SELECT id, nombre, direccion FROM [sucursales] WHERE activa = 1 ORDER BY nombre ASC;`,
      { type: QueryTypes.SELECT }
    ),
    sequelize.query(
      `
      SELECT i.id, i.nombre, i.costo_promedio, u.nombre AS unidad_medida, u.abreviatura
      FROM [items_inventario] i
      INNER JOIN [unidades_medida] u ON u.id = i.unidad_id
      WHERE i.activo = 1
      ORDER BY i.nombre ASC;
      `,
      { type: QueryTypes.SELECT }
    ),
    sequelize.query(
      `SELECT id, nombre, codigo, aplica_iva FROM [tipos_documento] ORDER BY id ASC;`,
      { type: QueryTypes.SELECT }
    ),
    sequelize.query(
      `SELECT id, nombre, requiere_referencia FROM [metodos_pago] WHERE activo = 1 ORDER BY id ASC;`,
      { type: QueryTypes.SELECT }
    )
  ]);

  return {
    proveedores,
    sucursales,
    items,
    tipos_documento: tiposDocumento,
    metodos_pago: metodosPago
  };
};

// Listar compras con filtros opcionales
const listarCompras = async (filtros = {}) => {
  const { sucursal_id, proveedor_id, condicion, tipo, desde, hasta } = filtros;
  const condiciones = [];
  const replacements = {};

  if (sucursal_id) {
    condiciones.push('c.sucursal_id = :sucursal_id');
    replacements.sucursal_id = Number(sucursal_id);
  }
  if (proveedor_id) {
    condiciones.push('c.proveedor_id = :proveedor_id');
    replacements.proveedor_id = Number(proveedor_id);
  }
  if (condicion) {
    condiciones.push('c.condicion = :condicion');
    replacements.condicion = String(condicion).toUpperCase().trim();
  }
  if (tipo) {
    condiciones.push('c.tipo = :tipo');
    replacements.tipo = String(tipo).toUpperCase().trim();
  }
  if (desde) {
    condiciones.push('c.fecha >= :desde');
    replacements.desde = desde;
  }
  if (hasta) {
    condiciones.push('c.fecha <= :hasta');
    replacements.hasta = hasta;
  }

  const whereClause = condiciones.length > 0 ? `WHERE ${condiciones.join(' AND ')}` : '';

  return sequelize.query(
    `
    SELECT
      c.id,
      c.numero_factura,
      CONVERT(VARCHAR(10), c.fecha, 23) AS fecha,
      c.subtotal,
      c.iva,
      c.total,
      c.condicion,
      c.tipo,
      p.id AS proveedor_id,
      p.nombre AS proveedor_nombre,
      s.id AS sucursal_id,
      s.nombre AS sucursal_nombre,
      cxp.id AS cuenta_por_pagar_id,
      cxp.saldo AS saldo_pendiente,
      cxp.estado AS estado_pago
    FROM [compras] c
    INNER JOIN [proveedores] p ON p.id = c.proveedor_id
    INNER JOIN [sucursales] s ON s.id = c.sucursal_id
    LEFT JOIN [cuentas_por_pagar] cxp ON cxp.compra_id = c.id
    ${whereClause}
    ORDER BY c.fecha DESC, c.id DESC;
    `,
    {
      replacements,
      type: QueryTypes.SELECT
    }
  );
};

// Obtener detalle completo de una compra por ID
const obtenerCompraPorId = async (id) => {
  const [compra] = await sequelize.query(
    `
    SELECT
      c.id,
      c.numero_factura,
      CONVERT(VARCHAR(10), c.fecha, 23) AS fecha,
      c.subtotal,
      c.iva,
      c.total,
      c.condicion,
      c.tipo,
      c.proveedor_id,
      p.nombre AS proveedor_nombre,
      p.nit AS proveedor_nit,
      p.nrc AS proveedor_nrc,
      c.sucursal_id,
      s.nombre AS sucursal_nombre
    FROM [compras] c
    INNER JOIN [proveedores] p ON p.id = c.proveedor_id
    INNER JOIN [sucursales] s ON s.id = c.sucursal_id
    WHERE c.id = :id;
    `,
    {
      replacements: { id },
      type: QueryTypes.SELECT
    }
  );

  if (!compra) {
    throw crearError('Compra no encontrada.', 404);
  }

  const detalle = await sequelize.query(
    `
    SELECT
      cd.id,
      cd.item_id,
      i.nombre AS item_nombre,
      u.abreviatura AS unidad_medida,
      cd.cantidad,
      cd.costo_unitario,
      cd.subtotal
    FROM [compra_detalle] cd
    INNER JOIN [items_inventario] i ON i.id = cd.item_id
    INNER JOIN [unidades_medida] u ON u.id = i.unidad_id
    WHERE cd.compra_id = :id
    ORDER BY cd.id ASC;
    `,
    {
      replacements: { id },
      type: QueryTypes.SELECT
    }
  );

  const [cuentaPorPagar] = await sequelize.query(
    `
    SELECT
      id,
      monto_original,
      saldo,
      CONVERT(VARCHAR(10), fecha_vencimiento, 23) AS fecha_vencimiento,
      estado
    FROM [cuentas_por_pagar]
    WHERE compra_id = :id;
    `,
    {
      replacements: { id },
      type: QueryTypes.SELECT
    }
  );

  return {
    ...compra,
    detalle,
    cuenta_por_pagar: cuentaPorPagar || null
  };
};

// Registrar compra transaccional (afecta compras, compra_detalle, inventario_sucursal, items_inventario, movimientos_inventario y cuentas_por_pagar)
const registrarCompra = async (datos, usuarioId) => {
  const {
    proveedor_id,
    sucursal_id,
    numero_factura,
    fecha,
    condicion,
    tipo,
    aplica_iva = true,
    items
  } = datos;

  const condicionNorm = String(condicion).toUpperCase().trim();
  const tipoNorm = String(tipo).toUpperCase().trim();
  const facturaLimpia = numero_factura.trim();

  const transaction = await sequelize.transaction();

  try {
    // 1. Verificar proveedor
    const [proveedor] = await sequelize.query(
      `SELECT id, dias_credito FROM [proveedores] WHERE id = :proveedor_id;`,
      {
        replacements: { proveedor_id: Number(proveedor_id) },
        type: QueryTypes.SELECT,
        transaction
      }
    );
    if (!proveedor) {
      throw crearError('El proveedor seleccionado no existe.', 404);
    }

    // 2. Verificar sucursal activa
    const [sucursal] = await sequelize.query(
      `SELECT id, activa FROM [sucursales] WHERE id = :sucursal_id;`,
      {
        replacements: { sucursal_id: Number(sucursal_id) },
        type: QueryTypes.SELECT,
        transaction
      }
    );
    if (!sucursal || !sucursal.activa) {
      throw crearError('La sucursal seleccionada no existe o está inactiva.', 400);
    }

    // 3. Calcular subtotales por línea y totales generales
    let subtotalGeneral = 0;
    const lineasProcesadas = items.map((linea) => {
      const cantidad = Number(Number(linea.cantidad).toFixed(3));
      const costoUnitario = Number(Number(linea.costo_unitario).toFixed(4));
      const subtotalLinea = Number((cantidad * costoUnitario).toFixed(2));
      subtotalGeneral += subtotalLinea;

      return {
        item_id: Number(linea.item_id),
        cantidad,
        costo_unitario: costoUnitario,
        subtotal: subtotalLinea
      };
    });

    subtotalGeneral = Number(subtotalGeneral.toFixed(2));
    const ivaCalculado = aplica_iva ? Number((subtotalGeneral * 0.13).toFixed(2)) : 0;
    const totalGeneral = Number((subtotalGeneral + ivaCalculado).toFixed(2));

    // 4. Insertar encabezado en [compras]
    const [compraCreada] = await sequelize.query(
      `
      INSERT INTO [compras] (
        proveedor_id, sucursal_id, numero_factura, fecha, subtotal, iva, total, condicion, tipo
      )
      OUTPUT INSERTED.*
      VALUES (
        :proveedor_id, :sucursal_id, :numero_factura, :fecha, :subtotal, :iva, :total, :condicion, :tipo
      );
      `,
      {
        replacements: {
          proveedor_id: Number(proveedor_id),
          sucursal_id: Number(sucursal_id),
          numero_factura: facturaLimpia,
          fecha,
          subtotal: subtotalGeneral,
          iva: ivaCalculado,
          total: totalGeneral,
          condicion: condicionNorm,
          tipo: tipoNorm
        },
        type: QueryTypes.SELECT,
        transaction
      }
    );

    const compraId = compraCreada.id;

    // 5. Procesar cada línea: detalle, costo promedio, stock en sucursal y kardex
    for (const linea of lineasProcesadas) {
      const [itemInv] = await sequelize.query(
        `SELECT id, costo_promedio, activo FROM [items_inventario] WHERE id = :item_id;`,
        {
          replacements: { item_id: linea.item_id },
          type: QueryTypes.SELECT,
          transaction
        }
      );

      if (!itemInv || !itemInv.activo) {
        throw crearError(`El ítem de inventario con ID ${linea.item_id} no existe o está inactivo.`, 400);
      }

      // 5a. Insertar en [compra_detalle]
      await sequelize.query(
        `
        INSERT INTO [compra_detalle] (compra_id, item_id, cantidad, costo_unitario, subtotal)
        VALUES (:compra_id, :item_id, :cantidad, :costo_unitario, :subtotal);
        `,
        {
          replacements: {
            compra_id: compraId,
            item_id: linea.item_id,
            cantidad: linea.cantidad,
            costo_unitario: linea.costo_unitario,
            subtotal: linea.subtotal
          },
          type: QueryTypes.INSERT,
          transaction
        }
      );

      // 5b. Calcular y actualizar costo promedio ponderado en [items_inventario]
      const [stockGlobal] = await sequelize.query(
        `SELECT ISNULL(SUM(stock_actual), 0) AS stock_total FROM [inventario_sucursal] WHERE item_id = :item_id;`,
        {
          replacements: { item_id: linea.item_id },
          type: QueryTypes.SELECT,
          transaction
        }
      );

      const stockAnterior = Number(stockGlobal.stock_total || 0);
      const costoAnterior = Number(itemInv.costo_promedio || 0);
      const nuevoStockTotal = stockAnterior + linea.cantidad;

      const nuevoCostoPromedio = nuevoStockTotal > 0
        ? Number((((stockAnterior * costoAnterior) + (linea.cantidad * linea.costo_unitario)) / nuevoStockTotal).toFixed(4))
        : linea.costo_unitario;

      await sequelize.query(
        `UPDATE [items_inventario] SET costo_promedio = :nuevo_costo WHERE id = :item_id;`,
        {
          replacements: {
            nuevo_costo: nuevoCostoPromedio,
            item_id: linea.item_id
          },
          type: QueryTypes.UPDATE,
          transaction
        }
      );

      // 5c. Actualizar o crear stock en [inventario_sucursal]
      const [invSucursal] = await sequelize.query(
        `SELECT stock_actual FROM [inventario_sucursal] WHERE sucursal_id = :sucursal_id AND item_id = :item_id;`,
        {
          replacements: {
            sucursal_id: Number(sucursal_id),
            item_id: linea.item_id
          },
          type: QueryTypes.SELECT,
          transaction
        }
      );

      if (invSucursal) {
        await sequelize.query(
          `
          UPDATE [inventario_sucursal]
          SET stock_actual = stock_actual + :cantidad
          WHERE sucursal_id = :sucursal_id AND item_id = :item_id;
          `,
          {
            replacements: {
              cantidad: linea.cantidad,
              sucursal_id: Number(sucursal_id),
              item_id: linea.item_id
            },
            type: QueryTypes.UPDATE,
            transaction
          }
        );
      } else {
        await sequelize.query(
          `
          INSERT INTO [inventario_sucursal] (sucursal_id, item_id, stock_actual, stock_minimo)
          VALUES (:sucursal_id, :item_id, :cantidad, 0);
          `,
          {
            replacements: {
              sucursal_id: Number(sucursal_id),
              item_id: linea.item_id,
              cantidad: linea.cantidad
            },
            type: QueryTypes.INSERT,
            transaction
          }
        );
      }

      // 5d. Registrar entrada en [movimientos_inventario]
      await sequelize.query(
        `
        INSERT INTO [movimientos_inventario] (
          sucursal_id, item_id, tipo, cantidad, costo_unitario, referencia, usuario_id
        )
        VALUES (
          :sucursal_id, :item_id, 'COMPRA', :cantidad, :costo_unitario, :referencia, :usuario_id
        );
        `,
        {
          replacements: {
            sucursal_id: Number(sucursal_id),
            item_id: linea.item_id,
            cantidad: linea.cantidad,
            costo_unitario: linea.costo_unitario,
            referencia: facturaLimpia,
            usuario_id: usuarioId
          },
          type: QueryTypes.INSERT,
          transaction
        }
      );
    }

    // 6. Si la compra es al CREDITO, generar cuenta por pagar automática
    let cuentaPorPagarCreada = null;
    if (condicionNorm === 'CREDITO') {
      const [cxp] = await sequelize.query(
        `
        INSERT INTO [cuentas_por_pagar] (
          compra_id, monto_original, saldo, fecha_vencimiento, estado
        )
        OUTPUT INSERTED.*
        VALUES (
          :compra_id,
          :monto_original,
          :saldo,
          DATEADD(DAY, :dias_credito, CAST(:fecha AS DATE)),
          'PENDIENTE'
        );
        `,
        {
          replacements: {
            compra_id: compraId,
            monto_original: totalGeneral,
            saldo: totalGeneral,
            dias_credito: Number(proveedor.dias_credito || 0),
            fecha
          },
          type: QueryTypes.SELECT,
          transaction
        }
      );
      cuentaPorPagarCreada = cxp;
    }

    await transaction.commit();

    return {
      compra: compraCreada,
      items_registrados: lineasProcesadas.length,
      cuenta_por_pagar: cuentaPorPagarCreada
    };
  } catch (error) {
    await transaction.rollback();
    throw error;
  }
};

module.exports = {
  obtenerCatalogosCompra,
  listarCompras,
  obtenerCompraPorId,
  registrarCompra
};