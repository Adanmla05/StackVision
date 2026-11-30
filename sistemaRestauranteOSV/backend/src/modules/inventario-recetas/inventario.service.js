'use strict';

const db = require('../../config/database');
const { QueryTypes } = require('sequelize');
const { ItemInventario, Categoria, UnidadMedida, Producto, Receta, RecetaDetalle, InventarioSucursal, MovimientoInventario, Sucursal } = require('../../models');

class ErrorNegocio extends Error {
  constructor(message, estado = 400) { super(message); this.estado = estado; }
}
const id = (v, nombre = 'Identificador') => {
  if (!/^[1-9]\d*$/.test(String(v)) || !Number.isSafeInteger(Number(v))) throw new ErrorNegocio(`${nombre} inválido.`);
  return Number(v);
};
const decimal = (v, nombre, max = 3, admiteCero = false) => {
  if (v === null || v === undefined || !new RegExp(`^\\d+(\\.\\d{1,${max}})?$`).test(String(v))) throw new ErrorNegocio(`${nombre} inválido.`);
  const n = Number(v);
  if (!Number.isFinite(n) || (admiteCero ? n < 0 : n <= 0)) throw new ErrorNegocio(`${nombre} inválido.`);
  return n;
};
const enteroMil = v => Math.round(Number(v) * 1000);
const deMil = v => (v / 1000).toFixed(3);
const validarSucursal = async sucursalId => {
  const sucursal = await Sucursal.findByPk(id(sucursalId, 'Sucursal'));
  if (!sucursal || !sucursal.activa) throw new ErrorNegocio('Sucursal inexistente o inactiva.', 404);
  return sucursal;
};
const listarCatalogos = async () => ({
  categorias: await Categoria.findAll({ order: [['nombre', 'ASC']] }),
  unidades: await UnidadMedida.findAll({ order: [['nombre', 'ASC']] }),
  sucursales: await Sucursal.findAll({ where: { activa: true }, order: [['nombre', 'ASC']] })
});
const listarItems = async () => ItemInventario.findAll({ include: [Categoria, UnidadMedida], order: [['nombre', 'ASC']] });
const crearItem = async datos => {
  if (!datos || typeof datos.nombre !== 'string' || !datos.nombre.trim() || datos.nombre.length > 120) throw new ErrorNegocio('Nombre de insumo inválido.');
  if (!/\p{L}/u.test(datos.nombre.trim())) throw new ErrorNegocio('El nombre del insumo debe contener al menos una letra.');
  const [categoria, unidad] = await Promise.all([Categoria.findByPk(id(datos.categoria_id)), UnidadMedida.findByPk(id(datos.unidad_id))]);
  if (!categoria || !unidad) throw new ErrorNegocio('Categoría o unidad inexistente.');
  return ItemInventario.create({ nombre: datos.nombre.trim(), categoria_id: categoria.id, unidad_id: unidad.id, costo_promedio: decimal(datos.costo_promedio ?? 0, 'Costo', 4, true), activo: true });
};
const listarInventario = async sucursalId => {
  await validarSucursal(sucursalId);
  const registros = await InventarioSucursal.findAll({ where: { sucursal_id: id(sucursalId) }, include: [{ model: ItemInventario, include: [UnidadMedida, Categoria] }], order: [['item_id', 'ASC']] });
  return registros.map(r => ({ ...r.toJSON(), alerta: Number(r.stock_actual) <= Number(r.stock_minimo) }));
};
const listarAlertas = async sucursalId => (await listarInventario(sucursalId)).filter(r => r.alerta);
const ajustarInventario = async (sucursalId, itemId, datos, usuarioId) => {
  await validarSucursal(sucursalId);
  const item = await ItemInventario.findByPk(id(itemId, 'Insumo'));
  if (!item || !item.activo) throw new ErrorNegocio('Insumo inexistente o inactivo.', 404);
  const tipo = String(datos.tipo || '').toUpperCase();
  if (!['ENTRADA', 'SALIDA', 'AJUSTE', 'MERMA', 'DEVOLUCION'].includes(tipo)) throw new ErrorNegocio('Tipo permitido: ENTRADA, SALIDA, AJUSTE, MERMA o DEVOLUCION.');
  // Un AJUSTE fija el stock contado; contar cero existencias es válido.
  const cantidad = decimal(datos.cantidad, 'Cantidad', 3, tipo === 'AJUSTE');
  const minimo = datos.stock_minimo === undefined ? undefined : decimal(datos.stock_minimo, 'Stock mínimo', 3, true);
  const referencia = String(datos.referencia || 'AJUSTE MANUAL').trim();
  if (!referencia || referencia.length > 80) throw new ErrorNegocio('Referencia inválida.');
  return db.transaction(async transaction => {
    const rows = await db.query('SELECT stock_actual, stock_minimo FROM inventario_sucursal WITH (UPDLOCK, HOLDLOCK) WHERE sucursal_id = :sucursal AND item_id = :item', { replacements: { sucursal: Number(sucursalId), item: Number(itemId) }, type: QueryTypes.SELECT, transaction });
    const anterior = rows[0] ? enteroMil(rows[0].stock_actual) : 0;
    const nuevo = tipo === 'AJUSTE' ? enteroMil(cantidad) : anterior + (['ENTRADA', 'DEVOLUCION'].includes(tipo) ? 1 : -1) * enteroMil(cantidad);
    if (nuevo < 0) throw new ErrorNegocio('Stock insuficiente para esta salida.', 409);
    const nuevoMinimo = minimo === undefined ? (rows[0] ? Number(rows[0].stock_minimo) : 0) : minimo;
    if (rows.length) {
      await InventarioSucursal.update({ stock_actual: deMil(nuevo), stock_minimo: nuevoMinimo }, { where: { sucursal_id: Number(sucursalId), item_id: Number(itemId) }, transaction });
    } else {
      await InventarioSucursal.create({ sucursal_id: Number(sucursalId), item_id: Number(itemId), stock_actual: deMil(nuevo), stock_minimo: nuevoMinimo }, { transaction });
    }
    const diferencia = nuevo - anterior;
    if (diferencia !== 0) await MovimientoInventario.create({ sucursal_id: Number(sucursalId), item_id: Number(itemId), tipo: tipo === 'MERMA' ? 'MERMA' : tipo === 'DEVOLUCION' ? 'DEVOLUCION' : 'AJUSTE', cantidad: deMil(Math.abs(diferencia)), costo_unitario: item.costo_promedio, referencia, usuario_id: id(usuarioId, 'Usuario') }, { transaction });
    return { sucursal_id: Number(sucursalId), item_id: Number(itemId), stock_anterior: deMil(anterior), stock_actual: deMil(nuevo), stock_minimo: deMil(enteroMil(nuevoMinimo)), alerta: nuevo <= enteroMil(nuevoMinimo) };
  });
};
const fijarMinimo = async (sucursalId, itemId, valor) => {
  await validarSucursal(sucursalId);
  const minimo = decimal(valor, 'Stock mínimo', 3, true);
  const [actualizado] = await InventarioSucursal.update({ stock_minimo: minimo }, { where: { sucursal_id: id(sucursalId), item_id: id(itemId) } });
  if (!actualizado) throw new ErrorNegocio('Inventario de sucursal no registrado.', 404);
  return { sucursal_id: Number(sucursalId), item_id: Number(itemId), stock_minimo: minimo };
};
const movimientos = async (sucursalId, itemId) => {
  await validarSucursal(sucursalId);
  const where = { sucursal_id: id(sucursalId) };
  if (itemId !== undefined) where.item_id = id(itemId);
  return MovimientoInventario.findAll({ where, order: [['fecha', 'DESC'], ['id', 'DESC']], limit: 200 });
};
const listarProductos = async () => Producto.findAll({ include: [Categoria, { model: Receta, include: [{ model: RecetaDetalle, include: [ItemInventario] }] }], order: [['nombre', 'ASC']] });
const guardarProducto = async datos => {
  if (!datos || typeof datos.nombre !== 'string' || !datos.nombre.trim() || datos.nombre.length > 120) throw new ErrorNegocio('Nombre de producto inválido.');
  if (!/\p{L}/u.test(datos.nombre.trim())) throw new ErrorNegocio('El nombre del producto debe contener al menos una letra.');
  const tipo = String(datos.tipo || '').toUpperCase();
  if (!['ELABORADO', 'REVENTA'].includes(tipo)) throw new ErrorNegocio('Tipo de producto inválido.');
  const categoria = await Categoria.findByPk(id(datos.categoria_id));
  if (!categoria) throw new ErrorNegocio('Categoría inexistente.');
  const itemId = tipo === 'REVENTA' ? id(datos.item_id, 'Insumo de reventa') : null;
  if (itemId && !(await ItemInventario.findByPk(itemId))) throw new ErrorNegocio('Insumo de reventa inexistente.');
  if (tipo === 'ELABORADO' && (!Array.isArray(datos.ingredientes) || datos.ingredientes.length === 0)) throw new ErrorNegocio('El producto elaborado requiere ingredientes.');
  const ingredientes = tipo === 'ELABORADO' ? datos.ingredientes.map(i => ({ item_id: id(i.item_id), cantidad: decimal(i.cantidad, 'Cantidad de ingrediente') })) : [];
  if (new Set(ingredientes.map(i => i.item_id)).size !== ingredientes.length) throw new ErrorNegocio('Ingredientes duplicados.');
  return db.transaction(async transaction => {
    for (const ing of ingredientes) {
      const item = await ItemInventario.findByPk(ing.item_id, { transaction });
      if (!item || !item.activo) throw new ErrorNegocio(`Insumo ${ing.item_id} inexistente o inactivo.`);
    }
    const producto = await Producto.create({ nombre: datos.nombre.trim(), categoria_id: categoria.id, precio_venta: decimal(datos.precio_venta, 'Precio de venta', 2), tipo, item_id: itemId, activo: true }, { transaction });
    if (tipo === 'ELABORADO') {
      const receta = await Receta.create({ producto_id: producto.id, descripcion: String(datos.descripcion || '').slice(0, 250) || null }, { transaction });
      for (const ingrediente of ingredientes) await RecetaDetalle.create({ receta_id: receta.id, ...ingrediente }, { transaction });
    }
    return producto;
  });
  };
const reemplazarReceta = async (productoId, datos) => {
  const producto = await Producto.findByPk(id(productoId));
  if (!producto || producto.tipo !== 'ELABORADO') throw new ErrorNegocio('El producto no es elaborado.', 409);
  if (!Array.isArray(datos.ingredientes) || !datos.ingredientes.length) throw new ErrorNegocio('La receta requiere ingredientes.');
  const ingredientes = datos.ingredientes.map(i => ({ item_id: id(i.item_id), cantidad: decimal(i.cantidad, 'Cantidad') }));
  if (new Set(ingredientes.map(i => i.item_id)).size !== ingredientes.length) throw new ErrorNegocio('Ingredientes duplicados.');
  return db.transaction(async transaction => {
    for (const ing of ingredientes) {
      const item = await ItemInventario.findByPk(ing.item_id, { transaction });
      if (!item || !item.activo) throw new ErrorNegocio(`Insumo ${ing.item_id} inexistente o inactivo.`);
    }
    let receta = await Receta.findOne({ where: { producto_id: producto.id }, transaction });
    if (!receta) receta = await Receta.create({ producto_id: producto.id, descripcion: null }, { transaction });
    await RecetaDetalle.destroy({ where: { receta_id: receta.id }, transaction });
    await RecetaDetalle.bulkCreate(ingredientes.map(i => ({ receta_id: receta.id, ...i })), { transaction });
    if (datos.descripcion !== undefined) await receta.update({ descripcion: String(datos.descripcion).slice(0, 250) }, { transaction });
    return Receta.findByPk(receta.id, { include: [RecetaDetalle], transaction });
  });
};
const actualizarProducto = async (productoId, datos) => {
  if (!datos || typeof datos !== 'object' || Array.isArray(datos)) throw new ErrorNegocio('Datos inválidos.');
  const permitidos = ['nombre', 'precio_venta', 'categoria_id', 'activo'];
  const extra = Object.keys(datos).find(k => !permitidos.includes(k));
  if (extra) throw new ErrorNegocio(`La propiedad '${extra}' no se puede modificar.`);
  const producto = await Producto.findByPk(id(productoId));
  if (!producto) throw new ErrorNegocio('Producto inexistente.', 404);
  const cambios = {};
  if (datos.nombre !== undefined) {
    if (typeof datos.nombre !== 'string' || !datos.nombre.trim() || datos.nombre.length > 120) throw new ErrorNegocio('Nombre de producto inválido.');
    if (!/\p{L}/u.test(datos.nombre.trim())) throw new ErrorNegocio('El nombre del producto debe contener al menos una letra.');
    cambios.nombre = datos.nombre.trim();
  }
  if (datos.precio_venta !== undefined) cambios.precio_venta = decimal(datos.precio_venta, 'Precio de venta', 2);
  if (datos.categoria_id !== undefined) {
    if (!(await Categoria.findByPk(id(datos.categoria_id)))) throw new ErrorNegocio('Categoría inexistente.');
    cambios.categoria_id = Number(datos.categoria_id);
  }
  if (datos.activo !== undefined) {
    if (typeof datos.activo !== 'boolean') throw new ErrorNegocio('activo debe ser verdadero o falso.');
    if (datos.activo && producto.tipo === 'ELABORADO') {
      const receta = await Receta.findOne({ where: { producto_id: producto.id } });
      const lineas = receta ? await RecetaDetalle.count({ where: { receta_id: receta.id } }) : 0;
      if (!lineas) throw new ErrorNegocio('No se puede activar un producto elaborado sin receta.', 409);
    }
    cambios.activo = datos.activo;
  }
  if (!Object.keys(cambios).length) throw new ErrorNegocio('No hay cambios que aplicar.');
  return producto.update(cambios);
};
// Menú para el POS: productos activos con unidades vendibles en la sucursal (sin consultas por producto).
const menuSucursal = async sucursalId => {
  await validarSucursal(sucursalId);
  const [productos, recetas, detalles, stock] = await Promise.all([
    Producto.findAll({ where: { activo: true }, include: [Categoria], order: [['categoria_id', 'ASC'], ['nombre', 'ASC']] }),
    Receta.findAll(),
    RecetaDetalle.findAll(),
    InventarioSucursal.findAll({ where: { sucursal_id: id(sucursalId) } })
  ]);
  const existencias = new Map(stock.map(r => [Number(r.item_id), enteroMil(r.stock_actual)]));
  const recetaDe = new Map(recetas.map(r => [Number(r.producto_id), Number(r.id)]));
  const lineasDe = new Map();
  for (const d of detalles) lineasDe.set(Number(d.receta_id), [...(lineasDe.get(Number(d.receta_id)) || []), d]);
  return productos.map(p => {
    const requeridos = p.tipo === 'REVENTA'
      ? [{ item_id: p.item_id, cantidad: 1 }]
      : (lineasDe.get(recetaDe.get(Number(p.id))) || []);
    const posibles = requeridos.length
      ? Math.min(...requeridos.map(l => Math.floor((existencias.get(Number(l.item_id)) || 0) / enteroMil(l.cantidad))))
      : 0;
    return { ...p.toJSON(), unidades_posibles: posibles, disponible: posibles > 0 };
  });
};
const disponibilidad = async (productoId, sucursalId) => {
  await validarSucursal(sucursalId);
  const producto = await Producto.findByPk(id(productoId), { include: [{ model: Receta, include: [RecetaDetalle] }] });
  if (!producto || !producto.activo) throw new ErrorNegocio('Producto inexistente o inactivo.', 404);
  const receta = producto.tipo === 'ELABORADO' ? await Receta.findOne({ where: { producto_id: producto.id } }) : null;
  const ingredientes = producto.tipo === 'REVENTA' ? [{ item_id: producto.item_id, cantidad: 1 }] : receta ? await RecetaDetalle.findAll({ where: { receta_id: receta.id } }) : [];
  if (producto.tipo === 'ELABORADO' && !ingredientes.length) throw new ErrorNegocio('Producto sin receta configurada.', 409);
  const detalles = [];
  for (const ing of ingredientes) {
    const stock = await InventarioSucursal.findOne({ where: { sucursal_id: Number(sucursalId), item_id: ing.item_id } });
    const cantidad = Number(ing.cantidad);
    const disponible = Number(stock?.stock_actual || 0);
    detalles.push({ item_id: ing.item_id, requerido: cantidad, disponible, unidades_posibles: Math.floor((enteroMil(disponible) / enteroMil(cantidad))) });
  }
  return { producto_id: producto.id, sucursal_id: Number(sucursalId), unidades_posibles: detalles.length ? Math.min(...detalles.map(x => x.unidades_posibles)) : 0, ingredientes: detalles };
};
module.exports = { ErrorNegocio, listarCatalogos, listarItems, crearItem, listarInventario, listarAlertas, ajustarInventario, fijarMinimo, movimientos, listarProductos, guardarProducto, reemplazarReceta, actualizarProducto, menuSucursal, disponibilidad };
