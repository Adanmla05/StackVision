'use strict';

const { test, before, after, beforeEach, afterEach, mock } = require('node:test');
const assert = require('node:assert/strict');
process.env.JWT_SECRET = 'rrhh-solo-pruebas';
const jwt = require('jsonwebtoken');
const db = require('../src/config/database');
const models = require('../src/models');
const service = require('../src/modules/rrhh-nomina/rrhh.service');
const validator = require('../src/modules/rrhh-nomina/rrhh.validator');
const calculo = require('../src/modules/rrhh-nomina/nomina.calculo');
const app = require('../src/app');
let server, base;
const parametros = {
  isss: { valor: '0.03', tope: '1000.00' }, afp: { valor: '0.0725', tope: null },
  tramos: [
    { desde: '0.00', hasta: '275.00', porcentaje: '0', exceso_sobre: '0', cuota_fija: '0' },
    { desde: '275.01', hasta: '447.62', porcentaje: '0.1', exceso_sobre: '275', cuota_fija: '8.83' },
    { desde: '447.63', hasta: '1019.05', porcentaje: '0.2', exceso_sobre: '447.62', cuota_fija: '30' },
    { desde: '1019.06', hasta: null, porcentaje: '0.3', exceso_sobre: '1019.05', cuota_fija: '144.28' },
  ],
};
const hoy = validator.hoyLocal();
const empleado = { nombres: 'Ana', apellidos: 'Prueba', dui: '12345678-9', puesto_id: 1,
  sucursal_id: 1, fecha_ingreso: hoy, salario: 865, activo: true };
before(async () => {
  server = app.listen(0, '127.0.0.1');
  await new Promise((resolve, reject) => { server.once('listening', resolve); server.once('error', reject); });
  base = 'http://127.0.0.1:' + server.address().port;
});
after(async () => { await new Promise(resolve => server.close(resolve)); await db.close(); });
beforeEach(() => { mock.method(db, 'query', async () => { throw new Error('Esta prueba no debe consultar SQL Server'); }); });
afterEach(() => mock.restoreAll());
async function request(path, { method = 'GET', body, usuario = { id: 1, rol: 'ADMIN' } } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (usuario) headers.Authorization = 'Bearer ' + jwt.sign(usuario, process.env.JWT_SECRET);
  const res = await fetch(base + '/api/rrhh' + path, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) });
  return { status: res.status, data: await res.json() };
}

test('redondea medios centavos sin errores de coma flotante', () => {
  assert.equal(calculo.redondear(1.005), 1.01);
  assert.equal(calculo.redondear(12.975), 12.98);
});
test('regresión: conserva los centavos contrastados con DECIMAL de SQL Server', () => {
  assert.deepEqual(calculo.calcularLinea('411.99', parametros), {
    salario_devengado: 206, isss: 6.18, afp: 14.94, base_renta: 184.88,
    renta: 0, otras_deducciones: 0, neto_pagar: 184.88,
  });
  assert.deepEqual(calculo.calcularLinea('408.81', parametros), {
    salario_devengado: 204.41, isss: 6.13, afp: 14.82, base_renta: 183.46,
    renta: 0, otras_deducciones: 0, neto_pagar: 183.46,
  });
});
test('ISSS usa el tope mensual dividido entre las dos quincenas', () => {
  assert.equal(calculo.calcularAporte(750, parametros.isss), 15);
  assert.equal(calculo.calcularAporte(432.5, parametros.isss), 12.98);
});
test('AFP sin tope aplica la tasa completa', () => {
  assert.equal(calculo.calcularAporte(750, parametros.afp), 54.38);
});
test('renta cubre los límites de los cuatro tramos quincenales', () => {
  for (const [base, renta] of [[0,0],[275,0],[275.01,8.83],[447.62,26.09],[447.63,30],[1019.05,144.29],[1019.06,144.28]]) {
    assert.equal(calculo.calcularRenta(base, parametros.tramos), renta, String(base));
  }
});
test('salario 865 conserva el desglose esperado y el neto exacto', () => {
  assert.deepEqual(calculo.calcularLinea('865.00', parametros), {
    salario_devengado: 432.5, isss: 12.98, afp: 31.36, base_renta: 388.16,
    renta: 20.15, otras_deducciones: 0, neto_pagar: 368.01,
  });
});
test('salario 1000 calcula correctamente el tercer tramo', () => {
  assert.deepEqual(calculo.calcularLinea('1000.00', parametros), {
    salario_devengado: 500, isss: 15, afp: 36.25, base_renta: 448.75,
    renta: 30.23, otras_deducciones: 0, neto_pagar: 418.52,
  });
});
test('no convierte un tramo ausente o superpuesto en renta cero', () => {
  assert.throws(() => calculo.calcularRenta(500, []), { status: 409 });
  assert.throws(() => calculo.calcularRenta(500, [...parametros.tramos, parametros.tramos[2]]), { status: 409 });
});
test('rechaza parámetros de cálculo inválidos', () => {
  for (const salario of [-1, Infinity, NaN]) assert.throws(() => calculo.calcularLinea(salario, parametros), { status: 409 });
  assert.throws(() => calculo.calcularAporte(100, { valor: 2, tope: null }), { status: 409 });
});
test('valida fechas reales y conserva BIGINT sin perder precisión', () => {
  assert.equal(validator.fecha('2024-02-29', 'fecha'), '2024-02-29');
  for (const fecha of ['2026-02-29', '2026-02-30', '0000-01-01']) assert.throws(() => validator.fecha(fecha, 'fecha'), { status: 400 });
  assert.equal(validator.entero('9007199254740993','id',9223372036854775807n), '9007199254740993');
});
test('valida tipos, longitudes, salario, activo y campos obligatorios del empleado', () => {
  const ayer = validator.sumarDiasISO(hoy, -1);
  const en31Dias = validator.sumarDiasISO(hoy, 31);
  for (const cambio of [{nombres:123},{nombres:'12345'},{nombres:'Ana 2'},{apellidos:'Pérez 3'},{apellidos:'a'.repeat(101)},{dui:'123'}, {salario:Infinity}, {salario:true},
    {salario:'1.001'},{salario:0},{salario:10000000000},{activo:'false'},{puesto_id:[]},{fecha_ingreso:'2026-02-30'},{fecha_ingreso:ayer},{fecha_ingreso:en31Dias}]) {
    assert.throws(() => validator.limpiarEmpleado({...empleado,...cambio},true), {status:400}, JSON.stringify(cambio));
  }
  assert.equal(validator.limpiarEmpleado({fecha_ingreso:ayer},false).fecha_ingreso, ayer);
  assert.equal(validator.limpiarEmpleado({...empleado,fecha_ingreso:validator.sumarDiasISO(hoy, 30)},true).fecha_ingreso, validator.sumarDiasISO(hoy, 30));
  for (const datos of [undefined, null, [], {}, {id:1}]) assert.throws(() => validator.limpiarEmpleado(datos,false), {status:400});
});
test('normaliza texto opcional sin incluir columnas ajenas', () => {
  const limpio = validator.limpiarEmpleado({...empleado,nombres:' Ana ',nit:' ',nup_afp:null,id:999},true);
  assert.equal(limpio.nombres,'Ana'); assert.equal(limpio.nit,null); assert.equal(limpio.nup_afp,null); assert.ok(!('id' in limpio));
});
test('las nueve operaciones exigen JWT y rol autorizado', async () => {
  for (const [method,path] of [['GET','/catalogos'],['GET','/parametros'],['GET','/empleados'],['POST','/empleados'],
    ['PUT','/empleados/1'],['DELETE','/empleados/1'],['POST','/planillas/generar'],['GET','/planillas'],['GET','/planillas/1'],['PATCH','/planillas/1/estado']]) {
    assert.equal((await request(path,{method,usuario:null})).status,401,path);
    assert.equal((await request(path,{method,usuario:{id:1,rol:'CAJERO'}})).status,403,path);
  }
});
test('gerente sin sucursal válida no obtiene alcance de administrador', async () => {
  for (const sucursal_id of [undefined,null,0,'abc',[],{},-1]) {
    assert.equal((await request('/catalogos',{usuario:{id:1,rol:'GERENTE',sucursal_id}})).status,403);
  }
});
test('gerente no puede pedir empleados ni planillas de otra sucursal', async () => {
  for (const path of ['/empleados?sucursal_id=2','/planillas?sucursal_id=2']) {
    assert.equal((await request(path,{usuario:{id:1,rol:'GERENTE',sucursal_id:1}})).status,403);
  }
});
test('IDs, filtros y períodos malformados producen 400 antes de SQL', async () => {
  for (const path of ['/empleados?puesto_id=x','/empleados?activo=quizas','/empleados?sucursal_id=1&sucursal_id=2',
    '/planillas?anio=2026abc','/planillas?anio=2026&mes=13','/planillas?mes=2','/planillas?estado=OTRO',
    '/planillas/9007199254740993x','/planillas/9223372036854775808']) assert.equal((await request(path)).status,400,path);
  assert.equal((await request('/empleados/x',{method:'PUT',body:{activo:false}})).status,400);
  for (const body of [{},[],{sucursal_id:true,anio:2026,mes:11,quincena:1},{sucursal_id:1,anio:2026,mes:2,quincena:3}]) {
    assert.equal((await request('/planillas/generar',{method:'POST',body})).status,400);
  }
});
test('parámetros ausentes, duplicados y tramos con huecos producen 409', async () => {
  let lista = [{nombre:'ISSS_LABORAL',...parametros.isss},{nombre:'AFP_LABORAL',...parametros.afp}];
  let tramos = parametros.tramos;
  mock.method(models.ParametroLegal,'findAll',async () => lista);
  mock.method(models.TramoRenta,'findAll',async () => tramos);
  assert.equal((await service.listarParametrosVigentes()).tramos.length,4);
  lista=[...lista,lista[0]];
  await assert.rejects(service.listarParametrosVigentes(),{status:409});
  lista=lista.slice(0,2); tramos=parametros.tramos.slice(1);
  await assert.rejects(service.listarParametrosVigentes(),{status:409});
  lista=[];
  await assert.rejects(service.listarParametrosVigentes(),{status:409});
});
