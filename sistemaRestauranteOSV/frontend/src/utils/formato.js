export const aNumero = (valor) => Number(valor ?? 0);
export const aCentavos = (valor) => Math.round(aNumero(valor) * 100);
export const sumarDinero = (valores) => valores.reduce((acc, v) => acc + aCentavos(v), 0) / 100;

const formatoDolar = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
export const dinero = (valor) => formatoDolar.format(aNumero(valor));
export const fechaHora = (iso) => (iso ? new Date(iso).toLocaleString('es-SV') : '—');
export const hoyISO = () =>
  new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/El_Salvador' }).format(new Date());
export const sumarDiasISO = (fechaISO, dias) => {
  const [anio, mes, dia] = fechaISO.split('-').map(Number);
  return new Date(Date.UTC(anio, mes - 1, dia + dias)).toISOString().slice(0, 10);
};
