// Sesión compartida por todos los módulos.
// Usa la misma clave que Ventas y Caja ("osv4-sesion"): un solo inicio de sesión sirve para todo el sistema.
const CLAVE = 'osv4-sesion';
const EVENTO = 'sesion-cambio';
const BASE_URL = import.meta.env.VITE_API_URL ?? '/api';

let tokenHidratado = null;
let promesaHidratacion = null;

export function obtenerSesion() {
  try {
    const datos = JSON.parse(sessionStorage.getItem(CLAVE));
    if (!datos || !datos.token || !datos.usuario) return null;
    return datos;
  } catch {
    return null;
  }
}

export function guardarSesion({ token, usuario }) {
  sessionStorage.removeItem(CLAVE);
  tokenHidratado = null;
  promesaHidratacion = null;
  sessionStorage.setItem(CLAVE, JSON.stringify({ token, usuario }));
  window.dispatchEvent(new Event(EVENTO));
}

export function cerrarSesion() {
  tokenHidratado = null;
  promesaHidratacion = null;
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

// Revalida el token activo contra /api/auth/me al recargar la página para reflejar el rol real.
export function hidratarSesion() {
  const actual = obtenerSesion();
  if (!actual?.token) return Promise.resolve(null);
  if (tokenHidratado === actual.token) return Promise.resolve(actual);
  if (promesaHidratacion) return promesaHidratacion;

  const tokenInicial = actual.token;
  promesaHidratacion = fetch(`${BASE_URL}/auth/me`, {
    headers: { Authorization: `Bearer ${tokenInicial}` },
  })
    .then(async (respuesta) => {
      if (obtenerSesion()?.token !== tokenInicial) return obtenerSesion();
      if (respuesta.status === 401) {
        cerrarSesion();
        return null;
      }
      if (!respuesta.ok) return obtenerSesion();
      const datos = await respuesta.json().catch(() => null);
      const u = datos?.usuario;
      if (!u) return obtenerSesion();

      const usuarioNormalizado = {
        id: u.id,
        username: u.username,
        rol: u.Rol?.nombre ?? u.rol,
        rol_id: u.rol_id,
        nombres: u.Empleado?.nombres ?? u.nombres ?? '',
        apellidos: u.Empleado?.apellidos ?? u.apellidos ?? '',
        sucursal_id: u.Empleado?.sucursal_id ?? u.sucursal_id ?? null,
      };
      const vigente = obtenerSesion();
      if (!vigente || vigente.token !== tokenInicial) return vigente;

      tokenHidratado = tokenInicial;
      if (JSON.stringify(vigente.usuario) !== JSON.stringify(usuarioNormalizado)) {
        sessionStorage.setItem(CLAVE, JSON.stringify({ token: tokenInicial, usuario: usuarioNormalizado }));
        window.dispatchEvent(new Event(EVENTO));
      }
      return { token: tokenInicial, usuario: usuarioNormalizado };
    })
    .catch(() => obtenerSesion())
    .finally(() => {
      promesaHidratacion = null;
    });

  return promesaHidratacion;
}
