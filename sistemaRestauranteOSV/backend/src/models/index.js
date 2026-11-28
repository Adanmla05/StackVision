
'use strict';

const models = {
  // Modelos comunes
  MetodoPago: require('./comunes/metodo-pago.model'),
  Sucursal: require('./comunes/sucursal.model'),
  TipoDocumento: require('./comunes/tipo-documento.model'),

  // Compras
  Compra: require('./compras/compra.model'),
  CompraDetalle: require('./compras/compra-detalle.model'),
  CuentaPorPagar: require('./compras/cuenta-por-pagar.model'),
  PagoProveedor: require('./compras/pago-proveedor.model'),
  Proveedor: require('./compras/proveedor.model'),

  // Inventario
  Categoria: require('./inventario/categoria.model'),
  InventarioSucursal: require('./inventario/inventario-sucursal.model'),
  ItemInventario: require('./inventario/item-inventario.model'),
  MovimientoInventario: require('./inventario/movimiento-inventario.model'),
  Producto: require('./inventario/producto.model'),
  Receta: require('./inventario/receta.model'),
  RecetaDetalle: require('./inventario/receta-detalle.model'),
  UnidadMedida: require('./inventario/unidad-medida.model'),

  // Recursos Humanos
  Empleado: require('./rrhh/empleado.model'),
  ParametroLegal: require('./rrhh/parametro-legal.model'),
  Planilla: require('./rrhh/planilla.model'),
  PlanillaDetalle: require('./rrhh/planilla-detalle.model'),
  Puesto: require('./rrhh/puesto.model'),
  Rol: require('./rrhh/rol.model'),
  TramoRenta: require('./rrhh/tramo-renta.model'),
  Usuario: require('./rrhh/usuario.model'),

  // Ventas
  Caja: require('./ventas/caja.model'),
  CierreCajaDetalle: require('./ventas/cierre-caja-detalle.model'),
  Cliente: require('./ventas/cliente.model'),
  Correlativo: require('./ventas/correlativo.model'),
  MovimientoCaja: require('./ventas/movimiento-caja.model'),
  TurnoCaja: require('./ventas/turno-caja.model'),
  Venta: require('./ventas/venta.model'),
  VentaDetalle: require('./ventas/venta-detalle.model'),
  VentaPago: require('./ventas/venta-pago.model')
};

// Registrar las asociaciones de todos los módulos
require('./associations')(models);

module.exports = models;
