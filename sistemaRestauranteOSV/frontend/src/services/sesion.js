// Sesión compartida por todos los módulos.
// Usa la misma clave que Ventas y Caja ("osv4-sesion"): un solo inicio de sesión sirve para todo el sistema.
const CLAVE = 'osv4-sesion';
const EVENTO = 'sesion-cambio';

export function obtenerSesion() {
  try {
    return JSON.parse(sessionStorage.getItem(CLAVE)) ?? null;
  } catch {
    return null;
  }
}

export function guardarSesion({ token, usuario }) {
  sessionStorage.setItem(CLAVE, JSON.stringify({ token, usuario }));
  window.dispatchEvent(new Event(EVENTO));
}

export function cerrarSesion() {
  sessionStorage.removeItem(CLAVE);
  window.dispatchEvent(new Event(EVENTO));
}

export function escucharSesion(callback) {
  window.addEventListener(EVENTO, callback);
  window.addEventListener('sesion-vencida', callback); // evento que lanza Ventas al recibir 401
  return () => {
    window.removeEventListener(EVENTO, callback);
    window.removeEventListener('sesion-vencida', callback);
  };
}
