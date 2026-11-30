import { request } from '../../../services/apiClient';

// No gestiona tokens, roles ni sesiones. Delega en el cliente general.
export async function consultarApi(ruta, opciones = {}) {
  const respuesta = await request(ruta, opciones);
  if (respuesta?.ok === false || respuesta?.success === false) {
    throw new Error(respuesta.error || respuesta.mensaje || respuesta.message || 'La API rechazó la operación.');
  }
  if (respuesta == null) {
    throw new Error('La API no devolvió datos JSON. Comprueba el servicio y la integración.');
  }
  return respuesta;
}

export const idRuta = id => encodeURIComponent(String(id));
