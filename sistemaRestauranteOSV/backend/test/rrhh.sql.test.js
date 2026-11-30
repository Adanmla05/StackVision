'use strict';

const { test, mock } = require('node:test');
const assert = require('node:assert/strict');
const { randomUUID, randomInt, createHash } = require('node:crypto');

// Opt-in. Usa SQL Server existente, fixtures identificadas y limpieza en finally.
// No ejecuta migraciones, seeders, sync ni modifica filas previas a la prueba.
test('RRHH: API y transacciones reales en SQL Server', {
  skip: process.env.RUN_SQL_TESTS !== '1', timeout: 120000,
}, async t => {
  const db = require('../src/config/database');
  const { QueryTypes } = require('sequelize');
  const { Sucursal, Puesto, Empleado, Planilla, PlanillaDetalle } = require('../src/models');
  process.env.JWT_SECRET = process.env.JWT_SECRET || 'solo-pruebas-rrhh-sql';
  const jwt = require('jsonwebtoken');
  const app = require('../src/app');
  const marca = 'RRHH-TEST-' + randomUUID();
  const sucursales = [];
  const empleados = [];
  let server, base, antes, principal, otra, planillaId;
  const tablas = ['sucursales','puestos','empleados','planillas','planilla_detalle','parametros_legales','tramos_renta'];
  async function huellas() {
    const resultado = {};
    for (const tabla of tablas) {
      const filas = await db.query(`SELECT * FROM [${tabla}] ORDER BY id`, { type: QueryTypes.SELECT });
      resultado[tabla] = { cantidad: filas.length, sha256: createHash('sha256').update(JSON.stringify(filas)).digest('hex') };
    }
    return resultado;
  }
  async function request(path, { method = 'GET', body, rol = 'ADMIN', sucursal_id = principal?.id } = {}) {
    const headers = { 'Content-Type': 'application/json' };
    if (rol) headers.Authorization = 'Bearer ' + jwt.sign({ id: 1, rol, sucursal_id }, process.env.JWT_SECRET, {expiresIn:'5m'});
    const res = await fetch(base + '/api/rrhh' + path, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) });
    return { status: res.status, data: await res.json() };
  }
  const periodo = (extras = {}) => ({ sucursal_id: principal.id, anio: 2026, mes: 11, quincena: 1, ...extras });
  const generar = (datos = periodo()) => request('/planillas/generar',{method:'POST',body:datos});
  const estado = (id, nuevo) => request(`/planillas/${id}/estado`,{method:'PATCH',body:{estado:nuevo}});
  async function limpiar() {
    if (!sucursales.length) return;
    await db.transaction(async transaction => {
      const ids = (await Planilla.findAll({where:{sucursal_id:sucursales},transaction})).map(p=>p.id);
      if (ids.length) await PlanillaDetalle.destroy({where:{planilla_id:ids},transaction});
      await Planilla.destroy({where:{sucursal_id:sucursales},transaction});
      await Empleado.destroy({where:{sucursal_id:sucursales},transaction});
      await Sucursal.destroy({where:{id:sucursales},transaction});
    });
  }
  try {
    await db.authenticate();
    antes = await huellas();
    principal = await Sucursal.create({nombre:marca,direccion:'Fixture temporal RRHH'}); sucursales.push(principal.id);
    otra = await Sucursal.create({nombre:marca+'-otra',direccion:'Fixture temporal RRHH'}); sucursales.push(otra.id);
    const puesto = await Puesto.findOne();
    assert.ok(puesto,'Se requiere un puesto existente para probar');
    server=app.listen(0,'127.0.0.1');
    await new Promise((resolve,reject)=>{server.once('listening',resolve);server.once('error',reject);});
    base='http://127.0.0.1:'+server.address().port;

    await t.test('las nueve operaciones rechazan falta de JWT y rol CAJERO',async()=>{
      for(const [method,path] of [['GET','/catalogos'],['GET','/parametros'],['GET','/empleados'],['POST','/empleados'],
        ['PUT','/empleados/1'],['POST','/planillas/generar'],['GET','/planillas'],['GET','/planillas/1'],['PATCH','/planillas/1/estado']]) {
        assert.equal((await request(path,{method,rol:null})).status,401,path);
        assert.equal((await request(path,{method,rol:'CAJERO'})).status,403,path);
      }
    });
    await t.test('catálogos y parámetros usan SQL; gerente solo recibe su sucursal',async()=>{
      const admin=await request('/catalogos'); assert.equal(admin.status,200); assert.ok(admin.data.puestos.length);
      const gerente=await request('/catalogos',{rol:'GERENTE'});
      assert.equal(gerente.status,200); assert.deepEqual(gerente.data.sucursales.map(s=>s.id),[principal.id]);
      const parametros=await request('/parametros'); assert.equal(parametros.status,200,JSON.stringify(parametros.data));
      assert.equal(parametros.data.isss.nombre,'ISSS_LABORAL');
      assert.equal(parametros.data.afp.nombre,'AFP_LABORAL');
      assert.ok(parametros.data.tramos.every(tramo=>tramo.periodicidad==='QUINCENAL'));
    });
    await t.test('registra empleados con el contrato del frontend',async()=>{
      const { hoyLocal } = require('../src/modules/rrhh-nomina/rrhh.validator');
      const fechaAlta = hoyLocal();
      for(const [salario,activo,fechaFinal] of [[865,true,'2026-01-01'],[1000,true,'2026-01-01'],[500,false,'2026-01-01'],[500,true,'2099-01-01']]) {
        let dui;
        do { dui=String(randomInt(10000000,99999999))+'-0'; } while(await Empleado.count({where:{dui}}));
        const datos={nombres:'Empleado Prueba',apellidos:'Temporal',dui,puesto_id:puesto.id,sucursal_id:principal.id,fecha_ingreso:fechaAlta,salario,activo};
        const res=await request('/empleados',{method:'POST',body:datos});
        assert.equal(res.status,201,JSON.stringify(res.data)); assert.equal(res.data.puesto.id,puesto.id);
        assert.equal(res.data.sucursal.id,principal.id);
        const upd=await request(`/empleados/${res.data.id}`,{method:'PUT',body:{fecha_ingreso:fechaFinal}});
        assert.equal(upd.status,200,JSON.stringify(upd.data));
        empleados.push(upd.data);
      }
    });
    await t.test('edita, desactiva y reactiva; DUI duplicado devuelve 409',async()=>{
      const id=empleados[0].id;
      assert.equal((await request(`/empleados/${id}`,{method:'PUT',body:{activo:false}})).data.activo,false);
      assert.equal((await request(`/empleados/${id}`,{method:'PUT',body:{activo:true}})).data.activo,true);
      const { hoyLocal } = require('../src/modules/rrhh-nomina/rrhh.validator');
      const duplicado=await request('/empleados',{method:'POST',body:{...empleados[0],fecha_ingreso:hoyLocal()}});
      assert.equal(duplicado.status,409,JSON.stringify(duplicado.data));
      const lista=await request('/empleados?sucursal_id='+principal.id+'&activo=true');
      assert.equal(lista.status,200); assert.equal(lista.data.length,3);
    });
    await t.test('el gerente no consulta, crea, edita ni genera en otra sucursal',async()=>{
      const gerente={rol:'GERENTE',sucursal_id:otra.id};
      for(const path of ['/empleados?sucursal_id='+principal.id,'/planillas?sucursal_id='+principal.id]) {
        assert.equal((await request(path,gerente)).status,403);
      }
      assert.equal((await request(`/empleados/${empleados[0].id}`,{...gerente,method:'PUT',body:{activo:false}})).status,403);
      assert.equal((await request('/empleados',{...gerente,method:'POST',body:empleados[0]})).status,403);
      assert.equal((await request('/planillas/generar',{...gerente,method:'POST',body:periodo()})).status,403);
    });
    await t.test('genera cabecera y detalle exactos, excluye inactivos e ingresos futuros',async()=>{
      const res=await generar(); assert.equal(res.status,201,JSON.stringify(res.data)); planillaId=res.data.id;
      assert.equal(res.data.fecha_inicio,'2026-11-01'); assert.equal(res.data.fecha_fin,'2026-11-15');
      assert.equal(res.data.cantidad_empleados,2); assert.equal(res.data.total_neto,786.53);
      assert.equal(res.data.total_devengado,932.5); assert.equal(res.data.total_deducciones,145.97);
      assert.equal(res.data.sucursal.id,principal.id);
      const linea=res.data.detalle.find(l=>l.empleado_id===empleados[0].id);
      assert.equal(Number(linea.isss),12.98); assert.equal(Number(linea.afp),31.36);
      assert.equal(Number(linea.renta),20.15); assert.equal(Number(linea.neto_pagar),368.01);
      assert.equal(linea.base_renta,388.16); assert.ok(linea.puesto);
    });
    await t.test('detalle y listado coinciden; rechaza período duplicado y acceso ajeno',async()=>{
      assert.ok(planillaId);
      assert.equal((await generar()).status,409);
      const lista=await request('/planillas?sucursal_id='+principal.id+'&anio=2026&mes=11');
      assert.equal(lista.status,200,JSON.stringify(lista.data)); assert.equal(lista.data.length,1);
      assert.equal(lista.data[0].total_neto,786.53);
      assert.equal((await request('/planillas/'+planillaId,{rol:'GERENTE',sucursal_id:otra.id})).status,403);
    });
    await t.test('cambiar el salario actual no modifica importes de una planilla guardada',async()=>{
      assert.ok(planillaId);
      assert.equal((await request(`/empleados/${empleados[0].id}`,{method:'PUT',body:{salario:900}})).status,200);
      const res=await request('/planillas/'+planillaId);
      assert.equal(res.status,200); assert.equal(res.data.total_neto,786.53);
      assert.equal(Number(res.data.detalle.find(l=>l.empleado_id===empleados[0].id).salario_devengado),432.5);
      assert.equal((await request(`/empleados/${empleados[0].id}`,{method:'PUT',body:{salario:865}})).status,200);
    });
    await t.test('PAGADA es final: no se anula ni se regenera',async()=>{
      assert.ok(planillaId);
      assert.equal((await estado(planillaId,'PAGADA')).status,200);
      assert.equal((await estado(planillaId,'ANULADA')).status,409);
      assert.equal((await generar()).status,409);
    });
    await t.test('dos generaciones simultáneas crean una sola planilla',async()=>{
      const datos=periodo({quincena:2});
      const respuestas=await Promise.all([generar(datos),generar(datos)]);
      assert.deepEqual(respuestas.map(r=>r.status).sort(),[201,409],JSON.stringify(respuestas));
      const filas=await Planilla.findAll({where:{sucursal_id:principal.id,fecha_inicio:'2026-11-16'}});
      assert.equal(filas.length,1); planillaId=filas[0].id;
    });
    await t.test('anula y regenera la misma fila sin duplicar detalle',async()=>{
      assert.equal((await estado(planillaId,'ANULADA')).status,200);
      const res=await generar(periodo({quincena:2})); assert.equal(res.status,201,JSON.stringify(res.data));
      assert.equal(String(res.data.id),String(planillaId));
      assert.equal(await PlanillaDetalle.count({where:{planilla_id:planillaId}}),2);
    });
    await t.test('fallo del detalle revierte cabecera nueva y regeneración de una anulada',async()=>{
      assert.equal((await estado(planillaId,'ANULADA')).status,200);
      const previo=await PlanillaDetalle.findAll({where:{planilla_id:planillaId},raw:true,order:[['id','ASC']]});
      const fallo=mock.method(PlanillaDetalle,'bulkCreate',async()=>{throw Object.assign(new Error('Fallo controlado'),{status:409});});
      try {
        assert.equal((await generar(periodo({mes:12}))).status,409);
        assert.equal((await generar(periodo({quincena:2}))).status,409);
      } finally { fallo.mock.restore(); }
      assert.equal(await Planilla.count({where:{sucursal_id:principal.id,fecha_inicio:'2026-12-01'}}),0);
      assert.equal((await Planilla.findByPk(planillaId)).estado,'ANULADA');
      const posterior=await PlanillaDetalle.findAll({where:{planilla_id:planillaId},raw:true,order:[['id','ASC']]});
      assert.deepEqual(posterior,previo);
    });
    await t.test('pago y anulación simultáneos permiten solo una transición',async()=>{
      assert.equal((await generar(periodo({quincena:2}))).status,201);
      const resultados=await Promise.all([estado(planillaId,'PAGADA'),estado(planillaId,'ANULADA')]);
      assert.deepEqual(resultados.map(r=>r.status).sort(),[200,409],JSON.stringify(resultados));
      assert.ok(['PAGADA','ANULADA'].includes((await Planilla.findByPk(planillaId)).estado));
    });
    await t.test('segunda quincena de febrero bisiesto termina el 29',async()=>{
      const res=await generar(periodo({anio:2028,mes:2,quincena:2}));
      assert.equal(res.status,201,JSON.stringify(res.data)); assert.equal(res.data.fecha_fin,'2028-02-29');
    });
    await t.test('limpieza conserva todas las filas previas de la base',async()=>{
      await limpiar(); assert.deepEqual(await huellas(),antes);
    });
  } finally {
    try { await limpiar(); }
    finally { if(server) await new Promise(resolve=>server.close(resolve)); await db.close(); }
  }
});
