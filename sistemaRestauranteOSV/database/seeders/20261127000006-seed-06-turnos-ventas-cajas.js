'use strict';

const { insertarDatosDemo, retirarDatosDemo } = require('../scripts/seed-data');

// Datos de demostracion: IDs explicitos, dinero decimal y dependencias estables.
const datos = {
  "turnos_caja": [
    {
      "caja_id": 1,
      "usuario_id": 5,
      "fecha_apertura": "2026-11-04T07:00:00",
      "monto_inicial": 100,
      "fecha_cierre": "2026-11-04T13:55:00",
      "estado": "CERRADO",
      "id": 1
    },
    {
      "caja_id": 2,
      "usuario_id": 6,
      "fecha_apertura": "2026-11-04T14:00:00",
      "monto_inicial": 150,
      "fecha_cierre": "2026-11-04T21:30:00",
      "estado": "CERRADO",
      "id": 2
    },
    {
      "caja_id": 3,
      "usuario_id": 11,
      "fecha_apertura": "2026-11-05T07:00:00",
      "monto_inicial": 100,
      "fecha_cierre": "2026-11-05T13:55:00",
      "estado": "CERRADO",
      "id": 3
    },
    {
      "caja_id": 4,
      "usuario_id": 15,
      "fecha_apertura": "2026-11-05T14:00:00",
      "monto_inicial": 150,
      "fecha_cierre": "2026-11-05T21:30:00",
      "estado": "CERRADO",
      "id": 4
    },
    {
      "caja_id": 5,
      "usuario_id": 26,
      "fecha_apertura": "2026-11-06T07:00:00",
      "monto_inicial": 100,
      "fecha_cierre": "2026-11-06T13:55:00",
      "estado": "CERRADO",
      "id": 5
    },
    {
      "caja_id": 6,
      "usuario_id": 21,
      "fecha_apertura": "2026-11-06T14:00:00",
      "monto_inicial": 150,
      "fecha_cierre": "2026-11-06T21:30:00",
      "estado": "CERRADO",
      "id": 6
    },
    {
      "caja_id": 7,
      "usuario_id": 35,
      "fecha_apertura": "2026-11-07T07:00:00",
      "monto_inicial": 100,
      "fecha_cierre": "2026-11-07T13:55:00",
      "estado": "CERRADO",
      "id": 7
    },
    {
      "caja_id": 8,
      "usuario_id": 36,
      "fecha_apertura": "2026-11-07T14:00:00",
      "monto_inicial": 150,
      "fecha_cierre": "2026-11-07T21:30:00",
      "estado": "CERRADO",
      "id": 8
    },
    {
      "caja_id": 9,
      "usuario_id": 45,
      "fecha_apertura": "2026-11-08T07:00:00",
      "monto_inicial": 100,
      "fecha_cierre": "2026-11-08T13:55:00",
      "estado": "CERRADO",
      "id": 9
    },
    {
      "caja_id": 10,
      "usuario_id": 46,
      "fecha_apertura": "2026-11-08T14:00:00",
      "monto_inicial": 150,
      "fecha_cierre": "2026-11-08T21:30:00",
      "estado": "CERRADO",
      "id": 10
    },
    {
      "caja_id": 1,
      "usuario_id": 6,
      "fecha_apertura": "2026-11-09T07:00:00",
      "monto_inicial": 100,
      "fecha_cierre": "2026-11-09T13:55:00",
      "estado": "CERRADO",
      "id": 11
    },
    {
      "caja_id": 2,
      "usuario_id": 1,
      "fecha_apertura": "2026-11-09T14:00:00",
      "monto_inicial": 150,
      "fecha_cierre": "2026-11-09T21:30:00",
      "estado": "CERRADO",
      "id": 12
    },
    {
      "caja_id": 3,
      "usuario_id": 15,
      "fecha_apertura": "2026-11-10T07:00:00",
      "monto_inicial": 100,
      "fecha_cierre": "2026-11-10T13:55:00",
      "estado": "CERRADO",
      "id": 13
    },
    {
      "caja_id": 4,
      "usuario_id": 16,
      "fecha_apertura": "2026-11-10T14:00:00",
      "monto_inicial": 150,
      "fecha_cierre": "2026-11-10T21:30:00",
      "estado": "CERRADO",
      "id": 14
    },
    {
      "caja_id": 5,
      "usuario_id": 21,
      "fecha_apertura": "2026-11-11T07:00:00",
      "monto_inicial": 100,
      "fecha_cierre": "2026-11-11T13:55:00",
      "estado": "CERRADO",
      "id": 15
    },
    {
      "caja_id": 6,
      "usuario_id": 25,
      "fecha_apertura": "2026-11-11T14:00:00",
      "monto_inicial": 150,
      "fecha_cierre": "2026-11-11T21:30:00",
      "estado": "CERRADO",
      "id": 16
    },
    {
      "caja_id": 7,
      "usuario_id": 36,
      "fecha_apertura": "2026-11-12T07:00:00",
      "monto_inicial": 100,
      "fecha_cierre": "2026-11-12T13:55:00",
      "estado": "CERRADO",
      "id": 17
    },
    {
      "caja_id": 8,
      "usuario_id": 31,
      "fecha_apertura": "2026-11-12T14:00:00",
      "monto_inicial": 150,
      "fecha_cierre": "2026-11-12T21:30:00",
      "estado": "CERRADO",
      "id": 18
    },
    {
      "caja_id": 9,
      "usuario_id": 50,
      "fecha_apertura": "2026-11-13T07:00:00",
      "monto_inicial": 100,
      "fecha_cierre": "2026-11-13T13:55:00",
      "estado": "CERRADO",
      "id": 19
    },
    {
      "caja_id": 10,
      "usuario_id": 41,
      "fecha_apertura": "2026-11-13T14:00:00",
      "monto_inicial": 150,
      "fecha_cierre": "2026-11-13T21:30:00",
      "estado": "CERRADO",
      "id": 20
    },
    {
      "caja_id": 1,
      "usuario_id": 1,
      "fecha_apertura": "2026-11-14T07:00:00",
      "monto_inicial": 100,
      "fecha_cierre": "2026-11-14T13:55:00",
      "estado": "CERRADO",
      "id": 21
    },
    {
      "caja_id": 2,
      "usuario_id": 5,
      "fecha_apertura": "2026-11-14T14:00:00",
      "monto_inicial": 150,
      "fecha_cierre": "2026-11-14T21:30:00",
      "estado": "CERRADO",
      "id": 22
    },
    {
      "caja_id": 3,
      "usuario_id": 16,
      "fecha_apertura": "2026-11-15T07:00:00",
      "monto_inicial": 100,
      "fecha_cierre": "2026-11-15T13:55:00",
      "estado": "CERRADO",
      "id": 23
    },
    {
      "caja_id": 4,
      "usuario_id": 11,
      "fecha_apertura": "2026-11-15T14:00:00",
      "monto_inicial": 150,
      "fecha_cierre": "2026-11-15T21:30:00",
      "estado": "CERRADO",
      "id": 24
    },
    {
      "caja_id": 5,
      "usuario_id": 25,
      "fecha_apertura": "2026-11-16T07:00:00",
      "monto_inicial": 100,
      "fecha_cierre": "2026-11-16T13:55:00",
      "estado": "CERRADO",
      "id": 25
    },
    {
      "caja_id": 6,
      "usuario_id": 26,
      "fecha_apertura": "2026-11-16T14:00:00",
      "monto_inicial": 150,
      "fecha_cierre": "2026-11-16T21:30:00",
      "estado": "CERRADO",
      "id": 26
    },
    {
      "caja_id": 7,
      "usuario_id": 31,
      "fecha_apertura": "2026-11-17T07:00:00",
      "monto_inicial": 100,
      "fecha_cierre": "2026-11-17T13:55:00",
      "estado": "CERRADO",
      "id": 27
    },
    {
      "caja_id": 8,
      "usuario_id": 35,
      "fecha_apertura": "2026-11-17T14:00:00",
      "monto_inicial": 150,
      "fecha_cierre": "2026-11-17T21:30:00",
      "estado": "CERRADO",
      "id": 28
    },
    {
      "caja_id": 9,
      "usuario_id": 45,
      "fecha_apertura": "2026-11-18T07:00:00",
      "monto_inicial": 100,
      "fecha_cierre": "2026-11-18T13:55:00",
      "estado": "CERRADO",
      "id": 29
    },
    {
      "caja_id": 10,
      "usuario_id": 46,
      "fecha_apertura": "2026-11-18T14:00:00",
      "monto_inicial": 150,
      "fecha_cierre": "2026-11-18T21:30:00",
      "estado": "CERRADO",
      "id": 30
    },
    {
      "caja_id": 1,
      "usuario_id": 5,
      "fecha_apertura": "2026-11-19T07:00:00",
      "monto_inicial": 100,
      "fecha_cierre": "2026-11-19T13:55:00",
      "estado": "CERRADO",
      "id": 31
    },
    {
      "caja_id": 2,
      "usuario_id": 6,
      "fecha_apertura": "2026-11-19T14:00:00",
      "monto_inicial": 150,
      "fecha_cierre": "2026-11-19T21:30:00",
      "estado": "CERRADO",
      "id": 32
    },
    {
      "caja_id": 3,
      "usuario_id": 11,
      "fecha_apertura": "2026-11-20T07:00:00",
      "monto_inicial": 100,
      "fecha_cierre": "2026-11-20T13:55:00",
      "estado": "CERRADO",
      "id": 33
    },
    {
      "caja_id": 4,
      "usuario_id": 15,
      "fecha_apertura": "2026-11-20T14:00:00",
      "monto_inicial": 150,
      "fecha_cierre": "2026-11-20T21:30:00",
      "estado": "CERRADO",
      "id": 34
    },
    {
      "caja_id": 5,
      "usuario_id": 26,
      "fecha_apertura": "2026-11-21T07:00:00",
      "monto_inicial": 100,
      "fecha_cierre": "2026-11-21T13:55:00",
      "estado": "CERRADO",
      "id": 35
    },
    {
      "caja_id": 6,
      "usuario_id": 21,
      "fecha_apertura": "2026-11-21T14:00:00",
      "monto_inicial": 150,
      "fecha_cierre": "2026-11-21T21:30:00",
      "estado": "CERRADO",
      "id": 36
    },
    {
      "caja_id": 7,
      "usuario_id": 35,
      "fecha_apertura": "2026-11-22T07:00:00",
      "monto_inicial": 100,
      "fecha_cierre": "2026-11-22T13:55:00",
      "estado": "CERRADO",
      "id": 37
    },
    {
      "caja_id": 8,
      "usuario_id": 36,
      "fecha_apertura": "2026-11-22T14:00:00",
      "monto_inicial": 150,
      "fecha_cierre": "2026-11-22T21:30:00",
      "estado": "CERRADO",
      "id": 38
    },
    {
      "caja_id": 9,
      "usuario_id": 50,
      "fecha_apertura": "2026-11-23T07:00:00",
      "monto_inicial": 100,
      "fecha_cierre": "2026-11-23T13:55:00",
      "estado": "CERRADO",
      "id": 39
    },
    {
      "caja_id": 10,
      "usuario_id": 41,
      "fecha_apertura": "2026-11-23T14:00:00",
      "monto_inicial": 150,
      "fecha_cierre": "2026-11-23T21:30:00",
      "estado": "CERRADO",
      "id": 40
    },
    {
      "caja_id": 1,
      "usuario_id": 6,
      "fecha_apertura": "2026-11-24T07:00:00",
      "monto_inicial": 100,
      "fecha_cierre": "2026-11-24T13:55:00",
      "estado": "CERRADO",
      "id": 41
    },
    {
      "caja_id": 2,
      "usuario_id": 1,
      "fecha_apertura": "2026-11-24T14:00:00",
      "monto_inicial": 150,
      "fecha_cierre": "2026-11-24T21:30:00",
      "estado": "CERRADO",
      "id": 42
    },
    {
      "caja_id": 3,
      "usuario_id": 15,
      "fecha_apertura": "2026-11-25T07:00:00",
      "monto_inicial": 100,
      "fecha_cierre": "2026-11-25T13:55:00",
      "estado": "CERRADO",
      "id": 43
    },
    {
      "caja_id": 4,
      "usuario_id": 16,
      "fecha_apertura": "2026-11-25T14:00:00",
      "monto_inicial": 150,
      "fecha_cierre": "2026-11-25T21:30:00",
      "estado": "CERRADO",
      "id": 44
    },
    {
      "caja_id": 5,
      "usuario_id": 21,
      "fecha_apertura": "2026-11-26T07:00:00",
      "monto_inicial": 100,
      "fecha_cierre": "2026-11-26T13:55:00",
      "estado": "CERRADO",
      "id": 45
    },
    {
      "caja_id": 1,
      "usuario_id": 5,
      "fecha_apertura": "2026-11-27T14:00:00",
      "monto_inicial": 150,
      "fecha_cierre": null,
      "estado": "ABIERTO",
      "id": 46
    },
    {
      "caja_id": 3,
      "usuario_id": 16,
      "fecha_apertura": "2026-11-27T07:00:00",
      "monto_inicial": 100,
      "fecha_cierre": null,
      "estado": "ABIERTO",
      "id": 47
    },
    {
      "caja_id": 5,
      "usuario_id": 21,
      "fecha_apertura": "2026-11-27T14:00:00",
      "monto_inicial": 150,
      "fecha_cierre": null,
      "estado": "ABIERTO",
      "id": 48
    },
    {
      "caja_id": 7,
      "usuario_id": 35,
      "fecha_apertura": "2026-11-27T07:00:00",
      "monto_inicial": 100,
      "fecha_cierre": null,
      "estado": "ABIERTO",
      "id": 49
    },
    {
      "caja_id": 9,
      "usuario_id": 46,
      "fecha_apertura": "2026-11-27T14:00:00",
      "monto_inicial": 150,
      "fecha_cierre": null,
      "estado": "ABIERTO",
      "id": 50
    }
  ],
  "ventas": [
    {
      "sucursal_id": 1,
      "turno_id": 1,
      "cliente_id": 2,
      "tipo_documento_id": 1,
      "correlativo_id": 1,
      "numero_documento": "TK-S01-2026-000001",
      "fecha": "2026-11-04T11:30:00",
      "subtotal": "4.38",
      "iva": "0.57",
      "total": "4.95",
      "estado": "CONFIRMADA",
      "usuario_id": 5,
      "id": 1
    },
    {
      "sucursal_id": 1,
      "turno_id": 2,
      "cliente_id": 3,
      "tipo_documento_id": 1,
      "correlativo_id": 1,
      "numero_documento": "TK-S01-2026-000002",
      "fecha": "2026-11-04T18:45:00",
      "subtotal": "6.28",
      "iva": "0.82",
      "total": "7.10",
      "estado": "CONFIRMADA",
      "usuario_id": 6,
      "id": 2
    },
    {
      "sucursal_id": 2,
      "turno_id": 3,
      "cliente_id": 4,
      "tipo_documento_id": 2,
      "correlativo_id": 6,
      "numero_documento": "FCF-S02-2026-000001",
      "fecha": "2026-11-05T11:30:00",
      "subtotal": "14.12",
      "iva": "1.83",
      "total": "15.95",
      "estado": "CONFIRMADA",
      "usuario_id": 11,
      "id": 3
    },
    {
      "sucursal_id": 2,
      "turno_id": 4,
      "cliente_id": 5,
      "tipo_documento_id": 1,
      "correlativo_id": 5,
      "numero_documento": "TK-S02-2026-000001",
      "fecha": "2026-11-05T18:45:00",
      "subtotal": "16.50",
      "iva": "2.15",
      "total": "18.65",
      "estado": "CONFIRMADA",
      "usuario_id": 15,
      "id": 4
    },
    {
      "sucursal_id": 3,
      "turno_id": 5,
      "cliente_id": 6,
      "tipo_documento_id": 3,
      "correlativo_id": 11,
      "numero_documento": "CCF-S03-2026-000001",
      "fecha": "2026-11-06T11:30:00",
      "subtotal": "22.96",
      "iva": "2.99",
      "total": "25.95",
      "estado": "CONFIRMADA",
      "usuario_id": 26,
      "id": 5
    },
    {
      "sucursal_id": 3,
      "turno_id": 6,
      "cliente_id": 7,
      "tipo_documento_id": 2,
      "correlativo_id": 10,
      "numero_documento": "FCF-S03-2026-000001",
      "fecha": "2026-11-06T18:45:00",
      "subtotal": "26.33",
      "iva": "3.42",
      "total": "29.75",
      "estado": "CONFIRMADA",
      "usuario_id": 21,
      "id": 6
    },
    {
      "sucursal_id": 4,
      "turno_id": 7,
      "cliente_id": 8,
      "tipo_documento_id": 1,
      "correlativo_id": 13,
      "numero_documento": "TK-S04-2026-000001",
      "fecha": "2026-11-07T11:30:00",
      "subtotal": "20.35",
      "iva": "2.65",
      "total": "23.00",
      "estado": "CONFIRMADA",
      "usuario_id": 35,
      "id": 7
    },
    {
      "sucursal_id": 4,
      "turno_id": 8,
      "cliente_id": 9,
      "tipo_documento_id": 1,
      "correlativo_id": 13,
      "numero_documento": "TK-S04-2026-000002",
      "fecha": "2026-11-07T18:45:00",
      "subtotal": "38.05",
      "iva": "4.95",
      "total": "43.00",
      "estado": "CONFIRMADA",
      "usuario_id": 36,
      "id": 8
    },
    {
      "sucursal_id": 5,
      "turno_id": 9,
      "cliente_id": 10,
      "tipo_documento_id": 2,
      "correlativo_id": 18,
      "numero_documento": "FCF-S05-2026-000001",
      "fecha": "2026-11-08T11:30:00",
      "subtotal": "27.96",
      "iva": "3.64",
      "total": "31.60",
      "estado": "CONFIRMADA",
      "usuario_id": 45,
      "id": 9
    },
    {
      "sucursal_id": 5,
      "turno_id": 10,
      "cliente_id": 11,
      "tipo_documento_id": 3,
      "correlativo_id": 19,
      "numero_documento": "CCF-S05-2026-000001",
      "fecha": "2026-11-08T18:45:00",
      "subtotal": "24.20",
      "iva": "3.15",
      "total": "27.35",
      "estado": "CONFIRMADA",
      "usuario_id": 46,
      "id": 10
    },
    {
      "sucursal_id": 1,
      "turno_id": 11,
      "cliente_id": 12,
      "tipo_documento_id": 1,
      "correlativo_id": 1,
      "numero_documento": "TK-S01-2026-000003",
      "fecha": "2026-11-09T11:30:00",
      "subtotal": "19.38",
      "iva": "2.52",
      "total": "21.90",
      "estado": "CONFIRMADA",
      "usuario_id": 6,
      "id": 11
    },
    {
      "sucursal_id": 1,
      "turno_id": 12,
      "cliente_id": 13,
      "tipo_documento_id": 2,
      "correlativo_id": 2,
      "numero_documento": "FCF-S01-2026-000001",
      "fecha": "2026-11-09T18:45:00",
      "subtotal": "20.66",
      "iva": "2.69",
      "total": "23.35",
      "estado": "ANULADA",
      "usuario_id": 1,
      "id": 12
    },
    {
      "sucursal_id": 2,
      "turno_id": 13,
      "cliente_id": 14,
      "tipo_documento_id": 1,
      "correlativo_id": 5,
      "numero_documento": "TK-S02-2026-000002",
      "fecha": "2026-11-10T11:30:00",
      "subtotal": "20.58",
      "iva": "2.67",
      "total": "23.25",
      "estado": "CONFIRMADA",
      "usuario_id": 15,
      "id": 13
    },
    {
      "sucursal_id": 2,
      "turno_id": 14,
      "cliente_id": 15,
      "tipo_documento_id": 1,
      "correlativo_id": 5,
      "numero_documento": "TK-S02-2026-000003",
      "fecha": "2026-11-10T18:45:00",
      "subtotal": "15.71",
      "iva": "2.04",
      "total": "17.75",
      "estado": "CONFIRMADA",
      "usuario_id": 16,
      "id": 14
    },
    {
      "sucursal_id": 3,
      "turno_id": 15,
      "cliente_id": 1,
      "tipo_documento_id": 3,
      "correlativo_id": 11,
      "numero_documento": "CCF-S03-2026-000002",
      "fecha": "2026-11-11T11:30:00",
      "subtotal": "7.74",
      "iva": "1.01",
      "total": "8.75",
      "estado": "CONFIRMADA",
      "usuario_id": 21,
      "id": 15
    },
    {
      "sucursal_id": 3,
      "turno_id": 16,
      "cliente_id": 17,
      "tipo_documento_id": 1,
      "correlativo_id": 9,
      "numero_documento": "TK-S03-2026-000001",
      "fecha": "2026-11-11T18:45:00",
      "subtotal": "9.51",
      "iva": "1.24",
      "total": "10.75",
      "estado": "CONFIRMADA",
      "usuario_id": 25,
      "id": 16
    },
    {
      "sucursal_id": 4,
      "turno_id": 17,
      "cliente_id": 18,
      "tipo_documento_id": 1,
      "correlativo_id": 13,
      "numero_documento": "TK-S04-2026-000003",
      "fecha": "2026-11-12T11:30:00",
      "subtotal": "5.31",
      "iva": "0.69",
      "total": "6.00",
      "estado": "CONFIRMADA",
      "usuario_id": 36,
      "id": 17
    },
    {
      "sucursal_id": 4,
      "turno_id": 18,
      "cliente_id": 19,
      "tipo_documento_id": 2,
      "correlativo_id": 14,
      "numero_documento": "FCF-S04-2026-000001",
      "fecha": "2026-11-12T18:45:00",
      "subtotal": "4.78",
      "iva": "0.62",
      "total": "5.40",
      "estado": "CONFIRMADA",
      "usuario_id": 31,
      "id": 18
    },
    {
      "sucursal_id": 5,
      "turno_id": 19,
      "cliente_id": 20,
      "tipo_documento_id": 1,
      "correlativo_id": 17,
      "numero_documento": "TK-S05-2026-000001",
      "fecha": "2026-11-13T11:30:00",
      "subtotal": "4.82",
      "iva": "0.63",
      "total": "5.45",
      "estado": "CONFIRMADA",
      "usuario_id": 50,
      "id": 19
    },
    {
      "sucursal_id": 5,
      "turno_id": 20,
      "cliente_id": 6,
      "tipo_documento_id": 3,
      "correlativo_id": 19,
      "numero_documento": "CCF-S05-2026-000002",
      "fecha": "2026-11-13T18:45:00",
      "subtotal": "17.61",
      "iva": "2.29",
      "total": "19.90",
      "estado": "CONFIRMADA",
      "usuario_id": 41,
      "id": 20
    },
    {
      "sucursal_id": 1,
      "turno_id": 21,
      "cliente_id": 22,
      "tipo_documento_id": 2,
      "correlativo_id": 2,
      "numero_documento": "FCF-S01-2026-000002",
      "fecha": "2026-11-14T11:30:00",
      "subtotal": "12.35",
      "iva": "1.60",
      "total": "13.95",
      "estado": "CONFIRMADA",
      "usuario_id": 1,
      "id": 21
    },
    {
      "sucursal_id": 1,
      "turno_id": 22,
      "cliente_id": 23,
      "tipo_documento_id": 1,
      "correlativo_id": 1,
      "numero_documento": "TK-S01-2026-000004",
      "fecha": "2026-11-14T18:45:00",
      "subtotal": "36.95",
      "iva": "4.80",
      "total": "41.75",
      "estado": "CONFIRMADA",
      "usuario_id": 5,
      "id": 22
    },
    {
      "sucursal_id": 2,
      "turno_id": 23,
      "cliente_id": 24,
      "tipo_documento_id": 1,
      "correlativo_id": 5,
      "numero_documento": "TK-S02-2026-000004",
      "fecha": "2026-11-15T11:30:00",
      "subtotal": "37.17",
      "iva": "4.83",
      "total": "42.00",
      "estado": "CONFIRMADA",
      "usuario_id": 16,
      "id": 23
    },
    {
      "sucursal_id": 2,
      "turno_id": 24,
      "cliente_id": 25,
      "tipo_documento_id": 2,
      "correlativo_id": 6,
      "numero_documento": "FCF-S02-2026-000002",
      "fecha": "2026-11-15T18:45:00",
      "subtotal": "28.10",
      "iva": "3.65",
      "total": "31.75",
      "estado": "ANULADA",
      "usuario_id": 11,
      "id": 24
    },
    {
      "sucursal_id": 3,
      "turno_id": 25,
      "cliente_id": 11,
      "tipo_documento_id": 3,
      "correlativo_id": 11,
      "numero_documento": "CCF-S03-2026-000003",
      "fecha": "2026-11-16T11:30:00",
      "subtotal": "38.01",
      "iva": "4.94",
      "total": "42.95",
      "estado": "CONFIRMADA",
      "usuario_id": 25,
      "id": 25
    },
    {
      "sucursal_id": 3,
      "turno_id": 26,
      "cliente_id": 27,
      "tipo_documento_id": 1,
      "correlativo_id": 9,
      "numero_documento": "TK-S03-2026-000002",
      "fecha": "2026-11-16T18:45:00",
      "subtotal": "35.35",
      "iva": "4.60",
      "total": "39.95",
      "estado": "CONFIRMADA",
      "usuario_id": 26,
      "id": 26
    },
    {
      "sucursal_id": 4,
      "turno_id": 27,
      "cliente_id": 28,
      "tipo_documento_id": 2,
      "correlativo_id": 14,
      "numero_documento": "FCF-S04-2026-000002",
      "fecha": "2026-11-17T11:30:00",
      "subtotal": "32.17",
      "iva": "4.18",
      "total": "36.35",
      "estado": "CONFIRMADA",
      "usuario_id": 31,
      "id": 27
    },
    {
      "sucursal_id": 4,
      "turno_id": 28,
      "cliente_id": 29,
      "tipo_documento_id": 1,
      "correlativo_id": 13,
      "numero_documento": "TK-S04-2026-000004",
      "fecha": "2026-11-17T18:45:00",
      "subtotal": "19.03",
      "iva": "2.47",
      "total": "21.50",
      "estado": "CONFIRMADA",
      "usuario_id": 35,
      "id": 28
    },
    {
      "sucursal_id": 5,
      "turno_id": 29,
      "cliente_id": 30,
      "tipo_documento_id": 1,
      "correlativo_id": 17,
      "numero_documento": "TK-S05-2026-000002",
      "fecha": "2026-11-18T11:30:00",
      "subtotal": "23.76",
      "iva": "3.09",
      "total": "26.85",
      "estado": "CONFIRMADA",
      "usuario_id": 45,
      "id": 29
    },
    {
      "sucursal_id": 5,
      "turno_id": 30,
      "cliente_id": 1,
      "tipo_documento_id": 3,
      "correlativo_id": 19,
      "numero_documento": "CCF-S05-2026-000003",
      "fecha": "2026-11-18T18:45:00",
      "subtotal": "13.72",
      "iva": "1.78",
      "total": "15.50",
      "estado": "CONFIRMADA",
      "usuario_id": 46,
      "id": 30
    },
    {
      "sucursal_id": 1,
      "turno_id": 31,
      "cliente_id": 32,
      "tipo_documento_id": 1,
      "correlativo_id": 1,
      "numero_documento": "TK-S01-2026-000005",
      "fecha": "2026-11-19T11:30:00",
      "subtotal": "10.84",
      "iva": "1.41",
      "total": "12.25",
      "estado": "CONFIRMADA",
      "usuario_id": 5,
      "id": 31
    },
    {
      "sucursal_id": 1,
      "turno_id": 32,
      "cliente_id": 33,
      "tipo_documento_id": 1,
      "correlativo_id": 1,
      "numero_documento": "TK-S01-2026-000006",
      "fecha": "2026-11-19T18:45:00",
      "subtotal": "6.90",
      "iva": "0.90",
      "total": "7.80",
      "estado": "CONFIRMADA",
      "usuario_id": 6,
      "id": 32
    },
    {
      "sucursal_id": 2,
      "turno_id": 33,
      "cliente_id": 34,
      "tipo_documento_id": 2,
      "correlativo_id": 6,
      "numero_documento": "FCF-S02-2026-000003",
      "fecha": "2026-11-20T11:30:00",
      "subtotal": "7.17",
      "iva": "0.93",
      "total": "8.10",
      "estado": "CONFIRMADA",
      "usuario_id": 11,
      "id": 33
    },
    {
      "sucursal_id": 2,
      "turno_id": 34,
      "cliente_id": 35,
      "tipo_documento_id": 1,
      "correlativo_id": 5,
      "numero_documento": "TK-S02-2026-000005",
      "fecha": "2026-11-20T18:45:00",
      "subtotal": "3.67",
      "iva": "0.48",
      "total": "4.15",
      "estado": "CONFIRMADA",
      "usuario_id": 15,
      "id": 34
    },
    {
      "sucursal_id": 3,
      "turno_id": 35,
      "cliente_id": 6,
      "tipo_documento_id": 3,
      "correlativo_id": 11,
      "numero_documento": "CCF-S03-2026-000004",
      "fecha": "2026-11-21T11:30:00",
      "subtotal": "6.59",
      "iva": "0.86",
      "total": "7.45",
      "estado": "CONFIRMADA",
      "usuario_id": 26,
      "id": 35
    },
    {
      "sucursal_id": 3,
      "turno_id": 36,
      "cliente_id": 37,
      "tipo_documento_id": 2,
      "correlativo_id": 10,
      "numero_documento": "FCF-S03-2026-000002",
      "fecha": "2026-11-21T18:45:00",
      "subtotal": "8.81",
      "iva": "1.14",
      "total": "9.95",
      "estado": "ANULADA",
      "usuario_id": 21,
      "id": 36
    },
    {
      "sucursal_id": 4,
      "turno_id": 37,
      "cliente_id": 38,
      "tipo_documento_id": 1,
      "correlativo_id": 13,
      "numero_documento": "TK-S04-2026-000005",
      "fecha": "2026-11-22T11:30:00",
      "subtotal": "19.87",
      "iva": "2.58",
      "total": "22.45",
      "estado": "CONFIRMADA",
      "usuario_id": 35,
      "id": 37
    },
    {
      "sucursal_id": 4,
      "turno_id": 38,
      "cliente_id": 39,
      "tipo_documento_id": 1,
      "correlativo_id": 13,
      "numero_documento": "TK-S04-2026-000006",
      "fecha": "2026-11-22T18:45:00",
      "subtotal": "14.96",
      "iva": "1.94",
      "total": "16.90",
      "estado": "CONFIRMADA",
      "usuario_id": 36,
      "id": 38
    },
    {
      "sucursal_id": 5,
      "turno_id": 39,
      "cliente_id": 40,
      "tipo_documento_id": 2,
      "correlativo_id": 18,
      "numero_documento": "FCF-S05-2026-000002",
      "fecha": "2026-11-23T11:30:00",
      "subtotal": "34.82",
      "iva": "4.53",
      "total": "39.35",
      "estado": "CONFIRMADA",
      "usuario_id": 50,
      "id": 39
    },
    {
      "sucursal_id": 5,
      "turno_id": 40,
      "cliente_id": 11,
      "tipo_documento_id": 3,
      "correlativo_id": 19,
      "numero_documento": "CCF-S05-2026-000004",
      "fecha": "2026-11-23T18:45:00",
      "subtotal": "45.13",
      "iva": "5.87",
      "total": "51.00",
      "estado": "CONFIRMADA",
      "usuario_id": 41,
      "id": 40
    },
    {
      "sucursal_id": 1,
      "turno_id": 41,
      "cliente_id": 42,
      "tipo_documento_id": 1,
      "correlativo_id": 1,
      "numero_documento": "TK-S01-2026-000007",
      "fecha": "2026-11-24T11:30:00",
      "subtotal": "34.07",
      "iva": "4.43",
      "total": "38.50",
      "estado": "CONFIRMADA",
      "usuario_id": 6,
      "id": 41
    },
    {
      "sucursal_id": 1,
      "turno_id": 42,
      "cliente_id": 43,
      "tipo_documento_id": 2,
      "correlativo_id": 2,
      "numero_documento": "FCF-S01-2026-000003",
      "fecha": "2026-11-24T18:45:00",
      "subtotal": "30.97",
      "iva": "4.03",
      "total": "35.00",
      "estado": "CONFIRMADA",
      "usuario_id": 1,
      "id": 42
    },
    {
      "sucursal_id": 2,
      "turno_id": 43,
      "cliente_id": 44,
      "tipo_documento_id": 1,
      "correlativo_id": 5,
      "numero_documento": "TK-S02-2026-000006",
      "fecha": "2026-11-25T11:30:00",
      "subtotal": "36.59",
      "iva": "4.76",
      "total": "41.35",
      "estado": "CONFIRMADA",
      "usuario_id": 15,
      "id": 43
    },
    {
      "sucursal_id": 2,
      "turno_id": 44,
      "cliente_id": 45,
      "tipo_documento_id": 1,
      "correlativo_id": 5,
      "numero_documento": "TK-S02-2026-000007",
      "fecha": "2026-11-25T18:45:00",
      "subtotal": "31.73",
      "iva": "4.12",
      "total": "35.85",
      "estado": "ANULADA",
      "usuario_id": 16,
      "id": 44
    },
    {
      "sucursal_id": 3,
      "turno_id": 45,
      "cliente_id": 1,
      "tipo_documento_id": 3,
      "correlativo_id": 11,
      "numero_documento": "CCF-S03-2026-000005",
      "fecha": "2026-11-26T11:30:00",
      "subtotal": "20.58",
      "iva": "2.67",
      "total": "23.25",
      "estado": "CONFIRMADA",
      "usuario_id": 21,
      "id": 45
    },
    {
      "sucursal_id": 1,
      "turno_id": 46,
      "cliente_id": 47,
      "tipo_documento_id": 1,
      "correlativo_id": 1,
      "numero_documento": "TK-S01-2026-000008",
      "fecha": "2026-11-27T18:45:00",
      "subtotal": "28.32",
      "iva": "3.68",
      "total": "32.00",
      "estado": "CONFIRMADA",
      "usuario_id": 5,
      "id": 46
    },
    {
      "sucursal_id": 2,
      "turno_id": 47,
      "cliente_id": 48,
      "tipo_documento_id": 1,
      "correlativo_id": 5,
      "numero_documento": "TK-S02-2026-000008",
      "fecha": "2026-11-27T11:30:00",
      "subtotal": "15.71",
      "iva": "2.04",
      "total": "17.75",
      "estado": "CONFIRMADA",
      "usuario_id": 16,
      "id": 47
    },
    {
      "sucursal_id": 3,
      "turno_id": 48,
      "cliente_id": 49,
      "tipo_documento_id": 2,
      "correlativo_id": 10,
      "numero_documento": "FCF-S03-2026-000003",
      "fecha": "2026-11-27T18:45:00",
      "subtotal": "7.30",
      "iva": "0.95",
      "total": "8.25",
      "estado": "CONFIRMADA",
      "usuario_id": 21,
      "id": 48
    },
    {
      "sucursal_id": 4,
      "turno_id": 49,
      "cliente_id": 50,
      "tipo_documento_id": 1,
      "correlativo_id": 13,
      "numero_documento": "TK-S04-2026-000007",
      "fecha": "2026-11-27T11:30:00",
      "subtotal": "7.08",
      "iva": "0.92",
      "total": "8.00",
      "estado": "CONFIRMADA",
      "usuario_id": 35,
      "id": 49
    },
    {
      "sucursal_id": 5,
      "turno_id": 50,
      "cliente_id": 6,
      "tipo_documento_id": 3,
      "correlativo_id": 19,
      "numero_documento": "CCF-S05-2026-000005",
      "fecha": "2026-11-27T18:45:00",
      "subtotal": "4.38",
      "iva": "0.57",
      "total": "4.95",
      "estado": "CONFIRMADA",
      "usuario_id": 46,
      "id": 50
    }
  ],
  "venta_detalle": [
    {
      "venta_id": 1,
      "producto_id": 4,
      "cantidad": 2,
      "precio_unitario": 1.15,
      "subtotal": 2.3,
      "id": 1
    },
    {
      "venta_id": 1,
      "producto_id": 5,
      "cantidad": 1,
      "precio_unitario": 1.15,
      "subtotal": 1.15,
      "id": 2
    },
    {
      "venta_id": 1,
      "producto_id": 52,
      "cantidad": 1,
      "precio_unitario": 1.5,
      "subtotal": 1.5,
      "id": 3
    },
    {
      "venta_id": 2,
      "producto_id": 7,
      "cantidad": 2,
      "precio_unitario": 2.25,
      "subtotal": 4.5,
      "id": 4
    },
    {
      "venta_id": 2,
      "producto_id": 8,
      "cantidad": 1,
      "precio_unitario": 1.25,
      "subtotal": 1.25,
      "id": 5
    },
    {
      "venta_id": 2,
      "producto_id": 53,
      "cantidad": 1,
      "precio_unitario": 1.35,
      "subtotal": 1.35,
      "id": 6
    },
    {
      "venta_id": 3,
      "producto_id": 10,
      "cantidad": 2,
      "precio_unitario": 4.25,
      "subtotal": 8.5,
      "id": 7
    },
    {
      "venta_id": 3,
      "producto_id": 11,
      "cantidad": 1,
      "precio_unitario": 5.95,
      "subtotal": 5.95,
      "id": 8
    },
    {
      "venta_id": 3,
      "producto_id": 54,
      "cantidad": 1,
      "precio_unitario": 1.5,
      "subtotal": 1.5,
      "id": 9
    },
    {
      "venta_id": 4,
      "producto_id": 13,
      "cantidad": 2,
      "precio_unitario": 6.95,
      "subtotal": 13.9,
      "id": 10
    },
    {
      "venta_id": 4,
      "producto_id": 14,
      "cantidad": 1,
      "precio_unitario": 3.75,
      "subtotal": 3.75,
      "id": 11
    },
    {
      "venta_id": 4,
      "producto_id": 55,
      "cantidad": 1,
      "precio_unitario": 1,
      "subtotal": 1,
      "id": 12
    },
    {
      "venta_id": 5,
      "producto_id": 16,
      "cantidad": 2,
      "precio_unitario": 5.25,
      "subtotal": 10.5,
      "id": 13
    },
    {
      "venta_id": 5,
      "producto_id": 17,
      "cantidad": 1,
      "precio_unitario": 12.95,
      "subtotal": 12.95,
      "id": 14
    },
    {
      "venta_id": 5,
      "producto_id": 56,
      "cantidad": 1,
      "precio_unitario": 2.5,
      "subtotal": 2.5,
      "id": 15
    },
    {
      "venta_id": 6,
      "producto_id": 19,
      "cantidad": 2,
      "precio_unitario": 8.75,
      "subtotal": 17.5,
      "id": 16
    },
    {
      "venta_id": 6,
      "producto_id": 20,
      "cantidad": 1,
      "precio_unitario": 9.25,
      "subtotal": 9.25,
      "id": 17
    },
    {
      "venta_id": 6,
      "producto_id": 57,
      "cantidad": 1,
      "precio_unitario": 3,
      "subtotal": 3,
      "id": 18
    },
    {
      "venta_id": 7,
      "producto_id": 22,
      "cantidad": 2,
      "precio_unitario": 5.5,
      "subtotal": 11,
      "id": 19
    },
    {
      "venta_id": 7,
      "producto_id": 23,
      "cantidad": 1,
      "precio_unitario": 9.5,
      "subtotal": 9.5,
      "id": 20
    },
    {
      "venta_id": 7,
      "producto_id": 58,
      "cantidad": 1,
      "precio_unitario": 2.5,
      "subtotal": 2.5,
      "id": 21
    },
    {
      "venta_id": 8,
      "producto_id": 25,
      "cantidad": 2,
      "precio_unitario": 13.5,
      "subtotal": 27,
      "id": 22
    },
    {
      "venta_id": 8,
      "producto_id": 26,
      "cantidad": 1,
      "precio_unitario": 14.25,
      "subtotal": 14.25,
      "id": 23
    },
    {
      "venta_id": 8,
      "producto_id": 59,
      "cantidad": 1,
      "precio_unitario": 1.75,
      "subtotal": 1.75,
      "id": 24
    },
    {
      "venta_id": 9,
      "producto_id": 28,
      "cantidad": 2,
      "precio_unitario": 9.75,
      "subtotal": 19.5,
      "id": 25
    },
    {
      "venta_id": 9,
      "producto_id": 29,
      "cantidad": 1,
      "precio_unitario": 10.5,
      "subtotal": 10.5,
      "id": 26
    },
    {
      "venta_id": 9,
      "producto_id": 60,
      "cantidad": 1,
      "precio_unitario": 1.6,
      "subtotal": 1.6,
      "id": 27
    },
    {
      "venta_id": 10,
      "producto_id": 31,
      "cantidad": 2,
      "precio_unitario": 7.95,
      "subtotal": 15.9,
      "id": 28
    },
    {
      "venta_id": 10,
      "producto_id": 32,
      "cantidad": 1,
      "precio_unitario": 9.95,
      "subtotal": 9.95,
      "id": 29
    },
    {
      "venta_id": 10,
      "producto_id": 51,
      "cantidad": 1,
      "precio_unitario": 1.5,
      "subtotal": 1.5,
      "id": 30
    },
    {
      "venta_id": 11,
      "producto_id": 34,
      "cantidad": 2,
      "precio_unitario": 6.95,
      "subtotal": 13.9,
      "id": 31
    },
    {
      "venta_id": 11,
      "producto_id": 35,
      "cantidad": 1,
      "precio_unitario": 6.5,
      "subtotal": 6.5,
      "id": 32
    },
    {
      "venta_id": 11,
      "producto_id": 52,
      "cantidad": 1,
      "precio_unitario": 1.5,
      "subtotal": 1.5,
      "id": 33
    },
    {
      "venta_id": 12,
      "producto_id": 37,
      "cantidad": 2,
      "precio_unitario": 7.25,
      "subtotal": 14.5,
      "id": 34
    },
    {
      "venta_id": 12,
      "producto_id": 38,
      "cantidad": 1,
      "precio_unitario": 7.5,
      "subtotal": 7.5,
      "id": 35
    },
    {
      "venta_id": 12,
      "producto_id": 53,
      "cantidad": 1,
      "precio_unitario": 1.35,
      "subtotal": 1.35,
      "id": 36
    },
    {
      "venta_id": 13,
      "producto_id": 40,
      "cantidad": 2,
      "precio_unitario": 8.5,
      "subtotal": 17,
      "id": 37
    },
    {
      "venta_id": 13,
      "producto_id": 41,
      "cantidad": 1,
      "precio_unitario": 4.75,
      "subtotal": 4.75,
      "id": 38
    },
    {
      "venta_id": 13,
      "producto_id": 54,
      "cantidad": 1,
      "precio_unitario": 1.5,
      "subtotal": 1.5,
      "id": 39
    },
    {
      "venta_id": 14,
      "producto_id": 43,
      "cantidad": 2,
      "precio_unitario": 6.25,
      "subtotal": 12.5,
      "id": 40
    },
    {
      "venta_id": 14,
      "producto_id": 44,
      "cantidad": 1,
      "precio_unitario": 4.25,
      "subtotal": 4.25,
      "id": 41
    },
    {
      "venta_id": 14,
      "producto_id": 55,
      "cantidad": 1,
      "precio_unitario": 1,
      "subtotal": 1,
      "id": 42
    },
    {
      "venta_id": 15,
      "producto_id": 46,
      "cantidad": 2,
      "precio_unitario": 2,
      "subtotal": 4,
      "id": 43
    },
    {
      "venta_id": 15,
      "producto_id": 47,
      "cantidad": 1,
      "precio_unitario": 2.25,
      "subtotal": 2.25,
      "id": 44
    },
    {
      "venta_id": 15,
      "producto_id": 56,
      "cantidad": 1,
      "precio_unitario": 2.5,
      "subtotal": 2.5,
      "id": 45
    },
    {
      "venta_id": 16,
      "producto_id": 49,
      "cantidad": 2,
      "precio_unitario": 2.5,
      "subtotal": 5,
      "id": 46
    },
    {
      "venta_id": 16,
      "producto_id": 50,
      "cantidad": 1,
      "precio_unitario": 2.75,
      "subtotal": 2.75,
      "id": 47
    },
    {
      "venta_id": 16,
      "producto_id": 57,
      "cantidad": 1,
      "precio_unitario": 3,
      "subtotal": 3,
      "id": 48
    },
    {
      "venta_id": 17,
      "producto_id": 2,
      "cantidad": 2,
      "precio_unitario": 1.25,
      "subtotal": 2.5,
      "id": 49
    },
    {
      "venta_id": 17,
      "producto_id": 3,
      "cantidad": 1,
      "precio_unitario": 1,
      "subtotal": 1,
      "id": 50
    },
    {
      "venta_id": 17,
      "producto_id": 58,
      "cantidad": 1,
      "precio_unitario": 2.5,
      "subtotal": 2.5,
      "id": 51
    },
    {
      "venta_id": 18,
      "producto_id": 5,
      "cantidad": 2,
      "precio_unitario": 1.15,
      "subtotal": 2.3,
      "id": 52
    },
    {
      "venta_id": 18,
      "producto_id": 6,
      "cantidad": 1,
      "precio_unitario": 1.35,
      "subtotal": 1.35,
      "id": 53
    },
    {
      "venta_id": 18,
      "producto_id": 59,
      "cantidad": 1,
      "precio_unitario": 1.75,
      "subtotal": 1.75,
      "id": 54
    },
    {
      "venta_id": 19,
      "producto_id": 8,
      "cantidad": 2,
      "precio_unitario": 1.25,
      "subtotal": 2.5,
      "id": 55
    },
    {
      "venta_id": 19,
      "producto_id": 9,
      "cantidad": 1,
      "precio_unitario": 1.35,
      "subtotal": 1.35,
      "id": 56
    },
    {
      "venta_id": 19,
      "producto_id": 60,
      "cantidad": 1,
      "precio_unitario": 1.6,
      "subtotal": 1.6,
      "id": 57
    },
    {
      "venta_id": 20,
      "producto_id": 11,
      "cantidad": 2,
      "precio_unitario": 5.95,
      "subtotal": 11.9,
      "id": 58
    },
    {
      "venta_id": 20,
      "producto_id": 12,
      "cantidad": 1,
      "precio_unitario": 6.5,
      "subtotal": 6.5,
      "id": 59
    },
    {
      "venta_id": 20,
      "producto_id": 51,
      "cantidad": 1,
      "precio_unitario": 1.5,
      "subtotal": 1.5,
      "id": 60
    },
    {
      "venta_id": 21,
      "producto_id": 14,
      "cantidad": 2,
      "precio_unitario": 3.75,
      "subtotal": 7.5,
      "id": 61
    },
    {
      "venta_id": 21,
      "producto_id": 15,
      "cantidad": 1,
      "precio_unitario": 4.95,
      "subtotal": 4.95,
      "id": 62
    },
    {
      "venta_id": 21,
      "producto_id": 52,
      "cantidad": 1,
      "precio_unitario": 1.5,
      "subtotal": 1.5,
      "id": 63
    },
    {
      "venta_id": 22,
      "producto_id": 17,
      "cantidad": 2,
      "precio_unitario": 12.95,
      "subtotal": 25.9,
      "id": 64
    },
    {
      "venta_id": 22,
      "producto_id": 18,
      "cantidad": 1,
      "precio_unitario": 14.5,
      "subtotal": 14.5,
      "id": 65
    },
    {
      "venta_id": 22,
      "producto_id": 53,
      "cantidad": 1,
      "precio_unitario": 1.35,
      "subtotal": 1.35,
      "id": 66
    },
    {
      "venta_id": 23,
      "producto_id": 20,
      "cantidad": 2,
      "precio_unitario": 9.25,
      "subtotal": 18.5,
      "id": 67
    },
    {
      "venta_id": 23,
      "producto_id": 21,
      "cantidad": 1,
      "precio_unitario": 22,
      "subtotal": 22,
      "id": 68
    },
    {
      "venta_id": 23,
      "producto_id": 54,
      "cantidad": 1,
      "precio_unitario": 1.5,
      "subtotal": 1.5,
      "id": 69
    },
    {
      "venta_id": 24,
      "producto_id": 23,
      "cantidad": 2,
      "precio_unitario": 9.5,
      "subtotal": 19,
      "id": 70
    },
    {
      "venta_id": 24,
      "producto_id": 24,
      "cantidad": 1,
      "precio_unitario": 11.75,
      "subtotal": 11.75,
      "id": 71
    },
    {
      "venta_id": 24,
      "producto_id": 55,
      "cantidad": 1,
      "precio_unitario": 1,
      "subtotal": 1,
      "id": 72
    },
    {
      "venta_id": 25,
      "producto_id": 26,
      "cantidad": 2,
      "precio_unitario": 14.25,
      "subtotal": 28.5,
      "id": 73
    },
    {
      "venta_id": 25,
      "producto_id": 27,
      "cantidad": 1,
      "precio_unitario": 11.95,
      "subtotal": 11.95,
      "id": 74
    },
    {
      "venta_id": 25,
      "producto_id": 56,
      "cantidad": 1,
      "precio_unitario": 2.5,
      "subtotal": 2.5,
      "id": 75
    },
    {
      "venta_id": 26,
      "producto_id": 29,
      "cantidad": 2,
      "precio_unitario": 10.5,
      "subtotal": 21,
      "id": 76
    },
    {
      "venta_id": 26,
      "producto_id": 30,
      "cantidad": 1,
      "precio_unitario": 15.95,
      "subtotal": 15.95,
      "id": 77
    },
    {
      "venta_id": 26,
      "producto_id": 57,
      "cantidad": 1,
      "precio_unitario": 3,
      "subtotal": 3,
      "id": 78
    },
    {
      "venta_id": 27,
      "producto_id": 32,
      "cantidad": 2,
      "precio_unitario": 9.95,
      "subtotal": 19.9,
      "id": 79
    },
    {
      "venta_id": 27,
      "producto_id": 33,
      "cantidad": 1,
      "precio_unitario": 13.95,
      "subtotal": 13.95,
      "id": 80
    },
    {
      "venta_id": 27,
      "producto_id": 58,
      "cantidad": 1,
      "precio_unitario": 2.5,
      "subtotal": 2.5,
      "id": 81
    },
    {
      "venta_id": 28,
      "producto_id": 35,
      "cantidad": 2,
      "precio_unitario": 6.5,
      "subtotal": 13,
      "id": 82
    },
    {
      "venta_id": 28,
      "producto_id": 36,
      "cantidad": 1,
      "precio_unitario": 6.75,
      "subtotal": 6.75,
      "id": 83
    },
    {
      "venta_id": 28,
      "producto_id": 59,
      "cantidad": 1,
      "precio_unitario": 1.75,
      "subtotal": 1.75,
      "id": 84
    },
    {
      "venta_id": 29,
      "producto_id": 38,
      "cantidad": 2,
      "precio_unitario": 7.5,
      "subtotal": 15,
      "id": 85
    },
    {
      "venta_id": 29,
      "producto_id": 39,
      "cantidad": 1,
      "precio_unitario": 10.25,
      "subtotal": 10.25,
      "id": 86
    },
    {
      "venta_id": 29,
      "producto_id": 60,
      "cantidad": 1,
      "precio_unitario": 1.6,
      "subtotal": 1.6,
      "id": 87
    },
    {
      "venta_id": 30,
      "producto_id": 41,
      "cantidad": 2,
      "precio_unitario": 4.75,
      "subtotal": 9.5,
      "id": 88
    },
    {
      "venta_id": 30,
      "producto_id": 42,
      "cantidad": 1,
      "precio_unitario": 4.5,
      "subtotal": 4.5,
      "id": 89
    },
    {
      "venta_id": 30,
      "producto_id": 51,
      "cantidad": 1,
      "precio_unitario": 1.5,
      "subtotal": 1.5,
      "id": 90
    },
    {
      "venta_id": 31,
      "producto_id": 44,
      "cantidad": 2,
      "precio_unitario": 4.25,
      "subtotal": 8.5,
      "id": 91
    },
    {
      "venta_id": 31,
      "producto_id": 45,
      "cantidad": 1,
      "precio_unitario": 2.25,
      "subtotal": 2.25,
      "id": 92
    },
    {
      "venta_id": 31,
      "producto_id": 52,
      "cantidad": 1,
      "precio_unitario": 1.5,
      "subtotal": 1.5,
      "id": 93
    },
    {
      "venta_id": 32,
      "producto_id": 47,
      "cantidad": 2,
      "precio_unitario": 2.25,
      "subtotal": 4.5,
      "id": 94
    },
    {
      "venta_id": 32,
      "producto_id": 48,
      "cantidad": 1,
      "precio_unitario": 1.95,
      "subtotal": 1.95,
      "id": 95
    },
    {
      "venta_id": 32,
      "producto_id": 53,
      "cantidad": 1,
      "precio_unitario": 1.35,
      "subtotal": 1.35,
      "id": 96
    },
    {
      "venta_id": 33,
      "producto_id": 50,
      "cantidad": 2,
      "precio_unitario": 2.75,
      "subtotal": 5.5,
      "id": 97
    },
    {
      "venta_id": 33,
      "producto_id": 1,
      "cantidad": 1,
      "precio_unitario": 1.1,
      "subtotal": 1.1,
      "id": 98
    },
    {
      "venta_id": 33,
      "producto_id": 54,
      "cantidad": 1,
      "precio_unitario": 1.5,
      "subtotal": 1.5,
      "id": 99
    },
    {
      "venta_id": 34,
      "producto_id": 3,
      "cantidad": 2,
      "precio_unitario": 1,
      "subtotal": 2,
      "id": 100
    },
    {
      "venta_id": 34,
      "producto_id": 4,
      "cantidad": 1,
      "precio_unitario": 1.15,
      "subtotal": 1.15,
      "id": 101
    },
    {
      "venta_id": 34,
      "producto_id": 55,
      "cantidad": 1,
      "precio_unitario": 1,
      "subtotal": 1,
      "id": 102
    },
    {
      "venta_id": 35,
      "producto_id": 6,
      "cantidad": 2,
      "precio_unitario": 1.35,
      "subtotal": 2.7,
      "id": 103
    },
    {
      "venta_id": 35,
      "producto_id": 7,
      "cantidad": 1,
      "precio_unitario": 2.25,
      "subtotal": 2.25,
      "id": 104
    },
    {
      "venta_id": 35,
      "producto_id": 56,
      "cantidad": 1,
      "precio_unitario": 2.5,
      "subtotal": 2.5,
      "id": 105
    },
    {
      "venta_id": 36,
      "producto_id": 9,
      "cantidad": 2,
      "precio_unitario": 1.35,
      "subtotal": 2.7,
      "id": 106
    },
    {
      "venta_id": 36,
      "producto_id": 10,
      "cantidad": 1,
      "precio_unitario": 4.25,
      "subtotal": 4.25,
      "id": 107
    },
    {
      "venta_id": 36,
      "producto_id": 57,
      "cantidad": 1,
      "precio_unitario": 3,
      "subtotal": 3,
      "id": 108
    },
    {
      "venta_id": 37,
      "producto_id": 12,
      "cantidad": 2,
      "precio_unitario": 6.5,
      "subtotal": 13,
      "id": 109
    },
    {
      "venta_id": 37,
      "producto_id": 13,
      "cantidad": 1,
      "precio_unitario": 6.95,
      "subtotal": 6.95,
      "id": 110
    },
    {
      "venta_id": 37,
      "producto_id": 58,
      "cantidad": 1,
      "precio_unitario": 2.5,
      "subtotal": 2.5,
      "id": 111
    },
    {
      "venta_id": 38,
      "producto_id": 15,
      "cantidad": 2,
      "precio_unitario": 4.95,
      "subtotal": 9.9,
      "id": 112
    },
    {
      "venta_id": 38,
      "producto_id": 16,
      "cantidad": 1,
      "precio_unitario": 5.25,
      "subtotal": 5.25,
      "id": 113
    },
    {
      "venta_id": 38,
      "producto_id": 59,
      "cantidad": 1,
      "precio_unitario": 1.75,
      "subtotal": 1.75,
      "id": 114
    },
    {
      "venta_id": 39,
      "producto_id": 18,
      "cantidad": 2,
      "precio_unitario": 14.5,
      "subtotal": 29,
      "id": 115
    },
    {
      "venta_id": 39,
      "producto_id": 19,
      "cantidad": 1,
      "precio_unitario": 8.75,
      "subtotal": 8.75,
      "id": 116
    },
    {
      "venta_id": 39,
      "producto_id": 60,
      "cantidad": 1,
      "precio_unitario": 1.6,
      "subtotal": 1.6,
      "id": 117
    },
    {
      "venta_id": 40,
      "producto_id": 21,
      "cantidad": 2,
      "precio_unitario": 22,
      "subtotal": 44,
      "id": 118
    },
    {
      "venta_id": 40,
      "producto_id": 22,
      "cantidad": 1,
      "precio_unitario": 5.5,
      "subtotal": 5.5,
      "id": 119
    },
    {
      "venta_id": 40,
      "producto_id": 51,
      "cantidad": 1,
      "precio_unitario": 1.5,
      "subtotal": 1.5,
      "id": 120
    },
    {
      "venta_id": 41,
      "producto_id": 24,
      "cantidad": 2,
      "precio_unitario": 11.75,
      "subtotal": 23.5,
      "id": 121
    },
    {
      "venta_id": 41,
      "producto_id": 25,
      "cantidad": 1,
      "precio_unitario": 13.5,
      "subtotal": 13.5,
      "id": 122
    },
    {
      "venta_id": 41,
      "producto_id": 52,
      "cantidad": 1,
      "precio_unitario": 1.5,
      "subtotal": 1.5,
      "id": 123
    },
    {
      "venta_id": 42,
      "producto_id": 27,
      "cantidad": 2,
      "precio_unitario": 11.95,
      "subtotal": 23.9,
      "id": 124
    },
    {
      "venta_id": 42,
      "producto_id": 28,
      "cantidad": 1,
      "precio_unitario": 9.75,
      "subtotal": 9.75,
      "id": 125
    },
    {
      "venta_id": 42,
      "producto_id": 53,
      "cantidad": 1,
      "precio_unitario": 1.35,
      "subtotal": 1.35,
      "id": 126
    },
    {
      "venta_id": 43,
      "producto_id": 30,
      "cantidad": 2,
      "precio_unitario": 15.95,
      "subtotal": 31.9,
      "id": 127
    },
    {
      "venta_id": 43,
      "producto_id": 31,
      "cantidad": 1,
      "precio_unitario": 7.95,
      "subtotal": 7.95,
      "id": 128
    },
    {
      "venta_id": 43,
      "producto_id": 54,
      "cantidad": 1,
      "precio_unitario": 1.5,
      "subtotal": 1.5,
      "id": 129
    },
    {
      "venta_id": 44,
      "producto_id": 33,
      "cantidad": 2,
      "precio_unitario": 13.95,
      "subtotal": 27.9,
      "id": 130
    },
    {
      "venta_id": 44,
      "producto_id": 34,
      "cantidad": 1,
      "precio_unitario": 6.95,
      "subtotal": 6.95,
      "id": 131
    },
    {
      "venta_id": 44,
      "producto_id": 55,
      "cantidad": 1,
      "precio_unitario": 1,
      "subtotal": 1,
      "id": 132
    },
    {
      "venta_id": 45,
      "producto_id": 36,
      "cantidad": 2,
      "precio_unitario": 6.75,
      "subtotal": 13.5,
      "id": 133
    },
    {
      "venta_id": 45,
      "producto_id": 37,
      "cantidad": 1,
      "precio_unitario": 7.25,
      "subtotal": 7.25,
      "id": 134
    },
    {
      "venta_id": 45,
      "producto_id": 56,
      "cantidad": 1,
      "precio_unitario": 2.5,
      "subtotal": 2.5,
      "id": 135
    },
    {
      "venta_id": 46,
      "producto_id": 39,
      "cantidad": 2,
      "precio_unitario": 10.25,
      "subtotal": 20.5,
      "id": 136
    },
    {
      "venta_id": 46,
      "producto_id": 40,
      "cantidad": 1,
      "precio_unitario": 8.5,
      "subtotal": 8.5,
      "id": 137
    },
    {
      "venta_id": 46,
      "producto_id": 57,
      "cantidad": 1,
      "precio_unitario": 3,
      "subtotal": 3,
      "id": 138
    },
    {
      "venta_id": 47,
      "producto_id": 42,
      "cantidad": 2,
      "precio_unitario": 4.5,
      "subtotal": 9,
      "id": 139
    },
    {
      "venta_id": 47,
      "producto_id": 43,
      "cantidad": 1,
      "precio_unitario": 6.25,
      "subtotal": 6.25,
      "id": 140
    },
    {
      "venta_id": 47,
      "producto_id": 58,
      "cantidad": 1,
      "precio_unitario": 2.5,
      "subtotal": 2.5,
      "id": 141
    },
    {
      "venta_id": 48,
      "producto_id": 45,
      "cantidad": 2,
      "precio_unitario": 2.25,
      "subtotal": 4.5,
      "id": 142
    },
    {
      "venta_id": 48,
      "producto_id": 46,
      "cantidad": 1,
      "precio_unitario": 2,
      "subtotal": 2,
      "id": 143
    },
    {
      "venta_id": 48,
      "producto_id": 59,
      "cantidad": 1,
      "precio_unitario": 1.75,
      "subtotal": 1.75,
      "id": 144
    },
    {
      "venta_id": 49,
      "producto_id": 48,
      "cantidad": 2,
      "precio_unitario": 1.95,
      "subtotal": 3.9,
      "id": 145
    },
    {
      "venta_id": 49,
      "producto_id": 49,
      "cantidad": 1,
      "precio_unitario": 2.5,
      "subtotal": 2.5,
      "id": 146
    },
    {
      "venta_id": 49,
      "producto_id": 60,
      "cantidad": 1,
      "precio_unitario": 1.6,
      "subtotal": 1.6,
      "id": 147
    },
    {
      "venta_id": 50,
      "producto_id": 1,
      "cantidad": 2,
      "precio_unitario": 1.1,
      "subtotal": 2.2,
      "id": 148
    },
    {
      "venta_id": 50,
      "producto_id": 2,
      "cantidad": 1,
      "precio_unitario": 1.25,
      "subtotal": 1.25,
      "id": 149
    },
    {
      "venta_id": 50,
      "producto_id": 51,
      "cantidad": 1,
      "precio_unitario": 1.5,
      "subtotal": 1.5,
      "id": 150
    }
  ],
  "venta_pagos": [
    {
      "venta_id": 1,
      "metodo_pago_id": 2,
      "monto": "4.95",
      "referencia": "REF-800023",
      "id": 1
    },
    {
      "venta_id": 2,
      "metodo_pago_id": 3,
      "monto": "7.10",
      "referencia": "REF-800046",
      "id": 2
    },
    {
      "venta_id": 3,
      "metodo_pago_id": 1,
      "monto": "6.38",
      "referencia": null,
      "id": 3
    },
    {
      "venta_id": 3,
      "metodo_pago_id": 3,
      "monto": "9.57",
      "referencia": "TRF-700051",
      "id": 4
    },
    {
      "venta_id": 4,
      "metodo_pago_id": 1,
      "monto": "18.65",
      "referencia": null,
      "id": 5
    },
    {
      "venta_id": 5,
      "metodo_pago_id": 2,
      "monto": "25.95",
      "referencia": "REF-800115",
      "id": 6
    },
    {
      "venta_id": 6,
      "metodo_pago_id": 1,
      "monto": "11.90",
      "referencia": null,
      "id": 7
    },
    {
      "venta_id": 6,
      "metodo_pago_id": 2,
      "monto": "17.85",
      "referencia": "POS-700102",
      "id": 8
    },
    {
      "venta_id": 7,
      "metodo_pago_id": 4,
      "monto": "23.00",
      "referencia": "REF-800161",
      "id": 9
    },
    {
      "venta_id": 8,
      "metodo_pago_id": 1,
      "monto": "43.00",
      "referencia": null,
      "id": 10
    },
    {
      "venta_id": 9,
      "metodo_pago_id": 1,
      "monto": "12.64",
      "referencia": null,
      "id": 11
    },
    {
      "venta_id": 9,
      "metodo_pago_id": 3,
      "monto": "18.96",
      "referencia": "TRF-700153",
      "id": 12
    },
    {
      "venta_id": 10,
      "metodo_pago_id": 3,
      "monto": "27.35",
      "referencia": "REF-800230",
      "id": 13
    },
    {
      "venta_id": 11,
      "metodo_pago_id": 4,
      "monto": "21.90",
      "referencia": "REF-800253",
      "id": 14
    },
    {
      "venta_id": 13,
      "metodo_pago_id": 2,
      "monto": "23.25",
      "referencia": "REF-800299",
      "id": 15
    },
    {
      "venta_id": 14,
      "metodo_pago_id": 3,
      "monto": "17.75",
      "referencia": "REF-800322",
      "id": 16
    },
    {
      "venta_id": 15,
      "metodo_pago_id": 1,
      "monto": "3.50",
      "referencia": null,
      "id": 17
    },
    {
      "venta_id": 15,
      "metodo_pago_id": 3,
      "monto": "5.25",
      "referencia": "TRF-700255",
      "id": 18
    },
    {
      "venta_id": 16,
      "metodo_pago_id": 1,
      "monto": "10.75",
      "referencia": null,
      "id": 19
    },
    {
      "venta_id": 17,
      "metodo_pago_id": 2,
      "monto": "6.00",
      "referencia": "REF-800391",
      "id": 20
    },
    {
      "venta_id": 18,
      "metodo_pago_id": 1,
      "monto": "2.16",
      "referencia": null,
      "id": 21
    },
    {
      "venta_id": 18,
      "metodo_pago_id": 2,
      "monto": "3.24",
      "referencia": "POS-700306",
      "id": 22
    },
    {
      "venta_id": 19,
      "metodo_pago_id": 4,
      "monto": "5.45",
      "referencia": "REF-800437",
      "id": 23
    },
    {
      "venta_id": 20,
      "metodo_pago_id": 1,
      "monto": "19.90",
      "referencia": null,
      "id": 24
    },
    {
      "venta_id": 21,
      "metodo_pago_id": 1,
      "monto": "5.58",
      "referencia": null,
      "id": 25
    },
    {
      "venta_id": 21,
      "metodo_pago_id": 3,
      "monto": "8.37",
      "referencia": "TRF-700357",
      "id": 26
    },
    {
      "venta_id": 22,
      "metodo_pago_id": 3,
      "monto": "41.75",
      "referencia": "REF-800506",
      "id": 27
    },
    {
      "venta_id": 23,
      "metodo_pago_id": 4,
      "monto": "42.00",
      "referencia": "REF-800529",
      "id": 28
    },
    {
      "venta_id": 25,
      "metodo_pago_id": 2,
      "monto": "42.95",
      "referencia": "REF-800575",
      "id": 29
    },
    {
      "venta_id": 26,
      "metodo_pago_id": 3,
      "monto": "39.95",
      "referencia": "REF-800598",
      "id": 30
    },
    {
      "venta_id": 27,
      "metodo_pago_id": 1,
      "monto": "14.54",
      "referencia": null,
      "id": 31
    },
    {
      "venta_id": 27,
      "metodo_pago_id": 3,
      "monto": "21.81",
      "referencia": "TRF-700459",
      "id": 32
    },
    {
      "venta_id": 28,
      "metodo_pago_id": 1,
      "monto": "21.50",
      "referencia": null,
      "id": 33
    },
    {
      "venta_id": 29,
      "metodo_pago_id": 2,
      "monto": "26.85",
      "referencia": "REF-800667",
      "id": 34
    },
    {
      "venta_id": 30,
      "metodo_pago_id": 1,
      "monto": "6.20",
      "referencia": null,
      "id": 35
    },
    {
      "venta_id": 30,
      "metodo_pago_id": 2,
      "monto": "9.30",
      "referencia": "POS-700510",
      "id": 36
    },
    {
      "venta_id": 31,
      "metodo_pago_id": 4,
      "monto": "12.25",
      "referencia": "REF-800713",
      "id": 37
    },
    {
      "venta_id": 32,
      "metodo_pago_id": 1,
      "monto": "7.80",
      "referencia": null,
      "id": 38
    },
    {
      "venta_id": 33,
      "metodo_pago_id": 1,
      "monto": "3.24",
      "referencia": null,
      "id": 39
    },
    {
      "venta_id": 33,
      "metodo_pago_id": 3,
      "monto": "4.86",
      "referencia": "TRF-700561",
      "id": 40
    },
    {
      "venta_id": 34,
      "metodo_pago_id": 3,
      "monto": "4.15",
      "referencia": "REF-800782",
      "id": 41
    },
    {
      "venta_id": 35,
      "metodo_pago_id": 4,
      "monto": "7.45",
      "referencia": "REF-800805",
      "id": 42
    },
    {
      "venta_id": 37,
      "metodo_pago_id": 2,
      "monto": "22.45",
      "referencia": "REF-800851",
      "id": 43
    },
    {
      "venta_id": 38,
      "metodo_pago_id": 3,
      "monto": "16.90",
      "referencia": "REF-800874",
      "id": 44
    },
    {
      "venta_id": 39,
      "metodo_pago_id": 1,
      "monto": "15.74",
      "referencia": null,
      "id": 45
    },
    {
      "venta_id": 39,
      "metodo_pago_id": 3,
      "monto": "23.61",
      "referencia": "TRF-700663",
      "id": 46
    },
    {
      "venta_id": 40,
      "metodo_pago_id": 1,
      "monto": "51.00",
      "referencia": null,
      "id": 47
    },
    {
      "venta_id": 41,
      "metodo_pago_id": 2,
      "monto": "38.50",
      "referencia": "REF-800943",
      "id": 48
    },
    {
      "venta_id": 42,
      "metodo_pago_id": 1,
      "monto": "14.00",
      "referencia": null,
      "id": 49
    },
    {
      "venta_id": 42,
      "metodo_pago_id": 2,
      "monto": "21.00",
      "referencia": "POS-700714",
      "id": 50
    },
    {
      "venta_id": 43,
      "metodo_pago_id": 4,
      "monto": "41.35",
      "referencia": "REF-800989",
      "id": 51
    },
    {
      "venta_id": 45,
      "metodo_pago_id": 1,
      "monto": "9.30",
      "referencia": null,
      "id": 52
    },
    {
      "venta_id": 45,
      "metodo_pago_id": 3,
      "monto": "13.95",
      "referencia": "TRF-700765",
      "id": 53
    },
    {
      "venta_id": 46,
      "metodo_pago_id": 3,
      "monto": "32.00",
      "referencia": "REF-801058",
      "id": 54
    },
    {
      "venta_id": 47,
      "metodo_pago_id": 4,
      "monto": "17.75",
      "referencia": "REF-801081",
      "id": 55
    },
    {
      "venta_id": 48,
      "metodo_pago_id": 1,
      "monto": "3.30",
      "referencia": null,
      "id": 56
    },
    {
      "venta_id": 48,
      "metodo_pago_id": 2,
      "monto": "4.95",
      "referencia": "POS-700816",
      "id": 57
    },
    {
      "venta_id": 49,
      "metodo_pago_id": 2,
      "monto": "8.00",
      "referencia": "REF-801127",
      "id": 58
    },
    {
      "venta_id": 50,
      "metodo_pago_id": 3,
      "monto": "4.95",
      "referencia": "REF-801150",
      "id": 59
    }
  ],
  "movimientos_caja": [
    {
      "turno_id": 1,
      "tipo": "INGRESO",
      "monto": 25,
      "concepto": "Ingreso de fondo para sencillo de caja",
      "fecha": "2026-11-04T10:00:00",
      "id": 1
    },
    {
      "turno_id": 2,
      "tipo": "RETIRO",
      "monto": 15,
      "concepto": "Retiro parcial de efectivo a caja fuerte",
      "fecha": "2026-11-04T16:30:00",
      "id": 2
    },
    {
      "turno_id": 3,
      "tipo": "INGRESO",
      "monto": 25,
      "concepto": "Ingreso de fondo para sencillo de caja",
      "fecha": "2026-11-05T10:00:00",
      "id": 3
    },
    {
      "turno_id": 4,
      "tipo": "RETIRO",
      "monto": 15,
      "concepto": "Retiro parcial de efectivo a caja fuerte",
      "fecha": "2026-11-05T16:30:00",
      "id": 4
    },
    {
      "turno_id": 5,
      "tipo": "INGRESO",
      "monto": 25,
      "concepto": "Ingreso de fondo para sencillo de caja",
      "fecha": "2026-11-06T10:00:00",
      "id": 5
    },
    {
      "turno_id": 6,
      "tipo": "RETIRO",
      "monto": 15,
      "concepto": "Retiro parcial de efectivo a caja fuerte",
      "fecha": "2026-11-06T16:30:00",
      "id": 6
    },
    {
      "turno_id": 7,
      "tipo": "INGRESO",
      "monto": 25,
      "concepto": "Ingreso de fondo para sencillo de caja",
      "fecha": "2026-11-07T10:00:00",
      "id": 7
    },
    {
      "turno_id": 8,
      "tipo": "RETIRO",
      "monto": 15,
      "concepto": "Retiro parcial de efectivo a caja fuerte",
      "fecha": "2026-11-07T16:30:00",
      "id": 8
    },
    {
      "turno_id": 9,
      "tipo": "INGRESO",
      "monto": 25,
      "concepto": "Ingreso de fondo para sencillo de caja",
      "fecha": "2026-11-08T10:00:00",
      "id": 9
    },
    {
      "turno_id": 10,
      "tipo": "RETIRO",
      "monto": 15,
      "concepto": "Retiro parcial de efectivo a caja fuerte",
      "fecha": "2026-11-08T16:30:00",
      "id": 10
    },
    {
      "turno_id": 11,
      "tipo": "INGRESO",
      "monto": 25,
      "concepto": "Ingreso de fondo para sencillo de caja",
      "fecha": "2026-11-09T10:00:00",
      "id": 11
    },
    {
      "turno_id": 12,
      "tipo": "RETIRO",
      "monto": 15,
      "concepto": "Retiro parcial de efectivo a caja fuerte",
      "fecha": "2026-11-09T16:30:00",
      "id": 12
    },
    {
      "turno_id": 13,
      "tipo": "INGRESO",
      "monto": 25,
      "concepto": "Ingreso de fondo para sencillo de caja",
      "fecha": "2026-11-10T10:00:00",
      "id": 13
    },
    {
      "turno_id": 14,
      "tipo": "RETIRO",
      "monto": 15,
      "concepto": "Retiro parcial de efectivo a caja fuerte",
      "fecha": "2026-11-10T16:30:00",
      "id": 14
    },
    {
      "turno_id": 15,
      "tipo": "INGRESO",
      "monto": 25,
      "concepto": "Ingreso de fondo para sencillo de caja",
      "fecha": "2026-11-11T10:00:00",
      "id": 15
    },
    {
      "turno_id": 16,
      "tipo": "RETIRO",
      "monto": 15,
      "concepto": "Retiro parcial de efectivo a caja fuerte",
      "fecha": "2026-11-11T16:30:00",
      "id": 16
    },
    {
      "turno_id": 17,
      "tipo": "INGRESO",
      "monto": 25,
      "concepto": "Ingreso de fondo para sencillo de caja",
      "fecha": "2026-11-12T10:00:00",
      "id": 17
    },
    {
      "turno_id": 18,
      "tipo": "RETIRO",
      "monto": 15,
      "concepto": "Retiro parcial de efectivo a caja fuerte",
      "fecha": "2026-11-12T16:30:00",
      "id": 18
    },
    {
      "turno_id": 19,
      "tipo": "INGRESO",
      "monto": 25,
      "concepto": "Ingreso de fondo para sencillo de caja",
      "fecha": "2026-11-13T10:00:00",
      "id": 19
    },
    {
      "turno_id": 20,
      "tipo": "RETIRO",
      "monto": 15,
      "concepto": "Retiro parcial de efectivo a caja fuerte",
      "fecha": "2026-11-13T16:30:00",
      "id": 20
    },
    {
      "turno_id": 21,
      "tipo": "INGRESO",
      "monto": 25,
      "concepto": "Ingreso de fondo para sencillo de caja",
      "fecha": "2026-11-14T10:00:00",
      "id": 21
    },
    {
      "turno_id": 22,
      "tipo": "RETIRO",
      "monto": 15,
      "concepto": "Retiro parcial de efectivo a caja fuerte",
      "fecha": "2026-11-14T16:30:00",
      "id": 22
    },
    {
      "turno_id": 23,
      "tipo": "INGRESO",
      "monto": 25,
      "concepto": "Ingreso de fondo para sencillo de caja",
      "fecha": "2026-11-15T10:00:00",
      "id": 23
    },
    {
      "turno_id": 24,
      "tipo": "RETIRO",
      "monto": 15,
      "concepto": "Retiro parcial de efectivo a caja fuerte",
      "fecha": "2026-11-15T16:30:00",
      "id": 24
    },
    {
      "turno_id": 25,
      "tipo": "INGRESO",
      "monto": 25,
      "concepto": "Ingreso de fondo para sencillo de caja",
      "fecha": "2026-11-16T10:00:00",
      "id": 25
    },
    {
      "turno_id": 26,
      "tipo": "RETIRO",
      "monto": 15,
      "concepto": "Retiro parcial de efectivo a caja fuerte",
      "fecha": "2026-11-16T16:30:00",
      "id": 26
    },
    {
      "turno_id": 27,
      "tipo": "INGRESO",
      "monto": 25,
      "concepto": "Ingreso de fondo para sencillo de caja",
      "fecha": "2026-11-17T10:00:00",
      "id": 27
    },
    {
      "turno_id": 28,
      "tipo": "RETIRO",
      "monto": 15,
      "concepto": "Retiro parcial de efectivo a caja fuerte",
      "fecha": "2026-11-17T16:30:00",
      "id": 28
    },
    {
      "turno_id": 29,
      "tipo": "INGRESO",
      "monto": 25,
      "concepto": "Ingreso de fondo para sencillo de caja",
      "fecha": "2026-11-18T10:00:00",
      "id": 29
    },
    {
      "turno_id": 30,
      "tipo": "RETIRO",
      "monto": 15,
      "concepto": "Retiro parcial de efectivo a caja fuerte",
      "fecha": "2026-11-18T16:30:00",
      "id": 30
    },
    {
      "turno_id": 31,
      "tipo": "INGRESO",
      "monto": 25,
      "concepto": "Ingreso de fondo para sencillo de caja",
      "fecha": "2026-11-19T10:00:00",
      "id": 31
    },
    {
      "turno_id": 32,
      "tipo": "RETIRO",
      "monto": 15,
      "concepto": "Retiro parcial de efectivo a caja fuerte",
      "fecha": "2026-11-19T16:30:00",
      "id": 32
    },
    {
      "turno_id": 33,
      "tipo": "INGRESO",
      "monto": 25,
      "concepto": "Ingreso de fondo para sencillo de caja",
      "fecha": "2026-11-20T10:00:00",
      "id": 33
    },
    {
      "turno_id": 34,
      "tipo": "RETIRO",
      "monto": 15,
      "concepto": "Retiro parcial de efectivo a caja fuerte",
      "fecha": "2026-11-20T16:30:00",
      "id": 34
    },
    {
      "turno_id": 35,
      "tipo": "INGRESO",
      "monto": 25,
      "concepto": "Ingreso de fondo para sencillo de caja",
      "fecha": "2026-11-21T10:00:00",
      "id": 35
    },
    {
      "turno_id": 36,
      "tipo": "RETIRO",
      "monto": 15,
      "concepto": "Retiro parcial de efectivo a caja fuerte",
      "fecha": "2026-11-21T16:30:00",
      "id": 36
    },
    {
      "turno_id": 37,
      "tipo": "INGRESO",
      "monto": 25,
      "concepto": "Ingreso de fondo para sencillo de caja",
      "fecha": "2026-11-22T10:00:00",
      "id": 37
    },
    {
      "turno_id": 38,
      "tipo": "RETIRO",
      "monto": 15,
      "concepto": "Retiro parcial de efectivo a caja fuerte",
      "fecha": "2026-11-22T16:30:00",
      "id": 38
    },
    {
      "turno_id": 39,
      "tipo": "INGRESO",
      "monto": 25,
      "concepto": "Ingreso de fondo para sencillo de caja",
      "fecha": "2026-11-23T10:00:00",
      "id": 39
    },
    {
      "turno_id": 40,
      "tipo": "RETIRO",
      "monto": 15,
      "concepto": "Retiro parcial de efectivo a caja fuerte",
      "fecha": "2026-11-23T16:30:00",
      "id": 40
    },
    {
      "turno_id": 41,
      "tipo": "INGRESO",
      "monto": 25,
      "concepto": "Ingreso de fondo para sencillo de caja",
      "fecha": "2026-11-24T10:00:00",
      "id": 41
    },
    {
      "turno_id": 42,
      "tipo": "RETIRO",
      "monto": 15,
      "concepto": "Retiro parcial de efectivo a caja fuerte",
      "fecha": "2026-11-24T16:30:00",
      "id": 42
    },
    {
      "turno_id": 43,
      "tipo": "INGRESO",
      "monto": 25,
      "concepto": "Ingreso de fondo para sencillo de caja",
      "fecha": "2026-11-25T10:00:00",
      "id": 43
    },
    {
      "turno_id": 44,
      "tipo": "RETIRO",
      "monto": 15,
      "concepto": "Retiro parcial de efectivo a caja fuerte",
      "fecha": "2026-11-25T16:30:00",
      "id": 44
    },
    {
      "turno_id": 45,
      "tipo": "INGRESO",
      "monto": 25,
      "concepto": "Ingreso de fondo para sencillo de caja",
      "fecha": "2026-11-26T10:00:00",
      "id": 45
    },
    {
      "turno_id": 46,
      "tipo": "RETIRO",
      "monto": 15,
      "concepto": "Retiro parcial de efectivo a caja fuerte",
      "fecha": "2026-11-27T16:30:00",
      "id": 46
    },
    {
      "turno_id": 47,
      "tipo": "INGRESO",
      "monto": 25,
      "concepto": "Ingreso de fondo para sencillo de caja",
      "fecha": "2026-11-27T10:00:00",
      "id": 47
    },
    {
      "turno_id": 48,
      "tipo": "RETIRO",
      "monto": 15,
      "concepto": "Retiro parcial de efectivo a caja fuerte",
      "fecha": "2026-11-27T16:30:00",
      "id": 48
    },
    {
      "turno_id": 49,
      "tipo": "INGRESO",
      "monto": 25,
      "concepto": "Ingreso de fondo para sencillo de caja",
      "fecha": "2026-11-27T10:00:00",
      "id": 49
    },
    {
      "turno_id": 50,
      "tipo": "RETIRO",
      "monto": 15,
      "concepto": "Retiro parcial de efectivo a caja fuerte",
      "fecha": "2026-11-27T16:30:00",
      "id": 50
    }
  ],
  "cierre_caja_detalle": [
    {
      "turno_id": 1,
      "metodo_pago_id": 1,
      "monto_esperado": "125.00",
      "monto_contado": "125.00",
      "diferencia": "0.00",
      "id": 1
    },
    {
      "turno_id": 1,
      "metodo_pago_id": 2,
      "monto_esperado": "4.95",
      "monto_contado": "4.95",
      "diferencia": "0.00",
      "id": 2
    },
    {
      "turno_id": 2,
      "metodo_pago_id": 1,
      "monto_esperado": "135.00",
      "monto_contado": "135.00",
      "diferencia": "0.00",
      "id": 3
    },
    {
      "turno_id": 2,
      "metodo_pago_id": 3,
      "monto_esperado": "7.10",
      "monto_contado": "7.10",
      "diferencia": "0.00",
      "id": 4
    },
    {
      "turno_id": 3,
      "metodo_pago_id": 1,
      "monto_esperado": "131.38",
      "monto_contado": "131.38",
      "diferencia": "0.00",
      "id": 5
    },
    {
      "turno_id": 3,
      "metodo_pago_id": 3,
      "monto_esperado": "9.57",
      "monto_contado": "9.57",
      "diferencia": "0.00",
      "id": 6
    },
    {
      "turno_id": 4,
      "metodo_pago_id": 1,
      "monto_esperado": "153.65",
      "monto_contado": "153.65",
      "diferencia": "0.00",
      "id": 7
    },
    {
      "turno_id": 5,
      "metodo_pago_id": 1,
      "monto_esperado": "125.00",
      "monto_contado": "125.00",
      "diferencia": "0.00",
      "id": 8
    },
    {
      "turno_id": 5,
      "metodo_pago_id": 2,
      "monto_esperado": "25.95",
      "monto_contado": "25.95",
      "diferencia": "0.00",
      "id": 9
    },
    {
      "turno_id": 6,
      "metodo_pago_id": 1,
      "monto_esperado": "146.90",
      "monto_contado": "146.90",
      "diferencia": "0.00",
      "id": 10
    },
    {
      "turno_id": 6,
      "metodo_pago_id": 2,
      "monto_esperado": "17.85",
      "monto_contado": "17.85",
      "diferencia": "0.00",
      "id": 11
    },
    {
      "turno_id": 7,
      "metodo_pago_id": 1,
      "monto_esperado": "125.00",
      "monto_contado": "125.00",
      "diferencia": "0.00",
      "id": 12
    },
    {
      "turno_id": 7,
      "metodo_pago_id": 4,
      "monto_esperado": "23.00",
      "monto_contado": "23.00",
      "diferencia": "0.00",
      "id": 13
    },
    {
      "turno_id": 8,
      "metodo_pago_id": 1,
      "monto_esperado": "178.00",
      "monto_contado": "178.00",
      "diferencia": "0.00",
      "id": 14
    },
    {
      "turno_id": 9,
      "metodo_pago_id": 1,
      "monto_esperado": "137.64",
      "monto_contado": "137.14",
      "diferencia": "-0.50",
      "id": 15
    },
    {
      "turno_id": 9,
      "metodo_pago_id": 3,
      "monto_esperado": "18.96",
      "monto_contado": "18.96",
      "diferencia": "0.00",
      "id": 16
    },
    {
      "turno_id": 10,
      "metodo_pago_id": 1,
      "monto_esperado": "135.00",
      "monto_contado": "135.00",
      "diferencia": "0.00",
      "id": 17
    },
    {
      "turno_id": 10,
      "metodo_pago_id": 3,
      "monto_esperado": "27.35",
      "monto_contado": "27.35",
      "diferencia": "0.00",
      "id": 18
    },
    {
      "turno_id": 11,
      "metodo_pago_id": 1,
      "monto_esperado": "125.00",
      "monto_contado": "126.00",
      "diferencia": "1.00",
      "id": 19
    },
    {
      "turno_id": 11,
      "metodo_pago_id": 4,
      "monto_esperado": "21.90",
      "monto_contado": "21.90",
      "diferencia": "0.00",
      "id": 20
    },
    {
      "turno_id": 12,
      "metodo_pago_id": 1,
      "monto_esperado": "135.00",
      "monto_contado": "135.00",
      "diferencia": "0.00",
      "id": 21
    },
    {
      "turno_id": 13,
      "metodo_pago_id": 1,
      "monto_esperado": "125.00",
      "monto_contado": "125.00",
      "diferencia": "0.00",
      "id": 22
    },
    {
      "turno_id": 13,
      "metodo_pago_id": 2,
      "monto_esperado": "23.25",
      "monto_contado": "23.25",
      "diferencia": "0.00",
      "id": 23
    },
    {
      "turno_id": 14,
      "metodo_pago_id": 1,
      "monto_esperado": "135.00",
      "monto_contado": "135.00",
      "diferencia": "0.00",
      "id": 24
    },
    {
      "turno_id": 14,
      "metodo_pago_id": 3,
      "monto_esperado": "17.75",
      "monto_contado": "17.75",
      "diferencia": "0.00",
      "id": 25
    },
    {
      "turno_id": 15,
      "metodo_pago_id": 1,
      "monto_esperado": "128.50",
      "monto_contado": "128.50",
      "diferencia": "0.00",
      "id": 26
    },
    {
      "turno_id": 15,
      "metodo_pago_id": 3,
      "monto_esperado": "5.25",
      "monto_contado": "5.25",
      "diferencia": "0.00",
      "id": 27
    },
    {
      "turno_id": 16,
      "metodo_pago_id": 1,
      "monto_esperado": "145.75",
      "monto_contado": "145.75",
      "diferencia": "0.00",
      "id": 28
    },
    {
      "turno_id": 17,
      "metodo_pago_id": 1,
      "monto_esperado": "125.00",
      "monto_contado": "125.00",
      "diferencia": "0.00",
      "id": 29
    },
    {
      "turno_id": 17,
      "metodo_pago_id": 2,
      "monto_esperado": "6.00",
      "monto_contado": "6.00",
      "diferencia": "0.00",
      "id": 30
    },
    {
      "turno_id": 18,
      "metodo_pago_id": 1,
      "monto_esperado": "137.16",
      "monto_contado": "136.66",
      "diferencia": "-0.50",
      "id": 31
    },
    {
      "turno_id": 18,
      "metodo_pago_id": 2,
      "monto_esperado": "3.24",
      "monto_contado": "3.24",
      "diferencia": "0.00",
      "id": 32
    },
    {
      "turno_id": 19,
      "metodo_pago_id": 1,
      "monto_esperado": "125.00",
      "monto_contado": "125.00",
      "diferencia": "0.00",
      "id": 33
    },
    {
      "turno_id": 19,
      "metodo_pago_id": 4,
      "monto_esperado": "5.45",
      "monto_contado": "5.45",
      "diferencia": "0.00",
      "id": 34
    },
    {
      "turno_id": 20,
      "metodo_pago_id": 1,
      "monto_esperado": "154.90",
      "monto_contado": "154.90",
      "diferencia": "0.00",
      "id": 35
    },
    {
      "turno_id": 21,
      "metodo_pago_id": 1,
      "monto_esperado": "130.58",
      "monto_contado": "130.58",
      "diferencia": "0.00",
      "id": 36
    },
    {
      "turno_id": 21,
      "metodo_pago_id": 3,
      "monto_esperado": "8.37",
      "monto_contado": "8.37",
      "diferencia": "0.00",
      "id": 37
    },
    {
      "turno_id": 22,
      "metodo_pago_id": 1,
      "monto_esperado": "135.00",
      "monto_contado": "136.00",
      "diferencia": "1.00",
      "id": 38
    },
    {
      "turno_id": 22,
      "metodo_pago_id": 3,
      "monto_esperado": "41.75",
      "monto_contado": "41.75",
      "diferencia": "0.00",
      "id": 39
    },
    {
      "turno_id": 23,
      "metodo_pago_id": 1,
      "monto_esperado": "125.00",
      "monto_contado": "125.00",
      "diferencia": "0.00",
      "id": 40
    },
    {
      "turno_id": 23,
      "metodo_pago_id": 4,
      "monto_esperado": "42.00",
      "monto_contado": "42.00",
      "diferencia": "0.00",
      "id": 41
    },
    {
      "turno_id": 24,
      "metodo_pago_id": 1,
      "monto_esperado": "135.00",
      "monto_contado": "135.00",
      "diferencia": "0.00",
      "id": 42
    },
    {
      "turno_id": 25,
      "metodo_pago_id": 1,
      "monto_esperado": "125.00",
      "monto_contado": "125.00",
      "diferencia": "0.00",
      "id": 43
    },
    {
      "turno_id": 25,
      "metodo_pago_id": 2,
      "monto_esperado": "42.95",
      "monto_contado": "42.95",
      "diferencia": "0.00",
      "id": 44
    },
    {
      "turno_id": 26,
      "metodo_pago_id": 1,
      "monto_esperado": "135.00",
      "monto_contado": "135.00",
      "diferencia": "0.00",
      "id": 45
    },
    {
      "turno_id": 26,
      "metodo_pago_id": 3,
      "monto_esperado": "39.95",
      "monto_contado": "39.95",
      "diferencia": "0.00",
      "id": 46
    },
    {
      "turno_id": 27,
      "metodo_pago_id": 1,
      "monto_esperado": "139.54",
      "monto_contado": "139.04",
      "diferencia": "-0.50",
      "id": 47
    },
    {
      "turno_id": 27,
      "metodo_pago_id": 3,
      "monto_esperado": "21.81",
      "monto_contado": "21.81",
      "diferencia": "0.00",
      "id": 48
    },
    {
      "turno_id": 28,
      "metodo_pago_id": 1,
      "monto_esperado": "156.50",
      "monto_contado": "156.50",
      "diferencia": "0.00",
      "id": 49
    },
    {
      "turno_id": 29,
      "metodo_pago_id": 1,
      "monto_esperado": "125.00",
      "monto_contado": "125.00",
      "diferencia": "0.00",
      "id": 50
    },
    {
      "turno_id": 29,
      "metodo_pago_id": 2,
      "monto_esperado": "26.85",
      "monto_contado": "26.85",
      "diferencia": "0.00",
      "id": 51
    },
    {
      "turno_id": 30,
      "metodo_pago_id": 1,
      "monto_esperado": "141.20",
      "monto_contado": "141.20",
      "diferencia": "0.00",
      "id": 52
    },
    {
      "turno_id": 30,
      "metodo_pago_id": 2,
      "monto_esperado": "9.30",
      "monto_contado": "9.30",
      "diferencia": "0.00",
      "id": 53
    },
    {
      "turno_id": 31,
      "metodo_pago_id": 1,
      "monto_esperado": "125.00",
      "monto_contado": "125.00",
      "diferencia": "0.00",
      "id": 54
    },
    {
      "turno_id": 31,
      "metodo_pago_id": 4,
      "monto_esperado": "12.25",
      "monto_contado": "12.25",
      "diferencia": "0.00",
      "id": 55
    },
    {
      "turno_id": 32,
      "metodo_pago_id": 1,
      "monto_esperado": "142.80",
      "monto_contado": "142.80",
      "diferencia": "0.00",
      "id": 56
    },
    {
      "turno_id": 33,
      "metodo_pago_id": 1,
      "monto_esperado": "128.24",
      "monto_contado": "129.24",
      "diferencia": "1.00",
      "id": 57
    },
    {
      "turno_id": 33,
      "metodo_pago_id": 3,
      "monto_esperado": "4.86",
      "monto_contado": "4.86",
      "diferencia": "0.00",
      "id": 58
    },
    {
      "turno_id": 34,
      "metodo_pago_id": 1,
      "monto_esperado": "135.00",
      "monto_contado": "135.00",
      "diferencia": "0.00",
      "id": 59
    },
    {
      "turno_id": 34,
      "metodo_pago_id": 3,
      "monto_esperado": "4.15",
      "monto_contado": "4.15",
      "diferencia": "0.00",
      "id": 60
    },
    {
      "turno_id": 35,
      "metodo_pago_id": 1,
      "monto_esperado": "125.00",
      "monto_contado": "125.00",
      "diferencia": "0.00",
      "id": 61
    },
    {
      "turno_id": 35,
      "metodo_pago_id": 4,
      "monto_esperado": "7.45",
      "monto_contado": "7.45",
      "diferencia": "0.00",
      "id": 62
    },
    {
      "turno_id": 36,
      "metodo_pago_id": 1,
      "monto_esperado": "135.00",
      "monto_contado": "134.50",
      "diferencia": "-0.50",
      "id": 63
    },
    {
      "turno_id": 37,
      "metodo_pago_id": 1,
      "monto_esperado": "125.00",
      "monto_contado": "125.00",
      "diferencia": "0.00",
      "id": 64
    },
    {
      "turno_id": 37,
      "metodo_pago_id": 2,
      "monto_esperado": "22.45",
      "monto_contado": "22.45",
      "diferencia": "0.00",
      "id": 65
    },
    {
      "turno_id": 38,
      "metodo_pago_id": 1,
      "monto_esperado": "135.00",
      "monto_contado": "135.00",
      "diferencia": "0.00",
      "id": 66
    },
    {
      "turno_id": 38,
      "metodo_pago_id": 3,
      "monto_esperado": "16.90",
      "monto_contado": "16.90",
      "diferencia": "0.00",
      "id": 67
    },
    {
      "turno_id": 39,
      "metodo_pago_id": 1,
      "monto_esperado": "140.74",
      "monto_contado": "140.74",
      "diferencia": "0.00",
      "id": 68
    },
    {
      "turno_id": 39,
      "metodo_pago_id": 3,
      "monto_esperado": "23.61",
      "monto_contado": "23.61",
      "diferencia": "0.00",
      "id": 69
    },
    {
      "turno_id": 40,
      "metodo_pago_id": 1,
      "monto_esperado": "186.00",
      "monto_contado": "186.00",
      "diferencia": "0.00",
      "id": 70
    },
    {
      "turno_id": 41,
      "metodo_pago_id": 1,
      "monto_esperado": "125.00",
      "monto_contado": "125.00",
      "diferencia": "0.00",
      "id": 71
    },
    {
      "turno_id": 41,
      "metodo_pago_id": 2,
      "monto_esperado": "38.50",
      "monto_contado": "38.50",
      "diferencia": "0.00",
      "id": 72
    },
    {
      "turno_id": 42,
      "metodo_pago_id": 1,
      "monto_esperado": "149.00",
      "monto_contado": "149.00",
      "diferencia": "0.00",
      "id": 73
    },
    {
      "turno_id": 42,
      "metodo_pago_id": 2,
      "monto_esperado": "21.00",
      "monto_contado": "21.00",
      "diferencia": "0.00",
      "id": 74
    },
    {
      "turno_id": 43,
      "metodo_pago_id": 1,
      "monto_esperado": "125.00",
      "monto_contado": "125.00",
      "diferencia": "0.00",
      "id": 75
    },
    {
      "turno_id": 43,
      "metodo_pago_id": 4,
      "monto_esperado": "41.35",
      "monto_contado": "41.35",
      "diferencia": "0.00",
      "id": 76
    },
    {
      "turno_id": 44,
      "metodo_pago_id": 1,
      "monto_esperado": "135.00",
      "monto_contado": "136.00",
      "diferencia": "1.00",
      "id": 77
    },
    {
      "turno_id": 45,
      "metodo_pago_id": 1,
      "monto_esperado": "134.30",
      "monto_contado": "133.80",
      "diferencia": "-0.50",
      "id": 78
    },
    {
      "turno_id": 45,
      "metodo_pago_id": 3,
      "monto_esperado": "13.95",
      "monto_contado": "13.95",
      "diferencia": "0.00",
      "id": 79
    }
  ]
};

module.exports = {
  async up(queryInterface) { await insertarDatosDemo(queryInterface, datos); },
  async down(queryInterface) { await retirarDatosDemo(queryInterface, datos); }
};
