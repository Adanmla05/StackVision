const formatoUSD = new Intl.NumberFormat('es-SV', { style: 'currency', currency: 'USD' });
export function moneda(valor) {
  return valor == null || valor === '' || !Number.isFinite(Number(valor))
    ? '—' : formatoUSD.format(Number(valor));
}
export const fecha = valor => valor ? String(valor).slice(0, 10) : '—';
export const hoy = () => new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'America/El_Salvador',
}).format(new Date());
export function lista(valor) {
  if (!Array.isArray(valor)) throw new Error('La API no devolvió el listado esperado.');
  return valor;
}
export function registro(valor) {
  if (!valor || typeof valor !== 'object' || Array.isArray(valor) || valor.id == null) {
    throw new Error('La API no devolvió el registro esperado.');
  }
  return valor;
}
export function mensajeError(error) {
  if (error?.status === 401) return 'Sesión no disponible. La autenticación general debe proporcionar un token válido.';
  if (error?.status === 403) return 'No tienes permisos para realizar esta operación.';
  if (error?.status === 0) return 'No se pudo conectar con el servidor.';
  return error?.message || 'No se pudo completar la operación.';
}
