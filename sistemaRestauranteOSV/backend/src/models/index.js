
'use strict';

const models = {
  // Modelos comunes
  MetodoPago: require('./comunes/metodoPago.model'),
  Sucursal: require('./comunes/sucursal.model'),
  TipoDocumento: require('./comunes/tipoDocumento.model'),

  // Compras
  Compra: require('./compras/compra.model'),
  CompraDetalle: require('./compras/compraDetalle.model'),
  CuentaPorPagar: require('./compras/cuentaPorPagar.model'),
  PagoProveedor: require('./compras/pagoProveedor.model'),
  Proveedor: require('./compras/proveedor.model'),

  // Inventario
  Categoria: require('./inventario/categoria.model'),
  InventarioSucursal: require('./inventario/inventarioSucursal.model'),
  ItemInventario: require('./inventario/itemInventario.model'),
  MovimientoInventario: require('./inventario/movimientoInventario.model'),
  Producto: require('./inventario/producto.model'),
  Receta: require('./inventario/receta.model'),
  RecetaDetalle: require('./inventario/recetaDetalle.model'),
  UnidadMedida: require('./inventario/unidadMedida.model'),

  // Recursos Humanos
  Empleado: require('./rrhh/empleado.model'),
  ParametroLegal: require('./rrhh/parametroLegal.model'),
  Planilla: require('./rrhh/planilla.model'),
  PlanillaDetalle: require('./rrhh/planillaDetalle.model'),
  Puesto: require('./rrhh/puesto.model'),
  Rol: require('./rrhh/rol.model'),
  TramoRenta: require('./rrhh/tramoRenta.model'),
  Usuario: require('./rrhh/usuario.model'),

  // Ventas
  Caja: require('./ventas/caja.model'),
  CierreCajaDetalle: require('./ventas/cierreCajaDetalle.model'),
  Cliente: require('./ventas/cliente.model'),
  Correlativo: require('./ventas/correlativo.model'),
  MovimientoCaja: require('./ventas/movimientoCaja.model'),
  TurnoCaja: require('./ventas/turnoCaja.model'),
  Venta: require('./ventas/venta.model'),
  VentaDetalle: require('./ventas/ventaDetalle.model'),
  VentaPago: require('./ventas/ventaPago.model')
};

// Registrar las asociaciones de todos los módulos
require('./associations')(models);

module.exports = models;
