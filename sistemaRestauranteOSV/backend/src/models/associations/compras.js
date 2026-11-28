
'use strict';

module.exports = (models) => {
  const {
    Proveedor,
    Compra,
    CompraDetalle,
    CuentaPorPagar,
    PagoProveedor,
    Sucursal,
    ItemInventario,
    MetodoPago
  } = models;

  // Un proveedor puede registrar muchas compras
  Proveedor.hasMany(Compra, { foreignKey: 'proveedor_id' });
  Compra.belongsTo(Proveedor, { foreignKey: 'proveedor_id' });

  // Una sucursal puede tener muchas compras
  Sucursal.hasMany(Compra, { foreignKey: 'sucursal_id' });
  Compra.belongsTo(Sucursal, { foreignKey: 'sucursal_id' });

  // Una compra puede tener muchos detalles
  Compra.hasMany(CompraDetalle, { foreignKey: 'compra_id' });
  CompraDetalle.belongsTo(Compra, { foreignKey: 'compra_id' });

  // Un ítem puede aparecer en muchos detalles de compra
  ItemInventario.hasMany(CompraDetalle, { foreignKey: 'item_id' });
  CompraDetalle.belongsTo(ItemInventario, { foreignKey: 'item_id' });

  // Una compra puede generar una cuenta por pagar
  Compra.hasOne(CuentaPorPagar, { foreignKey: 'compra_id' });
  CuentaPorPagar.belongsTo(Compra, { foreignKey: 'compra_id' });

  // Una cuenta por pagar puede tener muchos abonos
  CuentaPorPagar.hasMany(PagoProveedor, { foreignKey: 'cuenta_id' });
  PagoProveedor.belongsTo(CuentaPorPagar, { foreignKey: 'cuenta_id' });

  // Un método de pago puede utilizarse en muchos pagos a proveedores
  MetodoPago.hasMany(PagoProveedor, { foreignKey: 'metodo_pago_id' });
  PagoProveedor.belongsTo(MetodoPago, { foreignKey: 'metodo_pago_id' });
};
