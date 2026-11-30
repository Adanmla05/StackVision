
'use strict';

module.exports = (models) => {
  const {
    Cliente,
    Correlativo,
    TipoDocumento,
    Sucursal,
    MetodoPago,
    Caja,
    TurnoCaja,
    CierreCajaDetalle,
    MovimientoCaja,
    Usuario,
    Venta,
    VentaDetalle,
    VentaPago,
    Producto
  } = models;

  // Una sucursal puede tener muchas cajas
  Sucursal.hasMany(Caja, { foreignKey: 'sucursal_id' });
  Caja.belongsTo(Sucursal, { foreignKey: 'sucursal_id' });

  // Una sucursal puede tener muchos correlativos
  Sucursal.hasMany(Correlativo, { foreignKey: 'sucursal_id' });
  Correlativo.belongsTo(Sucursal, { foreignKey: 'sucursal_id' });

  // Un tipo de documento puede tener muchos correlativos
  TipoDocumento.hasMany(Correlativo, { foreignKey: 'tipo_documento_id' });
  Correlativo.belongsTo(TipoDocumento, { foreignKey: 'tipo_documento_id' });

  // Una caja puede tener muchos turnos
  Caja.hasMany(TurnoCaja, { foreignKey: 'caja_id' });
  TurnoCaja.belongsTo(Caja, { foreignKey: 'caja_id' });

  // Un usuario puede tener muchos turnos de caja
  Usuario.hasMany(TurnoCaja, { foreignKey: 'usuario_id' });
  TurnoCaja.belongsTo(Usuario, { foreignKey: 'usuario_id' });

  // Un turno de caja puede tener muchos cierres detallados
  TurnoCaja.hasMany(CierreCajaDetalle, { foreignKey: 'turno_id' });
  CierreCajaDetalle.belongsTo(TurnoCaja, { foreignKey: 'turno_id' });

  // Un método de pago puede aparecer en muchos detalles de cierre
  MetodoPago.hasMany(CierreCajaDetalle, { foreignKey: 'metodo_pago_id' });
  CierreCajaDetalle.belongsTo(MetodoPago, { foreignKey: 'metodo_pago_id' });

  // Un turno de caja puede tener muchos movimientos de caja
  TurnoCaja.hasMany(MovimientoCaja, { foreignKey: 'turno_id' });
  MovimientoCaja.belongsTo(TurnoCaja, { foreignKey: 'turno_id' });

  // Una sucursal puede registrar muchas ventas
  Sucursal.hasMany(Venta, { foreignKey: 'sucursal_id' });
  Venta.belongsTo(Sucursal, { foreignKey: 'sucursal_id' });

  // Un turno de caja puede registrar muchas ventas
  TurnoCaja.hasMany(Venta, { foreignKey: 'turno_id' });
  Venta.belongsTo(TurnoCaja, { foreignKey: 'turno_id' });

  // Un cliente puede tener muchas ventas
  Cliente.hasMany(Venta, { foreignKey: 'cliente_id' });
  Venta.belongsTo(Cliente, { foreignKey: 'cliente_id' });

  // Un tipo de documento puede utilizarse en muchas ventas
  TipoDocumento.hasMany(Venta, { foreignKey: 'tipo_documento_id' });
  Venta.belongsTo(TipoDocumento, { foreignKey: 'tipo_documento_id' });

  // Un correlativo puede utilizarse en muchas ventas
  Correlativo.hasMany(Venta, { foreignKey: 'correlativo_id' });
  Venta.belongsTo(Correlativo, { foreignKey: 'correlativo_id' });

  // Un usuario puede registrar muchas ventas
  Usuario.hasMany(Venta, { foreignKey: 'usuario_id' });
  Venta.belongsTo(Usuario, { foreignKey: 'usuario_id' });

  // Una venta puede tener muchos detalles
  Venta.hasMany(VentaDetalle, { foreignKey: 'venta_id' });
  VentaDetalle.belongsTo(Venta, { foreignKey: 'venta_id' });

  // Un producto puede aparecer en muchos detalles de venta
  Producto.hasMany(VentaDetalle, { foreignKey: 'producto_id' });
  VentaDetalle.belongsTo(Producto, { foreignKey: 'producto_id' });

  // Una venta puede tener uno o varios pagos
  Venta.hasMany(VentaPago, { foreignKey: 'venta_id' });
  VentaPago.belongsTo(Venta, { foreignKey: 'venta_id' });

  // Un método de pago puede utilizarse en muchos pagos de venta
  MetodoPago.hasMany(VentaPago, { foreignKey: 'metodo_pago_id' });
  VentaPago.belongsTo(MetodoPago, { foreignKey: 'metodo_pago_id' });
};
