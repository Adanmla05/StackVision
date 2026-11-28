'use strict';

class ErrorCuenta extends Error {
  constructor(message, status = 400) {
    super(message);
    this.name = 'ErrorCuenta';
    this.status = status;
  }
}

function validarId(valor, nombre = 'id', maximo = 9223372036854775807n) {
  if (!['string', 'number'].includes(typeof valor) ||
      (typeof valor === 'number' && !Number.isSafeInteger(valor)) ||
      !/^[1-9]\d*$/.test(String(valor)) || BigInt(valor) > maximo) {
    throw new ErrorCuenta(`${nombre} debe ser un entero positivo valido.`);
  }
  return String(valor);
}

// DECIMAL(12,2). Los calculos se hacen en centavos, sin restar flotantes.
function aCentavos(valor, permitirCero = false) {
  if (!['string', 'number'].includes(typeof valor) ||
      !/^\d{1,10}(\.\d{1,2})?$/.test(String(valor))) {
    throw new ErrorCuenta('El monto debe tener como maximo dos decimales.');
  }
  const [entero, decimal = ''] = String(valor).split('.');
  const centavos = BigInt(entero) * 100n + BigInt(decimal.padEnd(2, '0'));
  if ((!permitirCero && centavos === 0n) || centavos > 999999999999n) {
    throw new ErrorCuenta('El monto esta fuera del rango permitido.');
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
  if (typeof fecha !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(fecha) ||
      !Number.isInteger(dias) || dias < 0 || dias > 32767) {
    throw new ErrorCuenta('La fecha o los dias de credito no son validos.');
  }
  const dia = new Date(`${fecha}T00:00:00.000Z`);
  if (!Number.isFinite(dia.getTime()) || dia.toISOString().slice(0, 10) !== fecha || fecha < '0001-01-01') {
    throw new ErrorCuenta('La fecha de compra no es valida.');
  }
  dia.setUTCDate(dia.getUTCDate() + dias);
  if (dia.getUTCFullYear() > 9999) throw new ErrorCuenta('El vencimiento supera el rango de SQL Server.');
  return dia.toISOString().slice(0, 10);
}

function validarPago(datos) {
  if (!datos || typeof datos !== 'object' || Array.isArray(datos)) {
    throw new ErrorCuenta('Debe proporcionar los datos del pago.');
  }
  const monto = aDecimal(aCentavos(datos.monto));
  const metodo_pago_id = validarId(datos.metodo_pago_id, 'metodo_pago_id', 2147483647n);
  if (datos.referencia != null && typeof datos.referencia !== 'string') {
    throw new ErrorCuenta('La referencia debe ser texto.');
  }
  const referencia = datos.referencia?.trim() || null;
  if (referencia && referencia.length > 100) throw new ErrorCuenta('La referencia admite hasta 100 caracteres.');
  return { monto, metodo_pago_id, referencia };
}

module.exports = { ErrorCuenta, validarId, aCentavos, aDecimal, hoyLocal, calcularVencimiento, validarPago };
