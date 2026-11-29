export const aNumero = (valor) => Number(valor ?? 0);
export const aCentavos = (valor) => Math.round(aNumero(valor) * 100);
export const sumarDinero = (valores) => valores.reduce((acc, v) => acc + aCentavos(v), 0) / 100;

const formatoDolar = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
export const dinero = (valor) => formatoDolar.format(aNumero(valor));
export const fechaHora = (iso) => (iso ? new Date(iso).toLocaleString('es-SV') : '—');
export const hoyISO = () => new Date().toLocaleDateString('en-CA');
