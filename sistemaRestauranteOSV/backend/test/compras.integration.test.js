'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { randomUUID } = require('node:crypto');

test('SQL real y HTTP: cuentas, pagos, concurrencia y rollback', {
  skip: process.env.RUN_SQL_TESTS !== '1', timeout: 60000
}, async (t) => {
  const sequelize = require('../src/config/database');
  const { QueryTypes } = require('sequelize');
  const { Compra, Proveedor, Sucursal, CuentaPorPagar, PagoProveedor, MetodoPago, TipoDocumento } = require('../src/models');
  const { crearCuentaPorPagar, obtenerCuentaPagar } = require('../src/modules/compras/cuentas-pagar/cuentasPorPagar.service');
  const { ErrorCuenta, hoyLocal, calcularVencimiento } = require('../src/modules/compras/cuentas-pagar/cuentasPorPagar.validator');
  process.env.JWT_SECRET = process.env.JWT_SECRET || 'solo-pruebas-compras-integration';
  const app = require('../src/app');
  const jwt = require('jsonwebtoken');
  const marca = 'CXP-TEST-' + randomUUID();
  const compras = [];
  let fixtures;
  let server;
  let base;

  const headers = (rol) => ({
    Authorization: 'Bearer ' + jwt.sign({ id: 1, rol }, process.env.JWT_SECRET, { expiresIn: '5m' }),
    'Content-Type': 'application/json'
  });
  async function peticion(ruta, { rol = 'ADMIN', method = 'GET', body } = {}) {
    const response = await fetch(base + ruta, {
      method, headers: rol === null ? {} : headers(rol),
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: AbortSignal.timeout(15000)
    });
    return { status: response.status, data: await response.json() };
  }
  const rutaCuenta = (id) => '/api/cuentas-por-pagar/' + id;
  const abonar = (id, monto, extras = {}) => peticion(rutaCuenta(id) + '/pagos', {
    method: 'POST',
    body: { monto, metodo_pago_id: fixtures.metodo.id, referencia: marca, ...extras }
  });
  function datosCompra(extras = {}) {
    return {
      proveedor_id: fixtures.proveedor.id, sucursal_id: fixtures.sucursal.id,
      numero_factura: 'CXP-' + randomUUID(), fecha: hoyLocal(),
      subtotal: '100.00', iva: '13.00', total: '113.00',
      condicion: 'CREDITO', tipo: 'COSTO', ...extras
    };
  }
  async function crearCompra(extras = {}) {
    const datos = datosCompra(extras);
    const compra = await sequelize.transaction(transaction => Compra.create(datos, { transaction }));
    compras.push(compra.id);
    const cuenta = await CuentaPorPagar.findOne({ where: { compra_id: compra.id } });
    return { compra, cuenta, datos };
  }
  async function limpiar() {
    if (!fixtures) return;
    await sequelize.transaction(async transaction => {
      const propias = await CuentaPorPagar.findAll({ where: { compra_id: compras }, transaction });
      const ids = propias.map(cuenta => cuenta.id);
      if (ids.length) await PagoProveedor.destroy({ where: { cuenta_id: ids }, transaction });
      if (compras.length) {
        await CuentaPorPagar.destroy({ where: { compra_id: compras }, transaction });
        await Compra.destroy({ where: { id: compras, proveedor_id: fixtures.proveedor.id }, transaction });
      }
      await Proveedor.destroy({ where: { id: fixtures.proveedor.id, nombre: marca }, transaction });
      await Sucursal.destroy({ where: { id: fixtures.sucursal.id, nombre: marca }, transaction });
      await MetodoPago.destroy({ where: { id: [fixtures.metodo.id, fixtures.inactivo.id] }, transaction });
      await TipoDocumento.destroy({ where: { id: fixtures.tipo.id, nombre: marca }, transaction });
    });
    assert.equal(await Compra.count({ where: { proveedor_id: fixtures.proveedor.id } }), 0);
    assert.equal(await Proveedor.count({ where: { nombre: marca } }), 0);
    assert.equal(await Sucursal.count({ where: { nombre: marca } }), 0);
    assert.equal(await MetodoPago.count({ where: { id: [fixtures.metodo.id, fixtures.inactivo.id] } }), 0);
    assert.equal(await TipoDocumento.count({ where: { nombre: marca } }), 0);
    fixtures = null;
  }

  try {
    await sequelize.authenticate();
    // Datos exclusivos de esta ejecucion. Se confirman para probar conexiones
    // independientes y se eliminan por sus IDs en finally. No se ejecutan seeders.
    fixtures = await sequelize.transaction(async transaction => ({
      proveedor: await Proveedor.create({ nombre: marca, dias_credito: 30 }, { transaction }),
      sucursal: await Sucursal.create({ nombre: marca, direccion: 'Prueba automatizada temporal' }, { transaction }),
      metodo: await MetodoPago.create({ nombre: marca, requiere_referencia: true }, { transaction }),
      inactivo: await MetodoPago.create({ nombre: marca + '-NO', activo: false }, { transaction }),
      tipo: await TipoDocumento.create({ nombre: marca, codigo: randomUUID().slice(0, 20) }, { transaction })
    }));
    server = app.listen(0, '127.0.0.1');
    await new Promise((resolve, reject) => { server.once('listening', resolve); server.once('error', reject); });
    base = 'http://127.0.0.1:' + server.address().port;

    await t.test('API real: JWT, roles y catalogos leidos de SQL', async () => {
      const rutas = ['/api/compras', '/api/compras/catalogos', '/api/proveedores', '/api/cuentas-por-pagar'];
      for (const ruta of rutas) {
        assert.equal((await peticion(ruta, { rol: null })).status, 401, ruta + ' exige JWT');
        for (const rol of ['CAJERO', 'COCINERO']) {
          assert.equal((await peticion(ruta, { rol })).status, 403, rol + ' no accede a ' + ruta);
        }
        for (const rol of ['ADMIN', 'GERENTE', 'BODEGUERO']) {
          assert.equal((await peticion(ruta, { rol })).status, 200, rol + ' accede a ' + ruta);
        }
      }
      const metodos = await peticion('/api/catalogos/metodos-pago', { rol: 'CAJERO' });
      assert.equal(metodos.status, 200);
      assert.ok(metodos.data.some(metodo => metodo.id === fixtures.metodo.id && metodo.requiere_referencia));
      assert.ok(!metodos.data.some(metodo => metodo.id === fixtures.inactivo.id));
      const tipos = await peticion('/api/catalogos/tipos-documento');
      assert.equal(tipos.status, 200);
      assert.ok(tipos.data.some(tipo => tipo.id === fixtures.tipo.id));
    });

    await t.test('Credito crea deuda exacta, vencimiento e idempotencia; contado no crea deuda', async () => {
      const { compra, cuenta, datos } = await crearCompra();
      const detalle = await obtenerCuentaPagar(String(cuenta.id));
      assert.equal(detalle.monto_original, '113.00');
      assert.equal(detalle.saldo, '113.00');
      assert.equal(detalle.fecha_vencimiento, calcularVencimiento(datos.fecha, 30));
      await sequelize.transaction(transaction => crearCuentaPorPagar(compra.id, { transaction }));
      assert.equal(await CuentaPorPagar.count({ where: { compra_id: compra.id } }), 1);
      assert.equal((await crearCompra({ condicion: 'CONTADO' })).cuenta, null);
      await assert.rejects(Compra.create(datosCompra()), { status: 409 });
    });

    await t.test('HTTP a SQL: abono parcial, historial con fecha, pago completo y saldo cero', async () => {
      const { cuenta } = await crearCompra();
      const id = String(cuenta.id);
      const parcial = await abonar(id, '13.00');
      assert.equal(parcial.status, 201);
      assert.equal(parcial.data.cuenta.saldo, '100.00');
      const detalle = await peticion(rutaCuenta(id));
      assert.equal(detalle.status, 200);
      assert.equal(detalle.data.pagos.length, 1);
      assert.equal(detalle.data.pagos[0].monto, '13.00');
      assert.equal(detalle.data.pagos[0].metodo_pago_id, fixtures.metodo.id);
      assert.equal(detalle.data.pagos[0].referencia, marca);
      assert.ok(Number.isFinite(Date.parse(detalle.data.pagos[0].fecha)));
      const completo = await abonar(id, '100.00');
      assert.equal(completo.status, 201);
      assert.equal(completo.data.cuenta.saldo, '0.00');
      assert.equal(completo.data.cuenta.estado, 'PAGADA');
      assert.equal((await abonar(id, '0.01')).status, 409);
      assert.equal(await PagoProveedor.count({ where: { cuenta_id: id } }), 2);
      assert.equal((await CuentaPorPagar.findByPk(id)).estado, 'PAGADA');
    });

    await t.test('SQL conserva saldo ante sobrepago, metodo inactivo y datos invalidos', async () => {
      const { cuenta } = await crearCompra();
      const id = String(cuenta.id);
      assert.equal((await abonar(id, '113.01')).status, 409);
      for (const monto of ['0', '-1', '1.001', null, '10000000000.00']) {
        assert.equal((await abonar(id, monto)).status, 400);
      }
      assert.equal((await abonar(id, '1.00', { referencia: ' ' })).status, 400);
      assert.equal((await abonar(id, '1.00', { metodo_pago_id: fixtures.inactivo.id })).status, 400);
      assert.equal((await peticion(rutaCuenta('9223372036854775807'))).status, 404);
      assert.equal((await obtenerCuentaPagar(id)).saldo, '113.00');
      assert.equal(await PagoProveedor.count({ where: { cuenta_id: id } }), 0);
    });

    await t.test('Fallo despues de insertar abono revierte el INSERT real y conserva saldo', async () => {
      const { cuenta } = await crearCompra();
      const id = String(cuenta.id);
      const hook = 'pruebaRollbackAbono';
      let insercionReal = false;
      // El servicio usa SQL directo: observar el INSERT ya ejecutado, sin
      // sustituirlo ni depender de hooks de modelo que no se ejecutan.
      sequelize.addHook('afterQuery', hook, async (options, query) => {
        if (!/^\s*INSERT INTO \[pagos_proveedor\]/i.test(query.sql) ||
            String(options.replacements?.cuenta_id) !== id) return;
        assert.ok(options.transaction, 'El INSERT debe estar dentro de la transaccion.');
        const [fila] = await sequelize.query(
          'SELECT COUNT(*) AS cantidad FROM pagos_proveedor WHERE cuenta_id = :id',
          { replacements: { id }, type: QueryTypes.SELECT, transaction: options.transaction }
        );
        assert.equal(fila.cantidad, 1, 'El abono debe existir en SQL antes de provocar el fallo.');
        insercionReal = true;
        throw new ErrorCuenta('Fallo de prueba despues del INSERT.', 409);
      });
      try {
        const respuesta = await abonar(id, '13.00');
        assert.equal(insercionReal, true, 'La prueba debe alcanzar el INSERT real.');
        assert.equal(respuesta.status, 409);
        assert.match(respuesta.data.error, /Fallo de prueba despues del INSERT/);
      } finally { sequelize.removeHook('afterQuery', hook); }
      assert.equal(await PagoProveedor.count({ where: { cuenta_id: id } }), 0);
      assert.equal((await obtenerCuentaPagar(id)).saldo, '113.00');
      assert.equal((await abonar(id, '13.00')).status, 201);
      assert.equal(await PagoProveedor.count({ where: { cuenta_id: id } }), 1);
      assert.equal((await obtenerCuentaPagar(id)).saldo, '100.00');
    });

    await t.test('Fallo de creacion de deuda revierte tambien la compra real', async () => {
      const datos = datosCompra();
      const hook = 'pruebaRollbackCompra';
      CuentaPorPagar.addHook('beforeCreate', hook, () => {
        throw new ErrorCuenta('Fallo de prueba al crear deuda.', 409);
      });
      try {
        await assert.rejects(sequelize.transaction(transaction => Compra.create(datos, { transaction })), { status: 409 });
      } finally { CuentaPorPagar.removeHook('beforeCreate', hook); }
      assert.equal(await Compra.count({ where: { numero_factura: datos.numero_factura, proveedor_id: fixtures.proveedor.id } }), 0);
    });

    await t.test('Dos conexiones SQL concurrentes: un abono pasa y el sobrepago se rechaza', async () => {
      const { cuenta } = await crearCompra();
      const id = String(cuenta.id);
      const bloqueo = await sequelize.transaction();
      let solicitudes = [];
      let timer;
      const conexiones = new Set();
      let avisar;
      const ambas = new Promise(resolve => { avisar = resolve; });
      const hook = 'observarConcurrenciaReal';
      try {
        await sequelize.query('SELECT id FROM cuentas_por_pagar WITH (UPDLOCK, HOLDLOCK) WHERE id = :id', {
          replacements: { id }, type: QueryTypes.SELECT, transaction: bloqueo
        });
        // Solo observa el inicio de las consultas; no sustituye persistencia.
        sequelize.addHook('beforeQuery', hook, (options, query) => {
          if (options.type === QueryTypes.SELECT && options.transaction && options.transaction !== bloqueo) {
            conexiones.add(query.connection);
            if (conexiones.size >= 2) avisar();
          }
        });
        solicitudes = [abonar(id, '80.00'), abonar(id, '80.00')];
        await Promise.race([ambas, new Promise((resolve, reject) => {
          timer = setTimeout(() => reject(new Error('No se observaron dos conexiones concurrentes.')), 5000);
        })]);
        clearTimeout(timer);
        await bloqueo.rollback();
        const respuestas = await Promise.all(solicitudes);
        assert.deepEqual(respuestas.map(respuesta => respuesta.status).sort(), [201, 409]);
        assert.equal(conexiones.size, 2);
        assert.equal((await obtenerCuentaPagar(id)).saldo, '33.00');
        assert.equal(await PagoProveedor.count({ where: { cuenta_id: id } }), 1);
        t.diagnostic('Dos conexiones reales observaron la misma cuenta; solo se confirmo un pago de 80.00 sobre 113.00.');
      } finally {
        clearTimeout(timer);
        sequelize.removeHook('beforeQuery', hook);
        if (!bloqueo.finished) await bloqueo.rollback();
        await Promise.allSettled(solicitudes);
      }
    });

    await t.test('SQL: precision 0.30 - 0.10 y filtros de cuentas vencidas', async () => {
      const { cuenta } = await crearCompra({ fecha: '2000-01-01', subtotal: '0.30', iva: '0.00', total: '0.30' });
      const id = String(cuenta.id);
      const respuesta = await abonar(id, '0.10');
      assert.equal(respuesta.status, 201);
      assert.equal(respuesta.data.cuenta.saldo, '0.20');
      assert.equal(respuesta.data.cuenta.estado, 'VENCIDA');
      const listado = await peticion('/api/cuentas-por-pagar?estado=VENCIDA&proveedor_id=' +
        fixtures.proveedor.id + '&sucursal_id=' + fixtures.sucursal.id + '&limite=100');
      assert.equal(listado.status, 200);
      assert.ok(listado.data.some(fila => fila.id === id && fila.saldo === '0.20' && fila.estado === 'VENCIDA'));
      assert.equal((await peticion('/api/cuentas-por-pagar?estado=INVALIDO')).status, 400);
    });

    await t.test('Limpieza: no quedan compras, pagos ni catalogos de prueba', limpiar);
  } finally {
    if (server) await new Promise(resolve => server.close(resolve));
    try { await limpiar(); } finally { await sequelize.close(); }
  }
});
