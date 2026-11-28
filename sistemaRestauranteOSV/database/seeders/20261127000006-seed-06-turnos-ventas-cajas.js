'use strict';

/**
 * Seeder 06: Turnos de caja, ventas POS, detalle, pagos, movimientos y cierres de caja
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
    const turnosCaja = [
          {
                "caja_id": 1,
                "usuario_id": 5,
                "fecha_apertura": "2026-11-04T07:00:00",
                "monto_inicial": 100,
                "fecha_cierre": "2026-11-04T13:55:00",
                "estado": "CERRADO"
          },
          {
                "caja_id": 2,
                "usuario_id": 6,
                "fecha_apertura": "2026-11-04T14:00:00",
                "monto_inicial": 150,
                "fecha_cierre": "2026-11-04T21:30:00",
                "estado": "CERRADO"
          },
          {
                "caja_id": 3,
                "usuario_id": 11,
                "fecha_apertura": "2026-11-05T07:00:00",
                "monto_inicial": 100,
                "fecha_cierre": "2026-11-05T13:55:00",
                "estado": "CERRADO"
          },
          {
                "caja_id": 4,
                "usuario_id": 15,
                "fecha_apertura": "2026-11-05T14:00:00",
                "monto_inicial": 150,
                "fecha_cierre": "2026-11-05T21:30:00",
                "estado": "CERRADO"
          },
          {
                "caja_id": 5,
                "usuario_id": 26,
                "fecha_apertura": "2026-11-06T07:00:00",
                "monto_inicial": 100,
                "fecha_cierre": "2026-11-06T13:55:00",
                "estado": "CERRADO"
          },
          {
                "caja_id": 6,
                "usuario_id": 21,
                "fecha_apertura": "2026-11-06T14:00:00",
                "monto_inicial": 150,
                "fecha_cierre": "2026-11-06T21:30:00",
                "estado": "CERRADO"
          },
          {
                "caja_id": 7,
                "usuario_id": 35,
                "fecha_apertura": "2026-11-07T07:00:00",
                "monto_inicial": 100,
                "fecha_cierre": "2026-11-07T13:55:00",
                "estado": "CERRADO"
          },
          {
                "caja_id": 8,
                "usuario_id": 36,
                "fecha_apertura": "2026-11-07T14:00:00",
                "monto_inicial": 150,
                "fecha_cierre": "2026-11-07T21:30:00",
                "estado": "CERRADO"
          },
          {
                "caja_id": 9,
                "usuario_id": 45,
                "fecha_apertura": "2026-11-08T07:00:00",
                "monto_inicial": 100,
                "fecha_cierre": "2026-11-08T13:55:00",
                "estado": "CERRADO"
          },
          {
                "caja_id": 10,
                "usuario_id": 46,
                "fecha_apertura": "2026-11-08T14:00:00",
                "monto_inicial": 150,
                "fecha_cierre": "2026-11-08T21:30:00",
                "estado": "CERRADO"
          },
          {
                "caja_id": 1,
                "usuario_id": 6,
                "fecha_apertura": "2026-11-09T07:00:00",
                "monto_inicial": 100,
                "fecha_cierre": "2026-11-09T13:55:00",
                "estado": "CERRADO"
          },
          {
                "caja_id": 2,
                "usuario_id": 1,
                "fecha_apertura": "2026-11-09T14:00:00",
                "monto_inicial": 150,
                "fecha_cierre": "2026-11-09T21:30:00",
                "estado": "CERRADO"
          },
          {
                "caja_id": 3,
                "usuario_id": 15,
                "fecha_apertura": "2026-11-10T07:00:00",
                "monto_inicial": 100,
                "fecha_cierre": "2026-11-10T13:55:00",
                "estado": "CERRADO"
          },
          {
                "caja_id": 4,
                "usuario_id": 16,
                "fecha_apertura": "2026-11-10T14:00:00",
                "monto_inicial": 150,
                "fecha_cierre": "2026-11-10T21:30:00",
                "estado": "CERRADO"
          },
          {
                "caja_id": 5,
                "usuario_id": 21,
                "fecha_apertura": "2026-11-11T07:00:00",
                "monto_inicial": 100,
                "fecha_cierre": "2026-11-11T13:55:00",
                "estado": "CERRADO"
          },
          {
                "caja_id": 6,
                "usuario_id": 25,
                "fecha_apertura": "2026-11-11T14:00:00",
                "monto_inicial": 150,
                "fecha_cierre": "2026-11-11T21:30:00",
                "estado": "CERRADO"
          },
          {
                "caja_id": 7,
                "usuario_id": 36,
                "fecha_apertura": "2026-11-12T07:00:00",
                "monto_inicial": 100,
                "fecha_cierre": "2026-11-12T13:55:00",
                "estado": "CERRADO"
          },
          {
                "caja_id": 8,
                "usuario_id": 31,
                "fecha_apertura": "2026-11-12T14:00:00",
                "monto_inicial": 150,
                "fecha_cierre": "2026-11-12T21:30:00",
                "estado": "CERRADO"
          },
          {
                "caja_id": 9,
                "usuario_id": 50,
                "fecha_apertura": "2026-11-13T07:00:00",
                "monto_inicial": 100,
                "fecha_cierre": "2026-11-13T13:55:00",
                "estado": "CERRADO"
          },
          {
                "caja_id": 10,
                "usuario_id": 41,
                "fecha_apertura": "2026-11-13T14:00:00",
                "monto_inicial": 150,
                "fecha_cierre": "2026-11-13T21:30:00",
                "estado": "CERRADO"
          },
          {
                "caja_id": 1,
                "usuario_id": 1,
                "fecha_apertura": "2026-11-14T07:00:00",
                "monto_inicial": 100,
                "fecha_cierre": "2026-11-14T13:55:00",
                "estado": "CERRADO"
          },
          {
                "caja_id": 2,
                "usuario_id": 5,
                "fecha_apertura": "2026-11-14T14:00:00",
                "monto_inicial": 150,
                "fecha_cierre": "2026-11-14T21:30:00",
                "estado": "CERRADO"
          },
          {
                "caja_id": 3,
                "usuario_id": 16,
                "fecha_apertura": "2026-11-15T07:00:00",
                "monto_inicial": 100,
                "fecha_cierre": "2026-11-15T13:55:00",
                "estado": "CERRADO"
          },
          {
                "caja_id": 4,
                "usuario_id": 11,
                "fecha_apertura": "2026-11-15T14:00:00",
                "monto_inicial": 150,
                "fecha_cierre": "2026-11-15T21:30:00",
                "estado": "CERRADO"
          },
          {
                "caja_id": 5,
                "usuario_id": 25,
                "fecha_apertura": "2026-11-16T07:00:00",
                "monto_inicial": 100,
                "fecha_cierre": "2026-11-16T13:55:00",
                "estado": "CERRADO"
          },
          {
                "caja_id": 6,
                "usuario_id": 26,
                "fecha_apertura": "2026-11-16T14:00:00",
                "monto_inicial": 150,
                "fecha_cierre": "2026-11-16T21:30:00",
                "estado": "CERRADO"
          },
          {
                "caja_id": 7,
                "usuario_id": 31,
                "fecha_apertura": "2026-11-17T07:00:00",
                "monto_inicial": 100,
                "fecha_cierre": "2026-11-17T13:55:00",
                "estado": "CERRADO"
          },
          {
                "caja_id": 8,
                "usuario_id": 35,
                "fecha_apertura": "2026-11-17T14:00:00",
                "monto_inicial": 150,
                "fecha_cierre": "2026-11-17T21:30:00",
                "estado": "CERRADO"
          },
          {
                "caja_id": 9,
                "usuario_id": 45,
                "fecha_apertura": "2026-11-18T07:00:00",
                "monto_inicial": 100,
                "fecha_cierre": "2026-11-18T13:55:00",
                "estado": "CERRADO"
          },
          {
                "caja_id": 10,
                "usuario_id": 46,
                "fecha_apertura": "2026-11-18T14:00:00",
                "monto_inicial": 150,
                "fecha_cierre": "2026-11-18T21:30:00",
                "estado": "CERRADO"
          },
          {
                "caja_id": 1,
                "usuario_id": 5,
                "fecha_apertura": "2026-11-19T07:00:00",
                "monto_inicial": 100,
                "fecha_cierre": "2026-11-19T13:55:00",
                "estado": "CERRADO"
          },
          {
                "caja_id": 2,
                "usuario_id": 6,
                "fecha_apertura": "2026-11-19T14:00:00",
                "monto_inicial": 150,
                "fecha_cierre": "2026-11-19T21:30:00",
                "estado": "CERRADO"
          },
          {
                "caja_id": 3,
                "usuario_id": 11,
                "fecha_apertura": "2026-11-20T07:00:00",
                "monto_inicial": 100,
                "fecha_cierre": "2026-11-20T13:55:00",
                "estado": "CERRADO"
          },
          {
                "caja_id": 4,
                "usuario_id": 15,
                "fecha_apertura": "2026-11-20T14:00:00",
                "monto_inicial": 150,
                "fecha_cierre": "2026-11-20T21:30:00",
                "estado": "CERRADO"
          },
          {
                "caja_id": 5,
                "usuario_id": 26,
                "fecha_apertura": "2026-11-21T07:00:00",
                "monto_inicial": 100,
                "fecha_cierre": "2026-11-21T13:55:00",
                "estado": "CERRADO"
          },
          {
                "caja_id": 6,
                "usuario_id": 21,
                "fecha_apertura": "2026-11-21T14:00:00",
                "monto_inicial": 150,
                "fecha_cierre": "2026-11-21T21:30:00",
                "estado": "CERRADO"
          },
          {
                "caja_id": 7,
                "usuario_id": 35,
                "fecha_apertura": "2026-11-22T07:00:00",
                "monto_inicial": 100,
                "fecha_cierre": "2026-11-22T13:55:00",
                "estado": "CERRADO"
          },
          {
                "caja_id": 8,
                "usuario_id": 36,
                "fecha_apertura": "2026-11-22T14:00:00",
                "monto_inicial": 150,
                "fecha_cierre": "2026-11-22T21:30:00",
                "estado": "CERRADO"
          },
          {
                "caja_id": 9,
                "usuario_id": 50,
                "fecha_apertura": "2026-11-23T07:00:00",
                "monto_inicial": 100,
                "fecha_cierre": "2026-11-23T13:55:00",
                "estado": "CERRADO"
          },
          {
                "caja_id": 10,
                "usuario_id": 41,
                "fecha_apertura": "2026-11-23T14:00:00",
                "monto_inicial": 150,
                "fecha_cierre": "2026-11-23T21:30:00",
                "estado": "CERRADO"
          },
          {
                "caja_id": 1,
                "usuario_id": 6,
                "fecha_apertura": "2026-11-24T07:00:00",
                "monto_inicial": 100,
                "fecha_cierre": "2026-11-24T13:55:00",
                "estado": "CERRADO"
          },
          {
                "caja_id": 2,
                "usuario_id": 1,
                "fecha_apertura": "2026-11-24T14:00:00",
                "monto_inicial": 150,
                "fecha_cierre": "2026-11-24T21:30:00",
                "estado": "CERRADO"
          },
          {
                "caja_id": 3,
                "usuario_id": 15,
                "fecha_apertura": "2026-11-25T07:00:00",
                "monto_inicial": 100,
                "fecha_cierre": "2026-11-25T13:55:00",
                "estado": "CERRADO"
          },
          {
                "caja_id": 4,
                "usuario_id": 16,
                "fecha_apertura": "2026-11-25T14:00:00",
                "monto_inicial": 150,
                "fecha_cierre": "2026-11-25T21:30:00",
                "estado": "CERRADO"
          },
          {
                "caja_id": 5,
                "usuario_id": 21,
                "fecha_apertura": "2026-11-26T07:00:00",
                "monto_inicial": 100,
                "fecha_cierre": "2026-11-26T13:55:00",
                "estado": "CERRADO"
          },
          {
                "caja_id": 1,
                "usuario_id": 5,
                "fecha_apertura": "2026-11-27T14:00:00",
                "monto_inicial": 150,
                "fecha_cierre": null,
                "estado": "ABIERTO"
          },
          {
                "caja_id": 3,
                "usuario_id": 16,
                "fecha_apertura": "2026-11-27T07:00:00",
                "monto_inicial": 100,
                "fecha_cierre": null,
                "estado": "ABIERTO"
          },
          {
                "caja_id": 5,
                "usuario_id": 21,
                "fecha_apertura": "2026-11-27T14:00:00",
                "monto_inicial": 150,
                "fecha_cierre": null,
                "estado": "ABIERTO"
          },
          {
                "caja_id": 7,
                "usuario_id": 35,
                "fecha_apertura": "2026-11-27T07:00:00",
                "monto_inicial": 100,
                "fecha_cierre": null,
                "estado": "ABIERTO"
          },
          {
                "caja_id": 9,
                "usuario_id": 46,
                "fecha_apertura": "2026-11-27T14:00:00",
                "monto_inicial": 150,
                "fecha_cierre": null,
                "estado": "ABIERTO"
          }
    ];

    const ventas = [
          {
                "sucursal_id": 1,
                "turno_id": 1,
                "cliente_id": 2,
                "tipo_documento_id": 1,
                "correlativo_id": 1,
                "numero_documento": "TK-S01-2026-000001",
                "fecha": "2026-11-04T11:30:00",
                "subtotal": 4.95,
                "iva": 0.64,
                "total": 5.59,
                "estado": "CONFIRMADA",
                "usuario_id": 5
          },
          {
                "sucursal_id": 1,
                "turno_id": 2,
                "cliente_id": 3,
                "tipo_documento_id": 1,
                "correlativo_id": 1,
                "numero_documento": "TK-S01-2026-000002",
                "fecha": "2026-11-04T18:45:00",
                "subtotal": 7.1,
                "iva": 0.92,
                "total": 8.02,
                "estado": "CONFIRMADA",
                "usuario_id": 6
          },
          {
                "sucursal_id": 2,
                "turno_id": 3,
                "cliente_id": 4,
                "tipo_documento_id": 2,
                "correlativo_id": 6,
                "numero_documento": "FCF-S02-2026-000001",
                "fecha": "2026-11-05T11:30:00",
                "subtotal": 15.95,
                "iva": 2.07,
                "total": 18.02,
                "estado": "CONFIRMADA",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "turno_id": 4,
                "cliente_id": 5,
                "tipo_documento_id": 1,
                "correlativo_id": 5,
                "numero_documento": "TK-S02-2026-000001",
                "fecha": "2026-11-05T18:45:00",
                "subtotal": 18.65,
                "iva": 2.42,
                "total": 21.07,
                "estado": "CONFIRMADA",
                "usuario_id": 15
          },
          {
                "sucursal_id": 3,
                "turno_id": 5,
                "cliente_id": 6,
                "tipo_documento_id": 3,
                "correlativo_id": 11,
                "numero_documento": "CCF-S03-2026-000001",
                "fecha": "2026-11-06T11:30:00",
                "subtotal": 25.95,
                "iva": 3.37,
                "total": 29.32,
                "estado": "CONFIRMADA",
                "usuario_id": 26
          },
          {
                "sucursal_id": 3,
                "turno_id": 6,
                "cliente_id": 7,
                "tipo_documento_id": 2,
                "correlativo_id": 10,
                "numero_documento": "FCF-S03-2026-000001",
                "fecha": "2026-11-06T18:45:00",
                "subtotal": 29.75,
                "iva": 3.87,
                "total": 33.62,
                "estado": "CONFIRMADA",
                "usuario_id": 21
          },
          {
                "sucursal_id": 4,
                "turno_id": 7,
                "cliente_id": 8,
                "tipo_documento_id": 1,
                "correlativo_id": 13,
                "numero_documento": "TK-S04-2026-000001",
                "fecha": "2026-11-07T11:30:00",
                "subtotal": 23,
                "iva": 2.99,
                "total": 25.99,
                "estado": "CONFIRMADA",
                "usuario_id": 35
          },
          {
                "sucursal_id": 4,
                "turno_id": 8,
                "cliente_id": 9,
                "tipo_documento_id": 1,
                "correlativo_id": 13,
                "numero_documento": "TK-S04-2026-000002",
                "fecha": "2026-11-07T18:45:00",
                "subtotal": 43,
                "iva": 5.59,
                "total": 48.59,
                "estado": "CONFIRMADA",
                "usuario_id": 36
          },
          {
                "sucursal_id": 5,
                "turno_id": 9,
                "cliente_id": 10,
                "tipo_documento_id": 2,
                "correlativo_id": 18,
                "numero_documento": "FCF-S05-2026-000001",
                "fecha": "2026-11-08T11:30:00",
                "subtotal": 31.6,
                "iva": 4.11,
                "total": 35.71,
                "estado": "CONFIRMADA",
                "usuario_id": 45
          },
          {
                "sucursal_id": 5,
                "turno_id": 10,
                "cliente_id": 11,
                "tipo_documento_id": 3,
                "correlativo_id": 19,
                "numero_documento": "CCF-S05-2026-000001",
                "fecha": "2026-11-08T18:45:00",
                "subtotal": 27.35,
                "iva": 3.56,
                "total": 30.91,
                "estado": "CONFIRMADA",
                "usuario_id": 46
          },
          {
                "sucursal_id": 1,
                "turno_id": 11,
                "cliente_id": 12,
                "tipo_documento_id": 1,
                "correlativo_id": 1,
                "numero_documento": "TK-S01-2026-000003",
                "fecha": "2026-11-09T11:30:00",
                "subtotal": 21.9,
                "iva": 2.85,
                "total": 24.75,
                "estado": "CONFIRMADA",
                "usuario_id": 6
          },
          {
                "sucursal_id": 1,
                "turno_id": 12,
                "cliente_id": 13,
                "tipo_documento_id": 2,
                "correlativo_id": 2,
                "numero_documento": "FCF-S01-2026-000001",
                "fecha": "2026-11-09T18:45:00",
                "subtotal": 23.35,
                "iva": 3.04,
                "total": 26.39,
                "estado": "ANULADA",
                "usuario_id": 1
          },
          {
                "sucursal_id": 2,
                "turno_id": 13,
                "cliente_id": 14,
                "tipo_documento_id": 1,
                "correlativo_id": 5,
                "numero_documento": "TK-S02-2026-000002",
                "fecha": "2026-11-10T11:30:00",
                "subtotal": 23.25,
                "iva": 3.02,
                "total": 26.27,
                "estado": "CONFIRMADA",
                "usuario_id": 15
          },
          {
                "sucursal_id": 2,
                "turno_id": 14,
                "cliente_id": 15,
                "tipo_documento_id": 1,
                "correlativo_id": 5,
                "numero_documento": "TK-S02-2026-000003",
                "fecha": "2026-11-10T18:45:00",
                "subtotal": 17.75,
                "iva": 2.31,
                "total": 20.06,
                "estado": "CONFIRMADA",
                "usuario_id": 16
          },
          {
                "sucursal_id": 3,
                "turno_id": 15,
                "cliente_id": 1,
                "tipo_documento_id": 3,
                "correlativo_id": 11,
                "numero_documento": "CCF-S03-2026-000002",
                "fecha": "2026-11-11T11:30:00",
                "subtotal": 8.75,
                "iva": 1.14,
                "total": 9.89,
                "estado": "CONFIRMADA",
                "usuario_id": 21
          },
          {
                "sucursal_id": 3,
                "turno_id": 16,
                "cliente_id": 17,
                "tipo_documento_id": 1,
                "correlativo_id": 9,
                "numero_documento": "TK-S03-2026-000001",
                "fecha": "2026-11-11T18:45:00",
                "subtotal": 10.75,
                "iva": 1.4,
                "total": 12.15,
                "estado": "CONFIRMADA",
                "usuario_id": 25
          },
          {
                "sucursal_id": 4,
                "turno_id": 17,
                "cliente_id": 18,
                "tipo_documento_id": 1,
                "correlativo_id": 13,
                "numero_documento": "TK-S04-2026-000003",
                "fecha": "2026-11-12T11:30:00",
                "subtotal": 6,
                "iva": 0.78,
                "total": 6.78,
                "estado": "CONFIRMADA",
                "usuario_id": 36
          },
          {
                "sucursal_id": 4,
                "turno_id": 18,
                "cliente_id": 19,
                "tipo_documento_id": 2,
                "correlativo_id": 14,
                "numero_documento": "FCF-S04-2026-000001",
                "fecha": "2026-11-12T18:45:00",
                "subtotal": 5.4,
                "iva": 0.7,
                "total": 6.1,
                "estado": "CONFIRMADA",
                "usuario_id": 31
          },
          {
                "sucursal_id": 5,
                "turno_id": 19,
                "cliente_id": 20,
                "tipo_documento_id": 1,
                "correlativo_id": 17,
                "numero_documento": "TK-S05-2026-000001",
                "fecha": "2026-11-13T11:30:00",
                "subtotal": 5.45,
                "iva": 0.71,
                "total": 6.16,
                "estado": "CONFIRMADA",
                "usuario_id": 50
          },
          {
                "sucursal_id": 5,
                "turno_id": 20,
                "cliente_id": 6,
                "tipo_documento_id": 3,
                "correlativo_id": 19,
                "numero_documento": "CCF-S05-2026-000002",
                "fecha": "2026-11-13T18:45:00",
                "subtotal": 19.9,
                "iva": 2.59,
                "total": 22.49,
                "estado": "CONFIRMADA",
                "usuario_id": 41
          },
          {
                "sucursal_id": 1,
                "turno_id": 21,
                "cliente_id": 22,
                "tipo_documento_id": 2,
                "correlativo_id": 2,
                "numero_documento": "FCF-S01-2026-000002",
                "fecha": "2026-11-14T11:30:00",
                "subtotal": 13.95,
                "iva": 1.81,
                "total": 15.76,
                "estado": "CONFIRMADA",
                "usuario_id": 1
          },
          {
                "sucursal_id": 1,
                "turno_id": 22,
                "cliente_id": 23,
                "tipo_documento_id": 1,
                "correlativo_id": 1,
                "numero_documento": "TK-S01-2026-000004",
                "fecha": "2026-11-14T18:45:00",
                "subtotal": 41.75,
                "iva": 5.43,
                "total": 47.18,
                "estado": "CONFIRMADA",
                "usuario_id": 5
          },
          {
                "sucursal_id": 2,
                "turno_id": 23,
                "cliente_id": 24,
                "tipo_documento_id": 1,
                "correlativo_id": 5,
                "numero_documento": "TK-S02-2026-000004",
                "fecha": "2026-11-15T11:30:00",
                "subtotal": 42,
                "iva": 5.46,
                "total": 47.46,
                "estado": "CONFIRMADA",
                "usuario_id": 16
          },
          {
                "sucursal_id": 2,
                "turno_id": 24,
                "cliente_id": 25,
                "tipo_documento_id": 2,
                "correlativo_id": 6,
                "numero_documento": "FCF-S02-2026-000002",
                "fecha": "2026-11-15T18:45:00",
                "subtotal": 31.75,
                "iva": 4.13,
                "total": 35.88,
                "estado": "ANULADA",
                "usuario_id": 11
          },
          {
                "sucursal_id": 3,
                "turno_id": 25,
                "cliente_id": 11,
                "tipo_documento_id": 3,
                "correlativo_id": 11,
                "numero_documento": "CCF-S03-2026-000003",
                "fecha": "2026-11-16T11:30:00",
                "subtotal": 42.95,
                "iva": 5.58,
                "total": 48.53,
                "estado": "CONFIRMADA",
                "usuario_id": 25
          },
          {
                "sucursal_id": 3,
                "turno_id": 26,
                "cliente_id": 27,
                "tipo_documento_id": 1,
                "correlativo_id": 9,
                "numero_documento": "TK-S03-2026-000002",
                "fecha": "2026-11-16T18:45:00",
                "subtotal": 39.95,
                "iva": 5.19,
                "total": 45.14,
                "estado": "CONFIRMADA",
                "usuario_id": 26
          },
          {
                "sucursal_id": 4,
                "turno_id": 27,
                "cliente_id": 28,
                "tipo_documento_id": 2,
                "correlativo_id": 14,
                "numero_documento": "FCF-S04-2026-000002",
                "fecha": "2026-11-17T11:30:00",
                "subtotal": 36.35,
                "iva": 4.73,
                "total": 41.08,
                "estado": "CONFIRMADA",
                "usuario_id": 31
          },
          {
                "sucursal_id": 4,
                "turno_id": 28,
                "cliente_id": 29,
                "tipo_documento_id": 1,
                "correlativo_id": 13,
                "numero_documento": "TK-S04-2026-000004",
                "fecha": "2026-11-17T18:45:00",
                "subtotal": 21.5,
                "iva": 2.8,
                "total": 24.3,
                "estado": "CONFIRMADA",
                "usuario_id": 35
          },
          {
                "sucursal_id": 5,
                "turno_id": 29,
                "cliente_id": 30,
                "tipo_documento_id": 1,
                "correlativo_id": 17,
                "numero_documento": "TK-S05-2026-000002",
                "fecha": "2026-11-18T11:30:00",
                "subtotal": 26.85,
                "iva": 3.49,
                "total": 30.34,
                "estado": "CONFIRMADA",
                "usuario_id": 45
          },
          {
                "sucursal_id": 5,
                "turno_id": 30,
                "cliente_id": 1,
                "tipo_documento_id": 3,
                "correlativo_id": 19,
                "numero_documento": "CCF-S05-2026-000003",
                "fecha": "2026-11-18T18:45:00",
                "subtotal": 15.5,
                "iva": 2.02,
                "total": 17.52,
                "estado": "CONFIRMADA",
                "usuario_id": 46
          },
          {
                "sucursal_id": 1,
                "turno_id": 31,
                "cliente_id": 32,
                "tipo_documento_id": 1,
                "correlativo_id": 1,
                "numero_documento": "TK-S01-2026-000005",
                "fecha": "2026-11-19T11:30:00",
                "subtotal": 12.25,
                "iva": 1.59,
                "total": 13.84,
                "estado": "CONFIRMADA",
                "usuario_id": 5
          },
          {
                "sucursal_id": 1,
                "turno_id": 32,
                "cliente_id": 33,
                "tipo_documento_id": 1,
                "correlativo_id": 1,
                "numero_documento": "TK-S01-2026-000006",
                "fecha": "2026-11-19T18:45:00",
                "subtotal": 7.8,
                "iva": 1.01,
                "total": 8.81,
                "estado": "CONFIRMADA",
                "usuario_id": 6
          },
          {
                "sucursal_id": 2,
                "turno_id": 33,
                "cliente_id": 34,
                "tipo_documento_id": 2,
                "correlativo_id": 6,
                "numero_documento": "FCF-S02-2026-000003",
                "fecha": "2026-11-20T11:30:00",
                "subtotal": 8.1,
                "iva": 1.05,
                "total": 9.15,
                "estado": "CONFIRMADA",
                "usuario_id": 11
          },
          {
                "sucursal_id": 2,
                "turno_id": 34,
                "cliente_id": 35,
                "tipo_documento_id": 1,
                "correlativo_id": 5,
                "numero_documento": "TK-S02-2026-000005",
                "fecha": "2026-11-20T18:45:00",
                "subtotal": 4.15,
                "iva": 0.54,
                "total": 4.69,
                "estado": "CONFIRMADA",
                "usuario_id": 15
          },
          {
                "sucursal_id": 3,
                "turno_id": 35,
                "cliente_id": 6,
                "tipo_documento_id": 3,
                "correlativo_id": 11,
                "numero_documento": "CCF-S03-2026-000004",
                "fecha": "2026-11-21T11:30:00",
                "subtotal": 7.45,
                "iva": 0.97,
                "total": 8.42,
                "estado": "CONFIRMADA",
                "usuario_id": 26
          },
          {
                "sucursal_id": 3,
                "turno_id": 36,
                "cliente_id": 37,
                "tipo_documento_id": 2,
                "correlativo_id": 10,
                "numero_documento": "FCF-S03-2026-000002",
                "fecha": "2026-11-21T18:45:00",
                "subtotal": 9.95,
                "iva": 1.29,
                "total": 11.24,
                "estado": "ANULADA",
                "usuario_id": 21
          },
          {
                "sucursal_id": 4,
                "turno_id": 37,
                "cliente_id": 38,
                "tipo_documento_id": 1,
                "correlativo_id": 13,
                "numero_documento": "TK-S04-2026-000005",
                "fecha": "2026-11-22T11:30:00",
                "subtotal": 22.45,
                "iva": 2.92,
                "total": 25.37,
                "estado": "CONFIRMADA",
                "usuario_id": 35
          },
          {
                "sucursal_id": 4,
                "turno_id": 38,
                "cliente_id": 39,
                "tipo_documento_id": 1,
                "correlativo_id": 13,
                "numero_documento": "TK-S04-2026-000006",
                "fecha": "2026-11-22T18:45:00",
                "subtotal": 16.9,
                "iva": 2.2,
                "total": 19.1,
                "estado": "CONFIRMADA",
                "usuario_id": 36
          },
          {
                "sucursal_id": 5,
                "turno_id": 39,
                "cliente_id": 40,
                "tipo_documento_id": 2,
                "correlativo_id": 18,
                "numero_documento": "FCF-S05-2026-000002",
                "fecha": "2026-11-23T11:30:00",
                "subtotal": 39.35,
                "iva": 5.12,
                "total": 44.47,
                "estado": "CONFIRMADA",
                "usuario_id": 50
          },
          {
                "sucursal_id": 5,
                "turno_id": 40,
                "cliente_id": 11,
                "tipo_documento_id": 3,
                "correlativo_id": 19,
                "numero_documento": "CCF-S05-2026-000004",
                "fecha": "2026-11-23T18:45:00",
                "subtotal": 51,
                "iva": 6.63,
                "total": 57.63,
                "estado": "CONFIRMADA",
                "usuario_id": 41
          },
          {
                "sucursal_id": 1,
                "turno_id": 41,
                "cliente_id": 42,
                "tipo_documento_id": 1,
                "correlativo_id": 1,
                "numero_documento": "TK-S01-2026-000007",
                "fecha": "2026-11-24T11:30:00",
                "subtotal": 38.5,
                "iva": 5.01,
                "total": 43.51,
                "estado": "CONFIRMADA",
                "usuario_id": 6
          },
          {
                "sucursal_id": 1,
                "turno_id": 42,
                "cliente_id": 43,
                "tipo_documento_id": 2,
                "correlativo_id": 2,
                "numero_documento": "FCF-S01-2026-000003",
                "fecha": "2026-11-24T18:45:00",
                "subtotal": 35,
                "iva": 4.55,
                "total": 39.55,
                "estado": "CONFIRMADA",
                "usuario_id": 1
          },
          {
                "sucursal_id": 2,
                "turno_id": 43,
                "cliente_id": 44,
                "tipo_documento_id": 1,
                "correlativo_id": 5,
                "numero_documento": "TK-S02-2026-000006",
                "fecha": "2026-11-25T11:30:00",
                "subtotal": 41.35,
                "iva": 5.38,
                "total": 46.73,
                "estado": "CONFIRMADA",
                "usuario_id": 15
          },
          {
                "sucursal_id": 2,
                "turno_id": 44,
                "cliente_id": 45,
                "tipo_documento_id": 1,
                "correlativo_id": 5,
                "numero_documento": "TK-S02-2026-000007",
                "fecha": "2026-11-25T18:45:00",
                "subtotal": 35.85,
                "iva": 4.66,
                "total": 40.51,
                "estado": "ANULADA",
                "usuario_id": 16
          },
          {
                "sucursal_id": 3,
                "turno_id": 45,
                "cliente_id": 1,
                "tipo_documento_id": 3,
                "correlativo_id": 11,
                "numero_documento": "CCF-S03-2026-000005",
                "fecha": "2026-11-26T11:30:00",
                "subtotal": 23.25,
                "iva": 3.02,
                "total": 26.27,
                "estado": "CONFIRMADA",
                "usuario_id": 21
          },
          {
                "sucursal_id": 1,
                "turno_id": 46,
                "cliente_id": 47,
                "tipo_documento_id": 1,
                "correlativo_id": 1,
                "numero_documento": "TK-S01-2026-000008",
                "fecha": "2026-11-27T18:45:00",
                "subtotal": 32,
                "iva": 4.16,
                "total": 36.16,
                "estado": "CONFIRMADA",
                "usuario_id": 5
          },
          {
                "sucursal_id": 2,
                "turno_id": 47,
                "cliente_id": 48,
                "tipo_documento_id": 1,
                "correlativo_id": 5,
                "numero_documento": "TK-S02-2026-000008",
                "fecha": "2026-11-27T11:30:00",
                "subtotal": 17.75,
                "iva": 2.31,
                "total": 20.06,
                "estado": "CONFIRMADA",
                "usuario_id": 16
          },
          {
                "sucursal_id": 3,
                "turno_id": 48,
                "cliente_id": 49,
                "tipo_documento_id": 2,
                "correlativo_id": 10,
                "numero_documento": "FCF-S03-2026-000003",
                "fecha": "2026-11-27T18:45:00",
                "subtotal": 8.25,
                "iva": 1.07,
                "total": 9.32,
                "estado": "CONFIRMADA",
                "usuario_id": 21
          },
          {
                "sucursal_id": 4,
                "turno_id": 49,
                "cliente_id": 50,
                "tipo_documento_id": 1,
                "correlativo_id": 13,
                "numero_documento": "TK-S04-2026-000007",
                "fecha": "2026-11-27T11:30:00",
                "subtotal": 8,
                "iva": 1.04,
                "total": 9.04,
                "estado": "CONFIRMADA",
                "usuario_id": 35
          },
          {
                "sucursal_id": 5,
                "turno_id": 50,
                "cliente_id": 6,
                "tipo_documento_id": 3,
                "correlativo_id": 19,
                "numero_documento": "CCF-S05-2026-000005",
                "fecha": "2026-11-27T18:45:00",
                "subtotal": 4.95,
                "iva": 0.64,
                "total": 5.59,
                "estado": "CONFIRMADA",
                "usuario_id": 46
          }
    ];

    const ventaDetalle = [
          {
                "venta_id": 1,
                "producto_id": 4,
                "cantidad": 2,
                "precio_unitario": 1.15,
                "subtotal": 2.3
          },
          {
                "venta_id": 1,
                "producto_id": 5,
                "cantidad": 1,
                "precio_unitario": 1.15,
                "subtotal": 1.15
          },
          {
                "venta_id": 1,
                "producto_id": 52,
                "cantidad": 1,
                "precio_unitario": 1.5,
                "subtotal": 1.5
          },
          {
                "venta_id": 2,
                "producto_id": 7,
                "cantidad": 2,
                "precio_unitario": 2.25,
                "subtotal": 4.5
          },
          {
                "venta_id": 2,
                "producto_id": 8,
                "cantidad": 1,
                "precio_unitario": 1.25,
                "subtotal": 1.25
          },
          {
                "venta_id": 2,
                "producto_id": 53,
                "cantidad": 1,
                "precio_unitario": 1.35,
                "subtotal": 1.35
          },
          {
                "venta_id": 3,
                "producto_id": 10,
                "cantidad": 2,
                "precio_unitario": 4.25,
                "subtotal": 8.5
          },
          {
                "venta_id": 3,
                "producto_id": 11,
                "cantidad": 1,
                "precio_unitario": 5.95,
                "subtotal": 5.95
          },
          {
                "venta_id": 3,
                "producto_id": 54,
                "cantidad": 1,
                "precio_unitario": 1.5,
                "subtotal": 1.5
          },
          {
                "venta_id": 4,
                "producto_id": 13,
                "cantidad": 2,
                "precio_unitario": 6.95,
                "subtotal": 13.9
          },
          {
                "venta_id": 4,
                "producto_id": 14,
                "cantidad": 1,
                "precio_unitario": 3.75,
                "subtotal": 3.75
          },
          {
                "venta_id": 4,
                "producto_id": 55,
                "cantidad": 1,
                "precio_unitario": 1,
                "subtotal": 1
          },
          {
                "venta_id": 5,
                "producto_id": 16,
                "cantidad": 2,
                "precio_unitario": 5.25,
                "subtotal": 10.5
          },
          {
                "venta_id": 5,
                "producto_id": 17,
                "cantidad": 1,
                "precio_unitario": 12.95,
                "subtotal": 12.95
          },
          {
                "venta_id": 5,
                "producto_id": 56,
                "cantidad": 1,
                "precio_unitario": 2.5,
                "subtotal": 2.5
          },
          {
                "venta_id": 6,
                "producto_id": 19,
                "cantidad": 2,
                "precio_unitario": 8.75,
                "subtotal": 17.5
          },
          {
                "venta_id": 6,
                "producto_id": 20,
                "cantidad": 1,
                "precio_unitario": 9.25,
                "subtotal": 9.25
          },
          {
                "venta_id": 6,
                "producto_id": 57,
                "cantidad": 1,
                "precio_unitario": 3,
                "subtotal": 3
          },
          {
                "venta_id": 7,
                "producto_id": 22,
                "cantidad": 2,
                "precio_unitario": 5.5,
                "subtotal": 11
          },
          {
                "venta_id": 7,
                "producto_id": 23,
                "cantidad": 1,
                "precio_unitario": 9.5,
                "subtotal": 9.5
          },
          {
                "venta_id": 7,
                "producto_id": 58,
                "cantidad": 1,
                "precio_unitario": 2.5,
                "subtotal": 2.5
          },
          {
                "venta_id": 8,
                "producto_id": 25,
                "cantidad": 2,
                "precio_unitario": 13.5,
                "subtotal": 27
          },
          {
                "venta_id": 8,
                "producto_id": 26,
                "cantidad": 1,
                "precio_unitario": 14.25,
                "subtotal": 14.25
          },
          {
                "venta_id": 8,
                "producto_id": 59,
                "cantidad": 1,
                "precio_unitario": 1.75,
                "subtotal": 1.75
          },
          {
                "venta_id": 9,
                "producto_id": 28,
                "cantidad": 2,
                "precio_unitario": 9.75,
                "subtotal": 19.5
          },
          {
                "venta_id": 9,
                "producto_id": 29,
                "cantidad": 1,
                "precio_unitario": 10.5,
                "subtotal": 10.5
          },
          {
                "venta_id": 9,
                "producto_id": 60,
                "cantidad": 1,
                "precio_unitario": 1.6,
                "subtotal": 1.6
          },
          {
                "venta_id": 10,
                "producto_id": 31,
                "cantidad": 2,
                "precio_unitario": 7.95,
                "subtotal": 15.9
          },
          {
                "venta_id": 10,
                "producto_id": 32,
                "cantidad": 1,
                "precio_unitario": 9.95,
                "subtotal": 9.95
          },
          {
                "venta_id": 10,
                "producto_id": 51,
                "cantidad": 1,
                "precio_unitario": 1.5,
                "subtotal": 1.5
          },
          {
                "venta_id": 11,
                "producto_id": 34,
                "cantidad": 2,
                "precio_unitario": 6.95,
                "subtotal": 13.9
          },
          {
                "venta_id": 11,
                "producto_id": 35,
                "cantidad": 1,
                "precio_unitario": 6.5,
                "subtotal": 6.5
          },
          {
                "venta_id": 11,
                "producto_id": 52,
                "cantidad": 1,
                "precio_unitario": 1.5,
                "subtotal": 1.5
          },
          {
                "venta_id": 12,
                "producto_id": 37,
                "cantidad": 2,
                "precio_unitario": 7.25,
                "subtotal": 14.5
          },
          {
                "venta_id": 12,
                "producto_id": 38,
                "cantidad": 1,
                "precio_unitario": 7.5,
                "subtotal": 7.5
          },
          {
                "venta_id": 12,
                "producto_id": 53,
                "cantidad": 1,
                "precio_unitario": 1.35,
                "subtotal": 1.35
          },
          {
                "venta_id": 13,
                "producto_id": 40,
                "cantidad": 2,
                "precio_unitario": 8.5,
                "subtotal": 17
          },
          {
                "venta_id": 13,
                "producto_id": 41,
                "cantidad": 1,
                "precio_unitario": 4.75,
                "subtotal": 4.75
          },
          {
                "venta_id": 13,
                "producto_id": 54,
                "cantidad": 1,
                "precio_unitario": 1.5,
                "subtotal": 1.5
          },
          {
                "venta_id": 14,
                "producto_id": 43,
                "cantidad": 2,
                "precio_unitario": 6.25,
                "subtotal": 12.5
          },
          {
                "venta_id": 14,
                "producto_id": 44,
                "cantidad": 1,
                "precio_unitario": 4.25,
                "subtotal": 4.25
          },
          {
                "venta_id": 14,
                "producto_id": 55,
                "cantidad": 1,
                "precio_unitario": 1,
                "subtotal": 1
          },
          {
                "venta_id": 15,
                "producto_id": 46,
                "cantidad": 2,
                "precio_unitario": 2,
                "subtotal": 4
          },
          {
                "venta_id": 15,
                "producto_id": 47,
                "cantidad": 1,
                "precio_unitario": 2.25,
                "subtotal": 2.25
          },
          {
                "venta_id": 15,
                "producto_id": 56,
                "cantidad": 1,
                "precio_unitario": 2.5,
                "subtotal": 2.5
          },
          {
                "venta_id": 16,
                "producto_id": 49,
                "cantidad": 2,
                "precio_unitario": 2.5,
                "subtotal": 5
          },
          {
                "venta_id": 16,
                "producto_id": 50,
                "cantidad": 1,
                "precio_unitario": 2.75,
                "subtotal": 2.75
          },
          {
                "venta_id": 16,
                "producto_id": 57,
                "cantidad": 1,
                "precio_unitario": 3,
                "subtotal": 3
          },
          {
                "venta_id": 17,
                "producto_id": 2,
                "cantidad": 2,
                "precio_unitario": 1.25,
                "subtotal": 2.5
          },
          {
                "venta_id": 17,
                "producto_id": 3,
                "cantidad": 1,
                "precio_unitario": 1,
                "subtotal": 1
          },
          {
                "venta_id": 17,
                "producto_id": 58,
                "cantidad": 1,
                "precio_unitario": 2.5,
                "subtotal": 2.5
          },
          {
                "venta_id": 18,
                "producto_id": 5,
                "cantidad": 2,
                "precio_unitario": 1.15,
                "subtotal": 2.3
          },
          {
                "venta_id": 18,
                "producto_id": 6,
                "cantidad": 1,
                "precio_unitario": 1.35,
                "subtotal": 1.35
          },
          {
                "venta_id": 18,
                "producto_id": 59,
                "cantidad": 1,
                "precio_unitario": 1.75,
                "subtotal": 1.75
          },
          {
                "venta_id": 19,
                "producto_id": 8,
                "cantidad": 2,
                "precio_unitario": 1.25,
                "subtotal": 2.5
          },
          {
                "venta_id": 19,
                "producto_id": 9,
                "cantidad": 1,
                "precio_unitario": 1.35,
                "subtotal": 1.35
          },
          {
                "venta_id": 19,
                "producto_id": 60,
                "cantidad": 1,
                "precio_unitario": 1.6,
                "subtotal": 1.6
          },
          {
                "venta_id": 20,
                "producto_id": 11,
                "cantidad": 2,
                "precio_unitario": 5.95,
                "subtotal": 11.9
          },
          {
                "venta_id": 20,
                "producto_id": 12,
                "cantidad": 1,
                "precio_unitario": 6.5,
                "subtotal": 6.5
          },
          {
                "venta_id": 20,
                "producto_id": 51,
                "cantidad": 1,
                "precio_unitario": 1.5,
                "subtotal": 1.5
          },
          {
                "venta_id": 21,
                "producto_id": 14,
                "cantidad": 2,
                "precio_unitario": 3.75,
                "subtotal": 7.5
          },
          {
                "venta_id": 21,
                "producto_id": 15,
                "cantidad": 1,
                "precio_unitario": 4.95,
                "subtotal": 4.95
          },
          {
                "venta_id": 21,
                "producto_id": 52,
                "cantidad": 1,
                "precio_unitario": 1.5,
                "subtotal": 1.5
          },
          {
                "venta_id": 22,
                "producto_id": 17,
                "cantidad": 2,
                "precio_unitario": 12.95,
                "subtotal": 25.9
          },
          {
                "venta_id": 22,
                "producto_id": 18,
                "cantidad": 1,
                "precio_unitario": 14.5,
                "subtotal": 14.5
          },
          {
                "venta_id": 22,
                "producto_id": 53,
                "cantidad": 1,
                "precio_unitario": 1.35,
                "subtotal": 1.35
          },
          {
                "venta_id": 23,
                "producto_id": 20,
                "cantidad": 2,
                "precio_unitario": 9.25,
                "subtotal": 18.5
          },
          {
                "venta_id": 23,
                "producto_id": 21,
                "cantidad": 1,
                "precio_unitario": 22,
                "subtotal": 22
          },
          {
                "venta_id": 23,
                "producto_id": 54,
                "cantidad": 1,
                "precio_unitario": 1.5,
                "subtotal": 1.5
          },
          {
                "venta_id": 24,
                "producto_id": 23,
                "cantidad": 2,
                "precio_unitario": 9.5,
                "subtotal": 19
          },
          {
                "venta_id": 24,
                "producto_id": 24,
                "cantidad": 1,
                "precio_unitario": 11.75,
                "subtotal": 11.75
          },
          {
                "venta_id": 24,
                "producto_id": 55,
                "cantidad": 1,
                "precio_unitario": 1,
                "subtotal": 1
          },
          {
                "venta_id": 25,
                "producto_id": 26,
                "cantidad": 2,
                "precio_unitario": 14.25,
                "subtotal": 28.5
          },
          {
                "venta_id": 25,
                "producto_id": 27,
                "cantidad": 1,
                "precio_unitario": 11.95,
                "subtotal": 11.95
          },
          {
                "venta_id": 25,
                "producto_id": 56,
                "cantidad": 1,
                "precio_unitario": 2.5,
                "subtotal": 2.5
          },
          {
                "venta_id": 26,
                "producto_id": 29,
                "cantidad": 2,
                "precio_unitario": 10.5,
                "subtotal": 21
          },
          {
                "venta_id": 26,
                "producto_id": 30,
                "cantidad": 1,
                "precio_unitario": 15.95,
                "subtotal": 15.95
          },
          {
                "venta_id": 26,
                "producto_id": 57,
                "cantidad": 1,
                "precio_unitario": 3,
                "subtotal": 3
          },
          {
                "venta_id": 27,
                "producto_id": 32,
                "cantidad": 2,
                "precio_unitario": 9.95,
                "subtotal": 19.9
          },
          {
                "venta_id": 27,
                "producto_id": 33,
                "cantidad": 1,
                "precio_unitario": 13.95,
                "subtotal": 13.95
          },
          {
                "venta_id": 27,
                "producto_id": 58,
                "cantidad": 1,
                "precio_unitario": 2.5,
                "subtotal": 2.5
          },
          {
                "venta_id": 28,
                "producto_id": 35,
                "cantidad": 2,
                "precio_unitario": 6.5,
                "subtotal": 13
          },
          {
                "venta_id": 28,
                "producto_id": 36,
                "cantidad": 1,
                "precio_unitario": 6.75,
                "subtotal": 6.75
          },
          {
                "venta_id": 28,
                "producto_id": 59,
                "cantidad": 1,
                "precio_unitario": 1.75,
                "subtotal": 1.75
          },
          {
                "venta_id": 29,
                "producto_id": 38,
                "cantidad": 2,
                "precio_unitario": 7.5,
                "subtotal": 15
          },
          {
                "venta_id": 29,
                "producto_id": 39,
                "cantidad": 1,
                "precio_unitario": 10.25,
                "subtotal": 10.25
          },
          {
                "venta_id": 29,
                "producto_id": 60,
                "cantidad": 1,
                "precio_unitario": 1.6,
                "subtotal": 1.6
          },
          {
                "venta_id": 30,
                "producto_id": 41,
                "cantidad": 2,
                "precio_unitario": 4.75,
                "subtotal": 9.5
          },
          {
                "venta_id": 30,
                "producto_id": 42,
                "cantidad": 1,
                "precio_unitario": 4.5,
                "subtotal": 4.5
          },
          {
                "venta_id": 30,
                "producto_id": 51,
                "cantidad": 1,
                "precio_unitario": 1.5,
                "subtotal": 1.5
          },
          {
                "venta_id": 31,
                "producto_id": 44,
                "cantidad": 2,
                "precio_unitario": 4.25,
                "subtotal": 8.5
          },
          {
                "venta_id": 31,
                "producto_id": 45,
                "cantidad": 1,
                "precio_unitario": 2.25,
                "subtotal": 2.25
          },
          {
                "venta_id": 31,
                "producto_id": 52,
                "cantidad": 1,
                "precio_unitario": 1.5,
                "subtotal": 1.5
          },
          {
                "venta_id": 32,
                "producto_id": 47,
                "cantidad": 2,
                "precio_unitario": 2.25,
                "subtotal": 4.5
          },
          {
                "venta_id": 32,
                "producto_id": 48,
                "cantidad": 1,
                "precio_unitario": 1.95,
                "subtotal": 1.95
          },
          {
                "venta_id": 32,
                "producto_id": 53,
                "cantidad": 1,
                "precio_unitario": 1.35,
                "subtotal": 1.35
          },
          {
                "venta_id": 33,
                "producto_id": 50,
                "cantidad": 2,
                "precio_unitario": 2.75,
                "subtotal": 5.5
          },
          {
                "venta_id": 33,
                "producto_id": 1,
                "cantidad": 1,
                "precio_unitario": 1.1,
                "subtotal": 1.1
          },
          {
                "venta_id": 33,
                "producto_id": 54,
                "cantidad": 1,
                "precio_unitario": 1.5,
                "subtotal": 1.5
          },
          {
                "venta_id": 34,
                "producto_id": 3,
                "cantidad": 2,
                "precio_unitario": 1,
                "subtotal": 2
          },
          {
                "venta_id": 34,
                "producto_id": 4,
                "cantidad": 1,
                "precio_unitario": 1.15,
                "subtotal": 1.15
          },
          {
                "venta_id": 34,
                "producto_id": 55,
                "cantidad": 1,
                "precio_unitario": 1,
                "subtotal": 1
          },
          {
                "venta_id": 35,
                "producto_id": 6,
                "cantidad": 2,
                "precio_unitario": 1.35,
                "subtotal": 2.7
          },
          {
                "venta_id": 35,
                "producto_id": 7,
                "cantidad": 1,
                "precio_unitario": 2.25,
                "subtotal": 2.25
          },
          {
                "venta_id": 35,
                "producto_id": 56,
                "cantidad": 1,
                "precio_unitario": 2.5,
                "subtotal": 2.5
          },
          {
                "venta_id": 36,
                "producto_id": 9,
                "cantidad": 2,
                "precio_unitario": 1.35,
                "subtotal": 2.7
          },
          {
                "venta_id": 36,
                "producto_id": 10,
                "cantidad": 1,
                "precio_unitario": 4.25,
                "subtotal": 4.25
          },
          {
                "venta_id": 36,
                "producto_id": 57,
                "cantidad": 1,
                "precio_unitario": 3,
                "subtotal": 3
          },
          {
                "venta_id": 37,
                "producto_id": 12,
                "cantidad": 2,
                "precio_unitario": 6.5,
                "subtotal": 13
          },
          {
                "venta_id": 37,
                "producto_id": 13,
                "cantidad": 1,
                "precio_unitario": 6.95,
                "subtotal": 6.95
          },
          {
                "venta_id": 37,
                "producto_id": 58,
                "cantidad": 1,
                "precio_unitario": 2.5,
                "subtotal": 2.5
          },
          {
                "venta_id": 38,
                "producto_id": 15,
                "cantidad": 2,
                "precio_unitario": 4.95,
                "subtotal": 9.9
          },
          {
                "venta_id": 38,
                "producto_id": 16,
                "cantidad": 1,
                "precio_unitario": 5.25,
                "subtotal": 5.25
          },
          {
                "venta_id": 38,
                "producto_id": 59,
                "cantidad": 1,
                "precio_unitario": 1.75,
                "subtotal": 1.75
          },
          {
                "venta_id": 39,
                "producto_id": 18,
                "cantidad": 2,
                "precio_unitario": 14.5,
                "subtotal": 29
          },
          {
                "venta_id": 39,
                "producto_id": 19,
                "cantidad": 1,
                "precio_unitario": 8.75,
                "subtotal": 8.75
          },
          {
                "venta_id": 39,
                "producto_id": 60,
                "cantidad": 1,
                "precio_unitario": 1.6,
                "subtotal": 1.6
          },
          {
                "venta_id": 40,
                "producto_id": 21,
                "cantidad": 2,
                "precio_unitario": 22,
                "subtotal": 44
          },
          {
                "venta_id": 40,
                "producto_id": 22,
                "cantidad": 1,
                "precio_unitario": 5.5,
                "subtotal": 5.5
          },
          {
                "venta_id": 40,
                "producto_id": 51,
                "cantidad": 1,
                "precio_unitario": 1.5,
                "subtotal": 1.5
          },
          {
                "venta_id": 41,
                "producto_id": 24,
                "cantidad": 2,
                "precio_unitario": 11.75,
                "subtotal": 23.5
          },
          {
                "venta_id": 41,
                "producto_id": 25,
                "cantidad": 1,
                "precio_unitario": 13.5,
                "subtotal": 13.5
          },
          {
                "venta_id": 41,
                "producto_id": 52,
                "cantidad": 1,
                "precio_unitario": 1.5,
                "subtotal": 1.5
          },
          {
                "venta_id": 42,
                "producto_id": 27,
                "cantidad": 2,
                "precio_unitario": 11.95,
                "subtotal": 23.9
          },
          {
                "venta_id": 42,
                "producto_id": 28,
                "cantidad": 1,
                "precio_unitario": 9.75,
                "subtotal": 9.75
          },
          {
                "venta_id": 42,
                "producto_id": 53,
                "cantidad": 1,
                "precio_unitario": 1.35,
                "subtotal": 1.35
          },
          {
                "venta_id": 43,
                "producto_id": 30,
                "cantidad": 2,
                "precio_unitario": 15.95,
                "subtotal": 31.9
          },
          {
                "venta_id": 43,
                "producto_id": 31,
                "cantidad": 1,
                "precio_unitario": 7.95,
                "subtotal": 7.95
          },
          {
                "venta_id": 43,
                "producto_id": 54,
                "cantidad": 1,
                "precio_unitario": 1.5,
                "subtotal": 1.5
          },
          {
                "venta_id": 44,
                "producto_id": 33,
                "cantidad": 2,
                "precio_unitario": 13.95,
                "subtotal": 27.9
          },
          {
                "venta_id": 44,
                "producto_id": 34,
                "cantidad": 1,
                "precio_unitario": 6.95,
                "subtotal": 6.95
          },
          {
                "venta_id": 44,
                "producto_id": 55,
                "cantidad": 1,
                "precio_unitario": 1,
                "subtotal": 1
          },
          {
                "venta_id": 45,
                "producto_id": 36,
                "cantidad": 2,
                "precio_unitario": 6.75,
                "subtotal": 13.5
          },
          {
                "venta_id": 45,
                "producto_id": 37,
                "cantidad": 1,
                "precio_unitario": 7.25,
                "subtotal": 7.25
          },
          {
                "venta_id": 45,
                "producto_id": 56,
                "cantidad": 1,
                "precio_unitario": 2.5,
                "subtotal": 2.5
          },
          {
                "venta_id": 46,
                "producto_id": 39,
                "cantidad": 2,
                "precio_unitario": 10.25,
                "subtotal": 20.5
          },
          {
                "venta_id": 46,
                "producto_id": 40,
                "cantidad": 1,
                "precio_unitario": 8.5,
                "subtotal": 8.5
          },
          {
                "venta_id": 46,
                "producto_id": 57,
                "cantidad": 1,
                "precio_unitario": 3,
                "subtotal": 3
          },
          {
                "venta_id": 47,
                "producto_id": 42,
                "cantidad": 2,
                "precio_unitario": 4.5,
                "subtotal": 9
          },
          {
                "venta_id": 47,
                "producto_id": 43,
                "cantidad": 1,
                "precio_unitario": 6.25,
                "subtotal": 6.25
          },
          {
                "venta_id": 47,
                "producto_id": 58,
                "cantidad": 1,
                "precio_unitario": 2.5,
                "subtotal": 2.5
          },
          {
                "venta_id": 48,
                "producto_id": 45,
                "cantidad": 2,
                "precio_unitario": 2.25,
                "subtotal": 4.5
          },
          {
                "venta_id": 48,
                "producto_id": 46,
                "cantidad": 1,
                "precio_unitario": 2,
                "subtotal": 2
          },
          {
                "venta_id": 48,
                "producto_id": 59,
                "cantidad": 1,
                "precio_unitario": 1.75,
                "subtotal": 1.75
          },
          {
                "venta_id": 49,
                "producto_id": 48,
                "cantidad": 2,
                "precio_unitario": 1.95,
                "subtotal": 3.9
          },
          {
                "venta_id": 49,
                "producto_id": 49,
                "cantidad": 1,
                "precio_unitario": 2.5,
                "subtotal": 2.5
          },
          {
                "venta_id": 49,
                "producto_id": 60,
                "cantidad": 1,
                "precio_unitario": 1.6,
                "subtotal": 1.6
          },
          {
                "venta_id": 50,
                "producto_id": 1,
                "cantidad": 2,
                "precio_unitario": 1.1,
                "subtotal": 2.2
          },
          {
                "venta_id": 50,
                "producto_id": 2,
                "cantidad": 1,
                "precio_unitario": 1.25,
                "subtotal": 1.25
          },
          {
                "venta_id": 50,
                "producto_id": 51,
                "cantidad": 1,
                "precio_unitario": 1.5,
                "subtotal": 1.5
          }
    ];

    const ventaPagos = [
          {
                "venta_id": 1,
                "metodo_pago_id": 2,
                "monto": 5.59,
                "referencia": "REF-800023"
          },
          {
                "venta_id": 2,
                "metodo_pago_id": 3,
                "monto": 8.02,
                "referencia": "REF-800046"
          },
          {
                "venta_id": 3,
                "metodo_pago_id": 1,
                "monto": 7.21,
                "referencia": null
          },
          {
                "venta_id": 3,
                "metodo_pago_id": 3,
                "monto": 10.81,
                "referencia": "TRF-700051"
          },
          {
                "venta_id": 4,
                "metodo_pago_id": 1,
                "monto": 21.07,
                "referencia": null
          },
          {
                "venta_id": 5,
                "metodo_pago_id": 2,
                "monto": 29.32,
                "referencia": "REF-800115"
          },
          {
                "venta_id": 6,
                "metodo_pago_id": 1,
                "monto": 13.45,
                "referencia": null
          },
          {
                "venta_id": 6,
                "metodo_pago_id": 2,
                "monto": 20.17,
                "referencia": "POS-700102"
          },
          {
                "venta_id": 7,
                "metodo_pago_id": 4,
                "monto": 25.99,
                "referencia": "REF-800161"
          },
          {
                "venta_id": 8,
                "metodo_pago_id": 1,
                "monto": 48.59,
                "referencia": null
          },
          {
                "venta_id": 9,
                "metodo_pago_id": 1,
                "monto": 14.28,
                "referencia": null
          },
          {
                "venta_id": 9,
                "metodo_pago_id": 3,
                "monto": 21.43,
                "referencia": "TRF-700153"
          },
          {
                "venta_id": 10,
                "metodo_pago_id": 3,
                "monto": 30.91,
                "referencia": "REF-800230"
          },
          {
                "venta_id": 11,
                "metodo_pago_id": 4,
                "monto": 24.75,
                "referencia": "REF-800253"
          },
          {
                "venta_id": 13,
                "metodo_pago_id": 2,
                "monto": 26.27,
                "referencia": "REF-800299"
          },
          {
                "venta_id": 14,
                "metodo_pago_id": 3,
                "monto": 20.06,
                "referencia": "REF-800322"
          },
          {
                "venta_id": 15,
                "metodo_pago_id": 1,
                "monto": 3.96,
                "referencia": null
          },
          {
                "venta_id": 15,
                "metodo_pago_id": 3,
                "monto": 5.93,
                "referencia": "TRF-700255"
          },
          {
                "venta_id": 16,
                "metodo_pago_id": 1,
                "monto": 12.15,
                "referencia": null
          },
          {
                "venta_id": 17,
                "metodo_pago_id": 2,
                "monto": 6.78,
                "referencia": "REF-800391"
          },
          {
                "venta_id": 18,
                "metodo_pago_id": 1,
                "monto": 2.44,
                "referencia": null
          },
          {
                "venta_id": 18,
                "metodo_pago_id": 2,
                "monto": 3.66,
                "referencia": "POS-700306"
          },
          {
                "venta_id": 19,
                "metodo_pago_id": 4,
                "monto": 6.16,
                "referencia": "REF-800437"
          },
          {
                "venta_id": 20,
                "metodo_pago_id": 1,
                "monto": 22.49,
                "referencia": null
          },
          {
                "venta_id": 21,
                "metodo_pago_id": 1,
                "monto": 6.3,
                "referencia": null
          },
          {
                "venta_id": 21,
                "metodo_pago_id": 3,
                "monto": 9.46,
                "referencia": "TRF-700357"
          },
          {
                "venta_id": 22,
                "metodo_pago_id": 3,
                "monto": 47.18,
                "referencia": "REF-800506"
          },
          {
                "venta_id": 23,
                "metodo_pago_id": 4,
                "monto": 47.46,
                "referencia": "REF-800529"
          },
          {
                "venta_id": 25,
                "metodo_pago_id": 2,
                "monto": 48.53,
                "referencia": "REF-800575"
          },
          {
                "venta_id": 26,
                "metodo_pago_id": 3,
                "monto": 45.14,
                "referencia": "REF-800598"
          },
          {
                "venta_id": 27,
                "metodo_pago_id": 1,
                "monto": 16.43,
                "referencia": null
          },
          {
                "venta_id": 27,
                "metodo_pago_id": 3,
                "monto": 24.65,
                "referencia": "TRF-700459"
          },
          {
                "venta_id": 28,
                "metodo_pago_id": 1,
                "monto": 24.3,
                "referencia": null
          },
          {
                "venta_id": 29,
                "metodo_pago_id": 2,
                "monto": 30.34,
                "referencia": "REF-800667"
          },
          {
                "venta_id": 30,
                "metodo_pago_id": 1,
                "monto": 7.01,
                "referencia": null
          },
          {
                "venta_id": 30,
                "metodo_pago_id": 2,
                "monto": 10.51,
                "referencia": "POS-700510"
          },
          {
                "venta_id": 31,
                "metodo_pago_id": 4,
                "monto": 13.84,
                "referencia": "REF-800713"
          },
          {
                "venta_id": 32,
                "metodo_pago_id": 1,
                "monto": 8.81,
                "referencia": null
          },
          {
                "venta_id": 33,
                "metodo_pago_id": 1,
                "monto": 3.66,
                "referencia": null
          },
          {
                "venta_id": 33,
                "metodo_pago_id": 3,
                "monto": 5.49,
                "referencia": "TRF-700561"
          },
          {
                "venta_id": 34,
                "metodo_pago_id": 3,
                "monto": 4.69,
                "referencia": "REF-800782"
          },
          {
                "venta_id": 35,
                "metodo_pago_id": 4,
                "monto": 8.42,
                "referencia": "REF-800805"
          },
          {
                "venta_id": 37,
                "metodo_pago_id": 2,
                "monto": 25.37,
                "referencia": "REF-800851"
          },
          {
                "venta_id": 38,
                "metodo_pago_id": 3,
                "monto": 19.1,
                "referencia": "REF-800874"
          },
          {
                "venta_id": 39,
                "metodo_pago_id": 1,
                "monto": 17.79,
                "referencia": null
          },
          {
                "venta_id": 39,
                "metodo_pago_id": 3,
                "monto": 26.68,
                "referencia": "TRF-700663"
          },
          {
                "venta_id": 40,
                "metodo_pago_id": 1,
                "monto": 57.63,
                "referencia": null
          },
          {
                "venta_id": 41,
                "metodo_pago_id": 2,
                "monto": 43.51,
                "referencia": "REF-800943"
          },
          {
                "venta_id": 42,
                "metodo_pago_id": 1,
                "monto": 15.82,
                "referencia": null
          },
          {
                "venta_id": 42,
                "metodo_pago_id": 2,
                "monto": 23.73,
                "referencia": "POS-700714"
          },
          {
                "venta_id": 43,
                "metodo_pago_id": 4,
                "monto": 46.73,
                "referencia": "REF-800989"
          },
          {
                "venta_id": 45,
                "metodo_pago_id": 1,
                "monto": 10.51,
                "referencia": null
          },
          {
                "venta_id": 45,
                "metodo_pago_id": 3,
                "monto": 15.76,
                "referencia": "TRF-700765"
          },
          {
                "venta_id": 46,
                "metodo_pago_id": 3,
                "monto": 36.16,
                "referencia": "REF-801058"
          },
          {
                "venta_id": 47,
                "metodo_pago_id": 4,
                "monto": 20.06,
                "referencia": "REF-801081"
          },
          {
                "venta_id": 48,
                "metodo_pago_id": 1,
                "monto": 3.73,
                "referencia": null
          },
          {
                "venta_id": 48,
                "metodo_pago_id": 2,
                "monto": 5.59,
                "referencia": "POS-700816"
          },
          {
                "venta_id": 49,
                "metodo_pago_id": 2,
                "monto": 9.04,
                "referencia": "REF-801127"
          },
          {
                "venta_id": 50,
                "metodo_pago_id": 3,
                "monto": 5.59,
                "referencia": "REF-801150"
          }
    ];

    const movimientosCaja = [
          {
                "turno_id": 1,
                "tipo": "INGRESO",
                "monto": 25,
                "concepto": "Ingreso de fondo para sencillo de caja",
                "fecha": "2026-11-04T10:00:00"
          },
          {
                "turno_id": 2,
                "tipo": "RETIRO",
                "monto": 15,
                "concepto": "Retiro parcial de efectivo a caja fuerte",
                "fecha": "2026-11-04T16:30:00"
          },
          {
                "turno_id": 3,
                "tipo": "INGRESO",
                "monto": 25,
                "concepto": "Ingreso de fondo para sencillo de caja",
                "fecha": "2026-11-05T10:00:00"
          },
          {
                "turno_id": 4,
                "tipo": "RETIRO",
                "monto": 15,
                "concepto": "Retiro parcial de efectivo a caja fuerte",
                "fecha": "2026-11-05T16:30:00"
          },
          {
                "turno_id": 5,
                "tipo": "INGRESO",
                "monto": 25,
                "concepto": "Ingreso de fondo para sencillo de caja",
                "fecha": "2026-11-06T10:00:00"
          },
          {
                "turno_id": 6,
                "tipo": "RETIRO",
                "monto": 15,
                "concepto": "Retiro parcial de efectivo a caja fuerte",
                "fecha": "2026-11-06T16:30:00"
          },
          {
                "turno_id": 7,
                "tipo": "INGRESO",
                "monto": 25,
                "concepto": "Ingreso de fondo para sencillo de caja",
                "fecha": "2026-11-07T10:00:00"
          },
          {
                "turno_id": 8,
                "tipo": "RETIRO",
                "monto": 15,
                "concepto": "Retiro parcial de efectivo a caja fuerte",
                "fecha": "2026-11-07T16:30:00"
          },
          {
                "turno_id": 9,
                "tipo": "INGRESO",
                "monto": 25,
                "concepto": "Ingreso de fondo para sencillo de caja",
                "fecha": "2026-11-08T10:00:00"
          },
          {
                "turno_id": 10,
                "tipo": "RETIRO",
                "monto": 15,
                "concepto": "Retiro parcial de efectivo a caja fuerte",
                "fecha": "2026-11-08T16:30:00"
          },
          {
                "turno_id": 11,
                "tipo": "INGRESO",
                "monto": 25,
                "concepto": "Ingreso de fondo para sencillo de caja",
                "fecha": "2026-11-09T10:00:00"
          },
          {
                "turno_id": 12,
                "tipo": "RETIRO",
                "monto": 15,
                "concepto": "Retiro parcial de efectivo a caja fuerte",
                "fecha": "2026-11-09T16:30:00"
          },
          {
                "turno_id": 13,
                "tipo": "INGRESO",
                "monto": 25,
                "concepto": "Ingreso de fondo para sencillo de caja",
                "fecha": "2026-11-10T10:00:00"
          },
          {
                "turno_id": 14,
                "tipo": "RETIRO",
                "monto": 15,
                "concepto": "Retiro parcial de efectivo a caja fuerte",
                "fecha": "2026-11-10T16:30:00"
          },
          {
                "turno_id": 15,
                "tipo": "INGRESO",
                "monto": 25,
                "concepto": "Ingreso de fondo para sencillo de caja",
                "fecha": "2026-11-11T10:00:00"
          },
          {
                "turno_id": 16,
                "tipo": "RETIRO",
                "monto": 15,
                "concepto": "Retiro parcial de efectivo a caja fuerte",
                "fecha": "2026-11-11T16:30:00"
          },
          {
                "turno_id": 17,
                "tipo": "INGRESO",
                "monto": 25,
                "concepto": "Ingreso de fondo para sencillo de caja",
                "fecha": "2026-11-12T10:00:00"
          },
          {
                "turno_id": 18,
                "tipo": "RETIRO",
                "monto": 15,
                "concepto": "Retiro parcial de efectivo a caja fuerte",
                "fecha": "2026-11-12T16:30:00"
          },
          {
                "turno_id": 19,
                "tipo": "INGRESO",
                "monto": 25,
                "concepto": "Ingreso de fondo para sencillo de caja",
                "fecha": "2026-11-13T10:00:00"
          },
          {
                "turno_id": 20,
                "tipo": "RETIRO",
                "monto": 15,
                "concepto": "Retiro parcial de efectivo a caja fuerte",
                "fecha": "2026-11-13T16:30:00"
          },
          {
                "turno_id": 21,
                "tipo": "INGRESO",
                "monto": 25,
                "concepto": "Ingreso de fondo para sencillo de caja",
                "fecha": "2026-11-14T10:00:00"
          },
          {
                "turno_id": 22,
                "tipo": "RETIRO",
                "monto": 15,
                "concepto": "Retiro parcial de efectivo a caja fuerte",
                "fecha": "2026-11-14T16:30:00"
          },
          {
                "turno_id": 23,
                "tipo": "INGRESO",
                "monto": 25,
                "concepto": "Ingreso de fondo para sencillo de caja",
                "fecha": "2026-11-15T10:00:00"
          },
          {
                "turno_id": 24,
                "tipo": "RETIRO",
                "monto": 15,
                "concepto": "Retiro parcial de efectivo a caja fuerte",
                "fecha": "2026-11-15T16:30:00"
          },
          {
                "turno_id": 25,
                "tipo": "INGRESO",
                "monto": 25,
                "concepto": "Ingreso de fondo para sencillo de caja",
                "fecha": "2026-11-16T10:00:00"
          },
          {
                "turno_id": 26,
                "tipo": "RETIRO",
                "monto": 15,
                "concepto": "Retiro parcial de efectivo a caja fuerte",
                "fecha": "2026-11-16T16:30:00"
          },
          {
                "turno_id": 27,
                "tipo": "INGRESO",
                "monto": 25,
                "concepto": "Ingreso de fondo para sencillo de caja",
                "fecha": "2026-11-17T10:00:00"
          },
          {
                "turno_id": 28,
                "tipo": "RETIRO",
                "monto": 15,
                "concepto": "Retiro parcial de efectivo a caja fuerte",
                "fecha": "2026-11-17T16:30:00"
          },
          {
                "turno_id": 29,
                "tipo": "INGRESO",
                "monto": 25,
                "concepto": "Ingreso de fondo para sencillo de caja",
                "fecha": "2026-11-18T10:00:00"
          },
          {
                "turno_id": 30,
                "tipo": "RETIRO",
                "monto": 15,
                "concepto": "Retiro parcial de efectivo a caja fuerte",
                "fecha": "2026-11-18T16:30:00"
          },
          {
                "turno_id": 31,
                "tipo": "INGRESO",
                "monto": 25,
                "concepto": "Ingreso de fondo para sencillo de caja",
                "fecha": "2026-11-19T10:00:00"
          },
          {
                "turno_id": 32,
                "tipo": "RETIRO",
                "monto": 15,
                "concepto": "Retiro parcial de efectivo a caja fuerte",
                "fecha": "2026-11-19T16:30:00"
          },
          {
                "turno_id": 33,
                "tipo": "INGRESO",
                "monto": 25,
                "concepto": "Ingreso de fondo para sencillo de caja",
                "fecha": "2026-11-20T10:00:00"
          },
          {
                "turno_id": 34,
                "tipo": "RETIRO",
                "monto": 15,
                "concepto": "Retiro parcial de efectivo a caja fuerte",
                "fecha": "2026-11-20T16:30:00"
          },
          {
                "turno_id": 35,
                "tipo": "INGRESO",
                "monto": 25,
                "concepto": "Ingreso de fondo para sencillo de caja",
                "fecha": "2026-11-21T10:00:00"
          },
          {
                "turno_id": 36,
                "tipo": "RETIRO",
                "monto": 15,
                "concepto": "Retiro parcial de efectivo a caja fuerte",
                "fecha": "2026-11-21T16:30:00"
          },
          {
                "turno_id": 37,
                "tipo": "INGRESO",
                "monto": 25,
                "concepto": "Ingreso de fondo para sencillo de caja",
                "fecha": "2026-11-22T10:00:00"
          },
          {
                "turno_id": 38,
                "tipo": "RETIRO",
                "monto": 15,
                "concepto": "Retiro parcial de efectivo a caja fuerte",
                "fecha": "2026-11-22T16:30:00"
          },
          {
                "turno_id": 39,
                "tipo": "INGRESO",
                "monto": 25,
                "concepto": "Ingreso de fondo para sencillo de caja",
                "fecha": "2026-11-23T10:00:00"
          },
          {
                "turno_id": 40,
                "tipo": "RETIRO",
                "monto": 15,
                "concepto": "Retiro parcial de efectivo a caja fuerte",
                "fecha": "2026-11-23T16:30:00"
          },
          {
                "turno_id": 41,
                "tipo": "INGRESO",
                "monto": 25,
                "concepto": "Ingreso de fondo para sencillo de caja",
                "fecha": "2026-11-24T10:00:00"
          },
          {
                "turno_id": 42,
                "tipo": "RETIRO",
                "monto": 15,
                "concepto": "Retiro parcial de efectivo a caja fuerte",
                "fecha": "2026-11-24T16:30:00"
          },
          {
                "turno_id": 43,
                "tipo": "INGRESO",
                "monto": 25,
                "concepto": "Ingreso de fondo para sencillo de caja",
                "fecha": "2026-11-25T10:00:00"
          },
          {
                "turno_id": 44,
                "tipo": "RETIRO",
                "monto": 15,
                "concepto": "Retiro parcial de efectivo a caja fuerte",
                "fecha": "2026-11-25T16:30:00"
          },
          {
                "turno_id": 45,
                "tipo": "INGRESO",
                "monto": 25,
                "concepto": "Ingreso de fondo para sencillo de caja",
                "fecha": "2026-11-26T10:00:00"
          },
          {
                "turno_id": 46,
                "tipo": "RETIRO",
                "monto": 15,
                "concepto": "Retiro parcial de efectivo a caja fuerte",
                "fecha": "2026-11-27T16:30:00"
          },
          {
                "turno_id": 47,
                "tipo": "INGRESO",
                "monto": 25,
                "concepto": "Ingreso de fondo para sencillo de caja",
                "fecha": "2026-11-27T10:00:00"
          },
          {
                "turno_id": 48,
                "tipo": "RETIRO",
                "monto": 15,
                "concepto": "Retiro parcial de efectivo a caja fuerte",
                "fecha": "2026-11-27T16:30:00"
          },
          {
                "turno_id": 49,
                "tipo": "INGRESO",
                "monto": 25,
                "concepto": "Ingreso de fondo para sencillo de caja",
                "fecha": "2026-11-27T10:00:00"
          },
          {
                "turno_id": 50,
                "tipo": "RETIRO",
                "monto": 15,
                "concepto": "Retiro parcial de efectivo a caja fuerte",
                "fecha": "2026-11-27T16:30:00"
          }
    ];

    const cierreCajaDetalle = [
          {
                "turno_id": 1,
                "metodo_pago_id": 1,
                "monto_esperado": 125,
                "monto_contado": 125,
                "diferencia": 0
          },
          {
                "turno_id": 1,
                "metodo_pago_id": 2,
                "monto_esperado": 5.59,
                "monto_contado": 5.59,
                "diferencia": 0
          },
          {
                "turno_id": 2,
                "metodo_pago_id": 1,
                "monto_esperado": 135,
                "monto_contado": 135,
                "diferencia": 0
          },
          {
                "turno_id": 2,
                "metodo_pago_id": 3,
                "monto_esperado": 8.02,
                "monto_contado": 8.02,
                "diferencia": 0
          },
          {
                "turno_id": 3,
                "metodo_pago_id": 1,
                "monto_esperado": 132.21,
                "monto_contado": 132.21,
                "diferencia": 0
          },
          {
                "turno_id": 3,
                "metodo_pago_id": 3,
                "monto_esperado": 10.81,
                "monto_contado": 10.81,
                "diferencia": 0
          },
          {
                "turno_id": 4,
                "metodo_pago_id": 1,
                "monto_esperado": 156.07,
                "monto_contado": 156.07,
                "diferencia": 0
          },
          {
                "turno_id": 5,
                "metodo_pago_id": 1,
                "monto_esperado": 125,
                "monto_contado": 125,
                "diferencia": 0
          },
          {
                "turno_id": 5,
                "metodo_pago_id": 2,
                "monto_esperado": 29.32,
                "monto_contado": 29.32,
                "diferencia": 0
          },
          {
                "turno_id": 6,
                "metodo_pago_id": 1,
                "monto_esperado": 148.45,
                "monto_contado": 148.45,
                "diferencia": 0
          },
          {
                "turno_id": 6,
                "metodo_pago_id": 2,
                "monto_esperado": 20.17,
                "monto_contado": 20.17,
                "diferencia": 0
          },
          {
                "turno_id": 7,
                "metodo_pago_id": 1,
                "monto_esperado": 125,
                "monto_contado": 125,
                "diferencia": 0
          },
          {
                "turno_id": 7,
                "metodo_pago_id": 4,
                "monto_esperado": 25.99,
                "monto_contado": 25.99,
                "diferencia": 0
          },
          {
                "turno_id": 8,
                "metodo_pago_id": 1,
                "monto_esperado": 183.59,
                "monto_contado": 183.59,
                "diferencia": 0
          },
          {
                "turno_id": 9,
                "metodo_pago_id": 1,
                "monto_esperado": 139.28,
                "monto_contado": 138.78,
                "diferencia": -0.5
          },
          {
                "turno_id": 9,
                "metodo_pago_id": 3,
                "monto_esperado": 21.43,
                "monto_contado": 21.43,
                "diferencia": 0
          },
          {
                "turno_id": 10,
                "metodo_pago_id": 1,
                "monto_esperado": 135,
                "monto_contado": 135,
                "diferencia": 0
          },
          {
                "turno_id": 10,
                "metodo_pago_id": 3,
                "monto_esperado": 30.91,
                "monto_contado": 30.91,
                "diferencia": 0
          },
          {
                "turno_id": 11,
                "metodo_pago_id": 1,
                "monto_esperado": 125,
                "monto_contado": 126,
                "diferencia": 1
          },
          {
                "turno_id": 11,
                "metodo_pago_id": 4,
                "monto_esperado": 24.75,
                "monto_contado": 24.75,
                "diferencia": 0
          },
          {
                "turno_id": 12,
                "metodo_pago_id": 1,
                "monto_esperado": 135,
                "monto_contado": 135,
                "diferencia": 0
          },
          {
                "turno_id": 13,
                "metodo_pago_id": 1,
                "monto_esperado": 125,
                "monto_contado": 125,
                "diferencia": 0
          },
          {
                "turno_id": 13,
                "metodo_pago_id": 2,
                "monto_esperado": 26.27,
                "monto_contado": 26.27,
                "diferencia": 0
          },
          {
                "turno_id": 14,
                "metodo_pago_id": 1,
                "monto_esperado": 135,
                "monto_contado": 135,
                "diferencia": 0
          },
          {
                "turno_id": 14,
                "metodo_pago_id": 3,
                "monto_esperado": 20.06,
                "monto_contado": 20.06,
                "diferencia": 0
          },
          {
                "turno_id": 15,
                "metodo_pago_id": 1,
                "monto_esperado": 128.96,
                "monto_contado": 128.96,
                "diferencia": 0
          },
          {
                "turno_id": 15,
                "metodo_pago_id": 3,
                "monto_esperado": 5.93,
                "monto_contado": 5.93,
                "diferencia": 0
          },
          {
                "turno_id": 16,
                "metodo_pago_id": 1,
                "monto_esperado": 147.15,
                "monto_contado": 147.15,
                "diferencia": 0
          },
          {
                "turno_id": 17,
                "metodo_pago_id": 1,
                "monto_esperado": 125,
                "monto_contado": 125,
                "diferencia": 0
          },
          {
                "turno_id": 17,
                "metodo_pago_id": 2,
                "monto_esperado": 6.78,
                "monto_contado": 6.78,
                "diferencia": 0
          },
          {
                "turno_id": 18,
                "metodo_pago_id": 1,
                "monto_esperado": 137.44,
                "monto_contado": 136.94,
                "diferencia": -0.5
          },
          {
                "turno_id": 18,
                "metodo_pago_id": 2,
                "monto_esperado": 3.66,
                "monto_contado": 3.66,
                "diferencia": 0
          },
          {
                "turno_id": 19,
                "metodo_pago_id": 1,
                "monto_esperado": 125,
                "monto_contado": 125,
                "diferencia": 0
          },
          {
                "turno_id": 19,
                "metodo_pago_id": 4,
                "monto_esperado": 6.16,
                "monto_contado": 6.16,
                "diferencia": 0
          },
          {
                "turno_id": 20,
                "metodo_pago_id": 1,
                "monto_esperado": 157.49,
                "monto_contado": 157.49,
                "diferencia": 0
          },
          {
                "turno_id": 21,
                "metodo_pago_id": 1,
                "monto_esperado": 131.3,
                "monto_contado": 131.3,
                "diferencia": 0
          },
          {
                "turno_id": 21,
                "metodo_pago_id": 3,
                "monto_esperado": 9.46,
                "monto_contado": 9.46,
                "diferencia": 0
          },
          {
                "turno_id": 22,
                "metodo_pago_id": 1,
                "monto_esperado": 135,
                "monto_contado": 136,
                "diferencia": 1
          },
          {
                "turno_id": 22,
                "metodo_pago_id": 3,
                "monto_esperado": 47.18,
                "monto_contado": 47.18,
                "diferencia": 0
          },
          {
                "turno_id": 23,
                "metodo_pago_id": 1,
                "monto_esperado": 125,
                "monto_contado": 125,
                "diferencia": 0
          },
          {
                "turno_id": 23,
                "metodo_pago_id": 4,
                "monto_esperado": 47.46,
                "monto_contado": 47.46,
                "diferencia": 0
          },
          {
                "turno_id": 24,
                "metodo_pago_id": 1,
                "monto_esperado": 135,
                "monto_contado": 135,
                "diferencia": 0
          },
          {
                "turno_id": 25,
                "metodo_pago_id": 1,
                "monto_esperado": 125,
                "monto_contado": 125,
                "diferencia": 0
          },
          {
                "turno_id": 25,
                "metodo_pago_id": 2,
                "monto_esperado": 48.53,
                "monto_contado": 48.53,
                "diferencia": 0
          },
          {
                "turno_id": 26,
                "metodo_pago_id": 1,
                "monto_esperado": 135,
                "monto_contado": 135,
                "diferencia": 0
          },
          {
                "turno_id": 26,
                "metodo_pago_id": 3,
                "monto_esperado": 45.14,
                "monto_contado": 45.14,
                "diferencia": 0
          },
          {
                "turno_id": 27,
                "metodo_pago_id": 1,
                "monto_esperado": 141.43,
                "monto_contado": 140.93,
                "diferencia": -0.5
          },
          {
                "turno_id": 27,
                "metodo_pago_id": 3,
                "monto_esperado": 24.65,
                "monto_contado": 24.65,
                "diferencia": 0
          },
          {
                "turno_id": 28,
                "metodo_pago_id": 1,
                "monto_esperado": 159.3,
                "monto_contado": 159.3,
                "diferencia": 0
          },
          {
                "turno_id": 29,
                "metodo_pago_id": 1,
                "monto_esperado": 125,
                "monto_contado": 125,
                "diferencia": 0
          },
          {
                "turno_id": 29,
                "metodo_pago_id": 2,
                "monto_esperado": 30.34,
                "monto_contado": 30.34,
                "diferencia": 0
          },
          {
                "turno_id": 30,
                "metodo_pago_id": 1,
                "monto_esperado": 142.01,
                "monto_contado": 142.01,
                "diferencia": 0
          },
          {
                "turno_id": 30,
                "metodo_pago_id": 2,
                "monto_esperado": 10.51,
                "monto_contado": 10.51,
                "diferencia": 0
          },
          {
                "turno_id": 31,
                "metodo_pago_id": 1,
                "monto_esperado": 125,
                "monto_contado": 125,
                "diferencia": 0
          },
          {
                "turno_id": 31,
                "metodo_pago_id": 4,
                "monto_esperado": 13.84,
                "monto_contado": 13.84,
                "diferencia": 0
          },
          {
                "turno_id": 32,
                "metodo_pago_id": 1,
                "monto_esperado": 143.81,
                "monto_contado": 143.81,
                "diferencia": 0
          },
          {
                "turno_id": 33,
                "metodo_pago_id": 1,
                "monto_esperado": 128.66,
                "monto_contado": 129.66,
                "diferencia": 1
          },
          {
                "turno_id": 33,
                "metodo_pago_id": 3,
                "monto_esperado": 5.49,
                "monto_contado": 5.49,
                "diferencia": 0
          },
          {
                "turno_id": 34,
                "metodo_pago_id": 1,
                "monto_esperado": 135,
                "monto_contado": 135,
                "diferencia": 0
          },
          {
                "turno_id": 34,
                "metodo_pago_id": 3,
                "monto_esperado": 4.69,
                "monto_contado": 4.69,
                "diferencia": 0
          },
          {
                "turno_id": 35,
                "metodo_pago_id": 1,
                "monto_esperado": 125,
                "monto_contado": 125,
                "diferencia": 0
          },
          {
                "turno_id": 35,
                "metodo_pago_id": 4,
                "monto_esperado": 8.42,
                "monto_contado": 8.42,
                "diferencia": 0
          },
          {
                "turno_id": 36,
                "metodo_pago_id": 1,
                "monto_esperado": 135,
                "monto_contado": 134.5,
                "diferencia": -0.5
          },
          {
                "turno_id": 37,
                "metodo_pago_id": 1,
                "monto_esperado": 125,
                "monto_contado": 125,
                "diferencia": 0
          },
          {
                "turno_id": 37,
                "metodo_pago_id": 2,
                "monto_esperado": 25.37,
                "monto_contado": 25.37,
                "diferencia": 0
          },
          {
                "turno_id": 38,
                "metodo_pago_id": 1,
                "monto_esperado": 135,
                "monto_contado": 135,
                "diferencia": 0
          },
          {
                "turno_id": 38,
                "metodo_pago_id": 3,
                "monto_esperado": 19.1,
                "monto_contado": 19.1,
                "diferencia": 0
          },
          {
                "turno_id": 39,
                "metodo_pago_id": 1,
                "monto_esperado": 142.79,
                "monto_contado": 142.79,
                "diferencia": 0
          },
          {
                "turno_id": 39,
                "metodo_pago_id": 3,
                "monto_esperado": 26.68,
                "monto_contado": 26.68,
                "diferencia": 0
          },
          {
                "turno_id": 40,
                "metodo_pago_id": 1,
                "monto_esperado": 192.63,
                "monto_contado": 192.63,
                "diferencia": 0
          },
          {
                "turno_id": 41,
                "metodo_pago_id": 1,
                "monto_esperado": 125,
                "monto_contado": 125,
                "diferencia": 0
          },
          {
                "turno_id": 41,
                "metodo_pago_id": 2,
                "monto_esperado": 43.51,
                "monto_contado": 43.51,
                "diferencia": 0
          },
          {
                "turno_id": 42,
                "metodo_pago_id": 1,
                "monto_esperado": 150.82,
                "monto_contado": 150.82,
                "diferencia": 0
          },
          {
                "turno_id": 42,
                "metodo_pago_id": 2,
                "monto_esperado": 23.73,
                "monto_contado": 23.73,
                "diferencia": 0
          },
          {
                "turno_id": 43,
                "metodo_pago_id": 1,
                "monto_esperado": 125,
                "monto_contado": 125,
                "diferencia": 0
          },
          {
                "turno_id": 43,
                "metodo_pago_id": 4,
                "monto_esperado": 46.73,
                "monto_contado": 46.73,
                "diferencia": 0
          },
          {
                "turno_id": 44,
                "metodo_pago_id": 1,
                "monto_esperado": 135,
                "monto_contado": 136,
                "diferencia": 1
          },
          {
                "turno_id": 45,
                "metodo_pago_id": 1,
                "monto_esperado": 135.51,
                "monto_contado": 135.01,
                "diferencia": -0.5
          },
          {
                "turno_id": 45,
                "metodo_pago_id": 3,
                "monto_esperado": 15.76,
                "monto_contado": 15.76,
                "diferencia": 0
          }
    ];

    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.bulkInsert('turnos_caja', turnosCaja, { transaction });
      await queryInterface.bulkInsert('ventas', ventas, { transaction });
      await insertInChunks(queryInterface, 'venta_detalle', ventaDetalle, 100, transaction);
      await queryInterface.bulkInsert('venta_pagos', ventaPagos, { transaction });
      await queryInterface.bulkInsert('movimientos_caja', movimientosCaja, { transaction });
      await queryInterface.bulkInsert('cierre_caja_detalle', cierreCajaDetalle, { transaction });
    });
  },

  async down(queryInterface) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.sequelize.query(`
        DELETE FROM [cierre_caja_detalle];
        DBCC CHECKIDENT ('[cierre_caja_detalle]', RESEED, 0);
      `, { transaction });

      await queryInterface.sequelize.query(`
        DELETE FROM [movimientos_caja];
        DBCC CHECKIDENT ('[movimientos_caja]', RESEED, 0);
      `, { transaction });

      await queryInterface.sequelize.query(`
        DELETE FROM [venta_pagos];
        DBCC CHECKIDENT ('[venta_pagos]', RESEED, 0);
      `, { transaction });

      await queryInterface.sequelize.query(`
        DELETE FROM [venta_detalle];
        DBCC CHECKIDENT ('[venta_detalle]', RESEED, 0);
      `, { transaction });

      await queryInterface.sequelize.query(`
        DELETE FROM [ventas];
        DBCC CHECKIDENT ('[ventas]', RESEED, 0);
      `, { transaction });

      await queryInterface.sequelize.query(`
        DELETE FROM [turnos_caja];
        DBCC CHECKIDENT ('[turnos_caja]', RESEED, 0);
      `, { transaction });
    });
  }
};
