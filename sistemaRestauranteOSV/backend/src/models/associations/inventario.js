
'use strict';

module.exports = (models) => {
  const {
    Categoria,
    UnidadMedida,
    ItemInventario,
    Producto,
    Receta,
    RecetaDetalle,
    InventarioSucursal,
    MovimientoInventario,
    Sucursal,
    Usuario
  } = models;

  // Una categoría puede tener muchos ítems de inventario
  Categoria.hasMany(ItemInventario, { foreignKey: 'categoria_id' });
  ItemInventario.belongsTo(Categoria, { foreignKey: 'categoria_id' });

  // Una categoría puede tener muchos productos
  Categoria.hasMany(Producto, { foreignKey: 'categoria_id' });
  Producto.belongsTo(Categoria, { foreignKey: 'categoria_id' });

  // Una unidad de medida puede utilizarse en muchos ítems
  UnidadMedida.hasMany(ItemInventario, { foreignKey: 'unidad_id' });
  ItemInventario.belongsTo(UnidadMedida, { foreignKey: 'unidad_id' });

  // Un ítem puede estar asociado a un producto
  ItemInventario.hasOne(Producto, { foreignKey: 'item_id' });
  Producto.belongsTo(ItemInventario, { foreignKey: 'item_id' });

  // Un producto puede tener una receta
  Producto.hasOne(Receta, { foreignKey: 'producto_id' });
  Receta.belongsTo(Producto, { foreignKey: 'producto_id' });

  // Una receta puede tener muchos detalles
  Receta.hasMany(RecetaDetalle, { foreignKey: 'receta_id' });
  RecetaDetalle.belongsTo(Receta, { foreignKey: 'receta_id' });

  // Un ítem puede aparecer en muchos detalles de recetas
  ItemInventario.hasMany(RecetaDetalle, { foreignKey: 'item_id' });
  RecetaDetalle.belongsTo(ItemInventario, { foreignKey: 'item_id' });

  // Una sucursal puede tener muchos registros de inventario
  Sucursal.hasMany(InventarioSucursal, { foreignKey: 'sucursal_id' });
  InventarioSucursal.belongsTo(Sucursal, { foreignKey: 'sucursal_id' });

  // Un ítem puede estar registrado en varias sucursales
  ItemInventario.hasMany(InventarioSucursal, { foreignKey: 'item_id' });
  InventarioSucursal.belongsTo(ItemInventario, { foreignKey: 'item_id' });

  // Una sucursal puede tener muchos movimientos de inventario
  Sucursal.hasMany(MovimientoInventario, { foreignKey: 'sucursal_id' });
  MovimientoInventario.belongsTo(Sucursal, { foreignKey: 'sucursal_id' });

  // Un ítem puede tener muchos movimientos de inventario
  ItemInventario.hasMany(MovimientoInventario, { foreignKey: 'item_id' });
  MovimientoInventario.belongsTo(ItemInventario, { foreignKey: 'item_id' });

  // Un usuario puede registrar muchos movimientos de inventario
  Usuario.hasMany(MovimientoInventario, { foreignKey: 'usuario_id' });
  MovimientoInventario.belongsTo(Usuario, { foreignKey: 'usuario_id' });
};
