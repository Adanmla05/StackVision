'use strict';

// Validaciones compartidas por las consultas del POS. No modifican el cobro.
class ErrorConsulta extends Error {
  constructor(mensaje, status = 400) {
    super(mensaje);
    this.status = status;
  }
}

const enteroPositivo = (valor, campo, maximo = 2147483647n) => {
  if (typeof valor !== 'string' && typeof valor !== 'number') {
    throw new ErrorConsulta(`${campo} debe ser un entero positivo.`);
  }
  if (!/^\d+$/.test(String(valor)) || BigInt(valor) < 1n || BigInt(valor) > maximo) {
    throw new ErrorConsulta(`${campo} esta fuera del rango permitido.`);
  }
  // Se conserva BIGINT como texto para no perder precision en los IDs de venta.
  return maximo > BigInt(Number.MAX_SAFE_INTEGER) ? String(valor) : Number(valor);
};

const paginacion = (query, limitePredeterminado) => {
  const pagina = query.pagina === undefined ? 1 : enteroPositivo(query.pagina, 'pagina');
  const limite = query.limite === undefined ? limitePredeterminado : enteroPositivo(query.limite, 'limite', 100n);
  if ((pagina - 1) * limite > 2147483647) {
    throw new ErrorConsulta('La pagina solicitada supera el rango permitido.');
  }
  return { pagina, limite };
};

const textoOpcional = (valor, campo, maximo) => {
  if (valor === undefined) return undefined;
  if (typeof valor !== 'string' || valor.trim().length > maximo) {
    throw new ErrorConsulta(`${campo} debe ser texto de hasta ${maximo} caracteres.`);
  }
  return valor.trim() || undefined;
};

const fechaOpcional = (valor, campo) => {
  if (valor === undefined) return undefined;
  if (typeof valor !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(valor) || valor < '0001-01-01') {
    throw new ErrorConsulta(`${campo} debe tener formato YYYY-MM-DD.`);
  }
  const fecha = new Date(`${valor}T00:00:00.000Z`);
  if (!Number.isFinite(fecha.getTime()) || fecha.toISOString().slice(0, 10) !== valor) {
    throw new ErrorConsulta(`${campo} no es una fecha valida.`);
  }
  return valor;
};

// Mismo alcance por sucursal que las consultas existentes de Inventario.
const sucursalConsulta = (usuario, solicitada) => {
  const sucursal = solicitada === undefined ? undefined : enteroPositivo(solicitada, 'sucursal_id');
  if (usuario?.rol === 'ADMIN') return sucursal;
  let propia;
  try { propia = enteroPositivo(usuario?.sucursal_id, 'sucursal_id'); }
  catch { throw new ErrorConsulta('El usuario no tiene una sucursal valida.', 403); }
  if (sucursal !== undefined && sucursal !== propia) {
    throw new ErrorConsulta('Sucursal no autorizada.', 403);
  }
  return propia;
};

module.exports = { enteroPositivo, paginacion, textoOpcional, fechaOpcional, sucursalConsulta };
