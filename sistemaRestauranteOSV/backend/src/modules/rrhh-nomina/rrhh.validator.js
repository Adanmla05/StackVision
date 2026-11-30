'use strict';

const fallo = (status, mensaje) => Object.assign(new Error(mensaje), { status });

function objeto(datos) {
  if (!datos || typeof datos !== 'object' || Array.isArray(datos)) throw fallo(400, 'Debe enviar un objeto JSON');
  return datos;
}

function entero(valor, campo, maximo = 2147483647n) {
  if (!['string', 'number'].includes(typeof valor) || !/^\d+$/.test(String(valor))) {
    throw fallo(400, `${campo} debe ser un entero positivo`);
  }
  const numero = BigInt(valor);
  if (numero < 1n || numero > maximo) throw fallo(400, `${campo} está fuera del rango permitido`);
  return maximo > BigInt(Number.MAX_SAFE_INTEGER) ? String(numero) : Number(numero);
}

function hoyLocal() {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/El_Salvador' }).format(new Date());
}

function sumarDiasISO(fechaISO, dias) {
  const [anio, mes, dia] = fechaISO.split('-').map(Number);
  return new Date(Date.UTC(anio, mes - 1, dia + dias)).toISOString().slice(0, 10);
}

function fecha(valor, campo) {
  if (typeof valor !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(valor) || valor < '0001-01-01') {
    throw fallo(400, `${campo} debe tener el formato YYYY-MM-DD`);
  }
  const dia = new Date(`${valor}T00:00:00Z`);
  if (!Number.isFinite(dia.getTime()) || dia.toISOString().slice(0, 10) !== valor) {
    throw fallo(400, `${campo} no es una fecha válida`);
  }
  return valor;
}

function alcanceDe(usuario) {
  if (usuario?.rol === 'ADMIN') return { sucursalId: null };
  if (usuario?.rol !== 'GERENTE') throw fallo(403, 'No tiene permiso para gestionar RRHH');
  try { return { sucursalId: entero(usuario.sucursal_id, 'sucursal_id') }; }
  catch { throw fallo(403, 'El gerente no tiene una sucursal válida en su sesión'); }
}

function limpiarEmpleado(datos, esNuevo) {
  objeto(datos);
  const limpio = {};
  const textos = { nombres: 100, apellidos: 100, dui: 10, nit: 20, nup_afp: 30, num_isss: 30 };
  for (const [campo, maximo] of Object.entries(textos)) {
    const opcional = ['nit', 'nup_afp', 'num_isss'].includes(campo);
    if (datos[campo] === undefined) {
      if (esNuevo && !opcional) throw fallo(400, `${campo} es obligatorio`);
      continue;
    }
    if (opcional && datos[campo] === null) { limpio[campo] = null; continue; }
    if (typeof datos[campo] !== 'string' || datos[campo].trim().length > maximo) {
      throw fallo(400, `${campo} debe ser texto de hasta ${maximo} caracteres`);
    }
    limpio[campo] = datos[campo].trim();
    if (!opcional && !limpio[campo]) throw fallo(400, `${campo} es obligatorio`);
    if (['nombres', 'apellidos'].includes(campo) && (!/\p{L}/u.test(limpio[campo]) || /\d/.test(limpio[campo]))) {
      throw fallo(400, `${campo} debe contener solo texto sin números`);
    }
    if (opcional && !limpio[campo]) limpio[campo] = null;
  }
  if (limpio.dui !== undefined && !/^\d{8}-\d$/.test(limpio.dui)) throw fallo(400, 'El DUI debe tener el formato 00000000-0');
  for (const campo of ['puesto_id', 'sucursal_id']) {
    if (esNuevo || datos[campo] !== undefined) limpio[campo] = entero(datos[campo], campo);
  }
  if (esNuevo || datos.fecha_ingreso !== undefined) {
    limpio.fecha_ingreso = fecha(datos.fecha_ingreso, 'fecha_ingreso');
    if (esNuevo) {
      const hoy = hoyLocal();
      const maxFecha = sumarDiasISO(hoy, 30);
      if (limpio.fecha_ingreso < hoy || limpio.fecha_ingreso > maxFecha) {
        throw fallo(400, `fecha_ingreso debe estar entre ${hoy} y ${maxFecha}`);
      }
    }
  }
  if (esNuevo || datos.salario !== undefined) {
    const salario = datos.salario;
    if (!['number', 'string'].includes(typeof salario) || !/^\d{1,10}(\.\d{1,2})?$/.test(String(salario)) || !(Number(salario) > 0)) {
      throw fallo(400, 'El salario debe ser positivo, con un máximo de dos decimales');
    }
    limpio.salario = salario;
  }
  if (datos.activo !== undefined) {
    if (typeof datos.activo !== 'boolean') throw fallo(400, 'activo debe ser verdadero o falso');
    limpio.activo = datos.activo;
  }
  if (!Object.keys(limpio).length) throw fallo(400, 'No hay datos de empleado para actualizar');
  return limpio;
}

function periodo(datos) {
  objeto(datos);
  const limpio = {};
  for (const campo of ['sucursal_id', 'anio', 'mes', 'quincena']) limpio[campo] = entero(datos[campo], campo);
  if (limpio.anio < 2020 || limpio.anio > 2100) throw fallo(400, 'Año inválido (2020 a 2100)');
  if (limpio.mes > 12) throw fallo(400, 'Mes inválido (1 a 12)');
  if (limpio.quincena > 2) throw fallo(400, 'La quincena debe ser 1 o 2');
  return limpio;
}

module.exports = { fallo, objeto, entero, fecha, hoyLocal, sumarDiasISO, alcanceDe, limpiarEmpleado, periodo };
