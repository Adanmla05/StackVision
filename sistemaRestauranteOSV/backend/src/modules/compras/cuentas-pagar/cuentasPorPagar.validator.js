'use strict';

class ErrorCuenta extends Error {
  constructor(message, estado = 400) {
    super(message);
    this.name = 'ErrorCuenta';
    this.estado = estado;
    this.status = estado;
  }
}

function validarId(valor, nombre = 'id', maximo = 9223372036854775807n) {
  if (
    !['string', 'number'].includes(typeof valor) ||
    (typeof valor === 'number' && !Number.isSafeInteger(valor)) ||
    !/^[1-9]\d*$/.test(String(valor)) ||
    BigInt(valor) > maximo
  ) {
    throw new ErrorCuenta(`${nombre} debe ser un entero positivo válido.`, 400);
  }
  return String(valor);
}

// DECIMAL(12,2). Los cálculos se hacen en centavos con BigInt, sin errores de punto flotante.
function aCentavos(valor, permitirCero = false) {
  if (
    !['string', 'number'].includes(typeof valor) ||
    !/^\d{1,10}(\.\d{1,2})?$/.test(String(valor))
  ) {
    throw new ErrorCuenta('El monto debe ser un número positivo con máximo dos decimales.', 400);
  }
  const [entero, decimal = ''] = String(valor).split('.');
  const centavos = BigInt(entero) * 100n + BigInt(decimal.padEnd(2, '0'));
  if ((!permitirCero && centavos === 0n) || centavos > 999999999999n) {
    throw new ErrorCuenta('El monto está fuera del rango permitido.', 400);
  }
  return centavos;
}

function aDecimal(centavos) {
  return `${centavos / 100n}.${String(centavos % 100n).padStart(2, '0')}`;
}

function hoyLocal() {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/El_Salvador' }).format(new Date());
}

function calcularVencimiento(fecha, dias) {
  if (
    typeof fecha !== 'string' ||
    !/^\d{4}-\d{2}-\d{2}$/.test(fecha) ||
    !Number.isInteger(dias) ||
    dias < 0 ||
    dias > 32767
  ) {
    throw new ErrorCuenta('La fecha o los días de crédito no son válidos.', 400);
  }
  const dia = new Date(`${fecha}T00:00:00.000Z`);
  if (!Number.isFinite(dia.getTime()) || dia.toISOString().slice(0, 10) !== fecha || fecha < '0001-01-01') {
    throw new ErrorCuenta('La fecha de compra no es válida.', 400);
  }
  dia.setUTCDate(dia.getUTCDate() + dias);
  if (dia.getUTCFullYear() > 9999) {
    throw new ErrorCuenta('El vencimiento supera el rango de SQL Server.', 400);
  }
  return dia.toISOString().slice(0, 10);
}

function validarReferencia(referencia) {
  if (referencia !== undefined && referencia !== null && typeof referencia !== 'string') {
    throw new ErrorCuenta('La referencia debe ser texto.', 400);
  }
  const limpia = referencia ? referencia.trim() : null;
  if (limpia && limpia.length > 100) {
    throw new ErrorCuenta('La referencia admite hasta 100 caracteres.', 400);
  }
  return limpia || null;
}

const validarPagoMiddleware = (req, res, next) => {
  try {
    validarId(req.params.id, 'cuenta_id');
    const datos = req.body;
    if (!datos || typeof datos !== 'object' || Array.isArray(datos)) {
      throw new ErrorCuenta('Debe proporcionar los datos del pago.', 400);
    }
    aCentavos(datos.monto);
    validarId(datos.metodo_pago_id, 'metodo_pago_id', 2147483647n);
    validarReferencia(datos.referencia);
    return next();
  } catch (error) {
    return res.status(error.estado || 400).json({ error: error.message });
  }
};

module.exports = {
  ErrorCuenta,
  validarId,
  aCentavos,
  aDecimal,
  hoyLocal,
  calcularVencimiento,
  validarReferencia,
  validarPagoMiddleware
};