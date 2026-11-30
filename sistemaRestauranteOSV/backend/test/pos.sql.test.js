'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { randomUUID } = require('node:crypto');

// Opt-in: usa SQL Server y HTTP reales; crea cliente y venta de prueba y los elimina.
// Los cobros de prueba se revierten. No abre/cierra turnos ni ejecuta migraciones.
test('POS con SQL Server: clientes, historial, detalle, catalogos e integracion existente', {
  skip: process.env.RUN_POS_SQL_TESTS !== '1', timeout: 60000
}, async t => {
  const db = require('../src/config/database');
  const { Cliente, Venta, VentaDetalle, VentaPago, Usuario, Rol, Empleado, TipoDocumento, Correlativo, TurnoCaja } = require('../src/models');
  process.env.JWT_SECRET = process.env.JWT_SECRET || 'solo-pruebas-pos-sql';
  const jwt = require('jsonwebtoken');
  const app = require('../src/app');
  const marca = 'POS-' + randomUUID().replace(/\d/g, d => String.fromCharCode(65 + Number(d)));
  const nit = randomUUID().replaceAll('-', '').slice(0,20);
  let server, base, clienteId, usuario;
  const ventasTemporales = [];
  const token = payload => jwt.sign(payload, process.env.JWT_SECRET, { expiresIn:'5m' });
  async function request(route, { method='GET', body, payload=usuario }={}) {
    const response = await fetch(base+route, {
      method, headers:{ Authorization:'Bearer '+token(payload), 'Content-Type':'application/json' },
      body:body===undefined?undefined:JSON.stringify(body), signal:AbortSignal.timeout(15000)
    });
    const text=await response.text();
    return {status:response.status,data:response.headers.get('content-type')?.includes('json')?JSON.parse(text):text};
  }
  try {
    await db.authenticate();
    const cajero=await Usuario.findOne({where:{activo:true},include:[{model:Rol,where:{nombre:'CAJERO'}},{model:Empleado,where:{activo:true}}]});
    assert.ok(cajero,'Se necesita un cajero de demostracion activo.');
    usuario={id:cajero.id,rol:'CAJERO',sucursal_id:cajero.Empleado.sucursal_id};
    server=app.listen(0,'127.0.0.1');
    await new Promise((resolve,reject)=>{server.once('listening',resolve);server.once('error',reject);});
    base='http://127.0.0.1:'+server.address().port;
    await t.test('health, autenticacion e Inventario conservan sus rutas', async()=>{
      assert.equal((await request('/api/health')).status,200);
      assert.equal((await request('/api/auth/me')).status,200);
      assert.equal((await request('/api/inventario/productos')).status,200);
    });
    await t.test('cliente real: alta, busqueda, datos CCF y NIT duplicado', async()=>{
      const body={nombre:marca,nit,nrc:'123456-7',giro:'Prueba POS',direccion:'San Salvador',correo:'pos@example.com'};
      const created=await request('/api/ventas/clientes',{method:'POST',body});
      assert.equal(created.status,201,JSON.stringify(created.data));
      clienteId=created.data.cliente.id;
      assert.equal(created.data.cliente.nit,nit);
      assert.equal((await request('/api/ventas/clientes',{method:'POST',body})).status,409);
      const list=await request('/api/ventas/clientes?busqueda='+encodeURIComponent(marca)+'&pagina=1&limite=1');
      assert.equal(list.status,200,JSON.stringify(list.data));
      assert.equal(list.data.paginacion.total,1);assert.equal(list.data.datos[0].id,clienteId);
      assert.equal((await request('/api/ventas/clientes',{method:'POST',body:{nombre:marca,correo:42}})).status,400);
      const injection=await request('/api/ventas/clientes?busqueda='+encodeURIComponent("' OR 1=1--"));
      assert.equal(injection.status,200);assert.equal(injection.data.paginacion.total,0);
    });
    await t.test('historial real pagina y filtra por documento y dia completo',async()=>{
      const sample=await Venta.findOne({where:{sucursal_id:usuario.sucursal_id},order:[['id','DESC']]});
      assert.ok(sample,'Se necesita una venta de demostracion.');
      const day=new Date(sample.fecha).toISOString().slice(0,10);
      const result=await request('/api/ventas?numero_documento='+encodeURIComponent(sample.numero_documento)+'&fecha_desde='+day+'&fecha_hasta='+day+'&limite=100');
      assert.equal(result.status,200,JSON.stringify(result.data));
      assert.ok(result.data.datos.some(v=>String(v.id)===String(sample.id)));
      assert.ok(result.data.datos.every(v=>v.sucursal_id===usuario.sucursal_id));
      for(const venta of result.data.datos) assert.deepEqual(Object.keys(venta.Usuario),['id']);
      const second=await request('/api/ventas?pagina=2&limite=1');
      assert.equal(second.status,200);assert.equal(second.data.paginacion.pagina,2);
      assert.equal((await request('/api/ventas?fecha_desde=2026-02-30')).status,400);
      const otro=usuario.sucursal_id===1?2:1;
      assert.equal((await request('/api/ventas?sucursal_id='+otro)).status,403);
    });
    await t.test('detalle real incluye todas las lineas y pagos de FCF/CCF sin duplicarlos',async()=>{
      const history=await request('/api/ventas?limite=100');
      assert.equal(history.status,200);
      const samples=history.data.datos.filter(v=>['FCF','CCF'].includes(v.TipoDocumento.codigo));
      assert.ok(samples.some(v=>v.TipoDocumento.codigo==='FCF'));
      // Si la demo no incluye CCF, crear un documento temporal para probar su lectura.
      // Se reutilizan turno/correlativo existentes sin abrirlos ni incrementar numeros.
      if(!samples.some(v=>v.TipoDocumento.codigo==='CCF')) {
        const sample=samples.find(v=>v.TipoDocumento.codigo==='FCF');
        const tipo=await TipoDocumento.findOne({where:{codigo:'CCF'}});
        const correlativo=await Correlativo.findOne({where:{sucursal_id:usuario.sucursal_id,tipo_documento_id:tipo.id,activo:true}});
        assert.ok(correlativo,'Se necesita una serie CCF de demostracion.');
        const linea=await VentaDetalle.findOne({where:{venta_id:sample.id}});
        const pago=await VentaPago.findOne({where:{venta_id:sample.id}});
        const temporal=await db.transaction(async transaction=>{
          const venta=await Venta.create({sucursal_id:usuario.sucursal_id,turno_id:sample.turno_id,cliente_id:clienteId,tipo_documento_id:tipo.id,correlativo_id:correlativo.id,numero_documento:marca,subtotal:'10.00',iva:'1.30',total:'11.30',estado:'CONFIRMADA',usuario_id:usuario.id},{transaction});
          for(let n=0;n<2;n++) await VentaDetalle.create({venta_id:venta.id,producto_id:linea.producto_id,cantidad:'1.000',precio_unitario:'5.65',subtotal:'5.65'},{transaction});
          for(const monto of ['5.00','6.30']) await VentaPago.create({venta_id:venta.id,metodo_pago_id:pago.metodo_pago_id,monto,referencia:marca},{transaction});
          return venta;
        });
        ventasTemporales.push({id:temporal.id,numero_documento:marca});
        samples.push({id:temporal.id,TipoDocumento:{codigo:'CCF'}});
      }
      for(const codigo of ['FCF','CCF']) {
        const sample=samples.find(v=>v.TipoDocumento.codigo===codigo);
        const detail=await request('/api/ventas/'+sample.id);
        assert.equal(detail.status,200,JSON.stringify(detail.data));
        const venta=detail.data.venta;
        assert.equal(venta.TipoDocumento.codigo,codigo);
        assert.ok(venta.Correlativo.serie);
        assert.equal(venta.VentaDetalles.length,await VentaDetalle.count({where:{venta_id:sample.id}}));
        assert.equal(venta.VentaPagos.length,await VentaPago.count({where:{venta_id:sample.id}}));
        assert.ok(venta.VentaDetalles.every(d=>d.Producto.nombre));
        assert.ok(venta.VentaPagos.every(p=>p.MetodoPago.nombre));
        if(codigo==='CCF' && venta.numero_documento===marca) {
          assert.equal(venta.VentaDetalles.length,2);assert.equal(venta.VentaPagos.length,2);assert.equal(venta.Cliente.nit,nit);
        }
        assert.deepEqual(Object.keys(venta.Usuario),['id']);
      }
      assert.equal((await request('/api/ventas/9223372036854775807')).status,404);
    });
    await t.test('el cobro conserva el rechazo de turnos cerrados sin registrar ventas',async()=>{
      const turno=await TurnoCaja.findOne({where:{usuario_id:usuario.id,estado:'CERRADO'}});
      assert.ok(turno,'Se necesita un turno cerrado de demostracion.');
      const response=await request('/api/ventas',{method:'POST',body:{sucursal_id:usuario.sucursal_id,turno_id:String(turno.id),tipo_documento:'FACTURA',items:[{producto_id:1,cantidad:1}],pagos:[{metodo:'EFECTIVO',monto:'1.00'}]}});
      assert.equal(response.status,400);assert.match(response.data.error,/turno.*cerrado/i);
    });
    await t.test('cobro real FCF/CCF con pagos divididos dentro de una transaccion revertida',async sub=>{
      const [disponibles]=await db.query(`SELECT TOP 1 t.id AS turno_id, u.id AS usuario_id, c.sucursal_id,
        p.id AS producto_id, p.precio_venta, i.stock_actual, i.item_id
        FROM turnos_caja t JOIN cajas c ON c.id=t.caja_id AND c.activa=1
        JOIN usuarios u ON u.id=t.usuario_id AND u.activo=1
        JOIN roles r ON r.id=u.rol_id AND r.nombre='CAJERO'
        JOIN empleados e ON e.id=u.empleado_id AND e.activo=1 AND e.sucursal_id=c.sucursal_id
        JOIN inventario_sucursal i ON i.sucursal_id=c.sucursal_id AND i.stock_actual>=2
        JOIN productos p ON p.item_id=i.item_id AND p.tipo='REVENTA' AND p.activo=1 AND p.precio_venta>0
        JOIN items_inventario item ON item.id=i.item_id AND item.activo=1
        WHERE t.estado='ABIERTO' ORDER BY t.id,p.id`);
      assert.ok(disponibles.length,'Se necesita un turno abierto y un producto de reventa disponible.');
      const f=disponibles[0];
      const [clientesCCF]=await db.query("SELECT TOP 1 id FROM clientes WHERE LEN(LTRIM(RTRIM(nit)))>0 AND LEN(LTRIM(RTRIM(nrc)))>0 ORDER BY id");
      assert.ok(clientesCCF.length,'Se necesita un cliente CCF de demostracion.');
      const payload={id:f.usuario_id,rol:'CAJERO',sucursal_id:f.sucursal_id};
      const [anteriores]=await db.query('SELECT id,ultimo_numero FROM correlativos WHERE sucursal_id=:sucursal',{replacements:{sucursal:f.sucursal_id}});
      const importe=BigInt(Math.round(Number(f.precio_venta)*100))*2n;
      const decimal=centavos=>(Number(centavos)/100).toFixed(2);
      const body=tipo=>({sucursal_id:f.sucursal_id,turno_id:String(f.turno_id),tipo_documento:tipo,cliente_id:tipo==='CCF'?clientesCCF[0].id:null,items:[{producto_id:f.producto_id,cantidad:2}],pagos:[{metodo:'EFECTIVO',monto:decimal(importe/2n)},{metodo:'TARJETA',monto:decimal(importe-importe/2n),referencia:marca}]});
      const ids=[];
      const transaction=await db.transaction();
      const override=sub.mock.method(db,'transaction',async callback=>callback(transaction));
      try {
        for(const tipo of ['FACTURA','CCF']) {
          const result=await request('/api/ventas',{method:'POST',body:body(tipo),payload});
          assert.equal(result.status,201,JSON.stringify(result.data));
          ids.push(result.data.id);
          const baseCentavos=BigInt(Math.round(Number(decimal(importe))/1.13*100));
          assert.equal(result.data.total,decimal(importe));
          assert.equal(result.data.subtotal,decimal(baseCentavos));
          assert.equal(result.data.iva,decimal(importe-baseCentavos));
          assert.equal(result.data.tipo_documento,tipo);
          assert.equal(await VentaDetalle.count({where:{venta_id:result.data.id},transaction}),1);
          assert.equal(await VentaPago.count({where:{venta_id:result.data.id},transaction}),2);
        }
        assert.notEqual(ids[0],ids[1]);
      } finally {override.mock.restore();await transaction.rollback();}
      assert.equal(await Venta.count({where:{id:ids}}),0);
      const [stock]=await db.query('SELECT stock_actual FROM inventario_sucursal WHERE sucursal_id=:sucursal AND item_id=:item',{replacements:{sucursal:f.sucursal_id,item:f.item_id}});
      assert.equal(String(stock[0].stock_actual),String(f.stock_actual));
      const [posteriores]=await db.query('SELECT id,ultimo_numero FROM correlativos WHERE sucursal_id=:sucursal',{replacements:{sucursal:f.sucursal_id}});
      assert.deepEqual(posteriores,anteriores);
      // Ahora usar la transaccion original del servicio: debe revertir sus propios errores.
      const invalid=body('FACTURA');invalid.pagos=[{metodo:'EFECTIVO',monto:'0.01'}];
      assert.equal((await request('/api/ventas',{method:'POST',body:invalid,payload})).status,409);
      const cantidad=Math.floor(Number(f.stock_actual))+1;
      const sinStock=body('FACTURA');sinStock.items[0].cantidad=cantidad;
      sinStock.pagos=[{metodo:'EFECTIVO',monto:(Number(f.precio_venta)*cantidad).toFixed(2)}];
      const fallo=await request('/api/ventas',{method:'POST',body:sinStock,payload});
      assert.equal(fallo.status,409);assert.match(fallo.data.error,/Existencias insuficientes/);
      const [finales]=await db.query('SELECT id,ultimo_numero FROM correlativos WHERE sucursal_id=:sucursal',{replacements:{sucursal:f.sucursal_id}});
      assert.deepEqual(finales,anteriores);
    });
    await t.test('catalogos de metodos y documentos se leen de SQL Server' ,async()=>{
      const pagos=await request('/api/catalogos/metodos-pago');assert.equal(pagos.status,200);
      assert.ok(pagos.data.some(m=>m.nombre==='Efectivo'));
      const tipos=await request('/api/catalogos/tipos-documento');assert.equal(tipos.status,200);
      assert.ok(tipos.data.some(d=>d.codigo==='FCF'));assert.ok(tipos.data.some(d=>d.codigo==='CCF'));
    });
  } finally {
    try {
      await db.transaction(async transaction=>{
        for(const propia of ventasTemporales) {
          const venta=await Venta.findOne({where:propia,transaction});
          if(venta) {
            await VentaPago.destroy({where:{venta_id:venta.id},transaction});
            await VentaDetalle.destroy({where:{venta_id:venta.id},transaction});
            await Venta.destroy({where:propia,transaction});
          }
        }
        await Cliente.destroy({where:{nombre:marca,nit},transaction});
      });
      assert.equal(await Cliente.count({where:{nit,nombre:marca}}),0,'El cliente de prueba debe retirarse.');
    } finally {
      if(server) await new Promise(resolve=>server.close(resolve));
      await db.close();
    }
  }
});
