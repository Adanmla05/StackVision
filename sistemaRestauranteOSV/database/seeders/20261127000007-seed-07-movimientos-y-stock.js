'use strict';

/**
 * Seeder 07: Movimientos de inventario y saldos actuales de inventario por sucursal
 * @type {import('sequelize-cli').Migration}
 */
async function insertInChunks(queryInterface, tableName, rows, chunkSize, transaction) {
  for (let i = 0; i < rows.length; i += chunkSize) {
    const chunk = rows.slice(i, i + chunkSize);
    await queryInterface.bulkInsert(tableName, chunk, { transaction });
  }
}

module.exports = {
  async up(queryInterface) {
    const movimientosInventario = [
          {
                "sucursal_id": 1,
                "item_id": 1,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 4.85,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 2,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 2.45,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 3,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 3.2,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 4,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 2.9,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 5,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 3.4,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 6,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 3.6,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 7,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 6.5,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 8,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 5.2,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 9,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 6.8,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 10,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 4.9,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 11,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 4.1,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 12,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 2.75,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 13,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 3.9,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 14,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 3.5,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 15,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 2.6,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 16,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 4.2,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 17,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 3.8,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 18,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.75,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 19,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.85,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 20,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.9,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 21,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 3.5,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 22,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 1.25,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 23,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.65,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 24,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.25,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 25,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.75,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 26,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 1.8,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 27,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.8,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 28,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.45,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 29,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.68,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 30,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.82,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 31,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 1.15,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 32,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.72,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 33,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.6,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 34,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 2.35,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 35,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.3,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 36,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 3.1,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 37,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 1.2,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 38,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 4.9,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 39,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 3.25,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 40,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 2.4,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 41,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.45,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 42,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.45,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 43,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.42,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 44,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.43,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 45,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.25,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 46,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.95,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 47,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 1.15,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 48,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.95,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 49,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.55,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 50,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.52,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S01",
                "usuario_id": 1
          },
          {
                "sucursal_id": 2,
                "item_id": 1,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 4.85,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 2,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 2.45,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 3,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 3.2,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 4,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 2.9,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 5,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 3.4,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 6,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 3.6,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 7,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 6.5,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 8,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 5.2,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 9,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 6.8,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 10,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 4.9,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 11,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 4.1,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 12,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 2.75,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 13,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 3.9,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 14,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 3.5,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 15,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 2.6,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 16,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 4.2,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 17,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 3.8,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 18,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.75,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 19,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.85,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 20,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.9,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 21,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 3.5,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 22,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 1.25,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 23,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.65,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 24,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.25,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 25,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.75,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 26,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 1.8,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 27,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.8,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 28,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.45,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 29,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.68,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 30,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.82,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 31,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 1.15,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 32,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.72,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 33,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.6,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 34,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 2.35,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 35,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.3,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 36,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 3.1,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 37,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 1.2,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 38,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 4.9,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 39,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 3.25,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 40,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 2.4,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 41,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.45,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 42,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.45,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 43,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.42,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 44,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.43,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 45,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.25,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 46,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.95,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 47,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 1.15,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 48,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.95,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 49,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.55,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 50,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.52,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S02",
                "usuario_id": 11
          },
          {
                "sucursal_id": 3,
                "item_id": 1,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 4.85,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 2,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 2.45,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 3,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 3.2,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 4,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 2.9,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 5,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 3.4,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 6,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 3.6,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 7,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 6.5,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 8,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 5.2,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 9,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 6.8,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 10,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 4.9,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 11,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 4.1,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 12,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 2.75,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 13,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 3.9,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 14,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 3.5,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 15,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 2.6,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 16,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 4.2,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 17,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 3.8,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 18,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.75,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 19,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.85,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 20,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.9,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 21,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 3.5,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 22,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 1.25,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 23,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.65,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 24,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.25,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 25,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.75,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 26,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 1.8,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 27,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.8,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 28,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.45,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 29,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.68,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 30,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.82,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 31,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 1.15,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 32,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.72,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 33,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.6,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 34,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 2.35,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 35,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.3,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 36,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 3.1,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 37,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 1.2,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 38,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 4.9,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 39,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 3.25,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 40,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 2.4,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 41,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.45,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 42,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.45,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 43,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.42,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 44,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.43,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 45,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.25,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 46,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.95,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 47,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 1.15,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 48,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.95,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 49,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.55,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 50,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.52,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S03",
                "usuario_id": 21
          },
          {
                "sucursal_id": 4,
                "item_id": 1,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 4.85,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 2,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 2.45,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 3,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 3.2,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 4,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 2.9,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 5,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 3.4,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 6,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 3.6,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 7,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 6.5,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 8,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 5.2,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 9,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 6.8,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 10,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 4.9,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 11,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 4.1,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 12,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 2.75,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 13,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 3.9,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 14,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 3.5,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 15,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 2.6,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 16,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 4.2,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 17,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 3.8,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 18,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.75,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 19,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.85,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 20,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.9,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 21,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 3.5,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 22,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 1.25,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 23,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.65,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 24,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.25,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 25,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.75,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 26,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 1.8,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 27,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.8,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 28,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.45,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 29,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.68,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 30,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.82,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 31,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 1.15,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 32,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.72,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 33,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.6,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 34,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 2.35,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 35,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.3,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 36,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 3.1,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 37,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 1.2,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 38,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 4.9,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 39,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 3.25,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 40,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 2.4,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 41,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.45,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 42,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.45,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 43,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.42,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 44,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.43,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 45,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.25,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 46,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.95,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 47,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 1.15,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 48,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.95,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 49,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.55,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 50,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.52,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S04",
                "usuario_id": 31
          },
          {
                "sucursal_id": 5,
                "item_id": 1,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 4.85,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 2,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 2.45,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 3,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 3.2,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 4,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 2.9,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 5,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 3.4,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 6,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 3.6,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 7,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 6.5,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 8,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 5.2,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 9,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 6.8,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 10,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 4.9,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 11,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 4.1,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 12,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 2.75,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 13,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 3.9,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 14,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 3.5,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 15,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 2.6,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 16,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 4.2,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 17,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 3.8,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 18,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.75,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 19,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.85,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 20,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.9,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 21,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 3.5,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 22,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 1.25,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 23,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.65,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 24,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.25,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 25,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.75,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 26,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 1.8,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 27,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.8,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 28,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.45,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 29,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.68,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 30,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.82,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 31,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 1.15,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 32,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.72,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 33,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.6,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 34,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 2.35,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 35,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.3,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 36,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 3.1,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 37,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 1.2,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 38,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 4.9,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 39,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 3.25,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 40,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 2.4,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 41,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.45,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 42,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.45,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 43,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.42,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 44,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.43,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 45,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.25,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 46,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.95,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 47,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 1.15,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 48,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.95,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 49,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.55,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 50,
                "tipo": "AJUSTE",
                "cantidad": 50,
                "costo_unitario": 0.52,
                "fecha": "2026-10-01T08:00:00",
                "referencia": "INV-INICIAL-S05",
                "usuario_id": 41
          },
          {
                "sucursal_id": 1,
                "item_id": 4,
                "tipo": "COMPRA",
                "cantidad": 30,
                "costo_unitario": 2.9,
                "fecha": "2026-10-03T09:30:00",
                "referencia": "CCF-10013",
                "usuario_id": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 5,
                "tipo": "COMPRA",
                "cantidad": 40,
                "costo_unitario": 3.4,
                "fecha": "2026-10-03T09:30:00",
                "referencia": "CCF-10013",
                "usuario_id": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 6,
                "tipo": "COMPRA",
                "cantidad": 50,
                "costo_unitario": 3.6,
                "fecha": "2026-10-03T09:30:00",
                "referencia": "CCF-10013",
                "usuario_id": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 7,
                "tipo": "COMPRA",
                "cantidad": 40,
                "costo_unitario": 6.5,
                "fecha": "2026-10-05T09:30:00",
                "referencia": "CCF-10026",
                "usuario_id": 20
          },
          {
                "sucursal_id": 2,
                "item_id": 8,
                "tipo": "COMPRA",
                "cantidad": 50,
                "costo_unitario": 5.2,
                "fecha": "2026-10-05T09:30:00",
                "referencia": "CCF-10026",
                "usuario_id": 20
          },
          {
                "sucursal_id": 2,
                "item_id": 9,
                "tipo": "COMPRA",
                "cantidad": 60,
                "costo_unitario": 6.8,
                "fecha": "2026-10-05T09:30:00",
                "referencia": "CCF-10026",
                "usuario_id": 20
          },
          {
                "sucursal_id": 3,
                "item_id": 10,
                "tipo": "COMPRA",
                "cantidad": 50,
                "costo_unitario": 4.9,
                "fecha": "2026-10-07T09:30:00",
                "referencia": "CCF-10039",
                "usuario_id": 30
          },
          {
                "sucursal_id": 3,
                "item_id": 11,
                "tipo": "COMPRA",
                "cantidad": 60,
                "costo_unitario": 4.1,
                "fecha": "2026-10-07T09:30:00",
                "referencia": "CCF-10039",
                "usuario_id": 30
          },
          {
                "sucursal_id": 3,
                "item_id": 12,
                "tipo": "COMPRA",
                "cantidad": 20,
                "costo_unitario": 2.75,
                "fecha": "2026-10-07T09:30:00",
                "referencia": "CCF-10039",
                "usuario_id": 30
          },
          {
                "sucursal_id": 4,
                "item_id": 13,
                "tipo": "COMPRA",
                "cantidad": 60,
                "costo_unitario": 3.9,
                "fecha": "2026-10-09T09:30:00",
                "referencia": "CCF-10052",
                "usuario_id": 40
          },
          {
                "sucursal_id": 4,
                "item_id": 14,
                "tipo": "COMPRA",
                "cantidad": 20,
                "costo_unitario": 3.5,
                "fecha": "2026-10-09T09:30:00",
                "referencia": "CCF-10052",
                "usuario_id": 40
          },
          {
                "sucursal_id": 4,
                "item_id": 15,
                "tipo": "COMPRA",
                "cantidad": 30,
                "costo_unitario": 2.6,
                "fecha": "2026-10-09T09:30:00",
                "referencia": "CCF-10052",
                "usuario_id": 40
          },
          {
                "sucursal_id": 5,
                "item_id": 16,
                "tipo": "COMPRA",
                "cantidad": 20,
                "costo_unitario": 4.2,
                "fecha": "2026-10-11T09:30:00",
                "referencia": "CCF-10065",
                "usuario_id": 50
          },
          {
                "sucursal_id": 5,
                "item_id": 17,
                "tipo": "COMPRA",
                "cantidad": 30,
                "costo_unitario": 3.8,
                "fecha": "2026-10-11T09:30:00",
                "referencia": "CCF-10065",
                "usuario_id": 50
          },
          {
                "sucursal_id": 5,
                "item_id": 18,
                "tipo": "COMPRA",
                "cantidad": 40,
                "costo_unitario": 0.75,
                "fecha": "2026-10-11T09:30:00",
                "referencia": "CCF-10065",
                "usuario_id": 50
          },
          {
                "sucursal_id": 1,
                "item_id": 19,
                "tipo": "COMPRA",
                "cantidad": 30,
                "costo_unitario": 0.85,
                "fecha": "2026-10-13T09:30:00",
                "referencia": "CCF-10078",
                "usuario_id": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 20,
                "tipo": "COMPRA",
                "cantidad": 40,
                "costo_unitario": 0.9,
                "fecha": "2026-10-13T09:30:00",
                "referencia": "CCF-10078",
                "usuario_id": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 21,
                "tipo": "COMPRA",
                "cantidad": 50,
                "costo_unitario": 3.5,
                "fecha": "2026-10-13T09:30:00",
                "referencia": "CCF-10078",
                "usuario_id": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 22,
                "tipo": "COMPRA",
                "cantidad": 40,
                "costo_unitario": 1.25,
                "fecha": "2026-10-15T09:30:00",
                "referencia": "CCF-10091",
                "usuario_id": 20
          },
          {
                "sucursal_id": 2,
                "item_id": 23,
                "tipo": "COMPRA",
                "cantidad": 50,
                "costo_unitario": 0.65,
                "fecha": "2026-10-15T09:30:00",
                "referencia": "CCF-10091",
                "usuario_id": 20
          },
          {
                "sucursal_id": 2,
                "item_id": 24,
                "tipo": "COMPRA",
                "cantidad": 60,
                "costo_unitario": 0.25,
                "fecha": "2026-10-15T09:30:00",
                "referencia": "CCF-10091",
                "usuario_id": 20
          },
          {
                "sucursal_id": 3,
                "item_id": 25,
                "tipo": "COMPRA",
                "cantidad": 50,
                "costo_unitario": 0.75,
                "fecha": "2026-10-17T09:30:00",
                "referencia": "CCF-10104",
                "usuario_id": 30
          },
          {
                "sucursal_id": 3,
                "item_id": 26,
                "tipo": "COMPRA",
                "cantidad": 60,
                "costo_unitario": 1.8,
                "fecha": "2026-10-17T09:30:00",
                "referencia": "CCF-10104",
                "usuario_id": 30
          },
          {
                "sucursal_id": 3,
                "item_id": 27,
                "tipo": "COMPRA",
                "cantidad": 20,
                "costo_unitario": 0.8,
                "fecha": "2026-10-17T09:30:00",
                "referencia": "CCF-10104",
                "usuario_id": 30
          },
          {
                "sucursal_id": 4,
                "item_id": 28,
                "tipo": "COMPRA",
                "cantidad": 60,
                "costo_unitario": 0.45,
                "fecha": "2026-10-19T09:30:00",
                "referencia": "CCF-10117",
                "usuario_id": 40
          },
          {
                "sucursal_id": 4,
                "item_id": 29,
                "tipo": "COMPRA",
                "cantidad": 20,
                "costo_unitario": 0.68,
                "fecha": "2026-10-19T09:30:00",
                "referencia": "CCF-10117",
                "usuario_id": 40
          },
          {
                "sucursal_id": 4,
                "item_id": 30,
                "tipo": "COMPRA",
                "cantidad": 30,
                "costo_unitario": 0.82,
                "fecha": "2026-10-19T09:30:00",
                "referencia": "CCF-10117",
                "usuario_id": 40
          },
          {
                "sucursal_id": 5,
                "item_id": 31,
                "tipo": "COMPRA",
                "cantidad": 20,
                "costo_unitario": 1.15,
                "fecha": "2026-10-21T09:30:00",
                "referencia": "CCF-10130",
                "usuario_id": 50
          },
          {
                "sucursal_id": 5,
                "item_id": 32,
                "tipo": "COMPRA",
                "cantidad": 30,
                "costo_unitario": 0.72,
                "fecha": "2026-10-21T09:30:00",
                "referencia": "CCF-10130",
                "usuario_id": 50
          },
          {
                "sucursal_id": 5,
                "item_id": 33,
                "tipo": "COMPRA",
                "cantidad": 40,
                "costo_unitario": 0.6,
                "fecha": "2026-10-21T09:30:00",
                "referencia": "CCF-10130",
                "usuario_id": 50
          },
          {
                "sucursal_id": 1,
                "item_id": 34,
                "tipo": "COMPRA",
                "cantidad": 30,
                "costo_unitario": 2.35,
                "fecha": "2026-10-23T09:30:00",
                "referencia": "CCF-10143",
                "usuario_id": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 35,
                "tipo": "COMPRA",
                "cantidad": 40,
                "costo_unitario": 0.3,
                "fecha": "2026-10-23T09:30:00",
                "referencia": "CCF-10143",
                "usuario_id": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 36,
                "tipo": "COMPRA",
                "cantidad": 50,
                "costo_unitario": 3.1,
                "fecha": "2026-10-23T09:30:00",
                "referencia": "CCF-10143",
                "usuario_id": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 37,
                "tipo": "COMPRA",
                "cantidad": 40,
                "costo_unitario": 1.2,
                "fecha": "2026-10-25T09:30:00",
                "referencia": "CCF-10156",
                "usuario_id": 20
          },
          {
                "sucursal_id": 2,
                "item_id": 38,
                "tipo": "COMPRA",
                "cantidad": 50,
                "costo_unitario": 4.9,
                "fecha": "2026-10-25T09:30:00",
                "referencia": "CCF-10156",
                "usuario_id": 20
          },
          {
                "sucursal_id": 2,
                "item_id": 39,
                "tipo": "COMPRA",
                "cantidad": 60,
                "costo_unitario": 3.25,
                "fecha": "2026-10-25T09:30:00",
                "referencia": "CCF-10156",
                "usuario_id": 20
          },
          {
                "sucursal_id": 3,
                "item_id": 40,
                "tipo": "COMPRA",
                "cantidad": 50,
                "costo_unitario": 2.4,
                "fecha": "2026-10-27T09:30:00",
                "referencia": "CCF-10169",
                "usuario_id": 30
          },
          {
                "sucursal_id": 3,
                "item_id": 41,
                "tipo": "COMPRA",
                "cantidad": 60,
                "costo_unitario": 0.45,
                "fecha": "2026-10-27T09:30:00",
                "referencia": "CCF-10169",
                "usuario_id": 30
          },
          {
                "sucursal_id": 3,
                "item_id": 42,
                "tipo": "COMPRA",
                "cantidad": 20,
                "costo_unitario": 0.45,
                "fecha": "2026-10-27T09:30:00",
                "referencia": "CCF-10169",
                "usuario_id": 30
          },
          {
                "sucursal_id": 4,
                "item_id": 43,
                "tipo": "COMPRA",
                "cantidad": 60,
                "costo_unitario": 0.42,
                "fecha": "2026-10-02T09:30:00",
                "referencia": "CCF-10182",
                "usuario_id": 40
          },
          {
                "sucursal_id": 4,
                "item_id": 44,
                "tipo": "COMPRA",
                "cantidad": 20,
                "costo_unitario": 0.43,
                "fecha": "2026-10-02T09:30:00",
                "referencia": "CCF-10182",
                "usuario_id": 40
          },
          {
                "sucursal_id": 4,
                "item_id": 45,
                "tipo": "COMPRA",
                "cantidad": 30,
                "costo_unitario": 0.25,
                "fecha": "2026-10-02T09:30:00",
                "referencia": "CCF-10182",
                "usuario_id": 40
          },
          {
                "sucursal_id": 5,
                "item_id": 46,
                "tipo": "COMPRA",
                "cantidad": 20,
                "costo_unitario": 0.95,
                "fecha": "2026-10-04T09:30:00",
                "referencia": "CCF-10195",
                "usuario_id": 50
          },
          {
                "sucursal_id": 5,
                "item_id": 47,
                "tipo": "COMPRA",
                "cantidad": 30,
                "costo_unitario": 1.15,
                "fecha": "2026-10-04T09:30:00",
                "referencia": "CCF-10195",
                "usuario_id": 50
          },
          {
                "sucursal_id": 5,
                "item_id": 48,
                "tipo": "COMPRA",
                "cantidad": 40,
                "costo_unitario": 0.95,
                "fecha": "2026-10-04T09:30:00",
                "referencia": "CCF-10195",
                "usuario_id": 50
          },
          {
                "sucursal_id": 1,
                "item_id": 49,
                "tipo": "COMPRA",
                "cantidad": 30,
                "costo_unitario": 0.55,
                "fecha": "2026-10-06T09:30:00",
                "referencia": "CCF-10208",
                "usuario_id": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 50,
                "tipo": "COMPRA",
                "cantidad": 40,
                "costo_unitario": 0.52,
                "fecha": "2026-10-06T09:30:00",
                "referencia": "CCF-10208",
                "usuario_id": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 1,
                "tipo": "COMPRA",
                "cantidad": 50,
                "costo_unitario": 4.85,
                "fecha": "2026-10-06T09:30:00",
                "referencia": "CCF-10208",
                "usuario_id": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 2,
                "tipo": "COMPRA",
                "cantidad": 40,
                "costo_unitario": 2.45,
                "fecha": "2026-10-08T09:30:00",
                "referencia": "CCF-10221",
                "usuario_id": 20
          },
          {
                "sucursal_id": 2,
                "item_id": 3,
                "tipo": "COMPRA",
                "cantidad": 50,
                "costo_unitario": 3.2,
                "fecha": "2026-10-08T09:30:00",
                "referencia": "CCF-10221",
                "usuario_id": 20
          },
          {
                "sucursal_id": 2,
                "item_id": 4,
                "tipo": "COMPRA",
                "cantidad": 60,
                "costo_unitario": 2.9,
                "fecha": "2026-10-08T09:30:00",
                "referencia": "CCF-10221",
                "usuario_id": 20
          },
          {
                "sucursal_id": 3,
                "item_id": 5,
                "tipo": "COMPRA",
                "cantidad": 50,
                "costo_unitario": 3.4,
                "fecha": "2026-10-10T09:30:00",
                "referencia": "CCF-10234",
                "usuario_id": 30
          },
          {
                "sucursal_id": 3,
                "item_id": 6,
                "tipo": "COMPRA",
                "cantidad": 60,
                "costo_unitario": 3.6,
                "fecha": "2026-10-10T09:30:00",
                "referencia": "CCF-10234",
                "usuario_id": 30
          },
          {
                "sucursal_id": 3,
                "item_id": 7,
                "tipo": "COMPRA",
                "cantidad": 20,
                "costo_unitario": 6.5,
                "fecha": "2026-10-10T09:30:00",
                "referencia": "CCF-10234",
                "usuario_id": 30
          },
          {
                "sucursal_id": 4,
                "item_id": 8,
                "tipo": "COMPRA",
                "cantidad": 60,
                "costo_unitario": 5.2,
                "fecha": "2026-10-12T09:30:00",
                "referencia": "CCF-10247",
                "usuario_id": 40
          },
          {
                "sucursal_id": 4,
                "item_id": 9,
                "tipo": "COMPRA",
                "cantidad": 20,
                "costo_unitario": 6.8,
                "fecha": "2026-10-12T09:30:00",
                "referencia": "CCF-10247",
                "usuario_id": 40
          },
          {
                "sucursal_id": 4,
                "item_id": 10,
                "tipo": "COMPRA",
                "cantidad": 30,
                "costo_unitario": 4.9,
                "fecha": "2026-10-12T09:30:00",
                "referencia": "CCF-10247",
                "usuario_id": 40
          },
          {
                "sucursal_id": 5,
                "item_id": 11,
                "tipo": "COMPRA",
                "cantidad": 20,
                "costo_unitario": 4.1,
                "fecha": "2026-10-14T09:30:00",
                "referencia": "CCF-10260",
                "usuario_id": 50
          },
          {
                "sucursal_id": 5,
                "item_id": 12,
                "tipo": "COMPRA",
                "cantidad": 30,
                "costo_unitario": 2.75,
                "fecha": "2026-10-14T09:30:00",
                "referencia": "CCF-10260",
                "usuario_id": 50
          },
          {
                "sucursal_id": 5,
                "item_id": 13,
                "tipo": "COMPRA",
                "cantidad": 40,
                "costo_unitario": 3.9,
                "fecha": "2026-10-14T09:30:00",
                "referencia": "CCF-10260",
                "usuario_id": 50
          },
          {
                "sucursal_id": 1,
                "item_id": 14,
                "tipo": "COMPRA",
                "cantidad": 30,
                "costo_unitario": 3.5,
                "fecha": "2026-10-16T09:30:00",
                "referencia": "CCF-10273",
                "usuario_id": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 15,
                "tipo": "COMPRA",
                "cantidad": 40,
                "costo_unitario": 2.6,
                "fecha": "2026-10-16T09:30:00",
                "referencia": "CCF-10273",
                "usuario_id": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 16,
                "tipo": "COMPRA",
                "cantidad": 50,
                "costo_unitario": 4.2,
                "fecha": "2026-10-16T09:30:00",
                "referencia": "CCF-10273",
                "usuario_id": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 17,
                "tipo": "COMPRA",
                "cantidad": 40,
                "costo_unitario": 3.8,
                "fecha": "2026-10-18T09:30:00",
                "referencia": "CCF-10286",
                "usuario_id": 20
          },
          {
                "sucursal_id": 2,
                "item_id": 18,
                "tipo": "COMPRA",
                "cantidad": 50,
                "costo_unitario": 0.75,
                "fecha": "2026-10-18T09:30:00",
                "referencia": "CCF-10286",
                "usuario_id": 20
          },
          {
                "sucursal_id": 2,
                "item_id": 19,
                "tipo": "COMPRA",
                "cantidad": 60,
                "costo_unitario": 0.85,
                "fecha": "2026-10-18T09:30:00",
                "referencia": "CCF-10286",
                "usuario_id": 20
          },
          {
                "sucursal_id": 3,
                "item_id": 20,
                "tipo": "COMPRA",
                "cantidad": 50,
                "costo_unitario": 0.9,
                "fecha": "2026-10-20T09:30:00",
                "referencia": "CCF-10299",
                "usuario_id": 30
          },
          {
                "sucursal_id": 3,
                "item_id": 21,
                "tipo": "COMPRA",
                "cantidad": 60,
                "costo_unitario": 3.5,
                "fecha": "2026-10-20T09:30:00",
                "referencia": "CCF-10299",
                "usuario_id": 30
          },
          {
                "sucursal_id": 3,
                "item_id": 22,
                "tipo": "COMPRA",
                "cantidad": 20,
                "costo_unitario": 1.25,
                "fecha": "2026-10-20T09:30:00",
                "referencia": "CCF-10299",
                "usuario_id": 30
          },
          {
                "sucursal_id": 4,
                "item_id": 23,
                "tipo": "COMPRA",
                "cantidad": 60,
                "costo_unitario": 0.65,
                "fecha": "2026-10-22T09:30:00",
                "referencia": "CCF-10312",
                "usuario_id": 40
          },
          {
                "sucursal_id": 4,
                "item_id": 24,
                "tipo": "COMPRA",
                "cantidad": 20,
                "costo_unitario": 0.25,
                "fecha": "2026-10-22T09:30:00",
                "referencia": "CCF-10312",
                "usuario_id": 40
          },
          {
                "sucursal_id": 4,
                "item_id": 25,
                "tipo": "COMPRA",
                "cantidad": 30,
                "costo_unitario": 0.75,
                "fecha": "2026-10-22T09:30:00",
                "referencia": "CCF-10312",
                "usuario_id": 40
          },
          {
                "sucursal_id": 5,
                "item_id": 26,
                "tipo": "COMPRA",
                "cantidad": 20,
                "costo_unitario": 1.8,
                "fecha": "2026-10-24T09:30:00",
                "referencia": "CCF-10325",
                "usuario_id": 50
          },
          {
                "sucursal_id": 5,
                "item_id": 27,
                "tipo": "COMPRA",
                "cantidad": 30,
                "costo_unitario": 0.8,
                "fecha": "2026-10-24T09:30:00",
                "referencia": "CCF-10325",
                "usuario_id": 50
          },
          {
                "sucursal_id": 5,
                "item_id": 28,
                "tipo": "COMPRA",
                "cantidad": 40,
                "costo_unitario": 0.45,
                "fecha": "2026-10-24T09:30:00",
                "referencia": "CCF-10325",
                "usuario_id": 50
          },
          {
                "sucursal_id": 1,
                "item_id": 29,
                "tipo": "COMPRA",
                "cantidad": 30,
                "costo_unitario": 0.68,
                "fecha": "2026-10-26T09:30:00",
                "referencia": "CCF-10338",
                "usuario_id": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 30,
                "tipo": "COMPRA",
                "cantidad": 40,
                "costo_unitario": 0.82,
                "fecha": "2026-10-26T09:30:00",
                "referencia": "CCF-10338",
                "usuario_id": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 31,
                "tipo": "COMPRA",
                "cantidad": 50,
                "costo_unitario": 1.15,
                "fecha": "2026-10-26T09:30:00",
                "referencia": "CCF-10338",
                "usuario_id": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 32,
                "tipo": "COMPRA",
                "cantidad": 40,
                "costo_unitario": 0.72,
                "fecha": "2026-10-01T09:30:00",
                "referencia": "CCF-10351",
                "usuario_id": 20
          },
          {
                "sucursal_id": 2,
                "item_id": 33,
                "tipo": "COMPRA",
                "cantidad": 50,
                "costo_unitario": 0.6,
                "fecha": "2026-10-01T09:30:00",
                "referencia": "CCF-10351",
                "usuario_id": 20
          },
          {
                "sucursal_id": 2,
                "item_id": 34,
                "tipo": "COMPRA",
                "cantidad": 60,
                "costo_unitario": 2.35,
                "fecha": "2026-10-01T09:30:00",
                "referencia": "CCF-10351",
                "usuario_id": 20
          },
          {
                "sucursal_id": 3,
                "item_id": 35,
                "tipo": "COMPRA",
                "cantidad": 50,
                "costo_unitario": 0.3,
                "fecha": "2026-10-03T09:30:00",
                "referencia": "CCF-10364",
                "usuario_id": 30
          },
          {
                "sucursal_id": 3,
                "item_id": 36,
                "tipo": "COMPRA",
                "cantidad": 60,
                "costo_unitario": 3.1,
                "fecha": "2026-10-03T09:30:00",
                "referencia": "CCF-10364",
                "usuario_id": 30
          },
          {
                "sucursal_id": 3,
                "item_id": 37,
                "tipo": "COMPRA",
                "cantidad": 20,
                "costo_unitario": 1.2,
                "fecha": "2026-10-03T09:30:00",
                "referencia": "CCF-10364",
                "usuario_id": 30
          },
          {
                "sucursal_id": 4,
                "item_id": 38,
                "tipo": "COMPRA",
                "cantidad": 60,
                "costo_unitario": 4.9,
                "fecha": "2026-10-05T09:30:00",
                "referencia": "CCF-10377",
                "usuario_id": 40
          },
          {
                "sucursal_id": 4,
                "item_id": 39,
                "tipo": "COMPRA",
                "cantidad": 20,
                "costo_unitario": 3.25,
                "fecha": "2026-10-05T09:30:00",
                "referencia": "CCF-10377",
                "usuario_id": 40
          },
          {
                "sucursal_id": 4,
                "item_id": 40,
                "tipo": "COMPRA",
                "cantidad": 30,
                "costo_unitario": 2.4,
                "fecha": "2026-10-05T09:30:00",
                "referencia": "CCF-10377",
                "usuario_id": 40
          },
          {
                "sucursal_id": 5,
                "item_id": 41,
                "tipo": "COMPRA",
                "cantidad": 20,
                "costo_unitario": 0.45,
                "fecha": "2026-10-07T09:30:00",
                "referencia": "CCF-10390",
                "usuario_id": 50
          },
          {
                "sucursal_id": 5,
                "item_id": 42,
                "tipo": "COMPRA",
                "cantidad": 30,
                "costo_unitario": 0.45,
                "fecha": "2026-10-07T09:30:00",
                "referencia": "CCF-10390",
                "usuario_id": 50
          },
          {
                "sucursal_id": 5,
                "item_id": 43,
                "tipo": "COMPRA",
                "cantidad": 40,
                "costo_unitario": 0.42,
                "fecha": "2026-10-07T09:30:00",
                "referencia": "CCF-10390",
                "usuario_id": 50
          },
          {
                "sucursal_id": 1,
                "item_id": 44,
                "tipo": "COMPRA",
                "cantidad": 30,
                "costo_unitario": 0.43,
                "fecha": "2026-11-09T09:30:00",
                "referencia": "CCF-10403",
                "usuario_id": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 45,
                "tipo": "COMPRA",
                "cantidad": 40,
                "costo_unitario": 0.25,
                "fecha": "2026-11-09T09:30:00",
                "referencia": "CCF-10403",
                "usuario_id": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 46,
                "tipo": "COMPRA",
                "cantidad": 50,
                "costo_unitario": 0.95,
                "fecha": "2026-11-09T09:30:00",
                "referencia": "CCF-10403",
                "usuario_id": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 47,
                "tipo": "COMPRA",
                "cantidad": 40,
                "costo_unitario": 1.15,
                "fecha": "2026-11-11T09:30:00",
                "referencia": "CCF-10416",
                "usuario_id": 20
          },
          {
                "sucursal_id": 2,
                "item_id": 48,
                "tipo": "COMPRA",
                "cantidad": 50,
                "costo_unitario": 0.95,
                "fecha": "2026-11-11T09:30:00",
                "referencia": "CCF-10416",
                "usuario_id": 20
          },
          {
                "sucursal_id": 2,
                "item_id": 49,
                "tipo": "COMPRA",
                "cantidad": 60,
                "costo_unitario": 0.55,
                "fecha": "2026-11-11T09:30:00",
                "referencia": "CCF-10416",
                "usuario_id": 20
          },
          {
                "sucursal_id": 3,
                "item_id": 50,
                "tipo": "COMPRA",
                "cantidad": 50,
                "costo_unitario": 0.52,
                "fecha": "2026-11-13T09:30:00",
                "referencia": "CCF-10429",
                "usuario_id": 30
          },
          {
                "sucursal_id": 3,
                "item_id": 1,
                "tipo": "COMPRA",
                "cantidad": 60,
                "costo_unitario": 4.85,
                "fecha": "2026-11-13T09:30:00",
                "referencia": "CCF-10429",
                "usuario_id": 30
          },
          {
                "sucursal_id": 3,
                "item_id": 2,
                "tipo": "COMPRA",
                "cantidad": 20,
                "costo_unitario": 2.45,
                "fecha": "2026-11-13T09:30:00",
                "referencia": "CCF-10429",
                "usuario_id": 30
          },
          {
                "sucursal_id": 4,
                "item_id": 3,
                "tipo": "COMPRA",
                "cantidad": 60,
                "costo_unitario": 3.2,
                "fecha": "2026-11-15T09:30:00",
                "referencia": "CCF-10442",
                "usuario_id": 40
          },
          {
                "sucursal_id": 4,
                "item_id": 4,
                "tipo": "COMPRA",
                "cantidad": 20,
                "costo_unitario": 2.9,
                "fecha": "2026-11-15T09:30:00",
                "referencia": "CCF-10442",
                "usuario_id": 40
          },
          {
                "sucursal_id": 4,
                "item_id": 5,
                "tipo": "COMPRA",
                "cantidad": 30,
                "costo_unitario": 3.4,
                "fecha": "2026-11-15T09:30:00",
                "referencia": "CCF-10442",
                "usuario_id": 40
          },
          {
                "sucursal_id": 5,
                "item_id": 6,
                "tipo": "COMPRA",
                "cantidad": 20,
                "costo_unitario": 3.6,
                "fecha": "2026-11-17T09:30:00",
                "referencia": "CCF-10455",
                "usuario_id": 50
          },
          {
                "sucursal_id": 5,
                "item_id": 7,
                "tipo": "COMPRA",
                "cantidad": 30,
                "costo_unitario": 6.5,
                "fecha": "2026-11-17T09:30:00",
                "referencia": "CCF-10455",
                "usuario_id": 50
          },
          {
                "sucursal_id": 5,
                "item_id": 8,
                "tipo": "COMPRA",
                "cantidad": 40,
                "costo_unitario": 5.2,
                "fecha": "2026-11-17T09:30:00",
                "referencia": "CCF-10455",
                "usuario_id": 50
          },
          {
                "sucursal_id": 1,
                "item_id": 9,
                "tipo": "COMPRA",
                "cantidad": 30,
                "costo_unitario": 6.8,
                "fecha": "2026-11-19T09:30:00",
                "referencia": "CCF-10468",
                "usuario_id": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 10,
                "tipo": "COMPRA",
                "cantidad": 40,
                "costo_unitario": 4.9,
                "fecha": "2026-11-19T09:30:00",
                "referencia": "CCF-10468",
                "usuario_id": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 11,
                "tipo": "COMPRA",
                "cantidad": 50,
                "costo_unitario": 4.1,
                "fecha": "2026-11-19T09:30:00",
                "referencia": "CCF-10468",
                "usuario_id": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 12,
                "tipo": "COMPRA",
                "cantidad": 40,
                "costo_unitario": 2.75,
                "fecha": "2026-11-21T09:30:00",
                "referencia": "CCF-10481",
                "usuario_id": 20
          },
          {
                "sucursal_id": 2,
                "item_id": 13,
                "tipo": "COMPRA",
                "cantidad": 50,
                "costo_unitario": 3.9,
                "fecha": "2026-11-21T09:30:00",
                "referencia": "CCF-10481",
                "usuario_id": 20
          },
          {
                "sucursal_id": 2,
                "item_id": 14,
                "tipo": "COMPRA",
                "cantidad": 60,
                "costo_unitario": 3.5,
                "fecha": "2026-11-21T09:30:00",
                "referencia": "CCF-10481",
                "usuario_id": 20
          },
          {
                "sucursal_id": 3,
                "item_id": 15,
                "tipo": "COMPRA",
                "cantidad": 50,
                "costo_unitario": 2.6,
                "fecha": "2026-11-23T09:30:00",
                "referencia": "CCF-10494",
                "usuario_id": 30
          },
          {
                "sucursal_id": 3,
                "item_id": 16,
                "tipo": "COMPRA",
                "cantidad": 60,
                "costo_unitario": 4.2,
                "fecha": "2026-11-23T09:30:00",
                "referencia": "CCF-10494",
                "usuario_id": 30
          },
          {
                "sucursal_id": 3,
                "item_id": 17,
                "tipo": "COMPRA",
                "cantidad": 20,
                "costo_unitario": 3.8,
                "fecha": "2026-11-23T09:30:00",
                "referencia": "CCF-10494",
                "usuario_id": 30
          },
          {
                "sucursal_id": 4,
                "item_id": 18,
                "tipo": "COMPRA",
                "cantidad": 60,
                "costo_unitario": 0.75,
                "fecha": "2026-11-25T09:30:00",
                "referencia": "CCF-10507",
                "usuario_id": 40
          },
          {
                "sucursal_id": 4,
                "item_id": 19,
                "tipo": "COMPRA",
                "cantidad": 20,
                "costo_unitario": 0.85,
                "fecha": "2026-11-25T09:30:00",
                "referencia": "CCF-10507",
                "usuario_id": 40
          },
          {
                "sucursal_id": 4,
                "item_id": 20,
                "tipo": "COMPRA",
                "cantidad": 30,
                "costo_unitario": 0.9,
                "fecha": "2026-11-25T09:30:00",
                "referencia": "CCF-10507",
                "usuario_id": 40
          },
          {
                "sucursal_id": 5,
                "item_id": 21,
                "tipo": "COMPRA",
                "cantidad": 20,
                "costo_unitario": 3.5,
                "fecha": "2026-11-27T09:30:00",
                "referencia": "CCF-10520",
                "usuario_id": 50
          },
          {
                "sucursal_id": 5,
                "item_id": 22,
                "tipo": "COMPRA",
                "cantidad": 30,
                "costo_unitario": 1.25,
                "fecha": "2026-11-27T09:30:00",
                "referencia": "CCF-10520",
                "usuario_id": 50
          },
          {
                "sucursal_id": 5,
                "item_id": 23,
                "tipo": "COMPRA",
                "cantidad": 40,
                "costo_unitario": 0.65,
                "fecha": "2026-11-27T09:30:00",
                "referencia": "CCF-10520",
                "usuario_id": 50
          },
          {
                "sucursal_id": 1,
                "item_id": 24,
                "tipo": "COMPRA",
                "cantidad": 30,
                "costo_unitario": 0.25,
                "fecha": "2026-11-02T09:30:00",
                "referencia": "CCF-10533",
                "usuario_id": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 25,
                "tipo": "COMPRA",
                "cantidad": 40,
                "costo_unitario": 0.75,
                "fecha": "2026-11-02T09:30:00",
                "referencia": "CCF-10533",
                "usuario_id": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 26,
                "tipo": "COMPRA",
                "cantidad": 50,
                "costo_unitario": 1.8,
                "fecha": "2026-11-02T09:30:00",
                "referencia": "CCF-10533",
                "usuario_id": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 27,
                "tipo": "COMPRA",
                "cantidad": 40,
                "costo_unitario": 0.8,
                "fecha": "2026-11-04T09:30:00",
                "referencia": "CCF-10546",
                "usuario_id": 20
          },
          {
                "sucursal_id": 2,
                "item_id": 28,
                "tipo": "COMPRA",
                "cantidad": 50,
                "costo_unitario": 0.45,
                "fecha": "2026-11-04T09:30:00",
                "referencia": "CCF-10546",
                "usuario_id": 20
          },
          {
                "sucursal_id": 2,
                "item_id": 29,
                "tipo": "COMPRA",
                "cantidad": 60,
                "costo_unitario": 0.68,
                "fecha": "2026-11-04T09:30:00",
                "referencia": "CCF-10546",
                "usuario_id": 20
          },
          {
                "sucursal_id": 3,
                "item_id": 30,
                "tipo": "COMPRA",
                "cantidad": 50,
                "costo_unitario": 0.82,
                "fecha": "2026-11-06T09:30:00",
                "referencia": "CCF-10559",
                "usuario_id": 30
          },
          {
                "sucursal_id": 3,
                "item_id": 31,
                "tipo": "COMPRA",
                "cantidad": 60,
                "costo_unitario": 1.15,
                "fecha": "2026-11-06T09:30:00",
                "referencia": "CCF-10559",
                "usuario_id": 30
          },
          {
                "sucursal_id": 3,
                "item_id": 32,
                "tipo": "COMPRA",
                "cantidad": 20,
                "costo_unitario": 0.72,
                "fecha": "2026-11-06T09:30:00",
                "referencia": "CCF-10559",
                "usuario_id": 30
          },
          {
                "sucursal_id": 4,
                "item_id": 33,
                "tipo": "COMPRA",
                "cantidad": 60,
                "costo_unitario": 0.6,
                "fecha": "2026-11-08T09:30:00",
                "referencia": "CCF-10572",
                "usuario_id": 40
          },
          {
                "sucursal_id": 4,
                "item_id": 34,
                "tipo": "COMPRA",
                "cantidad": 20,
                "costo_unitario": 2.35,
                "fecha": "2026-11-08T09:30:00",
                "referencia": "CCF-10572",
                "usuario_id": 40
          },
          {
                "sucursal_id": 4,
                "item_id": 35,
                "tipo": "COMPRA",
                "cantidad": 30,
                "costo_unitario": 0.3,
                "fecha": "2026-11-08T09:30:00",
                "referencia": "CCF-10572",
                "usuario_id": 40
          },
          {
                "sucursal_id": 5,
                "item_id": 36,
                "tipo": "COMPRA",
                "cantidad": 20,
                "costo_unitario": 3.1,
                "fecha": "2026-11-10T09:30:00",
                "referencia": "CCF-10585",
                "usuario_id": 50
          },
          {
                "sucursal_id": 5,
                "item_id": 37,
                "tipo": "COMPRA",
                "cantidad": 30,
                "costo_unitario": 1.2,
                "fecha": "2026-11-10T09:30:00",
                "referencia": "CCF-10585",
                "usuario_id": 50
          },
          {
                "sucursal_id": 5,
                "item_id": 38,
                "tipo": "COMPRA",
                "cantidad": 40,
                "costo_unitario": 4.9,
                "fecha": "2026-11-10T09:30:00",
                "referencia": "CCF-10585",
                "usuario_id": 50
          },
          {
                "sucursal_id": 1,
                "item_id": 39,
                "tipo": "COMPRA",
                "cantidad": 30,
                "costo_unitario": 3.25,
                "fecha": "2026-11-12T09:30:00",
                "referencia": "CCF-10598",
                "usuario_id": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 40,
                "tipo": "COMPRA",
                "cantidad": 40,
                "costo_unitario": 2.4,
                "fecha": "2026-11-12T09:30:00",
                "referencia": "CCF-10598",
                "usuario_id": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 41,
                "tipo": "COMPRA",
                "cantidad": 50,
                "costo_unitario": 0.45,
                "fecha": "2026-11-12T09:30:00",
                "referencia": "CCF-10598",
                "usuario_id": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 42,
                "tipo": "COMPRA",
                "cantidad": 40,
                "costo_unitario": 0.45,
                "fecha": "2026-11-14T09:30:00",
                "referencia": "CCF-10611",
                "usuario_id": 20
          },
          {
                "sucursal_id": 2,
                "item_id": 43,
                "tipo": "COMPRA",
                "cantidad": 50,
                "costo_unitario": 0.42,
                "fecha": "2026-11-14T09:30:00",
                "referencia": "CCF-10611",
                "usuario_id": 20
          },
          {
                "sucursal_id": 2,
                "item_id": 44,
                "tipo": "COMPRA",
                "cantidad": 60,
                "costo_unitario": 0.43,
                "fecha": "2026-11-14T09:30:00",
                "referencia": "CCF-10611",
                "usuario_id": 20
          },
          {
                "sucursal_id": 3,
                "item_id": 45,
                "tipo": "COMPRA",
                "cantidad": 50,
                "costo_unitario": 0.25,
                "fecha": "2026-11-16T09:30:00",
                "referencia": "CCF-10624",
                "usuario_id": 30
          },
          {
                "sucursal_id": 3,
                "item_id": 46,
                "tipo": "COMPRA",
                "cantidad": 60,
                "costo_unitario": 0.95,
                "fecha": "2026-11-16T09:30:00",
                "referencia": "CCF-10624",
                "usuario_id": 30
          },
          {
                "sucursal_id": 3,
                "item_id": 47,
                "tipo": "COMPRA",
                "cantidad": 20,
                "costo_unitario": 1.15,
                "fecha": "2026-11-16T09:30:00",
                "referencia": "CCF-10624",
                "usuario_id": 30
          },
          {
                "sucursal_id": 4,
                "item_id": 48,
                "tipo": "COMPRA",
                "cantidad": 60,
                "costo_unitario": 0.95,
                "fecha": "2026-11-18T09:30:00",
                "referencia": "CCF-10637",
                "usuario_id": 40
          },
          {
                "sucursal_id": 4,
                "item_id": 49,
                "tipo": "COMPRA",
                "cantidad": 20,
                "costo_unitario": 0.55,
                "fecha": "2026-11-18T09:30:00",
                "referencia": "CCF-10637",
                "usuario_id": 40
          },
          {
                "sucursal_id": 4,
                "item_id": 50,
                "tipo": "COMPRA",
                "cantidad": 30,
                "costo_unitario": 0.52,
                "fecha": "2026-11-18T09:30:00",
                "referencia": "CCF-10637",
                "usuario_id": 40
          },
          {
                "sucursal_id": 5,
                "item_id": 1,
                "tipo": "COMPRA",
                "cantidad": 20,
                "costo_unitario": 4.85,
                "fecha": "2026-11-20T09:30:00",
                "referencia": "CCF-10650",
                "usuario_id": 50
          },
          {
                "sucursal_id": 5,
                "item_id": 2,
                "tipo": "COMPRA",
                "cantidad": 30,
                "costo_unitario": 2.45,
                "fecha": "2026-11-20T09:30:00",
                "referencia": "CCF-10650",
                "usuario_id": 50
          },
          {
                "sucursal_id": 5,
                "item_id": 3,
                "tipo": "COMPRA",
                "cantidad": 40,
                "costo_unitario": 3.2,
                "fecha": "2026-11-20T09:30:00",
                "referencia": "CCF-10650",
                "usuario_id": 50
          },
          {
                "sucursal_id": 1,
                "item_id": 4,
                "tipo": "COMPRA",
                "cantidad": 30,
                "costo_unitario": 2.9,
                "fecha": "2026-11-22T09:30:00",
                "referencia": "CCF-10663",
                "usuario_id": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 5,
                "tipo": "COMPRA",
                "cantidad": 40,
                "costo_unitario": 3.4,
                "fecha": "2026-11-22T09:30:00",
                "referencia": "CCF-10663",
                "usuario_id": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 6,
                "tipo": "COMPRA",
                "cantidad": 50,
                "costo_unitario": 3.6,
                "fecha": "2026-11-22T09:30:00",
                "referencia": "CCF-10663",
                "usuario_id": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 7,
                "tipo": "COMPRA",
                "cantidad": 40,
                "costo_unitario": 6.5,
                "fecha": "2026-11-24T09:30:00",
                "referencia": "CCF-10676",
                "usuario_id": 20
          },
          {
                "sucursal_id": 2,
                "item_id": 8,
                "tipo": "COMPRA",
                "cantidad": 50,
                "costo_unitario": 5.2,
                "fecha": "2026-11-24T09:30:00",
                "referencia": "CCF-10676",
                "usuario_id": 20
          },
          {
                "sucursal_id": 2,
                "item_id": 9,
                "tipo": "COMPRA",
                "cantidad": 60,
                "costo_unitario": 6.8,
                "fecha": "2026-11-24T09:30:00",
                "referencia": "CCF-10676",
                "usuario_id": 20
          },
          {
                "sucursal_id": 3,
                "item_id": 10,
                "tipo": "COMPRA",
                "cantidad": 50,
                "costo_unitario": 4.9,
                "fecha": "2026-11-26T09:30:00",
                "referencia": "CCF-10689",
                "usuario_id": 30
          },
          {
                "sucursal_id": 3,
                "item_id": 11,
                "tipo": "COMPRA",
                "cantidad": 60,
                "costo_unitario": 4.1,
                "fecha": "2026-11-26T09:30:00",
                "referencia": "CCF-10689",
                "usuario_id": 30
          },
          {
                "sucursal_id": 3,
                "item_id": 12,
                "tipo": "COMPRA",
                "cantidad": 20,
                "costo_unitario": 2.75,
                "fecha": "2026-11-26T09:30:00",
                "referencia": "CCF-10689",
                "usuario_id": 30
          },
          {
                "sucursal_id": 4,
                "item_id": 13,
                "tipo": "COMPRA",
                "cantidad": 60,
                "costo_unitario": 3.9,
                "fecha": "2026-11-01T09:30:00",
                "referencia": "CCF-10702",
                "usuario_id": 40
          },
          {
                "sucursal_id": 4,
                "item_id": 14,
                "tipo": "COMPRA",
                "cantidad": 20,
                "costo_unitario": 3.5,
                "fecha": "2026-11-01T09:30:00",
                "referencia": "CCF-10702",
                "usuario_id": 40
          },
          {
                "sucursal_id": 4,
                "item_id": 15,
                "tipo": "COMPRA",
                "cantidad": 30,
                "costo_unitario": 2.6,
                "fecha": "2026-11-01T09:30:00",
                "referencia": "CCF-10702",
                "usuario_id": 40
          },
          {
                "sucursal_id": 5,
                "item_id": 16,
                "tipo": "COMPRA",
                "cantidad": 20,
                "costo_unitario": 4.2,
                "fecha": "2026-11-03T09:30:00",
                "referencia": "CCF-10715",
                "usuario_id": 50
          },
          {
                "sucursal_id": 5,
                "item_id": 17,
                "tipo": "COMPRA",
                "cantidad": 30,
                "costo_unitario": 3.8,
                "fecha": "2026-11-03T09:30:00",
                "referencia": "CCF-10715",
                "usuario_id": 50
          },
          {
                "sucursal_id": 5,
                "item_id": 18,
                "tipo": "COMPRA",
                "cantidad": 40,
                "costo_unitario": 0.75,
                "fecha": "2026-11-03T09:30:00",
                "referencia": "CCF-10715",
                "usuario_id": 50
          },
          {
                "sucursal_id": 1,
                "item_id": 19,
                "tipo": "COMPRA",
                "cantidad": 30,
                "costo_unitario": 0.85,
                "fecha": "2026-11-05T09:30:00",
                "referencia": "CCF-10728",
                "usuario_id": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 20,
                "tipo": "COMPRA",
                "cantidad": 40,
                "costo_unitario": 0.9,
                "fecha": "2026-11-05T09:30:00",
                "referencia": "CCF-10728",
                "usuario_id": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 21,
                "tipo": "COMPRA",
                "cantidad": 50,
                "costo_unitario": 3.5,
                "fecha": "2026-11-05T09:30:00",
                "referencia": "CCF-10728",
                "usuario_id": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 22,
                "tipo": "COMPRA",
                "cantidad": 40,
                "costo_unitario": 1.25,
                "fecha": "2026-11-07T09:30:00",
                "referencia": "CCF-10741",
                "usuario_id": 20
          },
          {
                "sucursal_id": 2,
                "item_id": 23,
                "tipo": "COMPRA",
                "cantidad": 50,
                "costo_unitario": 0.65,
                "fecha": "2026-11-07T09:30:00",
                "referencia": "CCF-10741",
                "usuario_id": 20
          },
          {
                "sucursal_id": 2,
                "item_id": 24,
                "tipo": "COMPRA",
                "cantidad": 60,
                "costo_unitario": 0.25,
                "fecha": "2026-11-07T09:30:00",
                "referencia": "CCF-10741",
                "usuario_id": 20
          },
          {
                "sucursal_id": 3,
                "item_id": 25,
                "tipo": "COMPRA",
                "cantidad": 50,
                "costo_unitario": 0.75,
                "fecha": "2026-11-09T09:30:00",
                "referencia": "CCF-10754",
                "usuario_id": 30
          },
          {
                "sucursal_id": 3,
                "item_id": 26,
                "tipo": "COMPRA",
                "cantidad": 60,
                "costo_unitario": 1.8,
                "fecha": "2026-11-09T09:30:00",
                "referencia": "CCF-10754",
                "usuario_id": 30
          },
          {
                "sucursal_id": 3,
                "item_id": 27,
                "tipo": "COMPRA",
                "cantidad": 20,
                "costo_unitario": 0.8,
                "fecha": "2026-11-09T09:30:00",
                "referencia": "CCF-10754",
                "usuario_id": 30
          },
          {
                "sucursal_id": 4,
                "item_id": 28,
                "tipo": "COMPRA",
                "cantidad": 60,
                "costo_unitario": 0.45,
                "fecha": "2026-11-11T09:30:00",
                "referencia": "CCF-10767",
                "usuario_id": 40
          },
          {
                "sucursal_id": 4,
                "item_id": 29,
                "tipo": "COMPRA",
                "cantidad": 20,
                "costo_unitario": 0.68,
                "fecha": "2026-11-11T09:30:00",
                "referencia": "CCF-10767",
                "usuario_id": 40
          },
          {
                "sucursal_id": 4,
                "item_id": 30,
                "tipo": "COMPRA",
                "cantidad": 30,
                "costo_unitario": 0.82,
                "fecha": "2026-11-11T09:30:00",
                "referencia": "CCF-10767",
                "usuario_id": 40
          },
          {
                "sucursal_id": 5,
                "item_id": 31,
                "tipo": "COMPRA",
                "cantidad": 20,
                "costo_unitario": 1.15,
                "fecha": "2026-11-13T09:30:00",
                "referencia": "CCF-10780",
                "usuario_id": 50
          },
          {
                "sucursal_id": 5,
                "item_id": 32,
                "tipo": "COMPRA",
                "cantidad": 30,
                "costo_unitario": 0.72,
                "fecha": "2026-11-13T09:30:00",
                "referencia": "CCF-10780",
                "usuario_id": 50
          },
          {
                "sucursal_id": 5,
                "item_id": 33,
                "tipo": "COMPRA",
                "cantidad": 40,
                "costo_unitario": 0.6,
                "fecha": "2026-11-13T09:30:00",
                "referencia": "CCF-10780",
                "usuario_id": 50
          },
          {
                "sucursal_id": 1,
                "item_id": 29,
                "tipo": "VENTA",
                "cantidad": 0.5,
                "costo_unitario": 0.68,
                "fecha": "2026-11-04T11:30:00",
                "referencia": "TK-S01-2026-000001",
                "usuario_id": 5
          },
          {
                "sucursal_id": 1,
                "item_id": 3,
                "tipo": "VENTA",
                "cantidad": 0.3,
                "costo_unitario": 3.2,
                "fecha": "2026-11-04T11:30:00",
                "referencia": "TK-S01-2026-000001",
                "usuario_id": 5
          },
          {
                "sucursal_id": 1,
                "item_id": 22,
                "tipo": "VENTA",
                "cantidad": 0.2,
                "costo_unitario": 1.25,
                "fecha": "2026-11-04T11:30:00",
                "referencia": "TK-S01-2026-000001",
                "usuario_id": 5
          },
          {
                "sucursal_id": 1,
                "item_id": 29,
                "tipo": "VENTA",
                "cantidad": 0.25,
                "costo_unitario": 0.68,
                "fecha": "2026-11-04T11:30:00",
                "referencia": "TK-S01-2026-000001",
                "usuario_id": 5
          },
          {
                "sucursal_id": 1,
                "item_id": 12,
                "tipo": "VENTA",
                "cantidad": 0.15,
                "costo_unitario": 2.75,
                "fecha": "2026-11-04T11:30:00",
                "referencia": "TK-S01-2026-000001",
                "usuario_id": 5
          },
          {
                "sucursal_id": 1,
                "item_id": 22,
                "tipo": "VENTA",
                "cantidad": 0.1,
                "costo_unitario": 1.25,
                "fecha": "2026-11-04T11:30:00",
                "referencia": "TK-S01-2026-000001",
                "usuario_id": 5
          },
          {
                "sucursal_id": 1,
                "item_id": 42,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 0.45,
                "fecha": "2026-11-04T11:30:00",
                "referencia": "TK-S01-2026-000001",
                "usuario_id": 5
          },
          {
                "sucursal_id": 1,
                "item_id": 29,
                "tipo": "VENTA",
                "cantidad": 0.5,
                "costo_unitario": 0.68,
                "fecha": "2026-11-04T18:45:00",
                "referencia": "TK-S01-2026-000002",
                "usuario_id": 6
          },
          {
                "sucursal_id": 1,
                "item_id": 12,
                "tipo": "VENTA",
                "cantidad": 0.3,
                "costo_unitario": 2.75,
                "fecha": "2026-11-04T18:45:00",
                "referencia": "TK-S01-2026-000002",
                "usuario_id": 6
          },
          {
                "sucursal_id": 1,
                "item_id": 9,
                "tipo": "VENTA",
                "cantidad": 0.2,
                "costo_unitario": 6.8,
                "fecha": "2026-11-04T18:45:00",
                "referencia": "TK-S01-2026-000002",
                "usuario_id": 6
          },
          {
                "sucursal_id": 1,
                "item_id": 30,
                "tipo": "VENTA",
                "cantidad": 0.25,
                "costo_unitario": 0.82,
                "fecha": "2026-11-04T18:45:00",
                "referencia": "TK-S01-2026-000002",
                "usuario_id": 6
          },
          {
                "sucursal_id": 1,
                "item_id": 12,
                "tipo": "VENTA",
                "cantidad": 0.15,
                "costo_unitario": 2.75,
                "fecha": "2026-11-04T18:45:00",
                "referencia": "TK-S01-2026-000002",
                "usuario_id": 6
          },
          {
                "sucursal_id": 1,
                "item_id": 22,
                "tipo": "VENTA",
                "cantidad": 0.1,
                "costo_unitario": 1.25,
                "fecha": "2026-11-04T18:45:00",
                "referencia": "TK-S01-2026-000002",
                "usuario_id": 6
          },
          {
                "sucursal_id": 1,
                "item_id": 43,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 0.42,
                "fecha": "2026-11-04T18:45:00",
                "referencia": "TK-S01-2026-000002",
                "usuario_id": 6
          },
          {
                "sucursal_id": 2,
                "item_id": 29,
                "tipo": "VENTA",
                "cantidad": 0.5,
                "costo_unitario": 0.68,
                "fecha": "2026-11-05T11:30:00",
                "referencia": "FCF-S02-2026-000001",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 12,
                "tipo": "VENTA",
                "cantidad": 0.3,
                "costo_unitario": 2.75,
                "fecha": "2026-11-05T11:30:00",
                "referencia": "FCF-S02-2026-000001",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 22,
                "tipo": "VENTA",
                "cantidad": 0.2,
                "costo_unitario": 1.25,
                "fecha": "2026-11-05T11:30:00",
                "referencia": "FCF-S02-2026-000001",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 16,
                "tipo": "VENTA",
                "cantidad": 0.167,
                "costo_unitario": 4.2,
                "fecha": "2026-11-05T11:30:00",
                "referencia": "FCF-S02-2026-000001",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 31,
                "tipo": "VENTA",
                "cantidad": 0.2,
                "costo_unitario": 1.15,
                "fecha": "2026-11-05T11:30:00",
                "referencia": "FCF-S02-2026-000001",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 14,
                "tipo": "VENTA",
                "cantidad": 0.08,
                "costo_unitario": 3.5,
                "fecha": "2026-11-05T11:30:00",
                "referencia": "FCF-S02-2026-000001",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 44,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 0.43,
                "fecha": "2026-11-05T11:30:00",
                "referencia": "FCF-S02-2026-000001",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 16,
                "tipo": "VENTA",
                "cantidad": 0.334,
                "costo_unitario": 4.2,
                "fecha": "2026-11-05T18:45:00",
                "referencia": "TK-S02-2026-000001",
                "usuario_id": 15
          },
          {
                "sucursal_id": 2,
                "item_id": 31,
                "tipo": "VENTA",
                "cantidad": 0.4,
                "costo_unitario": 1.15,
                "fecha": "2026-11-05T18:45:00",
                "referencia": "TK-S02-2026-000001",
                "usuario_id": 15
          },
          {
                "sucursal_id": 2,
                "item_id": 14,
                "tipo": "VENTA",
                "cantidad": 0.16,
                "costo_unitario": 3.5,
                "fecha": "2026-11-05T18:45:00",
                "referencia": "TK-S02-2026-000001",
                "usuario_id": 15
          },
          {
                "sucursal_id": 2,
                "item_id": 16,
                "tipo": "VENTA",
                "cantidad": 0.167,
                "costo_unitario": 4.2,
                "fecha": "2026-11-05T18:45:00",
                "referencia": "TK-S02-2026-000001",
                "usuario_id": 15
          },
          {
                "sucursal_id": 2,
                "item_id": 31,
                "tipo": "VENTA",
                "cantidad": 0.2,
                "costo_unitario": 1.15,
                "fecha": "2026-11-05T18:45:00",
                "referencia": "TK-S02-2026-000001",
                "usuario_id": 15
          },
          {
                "sucursal_id": 2,
                "item_id": 14,
                "tipo": "VENTA",
                "cantidad": 0.08,
                "costo_unitario": 3.5,
                "fecha": "2026-11-05T18:45:00",
                "referencia": "TK-S02-2026-000001",
                "usuario_id": 15
          },
          {
                "sucursal_id": 2,
                "item_id": 45,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 0.25,
                "fecha": "2026-11-05T18:45:00",
                "referencia": "TK-S02-2026-000001",
                "usuario_id": 15
          },
          {
                "sucursal_id": 3,
                "item_id": 16,
                "tipo": "VENTA",
                "cantidad": 0.334,
                "costo_unitario": 4.2,
                "fecha": "2026-11-06T11:30:00",
                "referencia": "CCF-S03-2026-000001",
                "usuario_id": 26
          },
          {
                "sucursal_id": 3,
                "item_id": 31,
                "tipo": "VENTA",
                "cantidad": 0.4,
                "costo_unitario": 1.15,
                "fecha": "2026-11-06T11:30:00",
                "referencia": "CCF-S03-2026-000001",
                "usuario_id": 26
          },
          {
                "sucursal_id": 3,
                "item_id": 14,
                "tipo": "VENTA",
                "cantidad": 0.16,
                "costo_unitario": 3.5,
                "fecha": "2026-11-06T11:30:00",
                "referencia": "CCF-S03-2026-000001",
                "usuario_id": 26
          },
          {
                "sucursal_id": 3,
                "item_id": 1,
                "tipo": "VENTA",
                "cantidad": 0.5,
                "costo_unitario": 4.85,
                "fecha": "2026-11-06T11:30:00",
                "referencia": "CCF-S03-2026-000001",
                "usuario_id": 26
          },
          {
                "sucursal_id": 3,
                "item_id": 19,
                "tipo": "VENTA",
                "cantidad": 0.1,
                "costo_unitario": 0.85,
                "fecha": "2026-11-06T11:30:00",
                "referencia": "CCF-S03-2026-000001",
                "usuario_id": 26
          },
          {
                "sucursal_id": 3,
                "item_id": 34,
                "tipo": "VENTA",
                "cantidad": 0.05,
                "costo_unitario": 2.35,
                "fecha": "2026-11-06T11:30:00",
                "referencia": "CCF-S03-2026-000001",
                "usuario_id": 26
          },
          {
                "sucursal_id": 3,
                "item_id": 46,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 0.95,
                "fecha": "2026-11-06T11:30:00",
                "referencia": "CCF-S03-2026-000001",
                "usuario_id": 26
          },
          {
                "sucursal_id": 3,
                "item_id": 1,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 4.85,
                "fecha": "2026-11-06T18:45:00",
                "referencia": "FCF-S03-2026-000001",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 19,
                "tipo": "VENTA",
                "cantidad": 0.2,
                "costo_unitario": 0.85,
                "fecha": "2026-11-06T18:45:00",
                "referencia": "FCF-S03-2026-000001",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 34,
                "tipo": "VENTA",
                "cantidad": 0.1,
                "costo_unitario": 2.35,
                "fecha": "2026-11-06T18:45:00",
                "referencia": "FCF-S03-2026-000001",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 1,
                "tipo": "VENTA",
                "cantidad": 0.5,
                "costo_unitario": 4.85,
                "fecha": "2026-11-06T18:45:00",
                "referencia": "FCF-S03-2026-000001",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 19,
                "tipo": "VENTA",
                "cantidad": 0.1,
                "costo_unitario": 0.85,
                "fecha": "2026-11-06T18:45:00",
                "referencia": "FCF-S03-2026-000001",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 34,
                "tipo": "VENTA",
                "cantidad": 0.05,
                "costo_unitario": 2.35,
                "fecha": "2026-11-06T18:45:00",
                "referencia": "FCF-S03-2026-000001",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 47,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 1.15,
                "fecha": "2026-11-06T18:45:00",
                "referencia": "FCF-S03-2026-000001",
                "usuario_id": 21
          },
          {
                "sucursal_id": 4,
                "item_id": 1,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 4.85,
                "fecha": "2026-11-07T11:30:00",
                "referencia": "TK-S04-2026-000001",
                "usuario_id": 35
          },
          {
                "sucursal_id": 4,
                "item_id": 19,
                "tipo": "VENTA",
                "cantidad": 0.2,
                "costo_unitario": 0.85,
                "fecha": "2026-11-07T11:30:00",
                "referencia": "TK-S04-2026-000001",
                "usuario_id": 35
          },
          {
                "sucursal_id": 4,
                "item_id": 34,
                "tipo": "VENTA",
                "cantidad": 0.1,
                "costo_unitario": 2.35,
                "fecha": "2026-11-07T11:30:00",
                "referencia": "TK-S04-2026-000001",
                "usuario_id": 35
          },
          {
                "sucursal_id": 4,
                "item_id": 1,
                "tipo": "VENTA",
                "cantidad": 0.5,
                "costo_unitario": 4.85,
                "fecha": "2026-11-07T11:30:00",
                "referencia": "TK-S04-2026-000001",
                "usuario_id": 35
          },
          {
                "sucursal_id": 4,
                "item_id": 19,
                "tipo": "VENTA",
                "cantidad": 0.1,
                "costo_unitario": 0.85,
                "fecha": "2026-11-07T11:30:00",
                "referencia": "TK-S04-2026-000001",
                "usuario_id": 35
          },
          {
                "sucursal_id": 4,
                "item_id": 34,
                "tipo": "VENTA",
                "cantidad": 0.05,
                "costo_unitario": 2.35,
                "fecha": "2026-11-07T11:30:00",
                "referencia": "TK-S04-2026-000001",
                "usuario_id": 35
          },
          {
                "sucursal_id": 4,
                "item_id": 48,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 0.95,
                "fecha": "2026-11-07T11:30:00",
                "referencia": "TK-S04-2026-000001",
                "usuario_id": 35
          },
          {
                "sucursal_id": 4,
                "item_id": 8,
                "tipo": "VENTA",
                "cantidad": 1.5,
                "costo_unitario": 5.2,
                "fecha": "2026-11-07T18:45:00",
                "referencia": "TK-S04-2026-000002",
                "usuario_id": 36
          },
          {
                "sucursal_id": 4,
                "item_id": 26,
                "tipo": "VENTA",
                "cantidad": 0.3,
                "costo_unitario": 1.8,
                "fecha": "2026-11-07T18:45:00",
                "referencia": "TK-S04-2026-000002",
                "usuario_id": 36
          },
          {
                "sucursal_id": 4,
                "item_id": 18,
                "tipo": "VENTA",
                "cantidad": 0.3,
                "costo_unitario": 0.75,
                "fecha": "2026-11-07T18:45:00",
                "referencia": "TK-S04-2026-000002",
                "usuario_id": 36
          },
          {
                "sucursal_id": 4,
                "item_id": 9,
                "tipo": "VENTA",
                "cantidad": 0.75,
                "costo_unitario": 6.8,
                "fecha": "2026-11-07T18:45:00",
                "referencia": "TK-S04-2026-000002",
                "usuario_id": 36
          },
          {
                "sucursal_id": 4,
                "item_id": 26,
                "tipo": "VENTA",
                "cantidad": 0.15,
                "costo_unitario": 1.8,
                "fecha": "2026-11-07T18:45:00",
                "referencia": "TK-S04-2026-000002",
                "usuario_id": 36
          },
          {
                "sucursal_id": 4,
                "item_id": 18,
                "tipo": "VENTA",
                "cantidad": 0.15,
                "costo_unitario": 0.75,
                "fecha": "2026-11-07T18:45:00",
                "referencia": "TK-S04-2026-000002",
                "usuario_id": 36
          },
          {
                "sucursal_id": 4,
                "item_id": 49,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 0.55,
                "fecha": "2026-11-07T18:45:00",
                "referencia": "TK-S04-2026-000002",
                "usuario_id": 36
          },
          {
                "sucursal_id": 5,
                "item_id": 8,
                "tipo": "VENTA",
                "cantidad": 1.5,
                "costo_unitario": 5.2,
                "fecha": "2026-11-08T11:30:00",
                "referencia": "FCF-S05-2026-000001",
                "usuario_id": 45
          },
          {
                "sucursal_id": 5,
                "item_id": 26,
                "tipo": "VENTA",
                "cantidad": 0.3,
                "costo_unitario": 1.8,
                "fecha": "2026-11-08T11:30:00",
                "referencia": "FCF-S05-2026-000001",
                "usuario_id": 45
          },
          {
                "sucursal_id": 5,
                "item_id": 18,
                "tipo": "VENTA",
                "cantidad": 0.3,
                "costo_unitario": 0.75,
                "fecha": "2026-11-08T11:30:00",
                "referencia": "FCF-S05-2026-000001",
                "usuario_id": 45
          },
          {
                "sucursal_id": 5,
                "item_id": 8,
                "tipo": "VENTA",
                "cantidad": 0.75,
                "costo_unitario": 5.2,
                "fecha": "2026-11-08T11:30:00",
                "referencia": "FCF-S05-2026-000001",
                "usuario_id": 45
          },
          {
                "sucursal_id": 5,
                "item_id": 26,
                "tipo": "VENTA",
                "cantidad": 0.15,
                "costo_unitario": 1.8,
                "fecha": "2026-11-08T11:30:00",
                "referencia": "FCF-S05-2026-000001",
                "usuario_id": 45
          },
          {
                "sucursal_id": 5,
                "item_id": 18,
                "tipo": "VENTA",
                "cantidad": 0.15,
                "costo_unitario": 0.75,
                "fecha": "2026-11-08T11:30:00",
                "referencia": "FCF-S05-2026-000001",
                "usuario_id": 45
          },
          {
                "sucursal_id": 5,
                "item_id": 50,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 0.52,
                "fecha": "2026-11-08T11:30:00",
                "referencia": "FCF-S05-2026-000001",
                "usuario_id": 45
          },
          {
                "sucursal_id": 5,
                "item_id": 6,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 3.6,
                "fecha": "2026-11-08T18:45:00",
                "referencia": "CCF-S05-2026-000001",
                "usuario_id": 46
          },
          {
                "sucursal_id": 5,
                "item_id": 27,
                "tipo": "VENTA",
                "cantidad": 0.4,
                "costo_unitario": 0.8,
                "fecha": "2026-11-08T18:45:00",
                "referencia": "CCF-S05-2026-000001",
                "usuario_id": 46
          },
          {
                "sucursal_id": 5,
                "item_id": 28,
                "tipo": "VENTA",
                "cantidad": 0.5,
                "costo_unitario": 0.45,
                "fecha": "2026-11-08T18:45:00",
                "referencia": "CCF-S05-2026-000001",
                "usuario_id": 46
          },
          {
                "sucursal_id": 5,
                "item_id": 7,
                "tipo": "VENTA",
                "cantidad": 0.5,
                "costo_unitario": 6.5,
                "fecha": "2026-11-08T18:45:00",
                "referencia": "CCF-S05-2026-000001",
                "usuario_id": 46
          },
          {
                "sucursal_id": 5,
                "item_id": 27,
                "tipo": "VENTA",
                "cantidad": 0.2,
                "costo_unitario": 0.8,
                "fecha": "2026-11-08T18:45:00",
                "referencia": "CCF-S05-2026-000001",
                "usuario_id": 46
          },
          {
                "sucursal_id": 5,
                "item_id": 28,
                "tipo": "VENTA",
                "cantidad": 0.25,
                "costo_unitario": 0.45,
                "fecha": "2026-11-08T18:45:00",
                "referencia": "CCF-S05-2026-000001",
                "usuario_id": 46
          },
          {
                "sucursal_id": 5,
                "item_id": 41,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 0.45,
                "fecha": "2026-11-08T18:45:00",
                "referencia": "CCF-S05-2026-000001",
                "usuario_id": 46
          },
          {
                "sucursal_id": 1,
                "item_id": 6,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 3.6,
                "fecha": "2026-11-09T11:30:00",
                "referencia": "TK-S01-2026-000003",
                "usuario_id": 6
          },
          {
                "sucursal_id": 1,
                "item_id": 27,
                "tipo": "VENTA",
                "cantidad": 0.4,
                "costo_unitario": 0.8,
                "fecha": "2026-11-09T11:30:00",
                "referencia": "TK-S01-2026-000003",
                "usuario_id": 6
          },
          {
                "sucursal_id": 1,
                "item_id": 28,
                "tipo": "VENTA",
                "cantidad": 0.5,
                "costo_unitario": 0.45,
                "fecha": "2026-11-09T11:30:00",
                "referencia": "TK-S01-2026-000003",
                "usuario_id": 6
          },
          {
                "sucursal_id": 1,
                "item_id": 6,
                "tipo": "VENTA",
                "cantidad": 0.5,
                "costo_unitario": 3.6,
                "fecha": "2026-11-09T11:30:00",
                "referencia": "TK-S01-2026-000003",
                "usuario_id": 6
          },
          {
                "sucursal_id": 1,
                "item_id": 27,
                "tipo": "VENTA",
                "cantidad": 0.2,
                "costo_unitario": 0.8,
                "fecha": "2026-11-09T11:30:00",
                "referencia": "TK-S01-2026-000003",
                "usuario_id": 6
          },
          {
                "sucursal_id": 1,
                "item_id": 28,
                "tipo": "VENTA",
                "cantidad": 0.25,
                "costo_unitario": 0.45,
                "fecha": "2026-11-09T11:30:00",
                "referencia": "TK-S01-2026-000003",
                "usuario_id": 6
          },
          {
                "sucursal_id": 1,
                "item_id": 42,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 0.45,
                "fecha": "2026-11-09T11:30:00",
                "referencia": "TK-S01-2026-000003",
                "usuario_id": 6
          },
          {
                "sucursal_id": 2,
                "item_id": 2,
                "tipo": "VENTA",
                "cantidad": 0.9,
                "costo_unitario": 2.45,
                "fecha": "2026-11-10T11:30:00",
                "referencia": "TK-S02-2026-000002",
                "usuario_id": 15
          },
          {
                "sucursal_id": 2,
                "item_id": 32,
                "tipo": "VENTA",
                "cantidad": 0.5,
                "costo_unitario": 0.72,
                "fecha": "2026-11-10T11:30:00",
                "referencia": "TK-S02-2026-000002",
                "usuario_id": 15
          },
          {
                "sucursal_id": 2,
                "item_id": 18,
                "tipo": "VENTA",
                "cantidad": 0.3,
                "costo_unitario": 0.75,
                "fecha": "2026-11-10T11:30:00",
                "referencia": "TK-S02-2026-000002",
                "usuario_id": 15
          },
          {
                "sucursal_id": 2,
                "item_id": 23,
                "tipo": "VENTA",
                "cantidad": 0.5,
                "costo_unitario": 0.65,
                "fecha": "2026-11-10T11:30:00",
                "referencia": "TK-S02-2026-000002",
                "usuario_id": 15
          },
          {
                "sucursal_id": 2,
                "item_id": 3,
                "tipo": "VENTA",
                "cantidad": 0.2,
                "costo_unitario": 3.2,
                "fecha": "2026-11-10T11:30:00",
                "referencia": "TK-S02-2026-000002",
                "usuario_id": 15
          },
          {
                "sucursal_id": 2,
                "item_id": 18,
                "tipo": "VENTA",
                "cantidad": 0.1,
                "costo_unitario": 0.75,
                "fecha": "2026-11-10T11:30:00",
                "referencia": "TK-S02-2026-000002",
                "usuario_id": 15
          },
          {
                "sucursal_id": 2,
                "item_id": 44,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 0.43,
                "fecha": "2026-11-10T11:30:00",
                "referencia": "TK-S02-2026-000002",
                "usuario_id": 15
          },
          {
                "sucursal_id": 2,
                "item_id": 23,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 0.65,
                "fecha": "2026-11-10T18:45:00",
                "referencia": "TK-S02-2026-000003",
                "usuario_id": 16
          },
          {
                "sucursal_id": 2,
                "item_id": 3,
                "tipo": "VENTA",
                "cantidad": 0.4,
                "costo_unitario": 3.2,
                "fecha": "2026-11-10T18:45:00",
                "referencia": "TK-S02-2026-000003",
                "usuario_id": 16
          },
          {
                "sucursal_id": 2,
                "item_id": 18,
                "tipo": "VENTA",
                "cantidad": 0.2,
                "costo_unitario": 0.75,
                "fecha": "2026-11-10T18:45:00",
                "referencia": "TK-S02-2026-000003",
                "usuario_id": 16
          },
          {
                "sucursal_id": 2,
                "item_id": 23,
                "tipo": "VENTA",
                "cantidad": 0.5,
                "costo_unitario": 0.65,
                "fecha": "2026-11-10T18:45:00",
                "referencia": "TK-S02-2026-000003",
                "usuario_id": 16
          },
          {
                "sucursal_id": 2,
                "item_id": 3,
                "tipo": "VENTA",
                "cantidad": 0.2,
                "costo_unitario": 3.2,
                "fecha": "2026-11-10T18:45:00",
                "referencia": "TK-S02-2026-000003",
                "usuario_id": 16
          },
          {
                "sucursal_id": 2,
                "item_id": 18,
                "tipo": "VENTA",
                "cantidad": 0.1,
                "costo_unitario": 0.75,
                "fecha": "2026-11-10T18:45:00",
                "referencia": "TK-S02-2026-000003",
                "usuario_id": 16
          },
          {
                "sucursal_id": 2,
                "item_id": 45,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 0.25,
                "fecha": "2026-11-10T18:45:00",
                "referencia": "TK-S02-2026-000003",
                "usuario_id": 16
          },
          {
                "sucursal_id": 3,
                "item_id": 40,
                "tipo": "VENTA",
                "cantidad": 0.12,
                "costo_unitario": 2.4,
                "fecha": "2026-11-11T11:30:00",
                "referencia": "CCF-S03-2026-000002",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 33,
                "tipo": "VENTA",
                "cantidad": 0.1,
                "costo_unitario": 0.6,
                "fecha": "2026-11-11T11:30:00",
                "referencia": "CCF-S03-2026-000002",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 39,
                "tipo": "VENTA",
                "cantidad": 0.16,
                "costo_unitario": 3.25,
                "fecha": "2026-11-11T11:30:00",
                "referencia": "CCF-S03-2026-000002",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 26,
                "tipo": "VENTA",
                "cantidad": 0.06,
                "costo_unitario": 1.8,
                "fecha": "2026-11-11T11:30:00",
                "referencia": "CCF-S03-2026-000002",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 33,
                "tipo": "VENTA",
                "cantidad": 0.05,
                "costo_unitario": 0.6,
                "fecha": "2026-11-11T11:30:00",
                "referencia": "CCF-S03-2026-000002",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 39,
                "tipo": "VENTA",
                "cantidad": 0.08,
                "costo_unitario": 3.25,
                "fecha": "2026-11-11T11:30:00",
                "referencia": "CCF-S03-2026-000002",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 46,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 0.95,
                "fecha": "2026-11-11T11:30:00",
                "referencia": "CCF-S03-2026-000002",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 38,
                "tipo": "VENTA",
                "cantidad": 0.12,
                "costo_unitario": 4.9,
                "fecha": "2026-11-11T18:45:00",
                "referencia": "TK-S03-2026-000001",
                "usuario_id": 25
          },
          {
                "sucursal_id": 3,
                "item_id": 33,
                "tipo": "VENTA",
                "cantidad": 0.1,
                "costo_unitario": 0.6,
                "fecha": "2026-11-11T18:45:00",
                "referencia": "TK-S03-2026-000001",
                "usuario_id": 25
          },
          {
                "sucursal_id": 3,
                "item_id": 39,
                "tipo": "VENTA",
                "cantidad": 0.16,
                "costo_unitario": 3.25,
                "fecha": "2026-11-11T18:45:00",
                "referencia": "TK-S03-2026-000001",
                "usuario_id": 25
          },
          {
                "sucursal_id": 3,
                "item_id": 24,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 0.25,
                "fecha": "2026-11-11T18:45:00",
                "referencia": "TK-S03-2026-000001",
                "usuario_id": 25
          },
          {
                "sucursal_id": 3,
                "item_id": 14,
                "tipo": "VENTA",
                "cantidad": 0.05,
                "costo_unitario": 3.5,
                "fecha": "2026-11-11T18:45:00",
                "referencia": "TK-S03-2026-000001",
                "usuario_id": 25
          },
          {
                "sucursal_id": 3,
                "item_id": 33,
                "tipo": "VENTA",
                "cantidad": 0.08,
                "costo_unitario": 0.6,
                "fecha": "2026-11-11T18:45:00",
                "referencia": "TK-S03-2026-000001",
                "usuario_id": 25
          },
          {
                "sucursal_id": 3,
                "item_id": 47,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 1.15,
                "fecha": "2026-11-11T18:45:00",
                "referencia": "TK-S03-2026-000001",
                "usuario_id": 25
          },
          {
                "sucursal_id": 4,
                "item_id": 29,
                "tipo": "VENTA",
                "cantidad": 0.5,
                "costo_unitario": 0.68,
                "fecha": "2026-11-12T11:30:00",
                "referencia": "TK-S04-2026-000003",
                "usuario_id": 36
          },
          {
                "sucursal_id": 4,
                "item_id": 12,
                "tipo": "VENTA",
                "cantidad": 0.3,
                "costo_unitario": 2.75,
                "fecha": "2026-11-12T11:30:00",
                "referencia": "TK-S04-2026-000003",
                "usuario_id": 36
          },
          {
                "sucursal_id": 4,
                "item_id": 21,
                "tipo": "VENTA",
                "cantidad": 0.2,
                "costo_unitario": 3.5,
                "fecha": "2026-11-12T11:30:00",
                "referencia": "TK-S04-2026-000003",
                "usuario_id": 36
          },
          {
                "sucursal_id": 4,
                "item_id": 29,
                "tipo": "VENTA",
                "cantidad": 0.25,
                "costo_unitario": 0.68,
                "fecha": "2026-11-12T11:30:00",
                "referencia": "TK-S04-2026-000003",
                "usuario_id": 36
          },
          {
                "sucursal_id": 4,
                "item_id": 12,
                "tipo": "VENTA",
                "cantidad": 0.15,
                "costo_unitario": 2.75,
                "fecha": "2026-11-12T11:30:00",
                "referencia": "TK-S04-2026-000003",
                "usuario_id": 36
          },
          {
                "sucursal_id": 4,
                "item_id": 22,
                "tipo": "VENTA",
                "cantidad": 0.1,
                "costo_unitario": 1.25,
                "fecha": "2026-11-12T11:30:00",
                "referencia": "TK-S04-2026-000003",
                "usuario_id": 36
          },
          {
                "sucursal_id": 4,
                "item_id": 48,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 0.95,
                "fecha": "2026-11-12T11:30:00",
                "referencia": "TK-S04-2026-000003",
                "usuario_id": 36
          },
          {
                "sucursal_id": 4,
                "item_id": 29,
                "tipo": "VENTA",
                "cantidad": 0.5,
                "costo_unitario": 0.68,
                "fecha": "2026-11-12T18:45:00",
                "referencia": "FCF-S04-2026-000001",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 12,
                "tipo": "VENTA",
                "cantidad": 0.3,
                "costo_unitario": 2.75,
                "fecha": "2026-11-12T18:45:00",
                "referencia": "FCF-S04-2026-000001",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 22,
                "tipo": "VENTA",
                "cantidad": 0.2,
                "costo_unitario": 1.25,
                "fecha": "2026-11-12T18:45:00",
                "referencia": "FCF-S04-2026-000001",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 29,
                "tipo": "VENTA",
                "cantidad": 0.25,
                "costo_unitario": 0.68,
                "fecha": "2026-11-12T18:45:00",
                "referencia": "FCF-S04-2026-000001",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 12,
                "tipo": "VENTA",
                "cantidad": 0.15,
                "costo_unitario": 2.75,
                "fecha": "2026-11-12T18:45:00",
                "referencia": "FCF-S04-2026-000001",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 22,
                "tipo": "VENTA",
                "cantidad": 0.1,
                "costo_unitario": 1.25,
                "fecha": "2026-11-12T18:45:00",
                "referencia": "FCF-S04-2026-000001",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 49,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 0.55,
                "fecha": "2026-11-12T18:45:00",
                "referencia": "FCF-S04-2026-000001",
                "usuario_id": 31
          },
          {
                "sucursal_id": 5,
                "item_id": 30,
                "tipo": "VENTA",
                "cantidad": 0.5,
                "costo_unitario": 0.82,
                "fecha": "2026-11-13T11:30:00",
                "referencia": "TK-S05-2026-000001",
                "usuario_id": 50
          },
          {
                "sucursal_id": 5,
                "item_id": 12,
                "tipo": "VENTA",
                "cantidad": 0.3,
                "costo_unitario": 2.75,
                "fecha": "2026-11-13T11:30:00",
                "referencia": "TK-S05-2026-000001",
                "usuario_id": 50
          },
          {
                "sucursal_id": 5,
                "item_id": 22,
                "tipo": "VENTA",
                "cantidad": 0.2,
                "costo_unitario": 1.25,
                "fecha": "2026-11-13T11:30:00",
                "referencia": "TK-S05-2026-000001",
                "usuario_id": 50
          },
          {
                "sucursal_id": 5,
                "item_id": 30,
                "tipo": "VENTA",
                "cantidad": 0.25,
                "costo_unitario": 0.82,
                "fecha": "2026-11-13T11:30:00",
                "referencia": "TK-S05-2026-000001",
                "usuario_id": 50
          },
          {
                "sucursal_id": 5,
                "item_id": 12,
                "tipo": "VENTA",
                "cantidad": 0.15,
                "costo_unitario": 2.75,
                "fecha": "2026-11-13T11:30:00",
                "referencia": "TK-S05-2026-000001",
                "usuario_id": 50
          },
          {
                "sucursal_id": 5,
                "item_id": 22,
                "tipo": "VENTA",
                "cantidad": 0.1,
                "costo_unitario": 1.25,
                "fecha": "2026-11-13T11:30:00",
                "referencia": "TK-S05-2026-000001",
                "usuario_id": 50
          },
          {
                "sucursal_id": 5,
                "item_id": 50,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 0.52,
                "fecha": "2026-11-13T11:30:00",
                "referencia": "TK-S05-2026-000001",
                "usuario_id": 50
          },
          {
                "sucursal_id": 5,
                "item_id": 16,
                "tipo": "VENTA",
                "cantidad": 0.334,
                "costo_unitario": 4.2,
                "fecha": "2026-11-13T18:45:00",
                "referencia": "CCF-S05-2026-000002",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 31,
                "tipo": "VENTA",
                "cantidad": 0.4,
                "costo_unitario": 1.15,
                "fecha": "2026-11-13T18:45:00",
                "referencia": "CCF-S05-2026-000002",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 14,
                "tipo": "VENTA",
                "cantidad": 0.16,
                "costo_unitario": 3.5,
                "fecha": "2026-11-13T18:45:00",
                "referencia": "CCF-S05-2026-000002",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 16,
                "tipo": "VENTA",
                "cantidad": 0.167,
                "costo_unitario": 4.2,
                "fecha": "2026-11-13T18:45:00",
                "referencia": "CCF-S05-2026-000002",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 5,
                "tipo": "VENTA",
                "cantidad": 0.2,
                "costo_unitario": 3.4,
                "fecha": "2026-11-13T18:45:00",
                "referencia": "CCF-S05-2026-000002",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 14,
                "tipo": "VENTA",
                "cantidad": 0.08,
                "costo_unitario": 3.5,
                "fecha": "2026-11-13T18:45:00",
                "referencia": "CCF-S05-2026-000002",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 41,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 0.45,
                "fecha": "2026-11-13T18:45:00",
                "referencia": "CCF-S05-2026-000002",
                "usuario_id": 41
          },
          {
                "sucursal_id": 1,
                "item_id": 16,
                "tipo": "VENTA",
                "cantidad": 0.334,
                "costo_unitario": 4.2,
                "fecha": "2026-11-14T11:30:00",
                "referencia": "FCF-S01-2026-000002",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 31,
                "tipo": "VENTA",
                "cantidad": 0.4,
                "costo_unitario": 1.15,
                "fecha": "2026-11-14T11:30:00",
                "referencia": "FCF-S01-2026-000002",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 14,
                "tipo": "VENTA",
                "cantidad": 0.16,
                "costo_unitario": 3.5,
                "fecha": "2026-11-14T11:30:00",
                "referencia": "FCF-S01-2026-000002",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 16,
                "tipo": "VENTA",
                "cantidad": 0.167,
                "costo_unitario": 4.2,
                "fecha": "2026-11-14T11:30:00",
                "referencia": "FCF-S01-2026-000002",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 31,
                "tipo": "VENTA",
                "cantidad": 0.2,
                "costo_unitario": 1.15,
                "fecha": "2026-11-14T11:30:00",
                "referencia": "FCF-S01-2026-000002",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 14,
                "tipo": "VENTA",
                "cantidad": 0.08,
                "costo_unitario": 3.5,
                "fecha": "2026-11-14T11:30:00",
                "referencia": "FCF-S01-2026-000002",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 42,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 0.45,
                "fecha": "2026-11-14T11:30:00",
                "referencia": "FCF-S01-2026-000002",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 1,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 4.85,
                "fecha": "2026-11-14T18:45:00",
                "referencia": "TK-S01-2026-000004",
                "usuario_id": 5
          },
          {
                "sucursal_id": 1,
                "item_id": 19,
                "tipo": "VENTA",
                "cantidad": 0.2,
                "costo_unitario": 0.85,
                "fecha": "2026-11-14T18:45:00",
                "referencia": "TK-S01-2026-000004",
                "usuario_id": 5
          },
          {
                "sucursal_id": 1,
                "item_id": 34,
                "tipo": "VENTA",
                "cantidad": 0.1,
                "costo_unitario": 2.35,
                "fecha": "2026-11-14T18:45:00",
                "referencia": "TK-S01-2026-000004",
                "usuario_id": 5
          },
          {
                "sucursal_id": 1,
                "item_id": 1,
                "tipo": "VENTA",
                "cantidad": 0.5,
                "costo_unitario": 4.85,
                "fecha": "2026-11-14T18:45:00",
                "referencia": "TK-S01-2026-000004",
                "usuario_id": 5
          },
          {
                "sucursal_id": 1,
                "item_id": 19,
                "tipo": "VENTA",
                "cantidad": 0.1,
                "costo_unitario": 0.85,
                "fecha": "2026-11-14T18:45:00",
                "referencia": "TK-S01-2026-000004",
                "usuario_id": 5
          },
          {
                "sucursal_id": 1,
                "item_id": 34,
                "tipo": "VENTA",
                "cantidad": 0.05,
                "costo_unitario": 2.35,
                "fecha": "2026-11-14T18:45:00",
                "referencia": "TK-S01-2026-000004",
                "usuario_id": 5
          },
          {
                "sucursal_id": 1,
                "item_id": 43,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 0.42,
                "fecha": "2026-11-14T18:45:00",
                "referencia": "TK-S01-2026-000004",
                "usuario_id": 5
          },
          {
                "sucursal_id": 2,
                "item_id": 1,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 4.85,
                "fecha": "2026-11-15T11:30:00",
                "referencia": "TK-S02-2026-000004",
                "usuario_id": 16
          },
          {
                "sucursal_id": 2,
                "item_id": 19,
                "tipo": "VENTA",
                "cantidad": 0.2,
                "costo_unitario": 0.85,
                "fecha": "2026-11-15T11:30:00",
                "referencia": "TK-S02-2026-000004",
                "usuario_id": 16
          },
          {
                "sucursal_id": 2,
                "item_id": 34,
                "tipo": "VENTA",
                "cantidad": 0.1,
                "costo_unitario": 2.35,
                "fecha": "2026-11-15T11:30:00",
                "referencia": "TK-S02-2026-000004",
                "usuario_id": 16
          },
          {
                "sucursal_id": 2,
                "item_id": 1,
                "tipo": "VENTA",
                "cantidad": 0.5,
                "costo_unitario": 4.85,
                "fecha": "2026-11-15T11:30:00",
                "referencia": "TK-S02-2026-000004",
                "usuario_id": 16
          },
          {
                "sucursal_id": 2,
                "item_id": 19,
                "tipo": "VENTA",
                "cantidad": 0.1,
                "costo_unitario": 0.85,
                "fecha": "2026-11-15T11:30:00",
                "referencia": "TK-S02-2026-000004",
                "usuario_id": 16
          },
          {
                "sucursal_id": 2,
                "item_id": 34,
                "tipo": "VENTA",
                "cantidad": 0.05,
                "costo_unitario": 2.35,
                "fecha": "2026-11-15T11:30:00",
                "referencia": "TK-S02-2026-000004",
                "usuario_id": 16
          },
          {
                "sucursal_id": 2,
                "item_id": 44,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 0.43,
                "fecha": "2026-11-15T11:30:00",
                "referencia": "TK-S02-2026-000004",
                "usuario_id": 16
          },
          {
                "sucursal_id": 3,
                "item_id": 9,
                "tipo": "VENTA",
                "cantidad": 1.5,
                "costo_unitario": 6.8,
                "fecha": "2026-11-16T11:30:00",
                "referencia": "CCF-S03-2026-000003",
                "usuario_id": 25
          },
          {
                "sucursal_id": 3,
                "item_id": 26,
                "tipo": "VENTA",
                "cantidad": 0.3,
                "costo_unitario": 1.8,
                "fecha": "2026-11-16T11:30:00",
                "referencia": "CCF-S03-2026-000003",
                "usuario_id": 25
          },
          {
                "sucursal_id": 3,
                "item_id": 18,
                "tipo": "VENTA",
                "cantidad": 0.3,
                "costo_unitario": 0.75,
                "fecha": "2026-11-16T11:30:00",
                "referencia": "CCF-S03-2026-000003",
                "usuario_id": 25
          },
          {
                "sucursal_id": 3,
                "item_id": 8,
                "tipo": "VENTA",
                "cantidad": 0.75,
                "costo_unitario": 5.2,
                "fecha": "2026-11-16T11:30:00",
                "referencia": "CCF-S03-2026-000003",
                "usuario_id": 25
          },
          {
                "sucursal_id": 3,
                "item_id": 26,
                "tipo": "VENTA",
                "cantidad": 0.15,
                "costo_unitario": 1.8,
                "fecha": "2026-11-16T11:30:00",
                "referencia": "CCF-S03-2026-000003",
                "usuario_id": 25
          },
          {
                "sucursal_id": 3,
                "item_id": 18,
                "tipo": "VENTA",
                "cantidad": 0.15,
                "costo_unitario": 0.75,
                "fecha": "2026-11-16T11:30:00",
                "referencia": "CCF-S03-2026-000003",
                "usuario_id": 25
          },
          {
                "sucursal_id": 3,
                "item_id": 46,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 0.95,
                "fecha": "2026-11-16T11:30:00",
                "referencia": "CCF-S03-2026-000003",
                "usuario_id": 25
          },
          {
                "sucursal_id": 3,
                "item_id": 8,
                "tipo": "VENTA",
                "cantidad": 1.5,
                "costo_unitario": 5.2,
                "fecha": "2026-11-16T18:45:00",
                "referencia": "TK-S03-2026-000002",
                "usuario_id": 26
          },
          {
                "sucursal_id": 3,
                "item_id": 26,
                "tipo": "VENTA",
                "cantidad": 0.3,
                "costo_unitario": 1.8,
                "fecha": "2026-11-16T18:45:00",
                "referencia": "TK-S03-2026-000002",
                "usuario_id": 26
          },
          {
                "sucursal_id": 3,
                "item_id": 18,
                "tipo": "VENTA",
                "cantidad": 0.3,
                "costo_unitario": 0.75,
                "fecha": "2026-11-16T18:45:00",
                "referencia": "TK-S03-2026-000002",
                "usuario_id": 26
          },
          {
                "sucursal_id": 3,
                "item_id": 8,
                "tipo": "VENTA",
                "cantidad": 0.75,
                "costo_unitario": 5.2,
                "fecha": "2026-11-16T18:45:00",
                "referencia": "TK-S03-2026-000002",
                "usuario_id": 26
          },
          {
                "sucursal_id": 3,
                "item_id": 26,
                "tipo": "VENTA",
                "cantidad": 0.15,
                "costo_unitario": 1.8,
                "fecha": "2026-11-16T18:45:00",
                "referencia": "TK-S03-2026-000002",
                "usuario_id": 26
          },
          {
                "sucursal_id": 3,
                "item_id": 18,
                "tipo": "VENTA",
                "cantidad": 0.15,
                "costo_unitario": 0.75,
                "fecha": "2026-11-16T18:45:00",
                "referencia": "TK-S03-2026-000002",
                "usuario_id": 26
          },
          {
                "sucursal_id": 3,
                "item_id": 47,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 1.15,
                "fecha": "2026-11-16T18:45:00",
                "referencia": "TK-S03-2026-000002",
                "usuario_id": 26
          },
          {
                "sucursal_id": 4,
                "item_id": 7,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 6.5,
                "fecha": "2026-11-17T11:30:00",
                "referencia": "FCF-S04-2026-000002",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 27,
                "tipo": "VENTA",
                "cantidad": 0.4,
                "costo_unitario": 0.8,
                "fecha": "2026-11-17T11:30:00",
                "referencia": "FCF-S04-2026-000002",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 28,
                "tipo": "VENTA",
                "cantidad": 0.5,
                "costo_unitario": 0.45,
                "fecha": "2026-11-17T11:30:00",
                "referencia": "FCF-S04-2026-000002",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 6,
                "tipo": "VENTA",
                "cantidad": 0.5,
                "costo_unitario": 3.6,
                "fecha": "2026-11-17T11:30:00",
                "referencia": "FCF-S04-2026-000002",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 27,
                "tipo": "VENTA",
                "cantidad": 0.2,
                "costo_unitario": 0.8,
                "fecha": "2026-11-17T11:30:00",
                "referencia": "FCF-S04-2026-000002",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 28,
                "tipo": "VENTA",
                "cantidad": 0.25,
                "costo_unitario": 0.45,
                "fecha": "2026-11-17T11:30:00",
                "referencia": "FCF-S04-2026-000002",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 48,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 0.95,
                "fecha": "2026-11-17T11:30:00",
                "referencia": "FCF-S04-2026-000002",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "item_id": 6,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 3.6,
                "fecha": "2026-11-17T18:45:00",
                "referencia": "TK-S04-2026-000004",
                "usuario_id": 35
          },
          {
                "sucursal_id": 4,
                "item_id": 27,
                "tipo": "VENTA",
                "cantidad": 0.4,
                "costo_unitario": 0.8,
                "fecha": "2026-11-17T18:45:00",
                "referencia": "TK-S04-2026-000004",
                "usuario_id": 35
          },
          {
                "sucursal_id": 4,
                "item_id": 28,
                "tipo": "VENTA",
                "cantidad": 0.5,
                "costo_unitario": 0.45,
                "fecha": "2026-11-17T18:45:00",
                "referencia": "TK-S04-2026-000004",
                "usuario_id": 35
          },
          {
                "sucursal_id": 4,
                "item_id": 2,
                "tipo": "VENTA",
                "cantidad": 0.45,
                "costo_unitario": 2.45,
                "fecha": "2026-11-17T18:45:00",
                "referencia": "TK-S04-2026-000004",
                "usuario_id": 35
          },
          {
                "sucursal_id": 4,
                "item_id": 32,
                "tipo": "VENTA",
                "cantidad": 0.25,
                "costo_unitario": 0.72,
                "fecha": "2026-11-17T18:45:00",
                "referencia": "TK-S04-2026-000004",
                "usuario_id": 35
          },
          {
                "sucursal_id": 4,
                "item_id": 18,
                "tipo": "VENTA",
                "cantidad": 0.15,
                "costo_unitario": 0.75,
                "fecha": "2026-11-17T18:45:00",
                "referencia": "TK-S04-2026-000004",
                "usuario_id": 35
          },
          {
                "sucursal_id": 4,
                "item_id": 49,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 0.55,
                "fecha": "2026-11-17T18:45:00",
                "referencia": "TK-S04-2026-000004",
                "usuario_id": 35
          },
          {
                "sucursal_id": 5,
                "item_id": 2,
                "tipo": "VENTA",
                "cantidad": 0.9,
                "costo_unitario": 2.45,
                "fecha": "2026-11-18T11:30:00",
                "referencia": "TK-S05-2026-000002",
                "usuario_id": 45
          },
          {
                "sucursal_id": 5,
                "item_id": 32,
                "tipo": "VENTA",
                "cantidad": 0.5,
                "costo_unitario": 0.72,
                "fecha": "2026-11-18T11:30:00",
                "referencia": "TK-S05-2026-000002",
                "usuario_id": 45
          },
          {
                "sucursal_id": 5,
                "item_id": 18,
                "tipo": "VENTA",
                "cantidad": 0.3,
                "costo_unitario": 0.75,
                "fecha": "2026-11-18T11:30:00",
                "referencia": "TK-S05-2026-000002",
                "usuario_id": 45
          },
          {
                "sucursal_id": 5,
                "item_id": 2,
                "tipo": "VENTA",
                "cantidad": 0.45,
                "costo_unitario": 2.45,
                "fecha": "2026-11-18T11:30:00",
                "referencia": "TK-S05-2026-000002",
                "usuario_id": 45
          },
          {
                "sucursal_id": 5,
                "item_id": 32,
                "tipo": "VENTA",
                "cantidad": 0.25,
                "costo_unitario": 0.72,
                "fecha": "2026-11-18T11:30:00",
                "referencia": "TK-S05-2026-000002",
                "usuario_id": 45
          },
          {
                "sucursal_id": 5,
                "item_id": 18,
                "tipo": "VENTA",
                "cantidad": 0.15,
                "costo_unitario": 0.75,
                "fecha": "2026-11-18T11:30:00",
                "referencia": "TK-S05-2026-000002",
                "usuario_id": 45
          },
          {
                "sucursal_id": 5,
                "item_id": 50,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 0.52,
                "fecha": "2026-11-18T11:30:00",
                "referencia": "TK-S05-2026-000002",
                "usuario_id": 45
          },
          {
                "sucursal_id": 5,
                "item_id": 23,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 0.65,
                "fecha": "2026-11-18T18:45:00",
                "referencia": "CCF-S05-2026-000003",
                "usuario_id": 46
          },
          {
                "sucursal_id": 5,
                "item_id": 3,
                "tipo": "VENTA",
                "cantidad": 0.4,
                "costo_unitario": 3.2,
                "fecha": "2026-11-18T18:45:00",
                "referencia": "CCF-S05-2026-000003",
                "usuario_id": 46
          },
          {
                "sucursal_id": 5,
                "item_id": 18,
                "tipo": "VENTA",
                "cantidad": 0.2,
                "costo_unitario": 0.75,
                "fecha": "2026-11-18T18:45:00",
                "referencia": "CCF-S05-2026-000003",
                "usuario_id": 46
          },
          {
                "sucursal_id": 5,
                "item_id": 23,
                "tipo": "VENTA",
                "cantidad": 0.5,
                "costo_unitario": 0.65,
                "fecha": "2026-11-18T18:45:00",
                "referencia": "CCF-S05-2026-000003",
                "usuario_id": 46
          },
          {
                "sucursal_id": 5,
                "item_id": 3,
                "tipo": "VENTA",
                "cantidad": 0.2,
                "costo_unitario": 3.2,
                "fecha": "2026-11-18T18:45:00",
                "referencia": "CCF-S05-2026-000003",
                "usuario_id": 46
          },
          {
                "sucursal_id": 5,
                "item_id": 18,
                "tipo": "VENTA",
                "cantidad": 0.1,
                "costo_unitario": 0.75,
                "fecha": "2026-11-18T18:45:00",
                "referencia": "CCF-S05-2026-000003",
                "usuario_id": 46
          },
          {
                "sucursal_id": 5,
                "item_id": 41,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 0.45,
                "fecha": "2026-11-18T18:45:00",
                "referencia": "CCF-S05-2026-000003",
                "usuario_id": 46
          },
          {
                "sucursal_id": 1,
                "item_id": 23,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 0.65,
                "fecha": "2026-11-19T11:30:00",
                "referencia": "TK-S01-2026-000005",
                "usuario_id": 5
          },
          {
                "sucursal_id": 1,
                "item_id": 3,
                "tipo": "VENTA",
                "cantidad": 0.4,
                "costo_unitario": 3.2,
                "fecha": "2026-11-19T11:30:00",
                "referencia": "TK-S01-2026-000005",
                "usuario_id": 5
          },
          {
                "sucursal_id": 1,
                "item_id": 18,
                "tipo": "VENTA",
                "cantidad": 0.2,
                "costo_unitario": 0.75,
                "fecha": "2026-11-19T11:30:00",
                "referencia": "TK-S01-2026-000005",
                "usuario_id": 5
          },
          {
                "sucursal_id": 1,
                "item_id": 38,
                "tipo": "VENTA",
                "cantidad": 0.06,
                "costo_unitario": 4.9,
                "fecha": "2026-11-19T11:30:00",
                "referencia": "TK-S01-2026-000005",
                "usuario_id": 5
          },
          {
                "sucursal_id": 1,
                "item_id": 33,
                "tipo": "VENTA",
                "cantidad": 0.05,
                "costo_unitario": 0.6,
                "fecha": "2026-11-19T11:30:00",
                "referencia": "TK-S01-2026-000005",
                "usuario_id": 5
          },
          {
                "sucursal_id": 1,
                "item_id": 39,
                "tipo": "VENTA",
                "cantidad": 0.08,
                "costo_unitario": 3.25,
                "fecha": "2026-11-19T11:30:00",
                "referencia": "TK-S01-2026-000005",
                "usuario_id": 5
          },
          {
                "sucursal_id": 1,
                "item_id": 42,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 0.45,
                "fecha": "2026-11-19T11:30:00",
                "referencia": "TK-S01-2026-000005",
                "usuario_id": 5
          },
          {
                "sucursal_id": 1,
                "item_id": 26,
                "tipo": "VENTA",
                "cantidad": 0.12,
                "costo_unitario": 1.8,
                "fecha": "2026-11-19T18:45:00",
                "referencia": "TK-S01-2026-000006",
                "usuario_id": 6
          },
          {
                "sucursal_id": 1,
                "item_id": 33,
                "tipo": "VENTA",
                "cantidad": 0.1,
                "costo_unitario": 0.6,
                "fecha": "2026-11-19T18:45:00",
                "referencia": "TK-S01-2026-000006",
                "usuario_id": 6
          },
          {
                "sucursal_id": 1,
                "item_id": 39,
                "tipo": "VENTA",
                "cantidad": 0.16,
                "costo_unitario": 3.25,
                "fecha": "2026-11-19T18:45:00",
                "referencia": "TK-S01-2026-000006",
                "usuario_id": 6
          },
          {
                "sucursal_id": 1,
                "item_id": 38,
                "tipo": "VENTA",
                "cantidad": 0.06,
                "costo_unitario": 4.9,
                "fecha": "2026-11-19T18:45:00",
                "referencia": "TK-S01-2026-000006",
                "usuario_id": 6
          },
          {
                "sucursal_id": 1,
                "item_id": 33,
                "tipo": "VENTA",
                "cantidad": 0.05,
                "costo_unitario": 0.6,
                "fecha": "2026-11-19T18:45:00",
                "referencia": "TK-S01-2026-000006",
                "usuario_id": 6
          },
          {
                "sucursal_id": 1,
                "item_id": 39,
                "tipo": "VENTA",
                "cantidad": 0.08,
                "costo_unitario": 3.25,
                "fecha": "2026-11-19T18:45:00",
                "referencia": "TK-S01-2026-000006",
                "usuario_id": 6
          },
          {
                "sucursal_id": 1,
                "item_id": 43,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 0.42,
                "fecha": "2026-11-19T18:45:00",
                "referencia": "TK-S01-2026-000006",
                "usuario_id": 6
          },
          {
                "sucursal_id": 2,
                "item_id": 24,
                "tipo": "VENTA",
                "cantidad": 2,
                "costo_unitario": 0.25,
                "fecha": "2026-11-20T11:30:00",
                "referencia": "FCF-S02-2026-000003",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 14,
                "tipo": "VENTA",
                "cantidad": 0.1,
                "costo_unitario": 3.5,
                "fecha": "2026-11-20T11:30:00",
                "referencia": "FCF-S02-2026-000003",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 33,
                "tipo": "VENTA",
                "cantidad": 0.16,
                "costo_unitario": 0.6,
                "fecha": "2026-11-20T11:30:00",
                "referencia": "FCF-S02-2026-000003",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 29,
                "tipo": "VENTA",
                "cantidad": 0.25,
                "costo_unitario": 0.68,
                "fecha": "2026-11-20T11:30:00",
                "referencia": "FCF-S02-2026-000003",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 12,
                "tipo": "VENTA",
                "cantidad": 0.15,
                "costo_unitario": 2.75,
                "fecha": "2026-11-20T11:30:00",
                "referencia": "FCF-S02-2026-000003",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 22,
                "tipo": "VENTA",
                "cantidad": 0.1,
                "costo_unitario": 1.25,
                "fecha": "2026-11-20T11:30:00",
                "referencia": "FCF-S02-2026-000003",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 44,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 0.43,
                "fecha": "2026-11-20T11:30:00",
                "referencia": "FCF-S02-2026-000003",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "item_id": 29,
                "tipo": "VENTA",
                "cantidad": 0.5,
                "costo_unitario": 0.68,
                "fecha": "2026-11-20T18:45:00",
                "referencia": "TK-S02-2026-000005",
                "usuario_id": 15
          },
          {
                "sucursal_id": 2,
                "item_id": 12,
                "tipo": "VENTA",
                "cantidad": 0.3,
                "costo_unitario": 2.75,
                "fecha": "2026-11-20T18:45:00",
                "referencia": "TK-S02-2026-000005",
                "usuario_id": 15
          },
          {
                "sucursal_id": 2,
                "item_id": 22,
                "tipo": "VENTA",
                "cantidad": 0.2,
                "costo_unitario": 1.25,
                "fecha": "2026-11-20T18:45:00",
                "referencia": "TK-S02-2026-000005",
                "usuario_id": 15
          },
          {
                "sucursal_id": 2,
                "item_id": 29,
                "tipo": "VENTA",
                "cantidad": 0.25,
                "costo_unitario": 0.68,
                "fecha": "2026-11-20T18:45:00",
                "referencia": "TK-S02-2026-000005",
                "usuario_id": 15
          },
          {
                "sucursal_id": 2,
                "item_id": 3,
                "tipo": "VENTA",
                "cantidad": 0.15,
                "costo_unitario": 3.2,
                "fecha": "2026-11-20T18:45:00",
                "referencia": "TK-S02-2026-000005",
                "usuario_id": 15
          },
          {
                "sucursal_id": 2,
                "item_id": 22,
                "tipo": "VENTA",
                "cantidad": 0.1,
                "costo_unitario": 1.25,
                "fecha": "2026-11-20T18:45:00",
                "referencia": "TK-S02-2026-000005",
                "usuario_id": 15
          },
          {
                "sucursal_id": 2,
                "item_id": 45,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 0.25,
                "fecha": "2026-11-20T18:45:00",
                "referencia": "TK-S02-2026-000005",
                "usuario_id": 15
          },
          {
                "sucursal_id": 3,
                "item_id": 29,
                "tipo": "VENTA",
                "cantidad": 0.5,
                "costo_unitario": 0.68,
                "fecha": "2026-11-21T11:30:00",
                "referencia": "CCF-S03-2026-000004",
                "usuario_id": 26
          },
          {
                "sucursal_id": 3,
                "item_id": 12,
                "tipo": "VENTA",
                "cantidad": 0.3,
                "costo_unitario": 2.75,
                "fecha": "2026-11-21T11:30:00",
                "referencia": "CCF-S03-2026-000004",
                "usuario_id": 26
          },
          {
                "sucursal_id": 3,
                "item_id": 22,
                "tipo": "VENTA",
                "cantidad": 0.2,
                "costo_unitario": 1.25,
                "fecha": "2026-11-21T11:30:00",
                "referencia": "CCF-S03-2026-000004",
                "usuario_id": 26
          },
          {
                "sucursal_id": 3,
                "item_id": 29,
                "tipo": "VENTA",
                "cantidad": 0.25,
                "costo_unitario": 0.68,
                "fecha": "2026-11-21T11:30:00",
                "referencia": "CCF-S03-2026-000004",
                "usuario_id": 26
          },
          {
                "sucursal_id": 3,
                "item_id": 12,
                "tipo": "VENTA",
                "cantidad": 0.15,
                "costo_unitario": 2.75,
                "fecha": "2026-11-21T11:30:00",
                "referencia": "CCF-S03-2026-000004",
                "usuario_id": 26
          },
          {
                "sucursal_id": 3,
                "item_id": 9,
                "tipo": "VENTA",
                "cantidad": 0.1,
                "costo_unitario": 6.8,
                "fecha": "2026-11-21T11:30:00",
                "referencia": "CCF-S03-2026-000004",
                "usuario_id": 26
          },
          {
                "sucursal_id": 3,
                "item_id": 46,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 0.95,
                "fecha": "2026-11-21T11:30:00",
                "referencia": "CCF-S03-2026-000004",
                "usuario_id": 26
          },
          {
                "sucursal_id": 4,
                "item_id": 16,
                "tipo": "VENTA",
                "cantidad": 0.334,
                "costo_unitario": 4.2,
                "fecha": "2026-11-22T11:30:00",
                "referencia": "TK-S04-2026-000005",
                "usuario_id": 35
          },
          {
                "sucursal_id": 4,
                "item_id": 5,
                "tipo": "VENTA",
                "cantidad": 0.4,
                "costo_unitario": 3.4,
                "fecha": "2026-11-22T11:30:00",
                "referencia": "TK-S04-2026-000005",
                "usuario_id": 35
          },
          {
                "sucursal_id": 4,
                "item_id": 14,
                "tipo": "VENTA",
                "cantidad": 0.16,
                "costo_unitario": 3.5,
                "fecha": "2026-11-22T11:30:00",
                "referencia": "TK-S04-2026-000005",
                "usuario_id": 35
          },
          {
                "sucursal_id": 4,
                "item_id": 16,
                "tipo": "VENTA",
                "cantidad": 0.167,
                "costo_unitario": 4.2,
                "fecha": "2026-11-22T11:30:00",
                "referencia": "TK-S04-2026-000005",
                "usuario_id": 35
          },
          {
                "sucursal_id": 4,
                "item_id": 31,
                "tipo": "VENTA",
                "cantidad": 0.2,
                "costo_unitario": 1.15,
                "fecha": "2026-11-22T11:30:00",
                "referencia": "TK-S04-2026-000005",
                "usuario_id": 35
          },
          {
                "sucursal_id": 4,
                "item_id": 14,
                "tipo": "VENTA",
                "cantidad": 0.08,
                "costo_unitario": 3.5,
                "fecha": "2026-11-22T11:30:00",
                "referencia": "TK-S04-2026-000005",
                "usuario_id": 35
          },
          {
                "sucursal_id": 4,
                "item_id": 48,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 0.95,
                "fecha": "2026-11-22T11:30:00",
                "referencia": "TK-S04-2026-000005",
                "usuario_id": 35
          },
          {
                "sucursal_id": 4,
                "item_id": 16,
                "tipo": "VENTA",
                "cantidad": 0.334,
                "costo_unitario": 4.2,
                "fecha": "2026-11-22T18:45:00",
                "referencia": "TK-S04-2026-000006",
                "usuario_id": 36
          },
          {
                "sucursal_id": 4,
                "item_id": 31,
                "tipo": "VENTA",
                "cantidad": 0.4,
                "costo_unitario": 1.15,
                "fecha": "2026-11-22T18:45:00",
                "referencia": "TK-S04-2026-000006",
                "usuario_id": 36
          },
          {
                "sucursal_id": 4,
                "item_id": 14,
                "tipo": "VENTA",
                "cantidad": 0.16,
                "costo_unitario": 3.5,
                "fecha": "2026-11-22T18:45:00",
                "referencia": "TK-S04-2026-000006",
                "usuario_id": 36
          },
          {
                "sucursal_id": 4,
                "item_id": 16,
                "tipo": "VENTA",
                "cantidad": 0.167,
                "costo_unitario": 4.2,
                "fecha": "2026-11-22T18:45:00",
                "referencia": "TK-S04-2026-000006",
                "usuario_id": 36
          },
          {
                "sucursal_id": 4,
                "item_id": 31,
                "tipo": "VENTA",
                "cantidad": 0.2,
                "costo_unitario": 1.15,
                "fecha": "2026-11-22T18:45:00",
                "referencia": "TK-S04-2026-000006",
                "usuario_id": 36
          },
          {
                "sucursal_id": 4,
                "item_id": 14,
                "tipo": "VENTA",
                "cantidad": 0.08,
                "costo_unitario": 3.5,
                "fecha": "2026-11-22T18:45:00",
                "referencia": "TK-S04-2026-000006",
                "usuario_id": 36
          },
          {
                "sucursal_id": 4,
                "item_id": 49,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 0.55,
                "fecha": "2026-11-22T18:45:00",
                "referencia": "TK-S04-2026-000006",
                "usuario_id": 36
          },
          {
                "sucursal_id": 5,
                "item_id": 1,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 4.85,
                "fecha": "2026-11-23T11:30:00",
                "referencia": "FCF-S05-2026-000002",
                "usuario_id": 50
          },
          {
                "sucursal_id": 5,
                "item_id": 19,
                "tipo": "VENTA",
                "cantidad": 0.2,
                "costo_unitario": 0.85,
                "fecha": "2026-11-23T11:30:00",
                "referencia": "FCF-S05-2026-000002",
                "usuario_id": 50
          },
          {
                "sucursal_id": 5,
                "item_id": 34,
                "tipo": "VENTA",
                "cantidad": 0.1,
                "costo_unitario": 2.35,
                "fecha": "2026-11-23T11:30:00",
                "referencia": "FCF-S05-2026-000002",
                "usuario_id": 50
          },
          {
                "sucursal_id": 5,
                "item_id": 1,
                "tipo": "VENTA",
                "cantidad": 0.5,
                "costo_unitario": 4.85,
                "fecha": "2026-11-23T11:30:00",
                "referencia": "FCF-S05-2026-000002",
                "usuario_id": 50
          },
          {
                "sucursal_id": 5,
                "item_id": 19,
                "tipo": "VENTA",
                "cantidad": 0.1,
                "costo_unitario": 0.85,
                "fecha": "2026-11-23T11:30:00",
                "referencia": "FCF-S05-2026-000002",
                "usuario_id": 50
          },
          {
                "sucursal_id": 5,
                "item_id": 34,
                "tipo": "VENTA",
                "cantidad": 0.05,
                "costo_unitario": 2.35,
                "fecha": "2026-11-23T11:30:00",
                "referencia": "FCF-S05-2026-000002",
                "usuario_id": 50
          },
          {
                "sucursal_id": 5,
                "item_id": 50,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 0.52,
                "fecha": "2026-11-23T11:30:00",
                "referencia": "FCF-S05-2026-000002",
                "usuario_id": 50
          },
          {
                "sucursal_id": 5,
                "item_id": 1,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 4.85,
                "fecha": "2026-11-23T18:45:00",
                "referencia": "CCF-S05-2026-000004",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 19,
                "tipo": "VENTA",
                "cantidad": 0.2,
                "costo_unitario": 0.85,
                "fecha": "2026-11-23T18:45:00",
                "referencia": "CCF-S05-2026-000004",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 34,
                "tipo": "VENTA",
                "cantidad": 0.1,
                "costo_unitario": 2.35,
                "fecha": "2026-11-23T18:45:00",
                "referencia": "CCF-S05-2026-000004",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 1,
                "tipo": "VENTA",
                "cantidad": 0.5,
                "costo_unitario": 4.85,
                "fecha": "2026-11-23T18:45:00",
                "referencia": "CCF-S05-2026-000004",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 19,
                "tipo": "VENTA",
                "cantidad": 0.1,
                "costo_unitario": 0.85,
                "fecha": "2026-11-23T18:45:00",
                "referencia": "CCF-S05-2026-000004",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 34,
                "tipo": "VENTA",
                "cantidad": 0.05,
                "costo_unitario": 2.35,
                "fecha": "2026-11-23T18:45:00",
                "referencia": "CCF-S05-2026-000004",
                "usuario_id": 41
          },
          {
                "sucursal_id": 5,
                "item_id": 41,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 0.45,
                "fecha": "2026-11-23T18:45:00",
                "referencia": "CCF-S05-2026-000004",
                "usuario_id": 41
          },
          {
                "sucursal_id": 1,
                "item_id": 1,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 4.85,
                "fecha": "2026-11-24T11:30:00",
                "referencia": "TK-S01-2026-000007",
                "usuario_id": 6
          },
          {
                "sucursal_id": 1,
                "item_id": 19,
                "tipo": "VENTA",
                "cantidad": 0.2,
                "costo_unitario": 0.85,
                "fecha": "2026-11-24T11:30:00",
                "referencia": "TK-S01-2026-000007",
                "usuario_id": 6
          },
          {
                "sucursal_id": 1,
                "item_id": 34,
                "tipo": "VENTA",
                "cantidad": 0.1,
                "costo_unitario": 2.35,
                "fecha": "2026-11-24T11:30:00",
                "referencia": "TK-S01-2026-000007",
                "usuario_id": 6
          },
          {
                "sucursal_id": 1,
                "item_id": 8,
                "tipo": "VENTA",
                "cantidad": 0.75,
                "costo_unitario": 5.2,
                "fecha": "2026-11-24T11:30:00",
                "referencia": "TK-S01-2026-000007",
                "usuario_id": 6
          },
          {
                "sucursal_id": 1,
                "item_id": 26,
                "tipo": "VENTA",
                "cantidad": 0.15,
                "costo_unitario": 1.8,
                "fecha": "2026-11-24T11:30:00",
                "referencia": "TK-S01-2026-000007",
                "usuario_id": 6
          },
          {
                "sucursal_id": 1,
                "item_id": 18,
                "tipo": "VENTA",
                "cantidad": 0.15,
                "costo_unitario": 0.75,
                "fecha": "2026-11-24T11:30:00",
                "referencia": "TK-S01-2026-000007",
                "usuario_id": 6
          },
          {
                "sucursal_id": 1,
                "item_id": 42,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 0.45,
                "fecha": "2026-11-24T11:30:00",
                "referencia": "TK-S01-2026-000007",
                "usuario_id": 6
          },
          {
                "sucursal_id": 1,
                "item_id": 8,
                "tipo": "VENTA",
                "cantidad": 1.5,
                "costo_unitario": 5.2,
                "fecha": "2026-11-24T18:45:00",
                "referencia": "FCF-S01-2026-000003",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 26,
                "tipo": "VENTA",
                "cantidad": 0.3,
                "costo_unitario": 1.8,
                "fecha": "2026-11-24T18:45:00",
                "referencia": "FCF-S01-2026-000003",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 18,
                "tipo": "VENTA",
                "cantidad": 0.3,
                "costo_unitario": 0.75,
                "fecha": "2026-11-24T18:45:00",
                "referencia": "FCF-S01-2026-000003",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 8,
                "tipo": "VENTA",
                "cantidad": 0.75,
                "costo_unitario": 5.2,
                "fecha": "2026-11-24T18:45:00",
                "referencia": "FCF-S01-2026-000003",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 26,
                "tipo": "VENTA",
                "cantidad": 0.15,
                "costo_unitario": 1.8,
                "fecha": "2026-11-24T18:45:00",
                "referencia": "FCF-S01-2026-000003",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 18,
                "tipo": "VENTA",
                "cantidad": 0.15,
                "costo_unitario": 0.75,
                "fecha": "2026-11-24T18:45:00",
                "referencia": "FCF-S01-2026-000003",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "item_id": 43,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 0.42,
                "fecha": "2026-11-24T18:45:00",
                "referencia": "FCF-S01-2026-000003",
                "usuario_id": 1
          },
          {
                "sucursal_id": 2,
                "item_id": 8,
                "tipo": "VENTA",
                "cantidad": 1.5,
                "costo_unitario": 5.2,
                "fecha": "2026-11-25T11:30:00",
                "referencia": "TK-S02-2026-000006",
                "usuario_id": 15
          },
          {
                "sucursal_id": 2,
                "item_id": 26,
                "tipo": "VENTA",
                "cantidad": 0.3,
                "costo_unitario": 1.8,
                "fecha": "2026-11-25T11:30:00",
                "referencia": "TK-S02-2026-000006",
                "usuario_id": 15
          },
          {
                "sucursal_id": 2,
                "item_id": 18,
                "tipo": "VENTA",
                "cantidad": 0.3,
                "costo_unitario": 0.75,
                "fecha": "2026-11-25T11:30:00",
                "referencia": "TK-S02-2026-000006",
                "usuario_id": 15
          },
          {
                "sucursal_id": 2,
                "item_id": 6,
                "tipo": "VENTA",
                "cantidad": 0.5,
                "costo_unitario": 3.6,
                "fecha": "2026-11-25T11:30:00",
                "referencia": "TK-S02-2026-000006",
                "usuario_id": 15
          },
          {
                "sucursal_id": 2,
                "item_id": 27,
                "tipo": "VENTA",
                "cantidad": 0.2,
                "costo_unitario": 0.8,
                "fecha": "2026-11-25T11:30:00",
                "referencia": "TK-S02-2026-000006",
                "usuario_id": 15
          },
          {
                "sucursal_id": 2,
                "item_id": 28,
                "tipo": "VENTA",
                "cantidad": 0.25,
                "costo_unitario": 0.45,
                "fecha": "2026-11-25T11:30:00",
                "referencia": "TK-S02-2026-000006",
                "usuario_id": 15
          },
          {
                "sucursal_id": 2,
                "item_id": 44,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 0.43,
                "fecha": "2026-11-25T11:30:00",
                "referencia": "TK-S02-2026-000006",
                "usuario_id": 15
          },
          {
                "sucursal_id": 3,
                "item_id": 2,
                "tipo": "VENTA",
                "cantidad": 0.9,
                "costo_unitario": 2.45,
                "fecha": "2026-11-26T11:30:00",
                "referencia": "CCF-S03-2026-000005",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 32,
                "tipo": "VENTA",
                "cantidad": 0.5,
                "costo_unitario": 0.72,
                "fecha": "2026-11-26T11:30:00",
                "referencia": "CCF-S03-2026-000005",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 18,
                "tipo": "VENTA",
                "cantidad": 0.3,
                "costo_unitario": 0.75,
                "fecha": "2026-11-26T11:30:00",
                "referencia": "CCF-S03-2026-000005",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 2,
                "tipo": "VENTA",
                "cantidad": 0.45,
                "costo_unitario": 2.45,
                "fecha": "2026-11-26T11:30:00",
                "referencia": "CCF-S03-2026-000005",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 32,
                "tipo": "VENTA",
                "cantidad": 0.25,
                "costo_unitario": 0.72,
                "fecha": "2026-11-26T11:30:00",
                "referencia": "CCF-S03-2026-000005",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 18,
                "tipo": "VENTA",
                "cantidad": 0.15,
                "costo_unitario": 0.75,
                "fecha": "2026-11-26T11:30:00",
                "referencia": "CCF-S03-2026-000005",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 46,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 0.95,
                "fecha": "2026-11-26T11:30:00",
                "referencia": "CCF-S03-2026-000005",
                "usuario_id": 21
          },
          {
                "sucursal_id": 1,
                "item_id": 2,
                "tipo": "VENTA",
                "cantidad": 0.9,
                "costo_unitario": 2.45,
                "fecha": "2026-11-27T18:45:00",
                "referencia": "TK-S01-2026-000008",
                "usuario_id": 5
          },
          {
                "sucursal_id": 1,
                "item_id": 32,
                "tipo": "VENTA",
                "cantidad": 0.5,
                "costo_unitario": 0.72,
                "fecha": "2026-11-27T18:45:00",
                "referencia": "TK-S01-2026-000008",
                "usuario_id": 5
          },
          {
                "sucursal_id": 1,
                "item_id": 18,
                "tipo": "VENTA",
                "cantidad": 0.3,
                "costo_unitario": 0.75,
                "fecha": "2026-11-27T18:45:00",
                "referencia": "TK-S01-2026-000008",
                "usuario_id": 5
          },
          {
                "sucursal_id": 1,
                "item_id": 2,
                "tipo": "VENTA",
                "cantidad": 0.45,
                "costo_unitario": 2.45,
                "fecha": "2026-11-27T18:45:00",
                "referencia": "TK-S01-2026-000008",
                "usuario_id": 5
          },
          {
                "sucursal_id": 1,
                "item_id": 32,
                "tipo": "VENTA",
                "cantidad": 0.25,
                "costo_unitario": 0.72,
                "fecha": "2026-11-27T18:45:00",
                "referencia": "TK-S01-2026-000008",
                "usuario_id": 5
          },
          {
                "sucursal_id": 1,
                "item_id": 18,
                "tipo": "VENTA",
                "cantidad": 0.15,
                "costo_unitario": 0.75,
                "fecha": "2026-11-27T18:45:00",
                "referencia": "TK-S01-2026-000008",
                "usuario_id": 5
          },
          {
                "sucursal_id": 1,
                "item_id": 47,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 1.15,
                "fecha": "2026-11-27T18:45:00",
                "referencia": "TK-S01-2026-000008",
                "usuario_id": 5
          },
          {
                "sucursal_id": 2,
                "item_id": 23,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 0.65,
                "fecha": "2026-11-27T11:30:00",
                "referencia": "TK-S02-2026-000008",
                "usuario_id": 16
          },
          {
                "sucursal_id": 2,
                "item_id": 3,
                "tipo": "VENTA",
                "cantidad": 0.4,
                "costo_unitario": 3.2,
                "fecha": "2026-11-27T11:30:00",
                "referencia": "TK-S02-2026-000008",
                "usuario_id": 16
          },
          {
                "sucursal_id": 2,
                "item_id": 18,
                "tipo": "VENTA",
                "cantidad": 0.2,
                "costo_unitario": 0.75,
                "fecha": "2026-11-27T11:30:00",
                "referencia": "TK-S02-2026-000008",
                "usuario_id": 16
          },
          {
                "sucursal_id": 2,
                "item_id": 23,
                "tipo": "VENTA",
                "cantidad": 0.5,
                "costo_unitario": 0.65,
                "fecha": "2026-11-27T11:30:00",
                "referencia": "TK-S02-2026-000008",
                "usuario_id": 16
          },
          {
                "sucursal_id": 2,
                "item_id": 3,
                "tipo": "VENTA",
                "cantidad": 0.2,
                "costo_unitario": 3.2,
                "fecha": "2026-11-27T11:30:00",
                "referencia": "TK-S02-2026-000008",
                "usuario_id": 16
          },
          {
                "sucursal_id": 2,
                "item_id": 18,
                "tipo": "VENTA",
                "cantidad": 0.1,
                "costo_unitario": 0.75,
                "fecha": "2026-11-27T11:30:00",
                "referencia": "TK-S02-2026-000008",
                "usuario_id": 16
          },
          {
                "sucursal_id": 2,
                "item_id": 48,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 0.95,
                "fecha": "2026-11-27T11:30:00",
                "referencia": "TK-S02-2026-000008",
                "usuario_id": 16
          },
          {
                "sucursal_id": 3,
                "item_id": 38,
                "tipo": "VENTA",
                "cantidad": 0.12,
                "costo_unitario": 4.9,
                "fecha": "2026-11-27T18:45:00",
                "referencia": "FCF-S03-2026-000003",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 33,
                "tipo": "VENTA",
                "cantidad": 0.1,
                "costo_unitario": 0.6,
                "fecha": "2026-11-27T18:45:00",
                "referencia": "FCF-S03-2026-000003",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 39,
                "tipo": "VENTA",
                "cantidad": 0.16,
                "costo_unitario": 3.25,
                "fecha": "2026-11-27T18:45:00",
                "referencia": "FCF-S03-2026-000003",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 40,
                "tipo": "VENTA",
                "cantidad": 0.06,
                "costo_unitario": 2.4,
                "fecha": "2026-11-27T18:45:00",
                "referencia": "FCF-S03-2026-000003",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 33,
                "tipo": "VENTA",
                "cantidad": 0.05,
                "costo_unitario": 0.6,
                "fecha": "2026-11-27T18:45:00",
                "referencia": "FCF-S03-2026-000003",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 39,
                "tipo": "VENTA",
                "cantidad": 0.08,
                "costo_unitario": 3.25,
                "fecha": "2026-11-27T18:45:00",
                "referencia": "FCF-S03-2026-000003",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "item_id": 49,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 0.55,
                "fecha": "2026-11-27T18:45:00",
                "referencia": "FCF-S03-2026-000003",
                "usuario_id": 21
          },
          {
                "sucursal_id": 4,
                "item_id": 38,
                "tipo": "VENTA",
                "cantidad": 0.12,
                "costo_unitario": 4.9,
                "fecha": "2026-11-27T11:30:00",
                "referencia": "TK-S04-2026-000007",
                "usuario_id": 35
          },
          {
                "sucursal_id": 4,
                "item_id": 33,
                "tipo": "VENTA",
                "cantidad": 0.1,
                "costo_unitario": 0.6,
                "fecha": "2026-11-27T11:30:00",
                "referencia": "TK-S04-2026-000007",
                "usuario_id": 35
          },
          {
                "sucursal_id": 4,
                "item_id": 39,
                "tipo": "VENTA",
                "cantidad": 0.16,
                "costo_unitario": 3.25,
                "fecha": "2026-11-27T11:30:00",
                "referencia": "TK-S04-2026-000007",
                "usuario_id": 35
          },
          {
                "sucursal_id": 4,
                "item_id": 38,
                "tipo": "VENTA",
                "cantidad": 0.06,
                "costo_unitario": 4.9,
                "fecha": "2026-11-27T11:30:00",
                "referencia": "TK-S04-2026-000007",
                "usuario_id": 35
          },
          {
                "sucursal_id": 4,
                "item_id": 33,
                "tipo": "VENTA",
                "cantidad": 0.05,
                "costo_unitario": 0.6,
                "fecha": "2026-11-27T11:30:00",
                "referencia": "TK-S04-2026-000007",
                "usuario_id": 35
          },
          {
                "sucursal_id": 4,
                "item_id": 39,
                "tipo": "VENTA",
                "cantidad": 0.08,
                "costo_unitario": 3.25,
                "fecha": "2026-11-27T11:30:00",
                "referencia": "TK-S04-2026-000007",
                "usuario_id": 35
          },
          {
                "sucursal_id": 4,
                "item_id": 50,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 0.52,
                "fecha": "2026-11-27T11:30:00",
                "referencia": "TK-S04-2026-000007",
                "usuario_id": 35
          },
          {
                "sucursal_id": 5,
                "item_id": 29,
                "tipo": "VENTA",
                "cantidad": 0.5,
                "costo_unitario": 0.68,
                "fecha": "2026-11-27T18:45:00",
                "referencia": "CCF-S05-2026-000005",
                "usuario_id": 46
          },
          {
                "sucursal_id": 5,
                "item_id": 12,
                "tipo": "VENTA",
                "cantidad": 0.3,
                "costo_unitario": 2.75,
                "fecha": "2026-11-27T18:45:00",
                "referencia": "CCF-S05-2026-000005",
                "usuario_id": 46
          },
          {
                "sucursal_id": 5,
                "item_id": 22,
                "tipo": "VENTA",
                "cantidad": 0.2,
                "costo_unitario": 1.25,
                "fecha": "2026-11-27T18:45:00",
                "referencia": "CCF-S05-2026-000005",
                "usuario_id": 46
          },
          {
                "sucursal_id": 5,
                "item_id": 29,
                "tipo": "VENTA",
                "cantidad": 0.25,
                "costo_unitario": 0.68,
                "fecha": "2026-11-27T18:45:00",
                "referencia": "CCF-S05-2026-000005",
                "usuario_id": 46
          },
          {
                "sucursal_id": 5,
                "item_id": 12,
                "tipo": "VENTA",
                "cantidad": 0.15,
                "costo_unitario": 2.75,
                "fecha": "2026-11-27T18:45:00",
                "referencia": "CCF-S05-2026-000005",
                "usuario_id": 46
          },
          {
                "sucursal_id": 5,
                "item_id": 21,
                "tipo": "VENTA",
                "cantidad": 0.1,
                "costo_unitario": 3.5,
                "fecha": "2026-11-27T18:45:00",
                "referencia": "CCF-S05-2026-000005",
                "usuario_id": 46
          },
          {
                "sucursal_id": 5,
                "item_id": 41,
                "tipo": "VENTA",
                "cantidad": 1,
                "costo_unitario": 0.45,
                "fecha": "2026-11-27T18:45:00",
                "referencia": "CCF-S05-2026-000005",
                "usuario_id": 46
          },
          {
                "sucursal_id": 1,
                "item_id": 18,
                "tipo": "MERMA",
                "cantidad": 1.5,
                "costo_unitario": 0.75,
                "fecha": "2026-11-11T20:00:00",
                "referencia": "MERMA-S01-001",
                "usuario_id": 2
          },
          {
                "sucursal_id": 2,
                "item_id": 19,
                "tipo": "MERMA",
                "cantidad": 1.5,
                "costo_unitario": 0.85,
                "fecha": "2026-11-12T20:00:00",
                "referencia": "MERMA-S02-002",
                "usuario_id": 12
          },
          {
                "sucursal_id": 3,
                "item_id": 20,
                "tipo": "MERMA",
                "cantidad": 1.5,
                "costo_unitario": 0.9,
                "fecha": "2026-11-13T20:00:00",
                "referencia": "MERMA-S03-003",
                "usuario_id": 22
          },
          {
                "sucursal_id": 4,
                "item_id": 21,
                "tipo": "MERMA",
                "cantidad": 1.5,
                "costo_unitario": 3.5,
                "fecha": "2026-11-14T20:00:00",
                "referencia": "MERMA-S04-004",
                "usuario_id": 32
          },
          {
                "sucursal_id": 5,
                "item_id": 22,
                "tipo": "MERMA",
                "cantidad": 1.5,
                "costo_unitario": 1.25,
                "fecha": "2026-11-15T20:00:00",
                "referencia": "MERMA-S05-005",
                "usuario_id": 42
          },
          {
                "sucursal_id": 1,
                "item_id": 23,
                "tipo": "MERMA",
                "cantidad": 1.5,
                "costo_unitario": 0.65,
                "fecha": "2026-11-16T20:00:00",
                "referencia": "MERMA-S01-006",
                "usuario_id": 2
          },
          {
                "sucursal_id": 2,
                "item_id": 24,
                "tipo": "MERMA",
                "cantidad": 1.5,
                "costo_unitario": 0.25,
                "fecha": "2026-11-17T20:00:00",
                "referencia": "MERMA-S02-007",
                "usuario_id": 12
          },
          {
                "sucursal_id": 3,
                "item_id": 25,
                "tipo": "MERMA",
                "cantidad": 1.5,
                "costo_unitario": 0.75,
                "fecha": "2026-11-18T20:00:00",
                "referencia": "MERMA-S03-008",
                "usuario_id": 22
          },
          {
                "sucursal_id": 4,
                "item_id": 26,
                "tipo": "MERMA",
                "cantidad": 1.5,
                "costo_unitario": 1.8,
                "fecha": "2026-11-19T20:00:00",
                "referencia": "MERMA-S04-009",
                "usuario_id": 32
          },
          {
                "sucursal_id": 5,
                "item_id": 27,
                "tipo": "MERMA",
                "cantidad": 1.5,
                "costo_unitario": 0.8,
                "fecha": "2026-11-20T20:00:00",
                "referencia": "MERMA-S05-010",
                "usuario_id": 42
          },
          {
                "sucursal_id": 1,
                "item_id": 41,
                "tipo": "DEVOLUCION",
                "cantidad": 2,
                "costo_unitario": 0.45,
                "fecha": "2026-11-20T15:00:00",
                "referencia": "DEV-CLI-S01",
                "usuario_id": 5
          },
          {
                "sucursal_id": 2,
                "item_id": 42,
                "tipo": "DEVOLUCION",
                "cantidad": 2,
                "costo_unitario": 0.45,
                "fecha": "2026-11-20T15:00:00",
                "referencia": "DEV-CLI-S02",
                "usuario_id": 15
          },
          {
                "sucursal_id": 3,
                "item_id": 43,
                "tipo": "DEVOLUCION",
                "cantidad": 2,
                "costo_unitario": 0.42,
                "fecha": "2026-11-20T15:00:00",
                "referencia": "DEV-CLI-S03",
                "usuario_id": 25
          },
          {
                "sucursal_id": 4,
                "item_id": 44,
                "tipo": "DEVOLUCION",
                "cantidad": 2,
                "costo_unitario": 0.43,
                "fecha": "2026-11-20T15:00:00",
                "referencia": "DEV-CLI-S04",
                "usuario_id": 35
          },
          {
                "sucursal_id": 5,
                "item_id": 45,
                "tipo": "DEVOLUCION",
                "cantidad": 2,
                "costo_unitario": 0.25,
                "fecha": "2026-11-20T15:00:00",
                "referencia": "DEV-CLI-S05",
                "usuario_id": 45
          }
    ];

    const inventarioSucursal = [
          {
                "sucursal_id": 1,
                "item_id": 1,
                "stock_actual": 97.5,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 2,
                "stock_actual": 48.65,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 3,
                "stock_actual": 49.3,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 4,
                "stock_actual": 110,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 5,
                "stock_actual": 130,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 6,
                "stock_actual": 148.5,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 7,
                "stock_actual": 50,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 8,
                "stock_actual": 47,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 9,
                "stock_actual": 79.8,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 10,
                "stock_actual": 90,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 11,
                "stock_actual": 100,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 12,
                "stock_actual": 49.4,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 13,
                "stock_actual": 50,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 14,
                "stock_actual": 79.76,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 15,
                "stock_actual": 90,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 16,
                "stock_actual": 99.499,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 17,
                "stock_actual": 50,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 18,
                "stock_actual": 47.25,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 19,
                "stock_actual": 109.5,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 20,
                "stock_actual": 130,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 21,
                "stock_actual": 150,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 22,
                "stock_actual": 49.6,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 23,
                "stock_actual": 47.5,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 24,
                "stock_actual": 80,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 25,
                "stock_actual": 90,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 26,
                "stock_actual": 99.28,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 27,
                "stock_actual": 49.4,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 28,
                "stock_actual": 49.25,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 29,
                "stock_actual": 78.75,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 30,
                "stock_actual": 89.75,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 31,
                "stock_actual": 99.4,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 32,
                "stock_actual": 49.25,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 33,
                "stock_actual": 49.8,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 34,
                "stock_actual": 79.75,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 35,
                "stock_actual": 90,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 36,
                "stock_actual": 100,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 37,
                "stock_actual": 50,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 38,
                "stock_actual": 49.88,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 39,
                "stock_actual": 79.68,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 40,
                "stock_actual": 90,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 1,
                "item_id": 41,
                "stock_actual": 102,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 1,
                "item_id": 42,
                "stock_actual": 45,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 1,
                "item_id": 43,
                "stock_actual": 46,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 1,
                "item_id": 44,
                "stock_actual": 80,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 1,
                "item_id": 45,
                "stock_actual": 90,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 1,
                "item_id": 46,
                "stock_actual": 100,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 1,
                "item_id": 47,
                "stock_actual": 49,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 1,
                "item_id": 48,
                "stock_actual": 50,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 1,
                "item_id": 49,
                "stock_actual": 80,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 1,
                "item_id": 50,
                "stock_actual": 90,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 2,
                "item_id": 1,
                "stock_actual": 48.5,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 2,
                "stock_actual": 89.1,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 3,
                "stock_actual": 98.45,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 4,
                "stock_actual": 110,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 5,
                "stock_actual": 50,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 6,
                "stock_actual": 49.5,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 7,
                "stock_actual": 130,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 8,
                "stock_actual": 148.5,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 9,
                "stock_actual": 170,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 10,
                "stock_actual": 50,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 11,
                "stock_actual": 50,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 12,
                "stock_actual": 89.25,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 13,
                "stock_actual": 100,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 14,
                "stock_actual": 109.58,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 15,
                "stock_actual": 50,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 16,
                "stock_actual": 49.332,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 17,
                "stock_actual": 90,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 18,
                "stock_actual": 98.7,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 19,
                "stock_actual": 108.2,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 20,
                "stock_actual": 50,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 21,
                "stock_actual": 50,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 22,
                "stock_actual": 129.4,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 23,
                "stock_actual": 146.5,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 24,
                "stock_actual": 166.5,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 25,
                "stock_actual": 50,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 26,
                "stock_actual": 49.7,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 27,
                "stock_actual": 89.8,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 28,
                "stock_actual": 99.75,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 29,
                "stock_actual": 108.5,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 30,
                "stock_actual": 50,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 31,
                "stock_actual": 49.2,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 32,
                "stock_actual": 89.5,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 33,
                "stock_actual": 99.84,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 34,
                "stock_actual": 109.85,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 35,
                "stock_actual": 50,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 36,
                "stock_actual": 50,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 37,
                "stock_actual": 90,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 38,
                "stock_actual": 100,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 39,
                "stock_actual": 110,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 40,
                "stock_actual": 50,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 2,
                "item_id": 41,
                "stock_actual": 50,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 2,
                "item_id": 42,
                "stock_actual": 92,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 2,
                "item_id": 43,
                "stock_actual": 100,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 2,
                "item_id": 44,
                "stock_actual": 105,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 2,
                "item_id": 45,
                "stock_actual": 47,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 2,
                "item_id": 46,
                "stock_actual": 50,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 2,
                "item_id": 47,
                "stock_actual": 90,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 2,
                "item_id": 48,
                "stock_actual": 99,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 2,
                "item_id": 49,
                "stock_actual": 110,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 2,
                "item_id": 50,
                "stock_actual": 50,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 3,
                "item_id": 1,
                "stock_actual": 108,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 3,
                "item_id": 2,
                "stock_actual": 68.65,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 3,
                "item_id": 3,
                "stock_actual": 50,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 3,
                "item_id": 4,
                "stock_actual": 50,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 3,
                "item_id": 5,
                "stock_actual": 100,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 3,
                "item_id": 6,
                "stock_actual": 110,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 3,
                "item_id": 7,
                "stock_actual": 70,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 3,
                "item_id": 8,
                "stock_actual": 47,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 3,
                "item_id": 9,
                "stock_actual": 48.4,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 3,
                "item_id": 10,
                "stock_actual": 150,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 3,
                "item_id": 11,
                "stock_actual": 170,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 3,
                "item_id": 12,
                "stock_actual": 89.55,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 3,
                "item_id": 13,
                "stock_actual": 50,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 3,
                "item_id": 14,
                "stock_actual": 49.79,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 3,
                "item_id": 15,
                "stock_actual": 100,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 3,
                "item_id": 16,
                "stock_actual": 109.666,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 3,
                "item_id": 17,
                "stock_actual": 70,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 3,
                "item_id": 18,
                "stock_actual": 48.65,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 3,
                "item_id": 19,
                "stock_actual": 49.6,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 3,
                "item_id": 20,
                "stock_actual": 98.5,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 3,
                "item_id": 21,
                "stock_actual": 110,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 3,
                "item_id": 22,
                "stock_actual": 69.8,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 3,
                "item_id": 23,
                "stock_actual": 50,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 3,
                "item_id": 24,
                "stock_actual": 49,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 3,
                "item_id": 25,
                "stock_actual": 148.5,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 3,
                "item_id": 26,
                "stock_actual": 169.04,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 3,
                "item_id": 27,
                "stock_actual": 90,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 3,
                "item_id": 28,
                "stock_actual": 50,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 3,
                "item_id": 29,
                "stock_actual": 49.25,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 3,
                "item_id": 30,
                "stock_actual": 100,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 3,
                "item_id": 31,
                "stock_actual": 109.6,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 3,
                "item_id": 32,
                "stock_actual": 69.25,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 3,
                "item_id": 33,
                "stock_actual": 49.52,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 3,
                "item_id": 34,
                "stock_actual": 49.8,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 3,
                "item_id": 35,
                "stock_actual": 100,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 3,
                "item_id": 36,
                "stock_actual": 110,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 3,
                "item_id": 37,
                "stock_actual": 70,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 3,
                "item_id": 38,
                "stock_actual": 49.76,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 3,
                "item_id": 39,
                "stock_actual": 49.36,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 3,
                "item_id": 40,
                "stock_actual": 99.82,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 3,
                "item_id": 41,
                "stock_actual": 110,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 3,
                "item_id": 42,
                "stock_actual": 70,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 3,
                "item_id": 43,
                "stock_actual": 52,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 3,
                "item_id": 44,
                "stock_actual": 50,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 3,
                "item_id": 45,
                "stock_actual": 100,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 3,
                "item_id": 46,
                "stock_actual": 105,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 3,
                "item_id": 47,
                "stock_actual": 67,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 3,
                "item_id": 48,
                "stock_actual": 50,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 3,
                "item_id": 49,
                "stock_actual": 49,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 3,
                "item_id": 50,
                "stock_actual": 100,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 4,
                "item_id": 1,
                "stock_actual": 48.5,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 4,
                "item_id": 2,
                "stock_actual": 49.55,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 4,
                "item_id": 3,
                "stock_actual": 110,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 4,
                "item_id": 4,
                "stock_actual": 70,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 4,
                "item_id": 5,
                "stock_actual": 79.6,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 4,
                "item_id": 6,
                "stock_actual": 48.5,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 4,
                "item_id": 7,
                "stock_actual": 49,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 4,
                "item_id": 8,
                "stock_actual": 108.5,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 4,
                "item_id": 9,
                "stock_actual": 69.25,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 4,
                "item_id": 10,
                "stock_actual": 80,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 4,
                "item_id": 11,
                "stock_actual": 50,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 4,
                "item_id": 12,
                "stock_actual": 49.1,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 4,
                "item_id": 13,
                "stock_actual": 170,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 4,
                "item_id": 14,
                "stock_actual": 89.52,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 4,
                "item_id": 15,
                "stock_actual": 110,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 4,
                "item_id": 16,
                "stock_actual": 48.998,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 4,
                "item_id": 17,
                "stock_actual": 50,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 4,
                "item_id": 18,
                "stock_actual": 109.4,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 4,
                "item_id": 19,
                "stock_actual": 69.7,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 4,
                "item_id": 20,
                "stock_actual": 80,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 4,
                "item_id": 21,
                "stock_actual": 48.3,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 4,
                "item_id": 22,
                "stock_actual": 49.6,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 4,
                "item_id": 23,
                "stock_actual": 110,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 4,
                "item_id": 24,
                "stock_actual": 70,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 4,
                "item_id": 25,
                "stock_actual": 80,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 4,
                "item_id": 26,
                "stock_actual": 48.05,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 4,
                "item_id": 27,
                "stock_actual": 49,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 4,
                "item_id": 28,
                "stock_actual": 168.75,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 4,
                "item_id": 29,
                "stock_actual": 88.5,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 4,
                "item_id": 30,
                "stock_actual": 110,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 4,
                "item_id": 31,
                "stock_actual": 49.2,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 4,
                "item_id": 32,
                "stock_actual": 49.75,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 4,
                "item_id": 33,
                "stock_actual": 109.85,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 4,
                "item_id": 34,
                "stock_actual": 69.85,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 4,
                "item_id": 35,
                "stock_actual": 80,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 4,
                "item_id": 36,
                "stock_actual": 50,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 4,
                "item_id": 37,
                "stock_actual": 50,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 4,
                "item_id": 38,
                "stock_actual": 109.82,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 4,
                "item_id": 39,
                "stock_actual": 69.76,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 4,
                "item_id": 40,
                "stock_actual": 80,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 4,
                "item_id": 41,
                "stock_actual": 50,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 4,
                "item_id": 42,
                "stock_actual": 50,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 4,
                "item_id": 43,
                "stock_actual": 110,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 4,
                "item_id": 44,
                "stock_actual": 72,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 4,
                "item_id": 45,
                "stock_actual": 80,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 4,
                "item_id": 46,
                "stock_actual": 50,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 4,
                "item_id": 47,
                "stock_actual": 50,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 4,
                "item_id": 48,
                "stock_actual": 106,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 4,
                "item_id": 49,
                "stock_actual": 66,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 4,
                "item_id": 50,
                "stock_actual": 79,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 5,
                "item_id": 1,
                "stock_actual": 67,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 5,
                "item_id": 2,
                "stock_actual": 78.65,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 5,
                "item_id": 3,
                "stock_actual": 89.4,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 5,
                "item_id": 4,
                "stock_actual": 50,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 5,
                "item_id": 5,
                "stock_actual": 49.8,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 5,
                "item_id": 6,
                "stock_actual": 69,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 5,
                "item_id": 7,
                "stock_actual": 79.5,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 5,
                "item_id": 8,
                "stock_actual": 87.75,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 5,
                "item_id": 9,
                "stock_actual": 50,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 5,
                "item_id": 10,
                "stock_actual": 50,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 5,
                "item_id": 11,
                "stock_actual": 70,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 5,
                "item_id": 12,
                "stock_actual": 79.1,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 5,
                "item_id": 13,
                "stock_actual": 90,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 5,
                "item_id": 14,
                "stock_actual": 49.76,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 5,
                "item_id": 15,
                "stock_actual": 50,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 5,
                "item_id": 16,
                "stock_actual": 89.499,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 5,
                "item_id": 17,
                "stock_actual": 110,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 5,
                "item_id": 18,
                "stock_actual": 128.8,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 5,
                "item_id": 19,
                "stock_actual": 49.4,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 5,
                "item_id": 20,
                "stock_actual": 50,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 5,
                "item_id": 21,
                "stock_actual": 69.9,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 5,
                "item_id": 22,
                "stock_actual": 78,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 5,
                "item_id": 23,
                "stock_actual": 88.5,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 5,
                "item_id": 24,
                "stock_actual": 50,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 5,
                "item_id": 25,
                "stock_actual": 50,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 5,
                "item_id": 26,
                "stock_actual": 69.55,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 5,
                "item_id": 27,
                "stock_actual": 77.9,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 5,
                "item_id": 28,
                "stock_actual": 89.25,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 5,
                "item_id": 29,
                "stock_actual": 49.25,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 5,
                "item_id": 30,
                "stock_actual": 49.25,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 5,
                "item_id": 31,
                "stock_actual": 89.6,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 5,
                "item_id": 32,
                "stock_actual": 109.25,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 5,
                "item_id": 33,
                "stock_actual": 130,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 5,
                "item_id": 34,
                "stock_actual": 49.7,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 5,
                "item_id": 35,
                "stock_actual": 50,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 5,
                "item_id": 36,
                "stock_actual": 70,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 5,
                "item_id": 37,
                "stock_actual": 80,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 5,
                "item_id": 38,
                "stock_actual": 90,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 5,
                "item_id": 39,
                "stock_actual": 50,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 5,
                "item_id": 40,
                "stock_actual": 50,
                "stock_minimo": 10
          },
          {
                "sucursal_id": 5,
                "item_id": 41,
                "stock_actual": 65,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 5,
                "item_id": 42,
                "stock_actual": 80,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 5,
                "item_id": 43,
                "stock_actual": 90,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 5,
                "item_id": 44,
                "stock_actual": 50,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 5,
                "item_id": 45,
                "stock_actual": 52,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 5,
                "item_id": 46,
                "stock_actual": 70,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 5,
                "item_id": 47,
                "stock_actual": 80,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 5,
                "item_id": 48,
                "stock_actual": 90,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 5,
                "item_id": 49,
                "stock_actual": 50,
                "stock_minimo": 12
          },
          {
                "sucursal_id": 5,
                "item_id": 50,
                "stock_actual": 46,
                "stock_minimo": 12
          }
    ];

    await queryInterface.sequelize.transaction(async (transaction) => {
      await insertInChunks(queryInterface, 'movimientos_inventario', movimientosInventario, 100, transaction);
      await insertInChunks(queryInterface, 'inventario_sucursal', inventarioSucursal, 100, transaction);
    });
  },

  async down(queryInterface) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.sequelize.query(`
        DELETE FROM [inventario_sucursal];
      `, { transaction });

      await queryInterface.sequelize.query(`
        DELETE FROM [movimientos_inventario];
        DBCC CHECKIDENT ('[movimientos_inventario]', RESEED, 0);
      `, { transaction });
    });
  }
};
