import { consultarApi, idRuta } from './clienteCompras';

export const listarProveedores = (filtros = {}, signal) =>
  consultarApi('/proveedores', { params: filtros, signal });
export const obtenerProveedor = (id, signal) =>
  consultarApi(`/proveedores/${idRuta(id)}`, { signal });
export const crearProveedor = body =>
  consultarApi('/proveedores', { method: 'POST', body });
export const actualizarProveedor = (id, body) =>
  consultarApi(`/proveedores/${idRuta(id)}`, { method: 'PUT', body });
export const eliminarProveedor = id =>
  consultarApi(`/proveedores/${idRuta(id)}`, { method: 'DELETE' });

export const proveedoresService = {
  listar: listarProveedores,
  obtener: obtenerProveedor,
  crear: crearProveedor,
  actualizar: actualizarProveedor,
  eliminar: eliminarProveedor,
};
