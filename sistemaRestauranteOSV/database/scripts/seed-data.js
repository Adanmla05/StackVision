'use strict';

let bcrypt;
try { bcrypt = require('bcryptjs'); } catch { bcrypt = require('../../backend/node_modules/bcryptjs'); }

function validarTabla(tabla) {
  if (!/^[a-z_]+$/.test(tabla)) throw new Error('Nombre de tabla no permitido.');
}
function credencialDemo(usuario, indice) {
  const nombre = usuario.username.split('.')[0];
  return nombre.charAt(0).toUpperCase() + nombre.slice(1) + (2026 + indice % 3) +
    ['!', '*', '#', '$', '@'][indice % 5] + String(usuario.empleado_id).padStart(2, '0');
}
async function insertarDatosDemo(queryInterface, datos) {
  return queryInterface.sequelize.transaction(async transaction => {
    for (const [tabla, registros] of Object.entries(datos)) {
      validarTabla(tabla);
      const filas = await queryInterface.sequelize.query('SELECT TOP 1 1 AS existe FROM [' + tabla + ']', {
        type: 'SELECT', transaction
      });
      if (filas.length) throw new Error('El seeder no reemplaza datos existentes: ' + tabla + '.');
      const columnas = await queryInterface.describeTable(tabla, { transaction });
      // VALUES mixtos (INT y texto decimal) hacen que SQL Server intente convertir
      // '408.80' a INT. Todos los DECIMAL viajan como texto homogeneo y exacto.
      let rows = registros.map(row => Object.fromEntries(Object.entries(row).map(([campo, valor]) => [
        campo, valor != null && /DECIMAL|NUMERIC/i.test(columnas[campo]?.type || '') ? String(valor) : valor
      ])));
      if (tabla === 'usuarios') {
        rows = await Promise.all(rows.map(async (row, indice) => ({
          ...row, password_hash: await bcrypt.hash(process.env.SEED_PASSWORD || credencialDemo(row, indice), 10)
        })));
      }
      // IDs explicitos: las FK siguen siendo correctas aunque pruebas previas hayan
      // avanzado los contadores IDENTITY en una base que luego quedo vacia.
      const atributos = rows[0] && Object.hasOwn(rows[0], 'id') ? { id: { autoIncrement: true } } : {};
      for (let inicio = 0; inicio < rows.length; inicio += 50) {
        await queryInterface.bulkInsert(tabla, rows.slice(inicio, inicio + 50), { transaction }, atributos);
      }
    }
  });
}
async function retirarDatosDemo(queryInterface, datos) {
  return queryInterface.sequelize.transaction(async transaction => {
    for (const [tabla, registros] of Object.entries(datos).reverse()) {
      validarTabla(tabla);
      const [cantidad] = await queryInterface.sequelize.query('SELECT COUNT_BIG(*) n FROM [' + tabla + ']', {
        type: 'SELECT', transaction
      });
      if (Number(cantidad.n) !== registros.length) {
        throw new Error('No se eliminan datos de una tabla modificada: ' + tabla + '.');
      }
      await queryInterface.bulkDelete(tabla, null, { transaction });
    }
  });
}
module.exports = { insertarDatosDemo, retirarDatosDemo, credencialDemo };
