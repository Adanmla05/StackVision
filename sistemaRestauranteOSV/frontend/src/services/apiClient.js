import { cerrarSesion, obtenerSesion } from './sesion';

const BASE_URL = import.meta.env.VITE_API_URL ?? '/api';

export class ApiError extends Error {
  constructor(mensaje, status) {
    super(mensaje);
    this.name = 'ApiError';
    this.status = status;
  }
}

export async function request(ruta, { method = 'GET', body, params } = {}) {
  let url = `${BASE_URL}${ruta}`;
  if (params) {
    const filtros = Object.entries(params).filter(
      ([, valor]) => valor !== undefined && valor !== null && valor !== ''
    );
    if (filtros.length > 0) url += `?${new URLSearchParams(filtros)}`;
  }

  const opciones = { method, headers: {} };
  const token = obtenerSesion()?.token;
  if (token) opciones.headers.Authorization = `Bearer ${token}`;
  if (body !== undefined) {
    opciones.headers['Content-Type'] = 'application/json';
    opciones.body = JSON.stringify(body);
  }

  let respuesta;
  try {
    respuesta = await fetch(url, opciones);
  } catch {
    throw new ApiError('No se pudo conectar con el servidor', 0);
  }

  const texto = await respuesta.text();
  let datos = null;
  try {
    datos = texto ? JSON.parse(texto) : null;
  } catch {
    datos = null;
  }

  if (respuesta.status === 401 && token) cerrarSesion(); // token vencido o inválido: vuelve al login
  if (!respuesta.ok) {
    throw new ApiError(datos?.error ?? datos?.mensaje ?? `Error ${respuesta.status}`, respuesta.status);
  }
  return datos;
}
