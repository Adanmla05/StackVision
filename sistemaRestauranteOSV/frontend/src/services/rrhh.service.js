import { request } from './apiClient';

// Una función por endpoint de /api/rrhh, con el mismo nombre del método del controller
export const listarCatalogos = () => request('/rrhh/catalogos');
export const listarParametros = () => request('/rrhh/parametros');

export const listarEmpleados = (filtros) => request('/rrhh/empleados', { params: filtros });
export const crearEmpleado = (datos) => request('/rrhh/empleados', { method: 'POST', body: datos });
export const actualizarEmpleado = (id, datos) => request(`/rrhh/empleados/${id}`, { method: 'PUT', body: datos });
export const eliminarEmpleado = (id) => request(`/rrhh/empleados/${id}`, { method: 'DELETE' });

export const generarPlanilla = (datos) => request('/rrhh/planillas/generar', { method: 'POST', body: datos });
export const listarPlanillas = (filtros) => request('/rrhh/planillas', { params: filtros });
export const obtenerPlanilla = (id) => request(`/rrhh/planillas/${id}`);
export const cambiarEstadoPlanilla = (id, estado) =>
  request(`/rrhh/planillas/${id}/estado`, { method: 'PATCH', body: { estado } });
