
const formatoUSD = new Intl.NumberFormat('es-SV', {
  style: 'currency',
  currency: 'USD',
});

// Formato monetario
export function moneda(valor) {
  return valor == null ||
    valor === '' ||
    !Number.isFinite(Number(valor))
    ? '—'
    : formatoUSD.format(Number(valor));
}

// Formato de fechas
export const fecha = valor =>
  valor ? String(valor).slice(0, 10) : '—';

// Fecha actual de El Salvador
export const hoy = () =>
  new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'America/El_Salvador',
  }).format(new Date());

// Sumar o restar días calendario a una fecha YYYY-MM-DD sin desfases por zona horaria
export const sumarDias = (fechaISO, dias) => {
  const [anio, mes, dia] = fechaISO.split('-').map(Number);
  return new Date(Date.UTC(anio, mes - 1, dia + dias))
    .toISOString()
    .slice(0, 10);
};

// Validar listados recibidos
export function lista(valor) {
  if (!Array.isArray(valor)) {
    throw new Error(
      'La API no devolvió el listado esperado.'
    );
  }

  return valor;
}

// Validar registros recibidos
export function registro(valor) {
  if (
    !valor ||
    typeof valor !== 'object' ||
    Array.isArray(valor) ||
    valor.id == null
  ) {
    throw new Error(
      'La API no devolvió el registro esperado.'
    );
  }

  return valor;
}

// Manejo de errores
export function mensajeError(error) {
  if (error?.status === 401) {
    return 'Sesión no disponible. La autenticación general debe proporcionar un token válido.';
  }

  if (error?.status === 403) {
    return 'No tienes permisos para realizar esta operación.';
  }

  if (error?.status === 0) {
    return 'No se pudo conectar con el servidor.';
  }

  return error?.message ||
    'No se pudo completar la operación.';
}

// Calcular los totales de la factura
export function totales(items = [], aplicaIva = true) {

  const red = (n, d = 2) =>
    Number(Number(n).toFixed(d));

  const subtotal = red(
    items.reduce((s, i) => {

      if (
        i.cantidad === '' ||
        i.costo_unitario === ''
      ) {
        return s;
      }

      const q = red(i.cantidad, 3);
      const p = red(i.costo_unitario, 4);

      return Number.isFinite(q) &&
        Number.isFinite(p) &&
        q > 0 &&
        p >= 0
        ? s + red(q * p)
        : s;

    }, 0)
  );

  const iva = aplicaIva
    ? red(subtotal * 0.13)
    : 0;

  return {
    subtotal,
    iva,
    total: red(subtotal + iva),
  };
}
