// Color de la insignia según el tipo de puesto (los puestos vienen de la tabla puestos)
export const colorPuesto = (nombre = '') => {
  const texto = nombre.toLowerCase();
  if (texto.includes('gerente')) return 'mostaza';
  if (texto.includes('cajer')) return 'dorado';
  return 'menta';
};

export const COLOR_ESTADO = { BORRADOR: 'light', GENERADA: 'mostaza', PAGADA: 'menta-oscuro', ANULADA: 'secondary' };

export const MESES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio',
  'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

export const nombreCompleto = (empleado) => `${empleado.nombres} ${empleado.apellidos}`;

// "2026-11-16" → "16/11/2026" sin pasar por Date (evita que salga el día anterior por la zona horaria)
export const fechaCorta = (iso) => (iso ? iso.slice(0, 10).split('-').reverse().join('/') : '—');

// El período se deduce de las fechas: 01–15 = 1.ª quincena, 16–fin = 2.ª quincena, 01–fin = mes completo
export const nombrePeriodo = ({ fecha_inicio, fecha_fin }) => {
  const [anio, mes, dia] = fecha_inicio.slice(0, 10).split('-');
  const diaFin = Number((fecha_fin ?? fecha_inicio).slice(8, 10));
  const nombreMes = MESES[Number(mes) - 1].toLowerCase();
  if (dia === '01' && diaFin >= 28) return `Mes de ${nombreMes} ${anio}`;
  return `${dia === '01' ? '1.ª' : '2.ª'} quincena de ${nombreMes} ${anio}`;
};
