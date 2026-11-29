'use strict';

const { test, before, after, beforeEach, afterEach, mock } = require('node:test');
const assert = require('node:assert/strict');
process.env.DB_NAME = 'pos_pruebas_sin_conexion';
process.env.DB_HOST = 'localhost';
process.env.DB_USER = 'pruebas';
process.env.DB_PASSWORD = 'pruebas';
process.env.JWT_SECRET = 'pos-solo-pruebas';
const jwt = require('jsonwebtoken');
const { Op } = require('sequelize');
const db = require('../src/config/database');
const models = require('../src/models');
const consultas = require('../src/modules/ventas-cajas/ventas.consultas.service');
const cobro = require('../src/modules/ventas-cajas/ventas.service');
const app = require('../src/app');
let server, base;

before(async () => {
  server = app.listen(0, '127.0.0.1');
  await new Promise((resolve, reject) => { server.once('listening', resolve); server.once('error', reject); });
  base = 'http://127.0.0.1:' + server.address().port;
});
after(async () => { await new Promise(resolve => server.close(resolve)); await db.close(); });
beforeEach(() => { mock.method(db, 'query', async () => { throw new Error('Esta suite no debe conectarse a SQL Server.'); }); });
afterEach(() => mock.restoreAll());

async function request(route, { method = 'GET', body, usuario = { id: 7, rol: 'CAJERO', sucursal_id: 1 } } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (usuario) headers.Authorization = 'Bearer ' + jwt.sign(usuario, process.env.JWT_SECRET, { expiresIn: '5m' });
  const res = await fetch(base + route, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) });
  const text = await res.text();
  return { status: res.status, data: res.headers.get('content-type')?.includes('json') ? JSON.parse(text) : text };
}

test('la aplicacion inicia sin el archivo pendiente de Caja y responde health', async () => {
  assert.equal((await request('/api/health', { usuario: null })).status, 200);
  assert.equal((await request('/api/cajas', { usuario: null })).status, 404);
});

test('todas las rutas POS y catalogos exigen JWT', async () => {
  for (const route of ['/api/ventas','/api/ventas/1','/api/ventas/clientes','/api/catalogos/metodos-pago','/api/catalogos/tipos-documento']) {
    assert.equal((await request(route, { usuario: null })).status, 401, route);
  }
  for (const route of ['/api/ventas','/api/ventas/clientes']) {
    assert.equal((await request(route, { usuario: null, method:'POST', body:{} })).status, 401);
  }
});

test('registrar cliente normaliza datos y admite consumidor final sin NIT', async () => {
  mock.method(models.Cliente, 'create', async data => ({ id: 51, ...data }));
  const result = await request('/api/ventas/clientes', { method:'POST', body:{ nombre:'  Ana  ', correo:'   ', nit:'' } });
  assert.equal(result.status, 201);
  assert.equal(result.data.cliente.nombre, 'Ana');
  assert.equal(result.data.cliente.nit, null);
  assert.equal(result.data.cliente.correo, null);
});

test('datos invalidos de clientes producen 400, incluido correo numerico del ZIP', async () => {
  const create = mock.method(models.Cliente, 'create', async () => { throw new Error('No debe guardar'); });
  for (const body of [null, [], {}, {nombre:' '}, {nombre:'a'.repeat(151)}, {nombre:'Ana',correo:123}, {nombre:'Ana',correo:'invalido'}, {nombre:'Ana',nit:123}, {nombre:'Ana',id:1}]) {
    assert.equal((await request('/api/ventas/clientes', {method:'POST',body})).status, 400, JSON.stringify(body));
  }
  assert.equal(create.mock.calls.length, 0);
});

test('NIT duplicado devuelve 409 sin filtrar errores SQL', async () => {
  mock.method(models.Cliente, 'create', async () => { const e=new Error('SQL secreto'); e.name='SequelizeUniqueConstraintError'; throw e; });
  const result=await request('/api/ventas/clientes', {method:'POST',body:{nombre:'Ana',nit:'123'}});
  assert.equal(result.status,409);
  assert.ok(!JSON.stringify(result.data).includes('SQL secreto'));
});

test('clientes usa limite, offset y busqueda sin confundir /clientes con un ID', async () => {
  mock.method(models.Cliente, 'findAndCountAll', async options => {
    assert.equal(options.limit,2); assert.equal(options.offset,2);
    assert.equal(options.where[Op.or][0].nombre[Op.like],'%Ana%');
    return {rows:[{id:3,nombre:'Ana'}],count:5};
  });
  const result=await request('/api/ventas/clientes?busqueda=Ana&pagina=2&limite=2');
  assert.equal(result.status,200);
  assert.equal(result.data.paginacion.total_paginas,3);
});

test('consultas rechazan paginacion malformada, campos repetidos y desbordamientos', async () => {
  for (const route of ['/api/ventas','/api/ventas/clientes']) {
    for (const query of ['pagina=1abc','pagina=0','limite=-1','limite=101','pagina=9007199254740993','pagina=2147483647&limite=100','limite=1&limite=2']) {
      assert.equal((await request(route+'?'+query)).status,400,query);
    }
  }
});

test('historial filtra fecha, estado y documento; limita al cajero a su sucursal', async () => {
  mock.method(models.Venta, 'findAndCountAll', async options => {
    assert.equal(options.limit,10); assert.equal(options.offset,10);
    assert.equal(options.where.sucursal_id,1);
    assert.equal(options.where.tipo_documento_id,3);
    assert.equal(options.where.estado,'CONFIRMADA');
    assert.equal(options.where.numero_documento[Op.like],'%CCF%');
    assert.equal(options.where.fecha[Op.gte].toISOString(),'2024-02-29T00:00:00.000Z');
    assert.equal(options.where.fecha[Op.lte].toISOString(),'2024-02-29T23:59:59.000Z');
    assert.deepEqual(options.include.find(i=>i.model===models.Usuario).attributes,['id']);
    return {rows:[],count:0};
  });
  const result=await request('/api/ventas?fecha_desde=2024-02-29&fecha_hasta=2024-02-29&estado=confirmada&tipo_documento_id=3&numero_documento=CCF&pagina=2&limite=10');
  assert.equal(result.status,200); assert.equal(result.data.paginacion.total,0);
});

test('historial rechaza fechas imposibles, rangos invertidos e identificadores invalidos', async () => {
  for (const query of ['fecha_desde=2026-02-30','fecha_desde=2026-13-01','fecha_desde=0000-01-01','fecha_desde=','fecha_desde=2026-12-01&fecha_hasta=2026-11-01','estado=OTRO','tipo_documento_id=2x','sucursal_id=2147483648','numero_documento=x&numero_documento=y']) {
    assert.equal((await request('/api/ventas?'+query)).status,400,query);
  }
});

test('cajero no puede consultar ventas de otra sucursal; ADMIN puede filtrar', async () => {
  assert.equal((await request('/api/ventas?sucursal_id=2')).status,403);
  assert.equal((await request('/api/ventas',{usuario:{id:7,rol:'CAJERO'}})).status,403);
  mock.method(models.Venta, 'findAndCountAll', async options => {assert.equal(options.where.sucursal_id,2);return {rows:[],count:0};});
  assert.equal((await request('/api/ventas?sucursal_id=2',{usuario:{id:1,rol:'ADMIN'}})).status,200);
});

test('detalle conserva BIGINT, incluye documento, productos y pagos, y oculta datos de usuario', async () => {
  mock.method(models.Venta,'findOne',async options => {
    assert.equal(options.where.id,'9007199254740993'); assert.equal(options.where.sucursal_id,1);
    assert.deepEqual(options.include.find(i=>i.model===models.Usuario).attributes,['id']);
    assert.ok(options.include.find(i=>i.model===models.Correlativo));
    assert.ok(options.include.find(i=>i.model===models.VentaDetalle).separate);
    assert.ok(options.include.find(i=>i.model===models.VentaPago).separate);
    return {id:options.where.id,VentaDetalles:[{cantidad:'2.000',precio_unitario:'5.65'}],VentaPagos:[{monto:'11.30'}],TipoDocumento:{codigo:'FCF'}};
  });
  const result=await request('/api/ventas/9007199254740993');
  assert.equal(result.status,200);assert.equal(result.data.venta.id,'9007199254740993');
});

test('detalle devuelve 400 para IDs invalidos y 404 si no existe en la sucursal', async () => {
  for (const id of ['0','-1','abc','1.2','9223372036854775808']) assert.equal((await request('/api/ventas/'+id)).status,400);
  mock.method(models.Venta,'findOne',async ()=>null);
  assert.equal((await request('/api/ventas/999')).status,404);
});

test('catalogos existentes quedan conectados y el menu de Inventario conserva su ruta', async () => {
  mock.method(models.MetodoPago,'findAll',async ()=>[{id:1,nombre:'Efectivo'}]);
  mock.method(models.TipoDocumento,'findAll',async ()=>[{id:2,codigo:'FCF'}]);
  assert.equal((await request('/api/catalogos/metodos-pago')).status,200);
  assert.equal((await request('/api/catalogos/tipos-documento')).status,200);
  assert.equal((await request('/api/inventario/productos',{usuario:null})).status,401);
});

test('POST de ventas mantiene la ruta y los errores de su validador actual', async () => {
  mock.method(cobro,'registrarVenta',async ()=>{throw new Error('No debe llegar al cobro');});
  const venta={sucursal_id:1,turno_id:1,tipo_documento:'FACTURA',items:[{producto_id:1,cantidad:1}],pagos:[{metodo:'EFECTIVO',monto:'11.30'}]};
  for (const body of [{...venta,items:[]},{...venta,pagos:[]},{...venta,items:[{producto_id:1,cantidad:-1}]},{...venta,items:[{producto_id:1,cantidad:1,precio_unitario:0.01}]}]) {
    assert.equal((await request('/api/ventas',{method:'POST',body})).status,400);
  }
});

test('regresion del cobro: FCF/CCF, IVA incluido, pagos divididos y rollback', async () => {
  const comprobar = async (nombre, ejecutar) => ejecutar();
  let state, tx;
  const preparar=()=>{state={ultimo:'0',ventas:[],detalles:[],pagos:[],stock:'10.000',movimientos:[]};};
  preparar();
  mock.method(db,'transaction',async callback=>{
    const anterior=structuredClone(state);tx={};
    try{return await callback(tx);}catch(e){state=anterior;throw e;}
  });
  mock.method(db,'query',async (sql,options)=>{
    assert.equal(options.transaction,tx);
    if(sql.includes('FROM turnos_caja')) return [{id:1,caja_id:1,usuario_id:7,estado:'ABIERTO'}];
    if(sql.includes('FROM correlativos')) return [{id:1,serie:'PRUEBA',ultimo_numero:state.ultimo}];
    if(sql.includes('FROM inventario_sucursal')) return [{stock_actual:state.stock}];
    throw new Error('Consulta inesperada');
  });
  mock.method(models.Usuario,'findByPk',async ()=>({id:7,activo:true,empleado_id:1,Rol:{nombre:'CAJERO'}}));
  mock.method(models.Empleado,'findByPk',async ()=>({id:1,activo:true,sucursal_id:1}));
  mock.method(models.Caja,'findByPk',async ()=>({id:1,activa:true,sucursal_id:1}));
  mock.method(models.TipoDocumento,'findOne',async options=>({id:2,codigo:options.where.codigo[Op.in][0],aplica_iva:true}));
  mock.method(models.Cliente,'findByPk',async ()=>({id:2,nit:'0614-prueba',nrc:'123-prueba'}));
  mock.method(models.Correlativo,'update',async (data,options)=>{assert.equal(options.transaction,tx);state.ultimo=data.ultimo_numero;return [1];});
  mock.method(models.Producto,'findByPk',async id=>Number(id)===1?{id:1,nombre:'Producto',precio_venta:'5.65',activo:true,tipo:'REVENTA',item_id:1}:null);
  mock.method(models.MetodoPago,'findAll',async ()=>[{id:1,nombre:'Efectivo',activo:true},{id:2,nombre:'Tarjeta',activo:true,requiere_referencia:true}]);
  mock.method(models.ItemInventario,'findByPk',async ()=>({id:1,activo:true,costo_promedio:'1.0000'}));
  for(const [name,key] of [['Venta','ventas'],['VentaDetalle','detalles'],['VentaPago','pagos'],['MovimientoInventario','movimientos']]) {
    mock.method(models[name],'create',async (data,options)=>{assert.equal(options.transaction,tx);const row={id:state[key].length+1,...data};state[key].push(row);return row;});
  }
  mock.method(models.InventarioSucursal,'update',async (data,options)=>{assert.equal(options.transaction,tx);state.stock=data.stock_actual;return [1];});
  const venta=()=>({sucursal_id:1,turno_id:1,tipo_documento:'FACTURA',items:[{producto_id:1,cantidad:2}],pagos:[{metodo:'EFECTIVO',monto:'5.00'},{metodo:'TARJETA',monto:'6.30',referencia:'POS-test'}]});
  await comprobar('FCF y CCF calculan 10.00 de base, 1.30 de IVA y 11.30 de total',async()=>{
    for(const tipo of ['FACTURA','CCF']) {
      preparar();const result=await cobro.registrarVenta({...venta(),tipo_documento:tipo,cliente_id:tipo==='CCF'?2:null},7);
      assert.equal(result.venta.subtotal,'10.00');assert.equal(result.venta.iva,'1.30');assert.equal(result.venta.total,'11.30');
      assert.equal(result.venta.tipo_documento,tipo);assert.equal(state.pagos.length,2);assert.equal(state.stock,'8.000');assert.equal(state.ultimo,'1');
    }
  });
  await comprobar('pagos incompletos y productos inexistentes no consumen correlativo',async()=>{
    for(const datos of [{...venta(),pagos:[{metodo:'EFECTIVO',monto:'1.00'}]},{...venta(),items:[{producto_id:999,cantidad:1}]},{...venta(),tipo_documento:'CCF'}]) {
      preparar();await assert.rejects(cobro.registrarVenta(datos,7));assert.equal(state.ultimo,'0');assert.equal(state.ventas.length,0);assert.equal(state.stock,'10.000');
    }
  });
  await comprobar('error de stock al final revierte encabezado, detalles, pagos y numero',async()=>{
    preparar();state.stock='1.000';await assert.rejects(cobro.registrarVenta(venta(),7),/Existencias insuficientes/);
    assert.equal(state.ultimo,'0');assert.equal(state.ventas.length,0);assert.equal(state.detalles.length,0);assert.equal(state.pagos.length,0);assert.equal(state.stock,'1.000');
  });
  await comprobar('dos cobros consecutivos obtienen numeros distintos',async()=>{
    preparar();const a=await cobro.registrarVenta(venta(),7);const b=await cobro.registrarVenta(venta(),7);
    assert.equal(a.venta.numero_documento,'PRUEBA-00000001');assert.equal(b.venta.numero_documento,'PRUEBA-00000002');
  });
});
