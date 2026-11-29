'use strict';

const { insertarDatosDemo, retirarDatosDemo } = require('../scripts/seed-data');

// Datos de demostracion: IDs explicitos, dinero decimal y dependencias estables.
const datos = {
  "movimientos_inventario": [
    {
      "sucursal_id": 1,
      "item_id": 1,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 4.85,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 1
    },
    {
      "sucursal_id": 1,
      "item_id": 2,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 2.45,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 2
    },
    {
      "sucursal_id": 1,
      "item_id": 3,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 3.2,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 3
    },
    {
      "sucursal_id": 1,
      "item_id": 4,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 2.9,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 4
    },
    {
      "sucursal_id": 1,
      "item_id": 5,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 3.4,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 5
    },
    {
      "sucursal_id": 1,
      "item_id": 6,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 3.6,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 6
    },
    {
      "sucursal_id": 1,
      "item_id": 7,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 6.5,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 7
    },
    {
      "sucursal_id": 1,
      "item_id": 8,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 5.2,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 8
    },
    {
      "sucursal_id": 1,
      "item_id": 9,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 6.8,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 9
    },
    {
      "sucursal_id": 1,
      "item_id": 10,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 4.9,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 10
    },
    {
      "sucursal_id": 1,
      "item_id": 11,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 4.1,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 11
    },
    {
      "sucursal_id": 1,
      "item_id": 12,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 2.75,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 12
    },
    {
      "sucursal_id": 1,
      "item_id": 13,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 3.9,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 13
    },
    {
      "sucursal_id": 1,
      "item_id": 14,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 3.5,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 14
    },
    {
      "sucursal_id": 1,
      "item_id": 15,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 2.6,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 15
    },
    {
      "sucursal_id": 1,
      "item_id": 16,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 4.2,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 16
    },
    {
      "sucursal_id": 1,
      "item_id": 17,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 3.8,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 17
    },
    {
      "sucursal_id": 1,
      "item_id": 18,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.75,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 18
    },
    {
      "sucursal_id": 1,
      "item_id": 19,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.85,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 19
    },
    {
      "sucursal_id": 1,
      "item_id": 20,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.9,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 20
    },
    {
      "sucursal_id": 1,
      "item_id": 21,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 3.5,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 21
    },
    {
      "sucursal_id": 1,
      "item_id": 22,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 1.25,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 22
    },
    {
      "sucursal_id": 1,
      "item_id": 23,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.65,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 23
    },
    {
      "sucursal_id": 1,
      "item_id": 24,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.25,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 24
    },
    {
      "sucursal_id": 1,
      "item_id": 25,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.75,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 25
    },
    {
      "sucursal_id": 1,
      "item_id": 26,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 1.8,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 26
    },
    {
      "sucursal_id": 1,
      "item_id": 27,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.8,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 27
    },
    {
      "sucursal_id": 1,
      "item_id": 28,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.45,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 28
    },
    {
      "sucursal_id": 1,
      "item_id": 29,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.68,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 29
    },
    {
      "sucursal_id": 1,
      "item_id": 30,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.82,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 30
    },
    {
      "sucursal_id": 1,
      "item_id": 31,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 1.15,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 31
    },
    {
      "sucursal_id": 1,
      "item_id": 32,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.72,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 32
    },
    {
      "sucursal_id": 1,
      "item_id": 33,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.6,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 33
    },
    {
      "sucursal_id": 1,
      "item_id": 34,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 2.35,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 34
    },
    {
      "sucursal_id": 1,
      "item_id": 35,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.3,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 35
    },
    {
      "sucursal_id": 1,
      "item_id": 36,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 3.1,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 36
    },
    {
      "sucursal_id": 1,
      "item_id": 37,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 1.2,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 37
    },
    {
      "sucursal_id": 1,
      "item_id": 38,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 4.9,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 38
    },
    {
      "sucursal_id": 1,
      "item_id": 39,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 3.25,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 39
    },
    {
      "sucursal_id": 1,
      "item_id": 40,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 2.4,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 40
    },
    {
      "sucursal_id": 1,
      "item_id": 41,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.45,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 41
    },
    {
      "sucursal_id": 1,
      "item_id": 42,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.45,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 42
    },
    {
      "sucursal_id": 1,
      "item_id": 43,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.42,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 43
    },
    {
      "sucursal_id": 1,
      "item_id": 44,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.43,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 44
    },
    {
      "sucursal_id": 1,
      "item_id": 45,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.25,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 45
    },
    {
      "sucursal_id": 1,
      "item_id": 46,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.95,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 46
    },
    {
      "sucursal_id": 1,
      "item_id": 47,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 1.15,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 47
    },
    {
      "sucursal_id": 1,
      "item_id": 48,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.95,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 48
    },
    {
      "sucursal_id": 1,
      "item_id": 49,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.55,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 49
    },
    {
      "sucursal_id": 1,
      "item_id": 50,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.52,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S01",
      "usuario_id": 1,
      "id": 50
    },
    {
      "sucursal_id": 2,
      "item_id": 1,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 4.85,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 51
    },
    {
      "sucursal_id": 2,
      "item_id": 2,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 2.45,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 52
    },
    {
      "sucursal_id": 2,
      "item_id": 3,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 3.2,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 53
    },
    {
      "sucursal_id": 2,
      "item_id": 4,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 2.9,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 54
    },
    {
      "sucursal_id": 2,
      "item_id": 5,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 3.4,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 55
    },
    {
      "sucursal_id": 2,
      "item_id": 6,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 3.6,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 56
    },
    {
      "sucursal_id": 2,
      "item_id": 7,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 6.5,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 57
    },
    {
      "sucursal_id": 2,
      "item_id": 8,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 5.2,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 58
    },
    {
      "sucursal_id": 2,
      "item_id": 9,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 6.8,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 59
    },
    {
      "sucursal_id": 2,
      "item_id": 10,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 4.9,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 60
    },
    {
      "sucursal_id": 2,
      "item_id": 11,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 4.1,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 61
    },
    {
      "sucursal_id": 2,
      "item_id": 12,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 2.75,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 62
    },
    {
      "sucursal_id": 2,
      "item_id": 13,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 3.9,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 63
    },
    {
      "sucursal_id": 2,
      "item_id": 14,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 3.5,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 64
    },
    {
      "sucursal_id": 2,
      "item_id": 15,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 2.6,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 65
    },
    {
      "sucursal_id": 2,
      "item_id": 16,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 4.2,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 66
    },
    {
      "sucursal_id": 2,
      "item_id": 17,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 3.8,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 67
    },
    {
      "sucursal_id": 2,
      "item_id": 18,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.75,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 68
    },
    {
      "sucursal_id": 2,
      "item_id": 19,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.85,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 69
    },
    {
      "sucursal_id": 2,
      "item_id": 20,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.9,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 70
    },
    {
      "sucursal_id": 2,
      "item_id": 21,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 3.5,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 71
    },
    {
      "sucursal_id": 2,
      "item_id": 22,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 1.25,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 72
    },
    {
      "sucursal_id": 2,
      "item_id": 23,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.65,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 73
    },
    {
      "sucursal_id": 2,
      "item_id": 24,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.25,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 74
    },
    {
      "sucursal_id": 2,
      "item_id": 25,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.75,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 75
    },
    {
      "sucursal_id": 2,
      "item_id": 26,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 1.8,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 76
    },
    {
      "sucursal_id": 2,
      "item_id": 27,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.8,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 77
    },
    {
      "sucursal_id": 2,
      "item_id": 28,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.45,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 78
    },
    {
      "sucursal_id": 2,
      "item_id": 29,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.68,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 79
    },
    {
      "sucursal_id": 2,
      "item_id": 30,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.82,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 80
    },
    {
      "sucursal_id": 2,
      "item_id": 31,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 1.15,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 81
    },
    {
      "sucursal_id": 2,
      "item_id": 32,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.72,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 82
    },
    {
      "sucursal_id": 2,
      "item_id": 33,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.6,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 83
    },
    {
      "sucursal_id": 2,
      "item_id": 34,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 2.35,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 84
    },
    {
      "sucursal_id": 2,
      "item_id": 35,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.3,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 85
    },
    {
      "sucursal_id": 2,
      "item_id": 36,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 3.1,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 86
    },
    {
      "sucursal_id": 2,
      "item_id": 37,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 1.2,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 87
    },
    {
      "sucursal_id": 2,
      "item_id": 38,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 4.9,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 88
    },
    {
      "sucursal_id": 2,
      "item_id": 39,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 3.25,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 89
    },
    {
      "sucursal_id": 2,
      "item_id": 40,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 2.4,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 90
    },
    {
      "sucursal_id": 2,
      "item_id": 41,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.45,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 91
    },
    {
      "sucursal_id": 2,
      "item_id": 42,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.45,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 92
    },
    {
      "sucursal_id": 2,
      "item_id": 43,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.42,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 93
    },
    {
      "sucursal_id": 2,
      "item_id": 44,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.43,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 94
    },
    {
      "sucursal_id": 2,
      "item_id": 45,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.25,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 95
    },
    {
      "sucursal_id": 2,
      "item_id": 46,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.95,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 96
    },
    {
      "sucursal_id": 2,
      "item_id": 47,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 1.15,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 97
    },
    {
      "sucursal_id": 2,
      "item_id": 48,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.95,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 98
    },
    {
      "sucursal_id": 2,
      "item_id": 49,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.55,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 99
    },
    {
      "sucursal_id": 2,
      "item_id": 50,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.52,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S02",
      "usuario_id": 11,
      "id": 100
    },
    {
      "sucursal_id": 3,
      "item_id": 1,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 4.85,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 101
    },
    {
      "sucursal_id": 3,
      "item_id": 2,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 2.45,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 102
    },
    {
      "sucursal_id": 3,
      "item_id": 3,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 3.2,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 103
    },
    {
      "sucursal_id": 3,
      "item_id": 4,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 2.9,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 104
    },
    {
      "sucursal_id": 3,
      "item_id": 5,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 3.4,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 105
    },
    {
      "sucursal_id": 3,
      "item_id": 6,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 3.6,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 106
    },
    {
      "sucursal_id": 3,
      "item_id": 7,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 6.5,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 107
    },
    {
      "sucursal_id": 3,
      "item_id": 8,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 5.2,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 108
    },
    {
      "sucursal_id": 3,
      "item_id": 9,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 6.8,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 109
    },
    {
      "sucursal_id": 3,
      "item_id": 10,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 4.9,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 110
    },
    {
      "sucursal_id": 3,
      "item_id": 11,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 4.1,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 111
    },
    {
      "sucursal_id": 3,
      "item_id": 12,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 2.75,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 112
    },
    {
      "sucursal_id": 3,
      "item_id": 13,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 3.9,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 113
    },
    {
      "sucursal_id": 3,
      "item_id": 14,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 3.5,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 114
    },
    {
      "sucursal_id": 3,
      "item_id": 15,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 2.6,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 115
    },
    {
      "sucursal_id": 3,
      "item_id": 16,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 4.2,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 116
    },
    {
      "sucursal_id": 3,
      "item_id": 17,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 3.8,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 117
    },
    {
      "sucursal_id": 3,
      "item_id": 18,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.75,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 118
    },
    {
      "sucursal_id": 3,
      "item_id": 19,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.85,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 119
    },
    {
      "sucursal_id": 3,
      "item_id": 20,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.9,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 120
    },
    {
      "sucursal_id": 3,
      "item_id": 21,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 3.5,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 121
    },
    {
      "sucursal_id": 3,
      "item_id": 22,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 1.25,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 122
    },
    {
      "sucursal_id": 3,
      "item_id": 23,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.65,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 123
    },
    {
      "sucursal_id": 3,
      "item_id": 24,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.25,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 124
    },
    {
      "sucursal_id": 3,
      "item_id": 25,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.75,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 125
    },
    {
      "sucursal_id": 3,
      "item_id": 26,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 1.8,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 126
    },
    {
      "sucursal_id": 3,
      "item_id": 27,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.8,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 127
    },
    {
      "sucursal_id": 3,
      "item_id": 28,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.45,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 128
    },
    {
      "sucursal_id": 3,
      "item_id": 29,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.68,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 129
    },
    {
      "sucursal_id": 3,
      "item_id": 30,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.82,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 130
    },
    {
      "sucursal_id": 3,
      "item_id": 31,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 1.15,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 131
    },
    {
      "sucursal_id": 3,
      "item_id": 32,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.72,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 132
    },
    {
      "sucursal_id": 3,
      "item_id": 33,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.6,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 133
    },
    {
      "sucursal_id": 3,
      "item_id": 34,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 2.35,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 134
    },
    {
      "sucursal_id": 3,
      "item_id": 35,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.3,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 135
    },
    {
      "sucursal_id": 3,
      "item_id": 36,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 3.1,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 136
    },
    {
      "sucursal_id": 3,
      "item_id": 37,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 1.2,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 137
    },
    {
      "sucursal_id": 3,
      "item_id": 38,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 4.9,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 138
    },
    {
      "sucursal_id": 3,
      "item_id": 39,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 3.25,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 139
    },
    {
      "sucursal_id": 3,
      "item_id": 40,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 2.4,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 140
    },
    {
      "sucursal_id": 3,
      "item_id": 41,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.45,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 141
    },
    {
      "sucursal_id": 3,
      "item_id": 42,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.45,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 142
    },
    {
      "sucursal_id": 3,
      "item_id": 43,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.42,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 143
    },
    {
      "sucursal_id": 3,
      "item_id": 44,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.43,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 144
    },
    {
      "sucursal_id": 3,
      "item_id": 45,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.25,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 145
    },
    {
      "sucursal_id": 3,
      "item_id": 46,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.95,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 146
    },
    {
      "sucursal_id": 3,
      "item_id": 47,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 1.15,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 147
    },
    {
      "sucursal_id": 3,
      "item_id": 48,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.95,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 148
    },
    {
      "sucursal_id": 3,
      "item_id": 49,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.55,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 149
    },
    {
      "sucursal_id": 3,
      "item_id": 50,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.52,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S03",
      "usuario_id": 21,
      "id": 150
    },
    {
      "sucursal_id": 4,
      "item_id": 1,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 4.85,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 151
    },
    {
      "sucursal_id": 4,
      "item_id": 2,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 2.45,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 152
    },
    {
      "sucursal_id": 4,
      "item_id": 3,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 3.2,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 153
    },
    {
      "sucursal_id": 4,
      "item_id": 4,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 2.9,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 154
    },
    {
      "sucursal_id": 4,
      "item_id": 5,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 3.4,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 155
    },
    {
      "sucursal_id": 4,
      "item_id": 6,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 3.6,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 156
    },
    {
      "sucursal_id": 4,
      "item_id": 7,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 6.5,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 157
    },
    {
      "sucursal_id": 4,
      "item_id": 8,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 5.2,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 158
    },
    {
      "sucursal_id": 4,
      "item_id": 9,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 6.8,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 159
    },
    {
      "sucursal_id": 4,
      "item_id": 10,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 4.9,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 160
    },
    {
      "sucursal_id": 4,
      "item_id": 11,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 4.1,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 161
    },
    {
      "sucursal_id": 4,
      "item_id": 12,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 2.75,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 162
    },
    {
      "sucursal_id": 4,
      "item_id": 13,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 3.9,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 163
    },
    {
      "sucursal_id": 4,
      "item_id": 14,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 3.5,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 164
    },
    {
      "sucursal_id": 4,
      "item_id": 15,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 2.6,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 165
    },
    {
      "sucursal_id": 4,
      "item_id": 16,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 4.2,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 166
    },
    {
      "sucursal_id": 4,
      "item_id": 17,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 3.8,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 167
    },
    {
      "sucursal_id": 4,
      "item_id": 18,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.75,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 168
    },
    {
      "sucursal_id": 4,
      "item_id": 19,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.85,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 169
    },
    {
      "sucursal_id": 4,
      "item_id": 20,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.9,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 170
    },
    {
      "sucursal_id": 4,
      "item_id": 21,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 3.5,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 171
    },
    {
      "sucursal_id": 4,
      "item_id": 22,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 1.25,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 172
    },
    {
      "sucursal_id": 4,
      "item_id": 23,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.65,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 173
    },
    {
      "sucursal_id": 4,
      "item_id": 24,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.25,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 174
    },
    {
      "sucursal_id": 4,
      "item_id": 25,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.75,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 175
    },
    {
      "sucursal_id": 4,
      "item_id": 26,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 1.8,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 176
    },
    {
      "sucursal_id": 4,
      "item_id": 27,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.8,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 177
    },
    {
      "sucursal_id": 4,
      "item_id": 28,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.45,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 178
    },
    {
      "sucursal_id": 4,
      "item_id": 29,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.68,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 179
    },
    {
      "sucursal_id": 4,
      "item_id": 30,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.82,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 180
    },
    {
      "sucursal_id": 4,
      "item_id": 31,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 1.15,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 181
    },
    {
      "sucursal_id": 4,
      "item_id": 32,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.72,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 182
    },
    {
      "sucursal_id": 4,
      "item_id": 33,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.6,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 183
    },
    {
      "sucursal_id": 4,
      "item_id": 34,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 2.35,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 184
    },
    {
      "sucursal_id": 4,
      "item_id": 35,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.3,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 185
    },
    {
      "sucursal_id": 4,
      "item_id": 36,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 3.1,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 186
    },
    {
      "sucursal_id": 4,
      "item_id": 37,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 1.2,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 187
    },
    {
      "sucursal_id": 4,
      "item_id": 38,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 4.9,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 188
    },
    {
      "sucursal_id": 4,
      "item_id": 39,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 3.25,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 189
    },
    {
      "sucursal_id": 4,
      "item_id": 40,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 2.4,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 190
    },
    {
      "sucursal_id": 4,
      "item_id": 41,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.45,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 191
    },
    {
      "sucursal_id": 4,
      "item_id": 42,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.45,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 192
    },
    {
      "sucursal_id": 4,
      "item_id": 43,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.42,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 193
    },
    {
      "sucursal_id": 4,
      "item_id": 44,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.43,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 194
    },
    {
      "sucursal_id": 4,
      "item_id": 45,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.25,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 195
    },
    {
      "sucursal_id": 4,
      "item_id": 46,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.95,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 196
    },
    {
      "sucursal_id": 4,
      "item_id": 47,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 1.15,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 197
    },
    {
      "sucursal_id": 4,
      "item_id": 48,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.95,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 198
    },
    {
      "sucursal_id": 4,
      "item_id": 49,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.55,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 199
    },
    {
      "sucursal_id": 4,
      "item_id": 50,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.52,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S04",
      "usuario_id": 31,
      "id": 200
    },
    {
      "sucursal_id": 5,
      "item_id": 1,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 4.85,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 201
    },
    {
      "sucursal_id": 5,
      "item_id": 2,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 2.45,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 202
    },
    {
      "sucursal_id": 5,
      "item_id": 3,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 3.2,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 203
    },
    {
      "sucursal_id": 5,
      "item_id": 4,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 2.9,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 204
    },
    {
      "sucursal_id": 5,
      "item_id": 5,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 3.4,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 205
    },
    {
      "sucursal_id": 5,
      "item_id": 6,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 3.6,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 206
    },
    {
      "sucursal_id": 5,
      "item_id": 7,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 6.5,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 207
    },
    {
      "sucursal_id": 5,
      "item_id": 8,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 5.2,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 208
    },
    {
      "sucursal_id": 5,
      "item_id": 9,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 6.8,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 209
    },
    {
      "sucursal_id": 5,
      "item_id": 10,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 4.9,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 210
    },
    {
      "sucursal_id": 5,
      "item_id": 11,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 4.1,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 211
    },
    {
      "sucursal_id": 5,
      "item_id": 12,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 2.75,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 212
    },
    {
      "sucursal_id": 5,
      "item_id": 13,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 3.9,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 213
    },
    {
      "sucursal_id": 5,
      "item_id": 14,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 3.5,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 214
    },
    {
      "sucursal_id": 5,
      "item_id": 15,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 2.6,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 215
    },
    {
      "sucursal_id": 5,
      "item_id": 16,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 4.2,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 216
    },
    {
      "sucursal_id": 5,
      "item_id": 17,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 3.8,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 217
    },
    {
      "sucursal_id": 5,
      "item_id": 18,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.75,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 218
    },
    {
      "sucursal_id": 5,
      "item_id": 19,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.85,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 219
    },
    {
      "sucursal_id": 5,
      "item_id": 20,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.9,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 220
    },
    {
      "sucursal_id": 5,
      "item_id": 21,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 3.5,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 221
    },
    {
      "sucursal_id": 5,
      "item_id": 22,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 1.25,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 222
    },
    {
      "sucursal_id": 5,
      "item_id": 23,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.65,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 223
    },
    {
      "sucursal_id": 5,
      "item_id": 24,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.25,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 224
    },
    {
      "sucursal_id": 5,
      "item_id": 25,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.75,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 225
    },
    {
      "sucursal_id": 5,
      "item_id": 26,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 1.8,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 226
    },
    {
      "sucursal_id": 5,
      "item_id": 27,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.8,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 227
    },
    {
      "sucursal_id": 5,
      "item_id": 28,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.45,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 228
    },
    {
      "sucursal_id": 5,
      "item_id": 29,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.68,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 229
    },
    {
      "sucursal_id": 5,
      "item_id": 30,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.82,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 230
    },
    {
      "sucursal_id": 5,
      "item_id": 31,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 1.15,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 231
    },
    {
      "sucursal_id": 5,
      "item_id": 32,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.72,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 232
    },
    {
      "sucursal_id": 5,
      "item_id": 33,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.6,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 233
    },
    {
      "sucursal_id": 5,
      "item_id": 34,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 2.35,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 234
    },
    {
      "sucursal_id": 5,
      "item_id": 35,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.3,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 235
    },
    {
      "sucursal_id": 5,
      "item_id": 36,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 3.1,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 236
    },
    {
      "sucursal_id": 5,
      "item_id": 37,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 1.2,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 237
    },
    {
      "sucursal_id": 5,
      "item_id": 38,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 4.9,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 238
    },
    {
      "sucursal_id": 5,
      "item_id": 39,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 3.25,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 239
    },
    {
      "sucursal_id": 5,
      "item_id": 40,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 2.4,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 240
    },
    {
      "sucursal_id": 5,
      "item_id": 41,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.45,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 241
    },
    {
      "sucursal_id": 5,
      "item_id": 42,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.45,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 242
    },
    {
      "sucursal_id": 5,
      "item_id": 43,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.42,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 243
    },
    {
      "sucursal_id": 5,
      "item_id": 44,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.43,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 244
    },
    {
      "sucursal_id": 5,
      "item_id": 45,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.25,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 245
    },
    {
      "sucursal_id": 5,
      "item_id": 46,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.95,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 246
    },
    {
      "sucursal_id": 5,
      "item_id": 47,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 1.15,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 247
    },
    {
      "sucursal_id": 5,
      "item_id": 48,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.95,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 248
    },
    {
      "sucursal_id": 5,
      "item_id": 49,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.55,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 249
    },
    {
      "sucursal_id": 5,
      "item_id": 50,
      "tipo": "AJUSTE",
      "cantidad": 50,
      "costo_unitario": 0.52,
      "fecha": "2026-10-01T08:00:00",
      "referencia": "INV-INICIAL-S05",
      "usuario_id": 41,
      "id": 250
    },
    {
      "sucursal_id": 1,
      "item_id": 4,
      "tipo": "COMPRA",
      "cantidad": 30,
      "costo_unitario": 2.9,
      "fecha": "2026-10-03T09:30:00",
      "referencia": "CCF-10013",
      "usuario_id": 10,
      "id": 251
    },
    {
      "sucursal_id": 1,
      "item_id": 5,
      "tipo": "COMPRA",
      "cantidad": 40,
      "costo_unitario": 3.4,
      "fecha": "2026-10-03T09:30:00",
      "referencia": "CCF-10013",
      "usuario_id": 10,
      "id": 252
    },
    {
      "sucursal_id": 1,
      "item_id": 6,
      "tipo": "COMPRA",
      "cantidad": 50,
      "costo_unitario": 3.6,
      "fecha": "2026-10-03T09:30:00",
      "referencia": "CCF-10013",
      "usuario_id": 10,
      "id": 253
    },
    {
      "sucursal_id": 2,
      "item_id": 7,
      "tipo": "COMPRA",
      "cantidad": 40,
      "costo_unitario": 6.5,
      "fecha": "2026-10-05T09:30:00",
      "referencia": "CCF-10026",
      "usuario_id": 20,
      "id": 254
    },
    {
      "sucursal_id": 2,
      "item_id": 8,
      "tipo": "COMPRA",
      "cantidad": 50,
      "costo_unitario": 5.2,
      "fecha": "2026-10-05T09:30:00",
      "referencia": "CCF-10026",
      "usuario_id": 20,
      "id": 255
    },
    {
      "sucursal_id": 2,
      "item_id": 9,
      "tipo": "COMPRA",
      "cantidad": 60,
      "costo_unitario": 6.8,
      "fecha": "2026-10-05T09:30:00",
      "referencia": "CCF-10026",
      "usuario_id": 20,
      "id": 256
    },
    {
      "sucursal_id": 3,
      "item_id": 10,
      "tipo": "COMPRA",
      "cantidad": 50,
      "costo_unitario": 4.9,
      "fecha": "2026-10-07T09:30:00",
      "referencia": "CCF-10039",
      "usuario_id": 30,
      "id": 257
    },
    {
      "sucursal_id": 3,
      "item_id": 11,
      "tipo": "COMPRA",
      "cantidad": 60,
      "costo_unitario": 4.1,
      "fecha": "2026-10-07T09:30:00",
      "referencia": "CCF-10039",
      "usuario_id": 30,
      "id": 258
    },
    {
      "sucursal_id": 3,
      "item_id": 12,
      "tipo": "COMPRA",
      "cantidad": 20,
      "costo_unitario": 2.75,
      "fecha": "2026-10-07T09:30:00",
      "referencia": "CCF-10039",
      "usuario_id": 30,
      "id": 259
    },
    {
      "sucursal_id": 4,
      "item_id": 13,
      "tipo": "COMPRA",
      "cantidad": 60,
      "costo_unitario": 3.9,
      "fecha": "2026-10-09T09:30:00",
      "referencia": "CCF-10052",
      "usuario_id": 40,
      "id": 260
    },
    {
      "sucursal_id": 4,
      "item_id": 14,
      "tipo": "COMPRA",
      "cantidad": 20,
      "costo_unitario": 3.5,
      "fecha": "2026-10-09T09:30:00",
      "referencia": "CCF-10052",
      "usuario_id": 40,
      "id": 261
    },
    {
      "sucursal_id": 4,
      "item_id": 15,
      "tipo": "COMPRA",
      "cantidad": 30,
      "costo_unitario": 2.6,
      "fecha": "2026-10-09T09:30:00",
      "referencia": "CCF-10052",
      "usuario_id": 40,
      "id": 262
    },
    {
      "sucursal_id": 5,
      "item_id": 16,
      "tipo": "COMPRA",
      "cantidad": 20,
      "costo_unitario": 4.2,
      "fecha": "2026-10-11T09:30:00",
      "referencia": "CCF-10065",
      "usuario_id": 50,
      "id": 263
    },
    {
      "sucursal_id": 5,
      "item_id": 17,
      "tipo": "COMPRA",
      "cantidad": 30,
      "costo_unitario": 3.8,
      "fecha": "2026-10-11T09:30:00",
      "referencia": "CCF-10065",
      "usuario_id": 50,
      "id": 264
    },
    {
      "sucursal_id": 5,
      "item_id": 18,
      "tipo": "COMPRA",
      "cantidad": 40,
      "costo_unitario": 0.75,
      "fecha": "2026-10-11T09:30:00",
      "referencia": "CCF-10065",
      "usuario_id": 50,
      "id": 265
    },
    {
      "sucursal_id": 1,
      "item_id": 19,
      "tipo": "COMPRA",
      "cantidad": 30,
      "costo_unitario": 0.85,
      "fecha": "2026-10-13T09:30:00",
      "referencia": "CCF-10078",
      "usuario_id": 10,
      "id": 266
    },
    {
      "sucursal_id": 1,
      "item_id": 20,
      "tipo": "COMPRA",
      "cantidad": 40,
      "costo_unitario": 0.9,
      "fecha": "2026-10-13T09:30:00",
      "referencia": "CCF-10078",
      "usuario_id": 10,
      "id": 267
    },
    {
      "sucursal_id": 1,
      "item_id": 21,
      "tipo": "COMPRA",
      "cantidad": 50,
      "costo_unitario": 3.5,
      "fecha": "2026-10-13T09:30:00",
      "referencia": "CCF-10078",
      "usuario_id": 10,
      "id": 268
    },
    {
      "sucursal_id": 2,
      "item_id": 22,
      "tipo": "COMPRA",
      "cantidad": 40,
      "costo_unitario": 1.25,
      "fecha": "2026-10-15T09:30:00",
      "referencia": "CCF-10091",
      "usuario_id": 20,
      "id": 269
    },
    {
      "sucursal_id": 2,
      "item_id": 23,
      "tipo": "COMPRA",
      "cantidad": 50,
      "costo_unitario": 0.65,
      "fecha": "2026-10-15T09:30:00",
      "referencia": "CCF-10091",
      "usuario_id": 20,
      "id": 270
    },
    {
      "sucursal_id": 2,
      "item_id": 24,
      "tipo": "COMPRA",
      "cantidad": 60,
      "costo_unitario": 0.25,
      "fecha": "2026-10-15T09:30:00",
      "referencia": "CCF-10091",
      "usuario_id": 20,
      "id": 271
    },
    {
      "sucursal_id": 3,
      "item_id": 25,
      "tipo": "COMPRA",
      "cantidad": 50,
      "costo_unitario": 0.75,
      "fecha": "2026-10-17T09:30:00",
      "referencia": "CCF-10104",
      "usuario_id": 30,
      "id": 272
    },
    {
      "sucursal_id": 3,
      "item_id": 26,
      "tipo": "COMPRA",
      "cantidad": 60,
      "costo_unitario": 1.8,
      "fecha": "2026-10-17T09:30:00",
      "referencia": "CCF-10104",
      "usuario_id": 30,
      "id": 273
    },
    {
      "sucursal_id": 3,
      "item_id": 27,
      "tipo": "COMPRA",
      "cantidad": 20,
      "costo_unitario": 0.8,
      "fecha": "2026-10-17T09:30:00",
      "referencia": "CCF-10104",
      "usuario_id": 30,
      "id": 274
    },
    {
      "sucursal_id": 4,
      "item_id": 28,
      "tipo": "COMPRA",
      "cantidad": 60,
      "costo_unitario": 0.45,
      "fecha": "2026-10-19T09:30:00",
      "referencia": "CCF-10117",
      "usuario_id": 40,
      "id": 275
    },
    {
      "sucursal_id": 4,
      "item_id": 29,
      "tipo": "COMPRA",
      "cantidad": 20,
      "costo_unitario": 0.68,
      "fecha": "2026-10-19T09:30:00",
      "referencia": "CCF-10117",
      "usuario_id": 40,
      "id": 276
    },
    {
      "sucursal_id": 4,
      "item_id": 30,
      "tipo": "COMPRA",
      "cantidad": 30,
      "costo_unitario": 0.82,
      "fecha": "2026-10-19T09:30:00",
      "referencia": "CCF-10117",
      "usuario_id": 40,
      "id": 277
    },
    {
      "sucursal_id": 5,
      "item_id": 31,
      "tipo": "COMPRA",
      "cantidad": 20,
      "costo_unitario": 1.15,
      "fecha": "2026-10-21T09:30:00",
      "referencia": "CCF-10130",
      "usuario_id": 50,
      "id": 278
    },
    {
      "sucursal_id": 5,
      "item_id": 32,
      "tipo": "COMPRA",
      "cantidad": 30,
      "costo_unitario": 0.72,
      "fecha": "2026-10-21T09:30:00",
      "referencia": "CCF-10130",
      "usuario_id": 50,
      "id": 279
    },
    {
      "sucursal_id": 5,
      "item_id": 33,
      "tipo": "COMPRA",
      "cantidad": 40,
      "costo_unitario": 0.6,
      "fecha": "2026-10-21T09:30:00",
      "referencia": "CCF-10130",
      "usuario_id": 50,
      "id": 280
    },
    {
      "sucursal_id": 1,
      "item_id": 34,
      "tipo": "COMPRA",
      "cantidad": 30,
      "costo_unitario": 2.35,
      "fecha": "2026-10-23T09:30:00",
      "referencia": "CCF-10143",
      "usuario_id": 10,
      "id": 281
    },
    {
      "sucursal_id": 1,
      "item_id": 35,
      "tipo": "COMPRA",
      "cantidad": 40,
      "costo_unitario": 0.3,
      "fecha": "2026-10-23T09:30:00",
      "referencia": "CCF-10143",
      "usuario_id": 10,
      "id": 282
    },
    {
      "sucursal_id": 1,
      "item_id": 36,
      "tipo": "COMPRA",
      "cantidad": 50,
      "costo_unitario": 3.1,
      "fecha": "2026-10-23T09:30:00",
      "referencia": "CCF-10143",
      "usuario_id": 10,
      "id": 283
    },
    {
      "sucursal_id": 2,
      "item_id": 37,
      "tipo": "COMPRA",
      "cantidad": 40,
      "costo_unitario": 1.2,
      "fecha": "2026-10-25T09:30:00",
      "referencia": "CCF-10156",
      "usuario_id": 20,
      "id": 284
    },
    {
      "sucursal_id": 2,
      "item_id": 38,
      "tipo": "COMPRA",
      "cantidad": 50,
      "costo_unitario": 4.9,
      "fecha": "2026-10-25T09:30:00",
      "referencia": "CCF-10156",
      "usuario_id": 20,
      "id": 285
    },
    {
      "sucursal_id": 2,
      "item_id": 39,
      "tipo": "COMPRA",
      "cantidad": 60,
      "costo_unitario": 3.25,
      "fecha": "2026-10-25T09:30:00",
      "referencia": "CCF-10156",
      "usuario_id": 20,
      "id": 286
    },
    {
      "sucursal_id": 3,
      "item_id": 40,
      "tipo": "COMPRA",
      "cantidad": 50,
      "costo_unitario": 2.4,
      "fecha": "2026-10-27T09:30:00",
      "referencia": "CCF-10169",
      "usuario_id": 30,
      "id": 287
    },
    {
      "sucursal_id": 3,
      "item_id": 41,
      "tipo": "COMPRA",
      "cantidad": 60,
      "costo_unitario": 0.45,
      "fecha": "2026-10-27T09:30:00",
      "referencia": "CCF-10169",
      "usuario_id": 30,
      "id": 288
    },
    {
      "sucursal_id": 3,
      "item_id": 42,
      "tipo": "COMPRA",
      "cantidad": 20,
      "costo_unitario": 0.45,
      "fecha": "2026-10-27T09:30:00",
      "referencia": "CCF-10169",
      "usuario_id": 30,
      "id": 289
    },
    {
      "sucursal_id": 4,
      "item_id": 43,
      "tipo": "COMPRA",
      "cantidad": 60,
      "costo_unitario": 0.42,
      "fecha": "2026-10-02T09:30:00",
      "referencia": "CCF-10182",
      "usuario_id": 40,
      "id": 290
    },
    {
      "sucursal_id": 4,
      "item_id": 44,
      "tipo": "COMPRA",
      "cantidad": 20,
      "costo_unitario": 0.43,
      "fecha": "2026-10-02T09:30:00",
      "referencia": "CCF-10182",
      "usuario_id": 40,
      "id": 291
    },
    {
      "sucursal_id": 4,
      "item_id": 45,
      "tipo": "COMPRA",
      "cantidad": 30,
      "costo_unitario": 0.25,
      "fecha": "2026-10-02T09:30:00",
      "referencia": "CCF-10182",
      "usuario_id": 40,
      "id": 292
    },
    {
      "sucursal_id": 5,
      "item_id": 46,
      "tipo": "COMPRA",
      "cantidad": 20,
      "costo_unitario": 0.95,
      "fecha": "2026-10-04T09:30:00",
      "referencia": "CCF-10195",
      "usuario_id": 50,
      "id": 293
    },
    {
      "sucursal_id": 5,
      "item_id": 47,
      "tipo": "COMPRA",
      "cantidad": 30,
      "costo_unitario": 1.15,
      "fecha": "2026-10-04T09:30:00",
      "referencia": "CCF-10195",
      "usuario_id": 50,
      "id": 294
    },
    {
      "sucursal_id": 5,
      "item_id": 48,
      "tipo": "COMPRA",
      "cantidad": 40,
      "costo_unitario": 0.95,
      "fecha": "2026-10-04T09:30:00",
      "referencia": "CCF-10195",
      "usuario_id": 50,
      "id": 295
    },
    {
      "sucursal_id": 1,
      "item_id": 49,
      "tipo": "COMPRA",
      "cantidad": 30,
      "costo_unitario": 0.55,
      "fecha": "2026-10-06T09:30:00",
      "referencia": "CCF-10208",
      "usuario_id": 10,
      "id": 296
    },
    {
      "sucursal_id": 1,
      "item_id": 50,
      "tipo": "COMPRA",
      "cantidad": 40,
      "costo_unitario": 0.52,
      "fecha": "2026-10-06T09:30:00",
      "referencia": "CCF-10208",
      "usuario_id": 10,
      "id": 297
    },
    {
      "sucursal_id": 1,
      "item_id": 1,
      "tipo": "COMPRA",
      "cantidad": 50,
      "costo_unitario": 4.85,
      "fecha": "2026-10-06T09:30:00",
      "referencia": "CCF-10208",
      "usuario_id": 10,
      "id": 298
    },
    {
      "sucursal_id": 2,
      "item_id": 2,
      "tipo": "COMPRA",
      "cantidad": 40,
      "costo_unitario": 2.45,
      "fecha": "2026-10-08T09:30:00",
      "referencia": "CCF-10221",
      "usuario_id": 20,
      "id": 299
    },
    {
      "sucursal_id": 2,
      "item_id": 3,
      "tipo": "COMPRA",
      "cantidad": 50,
      "costo_unitario": 3.2,
      "fecha": "2026-10-08T09:30:00",
      "referencia": "CCF-10221",
      "usuario_id": 20,
      "id": 300
    },
    {
      "sucursal_id": 2,
      "item_id": 4,
      "tipo": "COMPRA",
      "cantidad": 60,
      "costo_unitario": 2.9,
      "fecha": "2026-10-08T09:30:00",
      "referencia": "CCF-10221",
      "usuario_id": 20,
      "id": 301
    },
    {
      "sucursal_id": 3,
      "item_id": 5,
      "tipo": "COMPRA",
      "cantidad": 50,
      "costo_unitario": 3.4,
      "fecha": "2026-10-10T09:30:00",
      "referencia": "CCF-10234",
      "usuario_id": 30,
      "id": 302
    },
    {
      "sucursal_id": 3,
      "item_id": 6,
      "tipo": "COMPRA",
      "cantidad": 60,
      "costo_unitario": 3.6,
      "fecha": "2026-10-10T09:30:00",
      "referencia": "CCF-10234",
      "usuario_id": 30,
      "id": 303
    },
    {
      "sucursal_id": 3,
      "item_id": 7,
      "tipo": "COMPRA",
      "cantidad": 20,
      "costo_unitario": 6.5,
      "fecha": "2026-10-10T09:30:00",
      "referencia": "CCF-10234",
      "usuario_id": 30,
      "id": 304
    },
    {
      "sucursal_id": 4,
      "item_id": 8,
      "tipo": "COMPRA",
      "cantidad": 60,
      "costo_unitario": 5.2,
      "fecha": "2026-10-12T09:30:00",
      "referencia": "CCF-10247",
      "usuario_id": 40,
      "id": 305
    },
    {
      "sucursal_id": 4,
      "item_id": 9,
      "tipo": "COMPRA",
      "cantidad": 20,
      "costo_unitario": 6.8,
      "fecha": "2026-10-12T09:30:00",
      "referencia": "CCF-10247",
      "usuario_id": 40,
      "id": 306
    },
    {
      "sucursal_id": 4,
      "item_id": 10,
      "tipo": "COMPRA",
      "cantidad": 30,
      "costo_unitario": 4.9,
      "fecha": "2026-10-12T09:30:00",
      "referencia": "CCF-10247",
      "usuario_id": 40,
      "id": 307
    },
    {
      "sucursal_id": 5,
      "item_id": 11,
      "tipo": "COMPRA",
      "cantidad": 20,
      "costo_unitario": 4.1,
      "fecha": "2026-10-14T09:30:00",
      "referencia": "CCF-10260",
      "usuario_id": 50,
      "id": 308
    },
    {
      "sucursal_id": 5,
      "item_id": 12,
      "tipo": "COMPRA",
      "cantidad": 30,
      "costo_unitario": 2.75,
      "fecha": "2026-10-14T09:30:00",
      "referencia": "CCF-10260",
      "usuario_id": 50,
      "id": 309
    },
    {
      "sucursal_id": 5,
      "item_id": 13,
      "tipo": "COMPRA",
      "cantidad": 40,
      "costo_unitario": 3.9,
      "fecha": "2026-10-14T09:30:00",
      "referencia": "CCF-10260",
      "usuario_id": 50,
      "id": 310
    },
    {
      "sucursal_id": 1,
      "item_id": 14,
      "tipo": "COMPRA",
      "cantidad": 30,
      "costo_unitario": 3.5,
      "fecha": "2026-10-16T09:30:00",
      "referencia": "CCF-10273",
      "usuario_id": 10,
      "id": 311
    },
    {
      "sucursal_id": 1,
      "item_id": 15,
      "tipo": "COMPRA",
      "cantidad": 40,
      "costo_unitario": 2.6,
      "fecha": "2026-10-16T09:30:00",
      "referencia": "CCF-10273",
      "usuario_id": 10,
      "id": 312
    },
    {
      "sucursal_id": 1,
      "item_id": 16,
      "tipo": "COMPRA",
      "cantidad": 50,
      "costo_unitario": 4.2,
      "fecha": "2026-10-16T09:30:00",
      "referencia": "CCF-10273",
      "usuario_id": 10,
      "id": 313
    },
    {
      "sucursal_id": 2,
      "item_id": 17,
      "tipo": "COMPRA",
      "cantidad": 40,
      "costo_unitario": 3.8,
      "fecha": "2026-10-18T09:30:00",
      "referencia": "CCF-10286",
      "usuario_id": 20,
      "id": 314
    },
    {
      "sucursal_id": 2,
      "item_id": 18,
      "tipo": "COMPRA",
      "cantidad": 50,
      "costo_unitario": 0.75,
      "fecha": "2026-10-18T09:30:00",
      "referencia": "CCF-10286",
      "usuario_id": 20,
      "id": 315
    },
    {
      "sucursal_id": 2,
      "item_id": 19,
      "tipo": "COMPRA",
      "cantidad": 60,
      "costo_unitario": 0.85,
      "fecha": "2026-10-18T09:30:00",
      "referencia": "CCF-10286",
      "usuario_id": 20,
      "id": 316
    },
    {
      "sucursal_id": 3,
      "item_id": 20,
      "tipo": "COMPRA",
      "cantidad": 50,
      "costo_unitario": 0.9,
      "fecha": "2026-10-20T09:30:00",
      "referencia": "CCF-10299",
      "usuario_id": 30,
      "id": 317
    },
    {
      "sucursal_id": 3,
      "item_id": 21,
      "tipo": "COMPRA",
      "cantidad": 60,
      "costo_unitario": 3.5,
      "fecha": "2026-10-20T09:30:00",
      "referencia": "CCF-10299",
      "usuario_id": 30,
      "id": 318
    },
    {
      "sucursal_id": 3,
      "item_id": 22,
      "tipo": "COMPRA",
      "cantidad": 20,
      "costo_unitario": 1.25,
      "fecha": "2026-10-20T09:30:00",
      "referencia": "CCF-10299",
      "usuario_id": 30,
      "id": 319
    },
    {
      "sucursal_id": 4,
      "item_id": 23,
      "tipo": "COMPRA",
      "cantidad": 60,
      "costo_unitario": 0.65,
      "fecha": "2026-10-22T09:30:00",
      "referencia": "CCF-10312",
      "usuario_id": 40,
      "id": 320
    },
    {
      "sucursal_id": 4,
      "item_id": 24,
      "tipo": "COMPRA",
      "cantidad": 20,
      "costo_unitario": 0.25,
      "fecha": "2026-10-22T09:30:00",
      "referencia": "CCF-10312",
      "usuario_id": 40,
      "id": 321
    },
    {
      "sucursal_id": 4,
      "item_id": 25,
      "tipo": "COMPRA",
      "cantidad": 30,
      "costo_unitario": 0.75,
      "fecha": "2026-10-22T09:30:00",
      "referencia": "CCF-10312",
      "usuario_id": 40,
      "id": 322
    },
    {
      "sucursal_id": 5,
      "item_id": 26,
      "tipo": "COMPRA",
      "cantidad": 20,
      "costo_unitario": 1.8,
      "fecha": "2026-10-24T09:30:00",
      "referencia": "CCF-10325",
      "usuario_id": 50,
      "id": 323
    },
    {
      "sucursal_id": 5,
      "item_id": 27,
      "tipo": "COMPRA",
      "cantidad": 30,
      "costo_unitario": 0.8,
      "fecha": "2026-10-24T09:30:00",
      "referencia": "CCF-10325",
      "usuario_id": 50,
      "id": 324
    },
    {
      "sucursal_id": 5,
      "item_id": 28,
      "tipo": "COMPRA",
      "cantidad": 40,
      "costo_unitario": 0.45,
      "fecha": "2026-10-24T09:30:00",
      "referencia": "CCF-10325",
      "usuario_id": 50,
      "id": 325
    },
    {
      "sucursal_id": 1,
      "item_id": 29,
      "tipo": "COMPRA",
      "cantidad": 30,
      "costo_unitario": 0.68,
      "fecha": "2026-10-26T09:30:00",
      "referencia": "CCF-10338",
      "usuario_id": 10,
      "id": 326
    },
    {
      "sucursal_id": 1,
      "item_id": 30,
      "tipo": "COMPRA",
      "cantidad": 40,
      "costo_unitario": 0.82,
      "fecha": "2026-10-26T09:30:00",
      "referencia": "CCF-10338",
      "usuario_id": 10,
      "id": 327
    },
    {
      "sucursal_id": 1,
      "item_id": 31,
      "tipo": "COMPRA",
      "cantidad": 50,
      "costo_unitario": 1.15,
      "fecha": "2026-10-26T09:30:00",
      "referencia": "CCF-10338",
      "usuario_id": 10,
      "id": 328
    },
    {
      "sucursal_id": 2,
      "item_id": 32,
      "tipo": "COMPRA",
      "cantidad": 40,
      "costo_unitario": 0.72,
      "fecha": "2026-10-01T09:30:00",
      "referencia": "CCF-10351",
      "usuario_id": 20,
      "id": 329
    },
    {
      "sucursal_id": 2,
      "item_id": 33,
      "tipo": "COMPRA",
      "cantidad": 50,
      "costo_unitario": 0.6,
      "fecha": "2026-10-01T09:30:00",
      "referencia": "CCF-10351",
      "usuario_id": 20,
      "id": 330
    },
    {
      "sucursal_id": 2,
      "item_id": 34,
      "tipo": "COMPRA",
      "cantidad": 60,
      "costo_unitario": 2.35,
      "fecha": "2026-10-01T09:30:00",
      "referencia": "CCF-10351",
      "usuario_id": 20,
      "id": 331
    },
    {
      "sucursal_id": 3,
      "item_id": 35,
      "tipo": "COMPRA",
      "cantidad": 50,
      "costo_unitario": 0.3,
      "fecha": "2026-10-03T09:30:00",
      "referencia": "CCF-10364",
      "usuario_id": 30,
      "id": 332
    },
    {
      "sucursal_id": 3,
      "item_id": 36,
      "tipo": "COMPRA",
      "cantidad": 60,
      "costo_unitario": 3.1,
      "fecha": "2026-10-03T09:30:00",
      "referencia": "CCF-10364",
      "usuario_id": 30,
      "id": 333
    },
    {
      "sucursal_id": 3,
      "item_id": 37,
      "tipo": "COMPRA",
      "cantidad": 20,
      "costo_unitario": 1.2,
      "fecha": "2026-10-03T09:30:00",
      "referencia": "CCF-10364",
      "usuario_id": 30,
      "id": 334
    },
    {
      "sucursal_id": 4,
      "item_id": 38,
      "tipo": "COMPRA",
      "cantidad": 60,
      "costo_unitario": 4.9,
      "fecha": "2026-10-05T09:30:00",
      "referencia": "CCF-10377",
      "usuario_id": 40,
      "id": 335
    },
    {
      "sucursal_id": 4,
      "item_id": 39,
      "tipo": "COMPRA",
      "cantidad": 20,
      "costo_unitario": 3.25,
      "fecha": "2026-10-05T09:30:00",
      "referencia": "CCF-10377",
      "usuario_id": 40,
      "id": 336
    },
    {
      "sucursal_id": 4,
      "item_id": 40,
      "tipo": "COMPRA",
      "cantidad": 30,
      "costo_unitario": 2.4,
      "fecha": "2026-10-05T09:30:00",
      "referencia": "CCF-10377",
      "usuario_id": 40,
      "id": 337
    },
    {
      "sucursal_id": 5,
      "item_id": 41,
      "tipo": "COMPRA",
      "cantidad": 20,
      "costo_unitario": 0.45,
      "fecha": "2026-10-07T09:30:00",
      "referencia": "CCF-10390",
      "usuario_id": 50,
      "id": 338
    },
    {
      "sucursal_id": 5,
      "item_id": 42,
      "tipo": "COMPRA",
      "cantidad": 30,
      "costo_unitario": 0.45,
      "fecha": "2026-10-07T09:30:00",
      "referencia": "CCF-10390",
      "usuario_id": 50,
      "id": 339
    },
    {
      "sucursal_id": 5,
      "item_id": 43,
      "tipo": "COMPRA",
      "cantidad": 40,
      "costo_unitario": 0.42,
      "fecha": "2026-10-07T09:30:00",
      "referencia": "CCF-10390",
      "usuario_id": 50,
      "id": 340
    },
    {
      "sucursal_id": 1,
      "item_id": 44,
      "tipo": "COMPRA",
      "cantidad": 30,
      "costo_unitario": 0.43,
      "fecha": "2026-11-09T09:30:00",
      "referencia": "CCF-10403",
      "usuario_id": 10,
      "id": 341
    },
    {
      "sucursal_id": 1,
      "item_id": 45,
      "tipo": "COMPRA",
      "cantidad": 40,
      "costo_unitario": 0.25,
      "fecha": "2026-11-09T09:30:00",
      "referencia": "CCF-10403",
      "usuario_id": 10,
      "id": 342
    },
    {
      "sucursal_id": 1,
      "item_id": 46,
      "tipo": "COMPRA",
      "cantidad": 50,
      "costo_unitario": 0.95,
      "fecha": "2026-11-09T09:30:00",
      "referencia": "CCF-10403",
      "usuario_id": 10,
      "id": 343
    },
    {
      "sucursal_id": 2,
      "item_id": 47,
      "tipo": "COMPRA",
      "cantidad": 40,
      "costo_unitario": 1.15,
      "fecha": "2026-11-11T09:30:00",
      "referencia": "CCF-10416",
      "usuario_id": 20,
      "id": 344
    },
    {
      "sucursal_id": 2,
      "item_id": 48,
      "tipo": "COMPRA",
      "cantidad": 50,
      "costo_unitario": 0.95,
      "fecha": "2026-11-11T09:30:00",
      "referencia": "CCF-10416",
      "usuario_id": 20,
      "id": 345
    },
    {
      "sucursal_id": 2,
      "item_id": 49,
      "tipo": "COMPRA",
      "cantidad": 60,
      "costo_unitario": 0.55,
      "fecha": "2026-11-11T09:30:00",
      "referencia": "CCF-10416",
      "usuario_id": 20,
      "id": 346
    },
    {
      "sucursal_id": 3,
      "item_id": 50,
      "tipo": "COMPRA",
      "cantidad": 50,
      "costo_unitario": 0.52,
      "fecha": "2026-11-13T09:30:00",
      "referencia": "CCF-10429",
      "usuario_id": 30,
      "id": 347
    },
    {
      "sucursal_id": 3,
      "item_id": 1,
      "tipo": "COMPRA",
      "cantidad": 60,
      "costo_unitario": 4.85,
      "fecha": "2026-11-13T09:30:00",
      "referencia": "CCF-10429",
      "usuario_id": 30,
      "id": 348
    },
    {
      "sucursal_id": 3,
      "item_id": 2,
      "tipo": "COMPRA",
      "cantidad": 20,
      "costo_unitario": 2.45,
      "fecha": "2026-11-13T09:30:00",
      "referencia": "CCF-10429",
      "usuario_id": 30,
      "id": 349
    },
    {
      "sucursal_id": 4,
      "item_id": 3,
      "tipo": "COMPRA",
      "cantidad": 60,
      "costo_unitario": 3.2,
      "fecha": "2026-11-15T09:30:00",
      "referencia": "CCF-10442",
      "usuario_id": 40,
      "id": 350
    },
    {
      "sucursal_id": 4,
      "item_id": 4,
      "tipo": "COMPRA",
      "cantidad": 20,
      "costo_unitario": 2.9,
      "fecha": "2026-11-15T09:30:00",
      "referencia": "CCF-10442",
      "usuario_id": 40,
      "id": 351
    },
    {
      "sucursal_id": 4,
      "item_id": 5,
      "tipo": "COMPRA",
      "cantidad": 30,
      "costo_unitario": 3.4,
      "fecha": "2026-11-15T09:30:00",
      "referencia": "CCF-10442",
      "usuario_id": 40,
      "id": 352
    },
    {
      "sucursal_id": 5,
      "item_id": 6,
      "tipo": "COMPRA",
      "cantidad": 20,
      "costo_unitario": 3.6,
      "fecha": "2026-11-17T09:30:00",
      "referencia": "CCF-10455",
      "usuario_id": 50,
      "id": 353
    },
    {
      "sucursal_id": 5,
      "item_id": 7,
      "tipo": "COMPRA",
      "cantidad": 30,
      "costo_unitario": 6.5,
      "fecha": "2026-11-17T09:30:00",
      "referencia": "CCF-10455",
      "usuario_id": 50,
      "id": 354
    },
    {
      "sucursal_id": 5,
      "item_id": 8,
      "tipo": "COMPRA",
      "cantidad": 40,
      "costo_unitario": 5.2,
      "fecha": "2026-11-17T09:30:00",
      "referencia": "CCF-10455",
      "usuario_id": 50,
      "id": 355
    },
    {
      "sucursal_id": 1,
      "item_id": 9,
      "tipo": "COMPRA",
      "cantidad": 30,
      "costo_unitario": 6.8,
      "fecha": "2026-11-19T09:30:00",
      "referencia": "CCF-10468",
      "usuario_id": 10,
      "id": 356
    },
    {
      "sucursal_id": 1,
      "item_id": 10,
      "tipo": "COMPRA",
      "cantidad": 40,
      "costo_unitario": 4.9,
      "fecha": "2026-11-19T09:30:00",
      "referencia": "CCF-10468",
      "usuario_id": 10,
      "id": 357
    },
    {
      "sucursal_id": 1,
      "item_id": 11,
      "tipo": "COMPRA",
      "cantidad": 50,
      "costo_unitario": 4.1,
      "fecha": "2026-11-19T09:30:00",
      "referencia": "CCF-10468",
      "usuario_id": 10,
      "id": 358
    },
    {
      "sucursal_id": 2,
      "item_id": 12,
      "tipo": "COMPRA",
      "cantidad": 40,
      "costo_unitario": 2.75,
      "fecha": "2026-11-21T09:30:00",
      "referencia": "CCF-10481",
      "usuario_id": 20,
      "id": 359
    },
    {
      "sucursal_id": 2,
      "item_id": 13,
      "tipo": "COMPRA",
      "cantidad": 50,
      "costo_unitario": 3.9,
      "fecha": "2026-11-21T09:30:00",
      "referencia": "CCF-10481",
      "usuario_id": 20,
      "id": 360
    },
    {
      "sucursal_id": 2,
      "item_id": 14,
      "tipo": "COMPRA",
      "cantidad": 60,
      "costo_unitario": 3.5,
      "fecha": "2026-11-21T09:30:00",
      "referencia": "CCF-10481",
      "usuario_id": 20,
      "id": 361
    },
    {
      "sucursal_id": 3,
      "item_id": 15,
      "tipo": "COMPRA",
      "cantidad": 50,
      "costo_unitario": 2.6,
      "fecha": "2026-11-23T09:30:00",
      "referencia": "CCF-10494",
      "usuario_id": 30,
      "id": 362
    },
    {
      "sucursal_id": 3,
      "item_id": 16,
      "tipo": "COMPRA",
      "cantidad": 60,
      "costo_unitario": 4.2,
      "fecha": "2026-11-23T09:30:00",
      "referencia": "CCF-10494",
      "usuario_id": 30,
      "id": 363
    },
    {
      "sucursal_id": 3,
      "item_id": 17,
      "tipo": "COMPRA",
      "cantidad": 20,
      "costo_unitario": 3.8,
      "fecha": "2026-11-23T09:30:00",
      "referencia": "CCF-10494",
      "usuario_id": 30,
      "id": 364
    },
    {
      "sucursal_id": 4,
      "item_id": 18,
      "tipo": "COMPRA",
      "cantidad": 60,
      "costo_unitario": 0.75,
      "fecha": "2026-11-25T09:30:00",
      "referencia": "CCF-10507",
      "usuario_id": 40,
      "id": 365
    },
    {
      "sucursal_id": 4,
      "item_id": 19,
      "tipo": "COMPRA",
      "cantidad": 20,
      "costo_unitario": 0.85,
      "fecha": "2026-11-25T09:30:00",
      "referencia": "CCF-10507",
      "usuario_id": 40,
      "id": 366
    },
    {
      "sucursal_id": 4,
      "item_id": 20,
      "tipo": "COMPRA",
      "cantidad": 30,
      "costo_unitario": 0.9,
      "fecha": "2026-11-25T09:30:00",
      "referencia": "CCF-10507",
      "usuario_id": 40,
      "id": 367
    },
    {
      "sucursal_id": 5,
      "item_id": 21,
      "tipo": "COMPRA",
      "cantidad": 20,
      "costo_unitario": 3.5,
      "fecha": "2026-11-27T09:30:00",
      "referencia": "CCF-10520",
      "usuario_id": 50,
      "id": 368
    },
    {
      "sucursal_id": 5,
      "item_id": 22,
      "tipo": "COMPRA",
      "cantidad": 30,
      "costo_unitario": 1.25,
      "fecha": "2026-11-27T09:30:00",
      "referencia": "CCF-10520",
      "usuario_id": 50,
      "id": 369
    },
    {
      "sucursal_id": 5,
      "item_id": 23,
      "tipo": "COMPRA",
      "cantidad": 40,
      "costo_unitario": 0.65,
      "fecha": "2026-11-27T09:30:00",
      "referencia": "CCF-10520",
      "usuario_id": 50,
      "id": 370
    },
    {
      "sucursal_id": 1,
      "item_id": 24,
      "tipo": "COMPRA",
      "cantidad": 30,
      "costo_unitario": 0.25,
      "fecha": "2026-11-02T09:30:00",
      "referencia": "CCF-10533",
      "usuario_id": 10,
      "id": 371
    },
    {
      "sucursal_id": 1,
      "item_id": 25,
      "tipo": "COMPRA",
      "cantidad": 40,
      "costo_unitario": 0.75,
      "fecha": "2026-11-02T09:30:00",
      "referencia": "CCF-10533",
      "usuario_id": 10,
      "id": 372
    },
    {
      "sucursal_id": 1,
      "item_id": 26,
      "tipo": "COMPRA",
      "cantidad": 50,
      "costo_unitario": 1.8,
      "fecha": "2026-11-02T09:30:00",
      "referencia": "CCF-10533",
      "usuario_id": 10,
      "id": 373
    },
    {
      "sucursal_id": 2,
      "item_id": 27,
      "tipo": "COMPRA",
      "cantidad": 40,
      "costo_unitario": 0.8,
      "fecha": "2026-11-04T09:30:00",
      "referencia": "CCF-10546",
      "usuario_id": 20,
      "id": 374
    },
    {
      "sucursal_id": 2,
      "item_id": 28,
      "tipo": "COMPRA",
      "cantidad": 50,
      "costo_unitario": 0.45,
      "fecha": "2026-11-04T09:30:00",
      "referencia": "CCF-10546",
      "usuario_id": 20,
      "id": 375
    },
    {
      "sucursal_id": 2,
      "item_id": 29,
      "tipo": "COMPRA",
      "cantidad": 60,
      "costo_unitario": 0.68,
      "fecha": "2026-11-04T09:30:00",
      "referencia": "CCF-10546",
      "usuario_id": 20,
      "id": 376
    },
    {
      "sucursal_id": 3,
      "item_id": 30,
      "tipo": "COMPRA",
      "cantidad": 50,
      "costo_unitario": 0.82,
      "fecha": "2026-11-06T09:30:00",
      "referencia": "CCF-10559",
      "usuario_id": 30,
      "id": 377
    },
    {
      "sucursal_id": 3,
      "item_id": 31,
      "tipo": "COMPRA",
      "cantidad": 60,
      "costo_unitario": 1.15,
      "fecha": "2026-11-06T09:30:00",
      "referencia": "CCF-10559",
      "usuario_id": 30,
      "id": 378
    },
    {
      "sucursal_id": 3,
      "item_id": 32,
      "tipo": "COMPRA",
      "cantidad": 20,
      "costo_unitario": 0.72,
      "fecha": "2026-11-06T09:30:00",
      "referencia": "CCF-10559",
      "usuario_id": 30,
      "id": 379
    },
    {
      "sucursal_id": 4,
      "item_id": 33,
      "tipo": "COMPRA",
      "cantidad": 60,
      "costo_unitario": 0.6,
      "fecha": "2026-11-08T09:30:00",
      "referencia": "CCF-10572",
      "usuario_id": 40,
      "id": 380
    },
    {
      "sucursal_id": 4,
      "item_id": 34,
      "tipo": "COMPRA",
      "cantidad": 20,
      "costo_unitario": 2.35,
      "fecha": "2026-11-08T09:30:00",
      "referencia": "CCF-10572",
      "usuario_id": 40,
      "id": 381
    },
    {
      "sucursal_id": 4,
      "item_id": 35,
      "tipo": "COMPRA",
      "cantidad": 30,
      "costo_unitario": 0.3,
      "fecha": "2026-11-08T09:30:00",
      "referencia": "CCF-10572",
      "usuario_id": 40,
      "id": 382
    },
    {
      "sucursal_id": 5,
      "item_id": 36,
      "tipo": "COMPRA",
      "cantidad": 20,
      "costo_unitario": 3.1,
      "fecha": "2026-11-10T09:30:00",
      "referencia": "CCF-10585",
      "usuario_id": 50,
      "id": 383
    },
    {
      "sucursal_id": 5,
      "item_id": 37,
      "tipo": "COMPRA",
      "cantidad": 30,
      "costo_unitario": 1.2,
      "fecha": "2026-11-10T09:30:00",
      "referencia": "CCF-10585",
      "usuario_id": 50,
      "id": 384
    },
    {
      "sucursal_id": 5,
      "item_id": 38,
      "tipo": "COMPRA",
      "cantidad": 40,
      "costo_unitario": 4.9,
      "fecha": "2026-11-10T09:30:00",
      "referencia": "CCF-10585",
      "usuario_id": 50,
      "id": 385
    },
    {
      "sucursal_id": 1,
      "item_id": 39,
      "tipo": "COMPRA",
      "cantidad": 30,
      "costo_unitario": 3.25,
      "fecha": "2026-11-12T09:30:00",
      "referencia": "CCF-10598",
      "usuario_id": 10,
      "id": 386
    },
    {
      "sucursal_id": 1,
      "item_id": 40,
      "tipo": "COMPRA",
      "cantidad": 40,
      "costo_unitario": 2.4,
      "fecha": "2026-11-12T09:30:00",
      "referencia": "CCF-10598",
      "usuario_id": 10,
      "id": 387
    },
    {
      "sucursal_id": 1,
      "item_id": 41,
      "tipo": "COMPRA",
      "cantidad": 50,
      "costo_unitario": 0.45,
      "fecha": "2026-11-12T09:30:00",
      "referencia": "CCF-10598",
      "usuario_id": 10,
      "id": 388
    },
    {
      "sucursal_id": 2,
      "item_id": 42,
      "tipo": "COMPRA",
      "cantidad": 40,
      "costo_unitario": 0.45,
      "fecha": "2026-11-14T09:30:00",
      "referencia": "CCF-10611",
      "usuario_id": 20,
      "id": 389
    },
    {
      "sucursal_id": 2,
      "item_id": 43,
      "tipo": "COMPRA",
      "cantidad": 50,
      "costo_unitario": 0.42,
      "fecha": "2026-11-14T09:30:00",
      "referencia": "CCF-10611",
      "usuario_id": 20,
      "id": 390
    },
    {
      "sucursal_id": 2,
      "item_id": 44,
      "tipo": "COMPRA",
      "cantidad": 60,
      "costo_unitario": 0.43,
      "fecha": "2026-11-14T09:30:00",
      "referencia": "CCF-10611",
      "usuario_id": 20,
      "id": 391
    },
    {
      "sucursal_id": 3,
      "item_id": 45,
      "tipo": "COMPRA",
      "cantidad": 50,
      "costo_unitario": 0.25,
      "fecha": "2026-11-16T09:30:00",
      "referencia": "CCF-10624",
      "usuario_id": 30,
      "id": 392
    },
    {
      "sucursal_id": 3,
      "item_id": 46,
      "tipo": "COMPRA",
      "cantidad": 60,
      "costo_unitario": 0.95,
      "fecha": "2026-11-16T09:30:00",
      "referencia": "CCF-10624",
      "usuario_id": 30,
      "id": 393
    },
    {
      "sucursal_id": 3,
      "item_id": 47,
      "tipo": "COMPRA",
      "cantidad": 20,
      "costo_unitario": 1.15,
      "fecha": "2026-11-16T09:30:00",
      "referencia": "CCF-10624",
      "usuario_id": 30,
      "id": 394
    },
    {
      "sucursal_id": 4,
      "item_id": 48,
      "tipo": "COMPRA",
      "cantidad": 60,
      "costo_unitario": 0.95,
      "fecha": "2026-11-18T09:30:00",
      "referencia": "CCF-10637",
      "usuario_id": 40,
      "id": 395
    },
    {
      "sucursal_id": 4,
      "item_id": 49,
      "tipo": "COMPRA",
      "cantidad": 20,
      "costo_unitario": 0.55,
      "fecha": "2026-11-18T09:30:00",
      "referencia": "CCF-10637",
      "usuario_id": 40,
      "id": 396
    },
    {
      "sucursal_id": 4,
      "item_id": 50,
      "tipo": "COMPRA",
      "cantidad": 30,
      "costo_unitario": 0.52,
      "fecha": "2026-11-18T09:30:00",
      "referencia": "CCF-10637",
      "usuario_id": 40,
      "id": 397
    },
    {
      "sucursal_id": 5,
      "item_id": 1,
      "tipo": "COMPRA",
      "cantidad": 20,
      "costo_unitario": 4.85,
      "fecha": "2026-11-20T09:30:00",
      "referencia": "CCF-10650",
      "usuario_id": 50,
      "id": 398
    },
    {
      "sucursal_id": 5,
      "item_id": 2,
      "tipo": "COMPRA",
      "cantidad": 30,
      "costo_unitario": 2.45,
      "fecha": "2026-11-20T09:30:00",
      "referencia": "CCF-10650",
      "usuario_id": 50,
      "id": 399
    },
    {
      "sucursal_id": 5,
      "item_id": 3,
      "tipo": "COMPRA",
      "cantidad": 40,
      "costo_unitario": 3.2,
      "fecha": "2026-11-20T09:30:00",
      "referencia": "CCF-10650",
      "usuario_id": 50,
      "id": 400
    },
    {
      "sucursal_id": 1,
      "item_id": 4,
      "tipo": "COMPRA",
      "cantidad": 30,
      "costo_unitario": 2.9,
      "fecha": "2026-11-22T09:30:00",
      "referencia": "CCF-10663",
      "usuario_id": 10,
      "id": 401
    },
    {
      "sucursal_id": 1,
      "item_id": 5,
      "tipo": "COMPRA",
      "cantidad": 40,
      "costo_unitario": 3.4,
      "fecha": "2026-11-22T09:30:00",
      "referencia": "CCF-10663",
      "usuario_id": 10,
      "id": 402
    },
    {
      "sucursal_id": 1,
      "item_id": 6,
      "tipo": "COMPRA",
      "cantidad": 50,
      "costo_unitario": 3.6,
      "fecha": "2026-11-22T09:30:00",
      "referencia": "CCF-10663",
      "usuario_id": 10,
      "id": 403
    },
    {
      "sucursal_id": 2,
      "item_id": 7,
      "tipo": "COMPRA",
      "cantidad": 40,
      "costo_unitario": 6.5,
      "fecha": "2026-11-24T09:30:00",
      "referencia": "CCF-10676",
      "usuario_id": 20,
      "id": 404
    },
    {
      "sucursal_id": 2,
      "item_id": 8,
      "tipo": "COMPRA",
      "cantidad": 50,
      "costo_unitario": 5.2,
      "fecha": "2026-11-24T09:30:00",
      "referencia": "CCF-10676",
      "usuario_id": 20,
      "id": 405
    },
    {
      "sucursal_id": 2,
      "item_id": 9,
      "tipo": "COMPRA",
      "cantidad": 60,
      "costo_unitario": 6.8,
      "fecha": "2026-11-24T09:30:00",
      "referencia": "CCF-10676",
      "usuario_id": 20,
      "id": 406
    },
    {
      "sucursal_id": 3,
      "item_id": 10,
      "tipo": "COMPRA",
      "cantidad": 50,
      "costo_unitario": 4.9,
      "fecha": "2026-11-26T09:30:00",
      "referencia": "CCF-10689",
      "usuario_id": 30,
      "id": 407
    },
    {
      "sucursal_id": 3,
      "item_id": 11,
      "tipo": "COMPRA",
      "cantidad": 60,
      "costo_unitario": 4.1,
      "fecha": "2026-11-26T09:30:00",
      "referencia": "CCF-10689",
      "usuario_id": 30,
      "id": 408
    },
    {
      "sucursal_id": 3,
      "item_id": 12,
      "tipo": "COMPRA",
      "cantidad": 20,
      "costo_unitario": 2.75,
      "fecha": "2026-11-26T09:30:00",
      "referencia": "CCF-10689",
      "usuario_id": 30,
      "id": 409
    },
    {
      "sucursal_id": 4,
      "item_id": 13,
      "tipo": "COMPRA",
      "cantidad": 60,
      "costo_unitario": 3.9,
      "fecha": "2026-11-01T09:30:00",
      "referencia": "CCF-10702",
      "usuario_id": 40,
      "id": 410
    },
    {
      "sucursal_id": 4,
      "item_id": 14,
      "tipo": "COMPRA",
      "cantidad": 20,
      "costo_unitario": 3.5,
      "fecha": "2026-11-01T09:30:00",
      "referencia": "CCF-10702",
      "usuario_id": 40,
      "id": 411
    },
    {
      "sucursal_id": 4,
      "item_id": 15,
      "tipo": "COMPRA",
      "cantidad": 30,
      "costo_unitario": 2.6,
      "fecha": "2026-11-01T09:30:00",
      "referencia": "CCF-10702",
      "usuario_id": 40,
      "id": 412
    },
    {
      "sucursal_id": 5,
      "item_id": 16,
      "tipo": "COMPRA",
      "cantidad": 20,
      "costo_unitario": 4.2,
      "fecha": "2026-11-03T09:30:00",
      "referencia": "CCF-10715",
      "usuario_id": 50,
      "id": 413
    },
    {
      "sucursal_id": 5,
      "item_id": 17,
      "tipo": "COMPRA",
      "cantidad": 30,
      "costo_unitario": 3.8,
      "fecha": "2026-11-03T09:30:00",
      "referencia": "CCF-10715",
      "usuario_id": 50,
      "id": 414
    },
    {
      "sucursal_id": 5,
      "item_id": 18,
      "tipo": "COMPRA",
      "cantidad": 40,
      "costo_unitario": 0.75,
      "fecha": "2026-11-03T09:30:00",
      "referencia": "CCF-10715",
      "usuario_id": 50,
      "id": 415
    },
    {
      "sucursal_id": 1,
      "item_id": 19,
      "tipo": "COMPRA",
      "cantidad": 30,
      "costo_unitario": 0.85,
      "fecha": "2026-11-05T09:30:00",
      "referencia": "CCF-10728",
      "usuario_id": 10,
      "id": 416
    },
    {
      "sucursal_id": 1,
      "item_id": 20,
      "tipo": "COMPRA",
      "cantidad": 40,
      "costo_unitario": 0.9,
      "fecha": "2026-11-05T09:30:00",
      "referencia": "CCF-10728",
      "usuario_id": 10,
      "id": 417
    },
    {
      "sucursal_id": 1,
      "item_id": 21,
      "tipo": "COMPRA",
      "cantidad": 50,
      "costo_unitario": 3.5,
      "fecha": "2026-11-05T09:30:00",
      "referencia": "CCF-10728",
      "usuario_id": 10,
      "id": 418
    },
    {
      "sucursal_id": 2,
      "item_id": 22,
      "tipo": "COMPRA",
      "cantidad": 40,
      "costo_unitario": 1.25,
      "fecha": "2026-11-07T09:30:00",
      "referencia": "CCF-10741",
      "usuario_id": 20,
      "id": 419
    },
    {
      "sucursal_id": 2,
      "item_id": 23,
      "tipo": "COMPRA",
      "cantidad": 50,
      "costo_unitario": 0.65,
      "fecha": "2026-11-07T09:30:00",
      "referencia": "CCF-10741",
      "usuario_id": 20,
      "id": 420
    },
    {
      "sucursal_id": 2,
      "item_id": 24,
      "tipo": "COMPRA",
      "cantidad": 60,
      "costo_unitario": 0.25,
      "fecha": "2026-11-07T09:30:00",
      "referencia": "CCF-10741",
      "usuario_id": 20,
      "id": 421
    },
    {
      "sucursal_id": 3,
      "item_id": 25,
      "tipo": "COMPRA",
      "cantidad": 50,
      "costo_unitario": 0.75,
      "fecha": "2026-11-09T09:30:00",
      "referencia": "CCF-10754",
      "usuario_id": 30,
      "id": 422
    },
    {
      "sucursal_id": 3,
      "item_id": 26,
      "tipo": "COMPRA",
      "cantidad": 60,
      "costo_unitario": 1.8,
      "fecha": "2026-11-09T09:30:00",
      "referencia": "CCF-10754",
      "usuario_id": 30,
      "id": 423
    },
    {
      "sucursal_id": 3,
      "item_id": 27,
      "tipo": "COMPRA",
      "cantidad": 20,
      "costo_unitario": 0.8,
      "fecha": "2026-11-09T09:30:00",
      "referencia": "CCF-10754",
      "usuario_id": 30,
      "id": 424
    },
    {
      "sucursal_id": 4,
      "item_id": 28,
      "tipo": "COMPRA",
      "cantidad": 60,
      "costo_unitario": 0.45,
      "fecha": "2026-11-11T09:30:00",
      "referencia": "CCF-10767",
      "usuario_id": 40,
      "id": 425
    },
    {
      "sucursal_id": 4,
      "item_id": 29,
      "tipo": "COMPRA",
      "cantidad": 20,
      "costo_unitario": 0.68,
      "fecha": "2026-11-11T09:30:00",
      "referencia": "CCF-10767",
      "usuario_id": 40,
      "id": 426
    },
    {
      "sucursal_id": 4,
      "item_id": 30,
      "tipo": "COMPRA",
      "cantidad": 30,
      "costo_unitario": 0.82,
      "fecha": "2026-11-11T09:30:00",
      "referencia": "CCF-10767",
      "usuario_id": 40,
      "id": 427
    },
    {
      "sucursal_id": 5,
      "item_id": 31,
      "tipo": "COMPRA",
      "cantidad": 20,
      "costo_unitario": 1.15,
      "fecha": "2026-11-13T09:30:00",
      "referencia": "CCF-10780",
      "usuario_id": 50,
      "id": 428
    },
    {
      "sucursal_id": 5,
      "item_id": 32,
      "tipo": "COMPRA",
      "cantidad": 30,
      "costo_unitario": 0.72,
      "fecha": "2026-11-13T09:30:00",
      "referencia": "CCF-10780",
      "usuario_id": 50,
      "id": 429
    },
    {
      "sucursal_id": 5,
      "item_id": 33,
      "tipo": "COMPRA",
      "cantidad": 40,
      "costo_unitario": 0.6,
      "fecha": "2026-11-13T09:30:00",
      "referencia": "CCF-10780",
      "usuario_id": 50,
      "id": 430
    },
    {
      "sucursal_id": 1,
      "item_id": 29,
      "tipo": "VENTA",
      "cantidad": 0.5,
      "costo_unitario": 0.68,
      "fecha": "2026-11-04T11:30:00",
      "referencia": "TK-S01-2026-000001",
      "usuario_id": 5,
      "id": 431
    },
    {
      "sucursal_id": 1,
      "item_id": 3,
      "tipo": "VENTA",
      "cantidad": 0.3,
      "costo_unitario": 3.2,
      "fecha": "2026-11-04T11:30:00",
      "referencia": "TK-S01-2026-000001",
      "usuario_id": 5,
      "id": 432
    },
    {
      "sucursal_id": 1,
      "item_id": 22,
      "tipo": "VENTA",
      "cantidad": 0.2,
      "costo_unitario": 1.25,
      "fecha": "2026-11-04T11:30:00",
      "referencia": "TK-S01-2026-000001",
      "usuario_id": 5,
      "id": 433
    },
    {
      "sucursal_id": 1,
      "item_id": 29,
      "tipo": "VENTA",
      "cantidad": 0.25,
      "costo_unitario": 0.68,
      "fecha": "2026-11-04T11:30:00",
      "referencia": "TK-S01-2026-000001",
      "usuario_id": 5,
      "id": 434
    },
    {
      "sucursal_id": 1,
      "item_id": 12,
      "tipo": "VENTA",
      "cantidad": 0.15,
      "costo_unitario": 2.75,
      "fecha": "2026-11-04T11:30:00",
      "referencia": "TK-S01-2026-000001",
      "usuario_id": 5,
      "id": 435
    },
    {
      "sucursal_id": 1,
      "item_id": 22,
      "tipo": "VENTA",
      "cantidad": 0.1,
      "costo_unitario": 1.25,
      "fecha": "2026-11-04T11:30:00",
      "referencia": "TK-S01-2026-000001",
      "usuario_id": 5,
      "id": 436
    },
    {
      "sucursal_id": 1,
      "item_id": 42,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 0.45,
      "fecha": "2026-11-04T11:30:00",
      "referencia": "TK-S01-2026-000001",
      "usuario_id": 5,
      "id": 437
    },
    {
      "sucursal_id": 1,
      "item_id": 29,
      "tipo": "VENTA",
      "cantidad": 0.5,
      "costo_unitario": 0.68,
      "fecha": "2026-11-04T18:45:00",
      "referencia": "TK-S01-2026-000002",
      "usuario_id": 6,
      "id": 438
    },
    {
      "sucursal_id": 1,
      "item_id": 12,
      "tipo": "VENTA",
      "cantidad": 0.3,
      "costo_unitario": 2.75,
      "fecha": "2026-11-04T18:45:00",
      "referencia": "TK-S01-2026-000002",
      "usuario_id": 6,
      "id": 439
    },
    {
      "sucursal_id": 1,
      "item_id": 9,
      "tipo": "VENTA",
      "cantidad": 0.2,
      "costo_unitario": 6.8,
      "fecha": "2026-11-04T18:45:00",
      "referencia": "TK-S01-2026-000002",
      "usuario_id": 6,
      "id": 440
    },
    {
      "sucursal_id": 1,
      "item_id": 30,
      "tipo": "VENTA",
      "cantidad": 0.25,
      "costo_unitario": 0.82,
      "fecha": "2026-11-04T18:45:00",
      "referencia": "TK-S01-2026-000002",
      "usuario_id": 6,
      "id": 441
    },
    {
      "sucursal_id": 1,
      "item_id": 12,
      "tipo": "VENTA",
      "cantidad": 0.15,
      "costo_unitario": 2.75,
      "fecha": "2026-11-04T18:45:00",
      "referencia": "TK-S01-2026-000002",
      "usuario_id": 6,
      "id": 442
    },
    {
      "sucursal_id": 1,
      "item_id": 22,
      "tipo": "VENTA",
      "cantidad": 0.1,
      "costo_unitario": 1.25,
      "fecha": "2026-11-04T18:45:00",
      "referencia": "TK-S01-2026-000002",
      "usuario_id": 6,
      "id": 443
    },
    {
      "sucursal_id": 1,
      "item_id": 43,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 0.42,
      "fecha": "2026-11-04T18:45:00",
      "referencia": "TK-S01-2026-000002",
      "usuario_id": 6,
      "id": 444
    },
    {
      "sucursal_id": 2,
      "item_id": 29,
      "tipo": "VENTA",
      "cantidad": 0.5,
      "costo_unitario": 0.68,
      "fecha": "2026-11-05T11:30:00",
      "referencia": "FCF-S02-2026-000001",
      "usuario_id": 11,
      "id": 445
    },
    {
      "sucursal_id": 2,
      "item_id": 12,
      "tipo": "VENTA",
      "cantidad": 0.3,
      "costo_unitario": 2.75,
      "fecha": "2026-11-05T11:30:00",
      "referencia": "FCF-S02-2026-000001",
      "usuario_id": 11,
      "id": 446
    },
    {
      "sucursal_id": 2,
      "item_id": 22,
      "tipo": "VENTA",
      "cantidad": 0.2,
      "costo_unitario": 1.25,
      "fecha": "2026-11-05T11:30:00",
      "referencia": "FCF-S02-2026-000001",
      "usuario_id": 11,
      "id": 447
    },
    {
      "sucursal_id": 2,
      "item_id": 16,
      "tipo": "VENTA",
      "cantidad": 0.167,
      "costo_unitario": 4.2,
      "fecha": "2026-11-05T11:30:00",
      "referencia": "FCF-S02-2026-000001",
      "usuario_id": 11,
      "id": 448
    },
    {
      "sucursal_id": 2,
      "item_id": 31,
      "tipo": "VENTA",
      "cantidad": 0.2,
      "costo_unitario": 1.15,
      "fecha": "2026-11-05T11:30:00",
      "referencia": "FCF-S02-2026-000001",
      "usuario_id": 11,
      "id": 449
    },
    {
      "sucursal_id": 2,
      "item_id": 14,
      "tipo": "VENTA",
      "cantidad": 0.08,
      "costo_unitario": 3.5,
      "fecha": "2026-11-05T11:30:00",
      "referencia": "FCF-S02-2026-000001",
      "usuario_id": 11,
      "id": 450
    },
    {
      "sucursal_id": 2,
      "item_id": 44,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 0.43,
      "fecha": "2026-11-05T11:30:00",
      "referencia": "FCF-S02-2026-000001",
      "usuario_id": 11,
      "id": 451
    },
    {
      "sucursal_id": 2,
      "item_id": 16,
      "tipo": "VENTA",
      "cantidad": 0.334,
      "costo_unitario": 4.2,
      "fecha": "2026-11-05T18:45:00",
      "referencia": "TK-S02-2026-000001",
      "usuario_id": 15,
      "id": 452
    },
    {
      "sucursal_id": 2,
      "item_id": 31,
      "tipo": "VENTA",
      "cantidad": 0.4,
      "costo_unitario": 1.15,
      "fecha": "2026-11-05T18:45:00",
      "referencia": "TK-S02-2026-000001",
      "usuario_id": 15,
      "id": 453
    },
    {
      "sucursal_id": 2,
      "item_id": 14,
      "tipo": "VENTA",
      "cantidad": 0.16,
      "costo_unitario": 3.5,
      "fecha": "2026-11-05T18:45:00",
      "referencia": "TK-S02-2026-000001",
      "usuario_id": 15,
      "id": 454
    },
    {
      "sucursal_id": 2,
      "item_id": 16,
      "tipo": "VENTA",
      "cantidad": 0.167,
      "costo_unitario": 4.2,
      "fecha": "2026-11-05T18:45:00",
      "referencia": "TK-S02-2026-000001",
      "usuario_id": 15,
      "id": 455
    },
    {
      "sucursal_id": 2,
      "item_id": 31,
      "tipo": "VENTA",
      "cantidad": 0.2,
      "costo_unitario": 1.15,
      "fecha": "2026-11-05T18:45:00",
      "referencia": "TK-S02-2026-000001",
      "usuario_id": 15,
      "id": 456
    },
    {
      "sucursal_id": 2,
      "item_id": 14,
      "tipo": "VENTA",
      "cantidad": 0.08,
      "costo_unitario": 3.5,
      "fecha": "2026-11-05T18:45:00",
      "referencia": "TK-S02-2026-000001",
      "usuario_id": 15,
      "id": 457
    },
    {
      "sucursal_id": 2,
      "item_id": 45,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 0.25,
      "fecha": "2026-11-05T18:45:00",
      "referencia": "TK-S02-2026-000001",
      "usuario_id": 15,
      "id": 458
    },
    {
      "sucursal_id": 3,
      "item_id": 16,
      "tipo": "VENTA",
      "cantidad": 0.334,
      "costo_unitario": 4.2,
      "fecha": "2026-11-06T11:30:00",
      "referencia": "CCF-S03-2026-000001",
      "usuario_id": 26,
      "id": 459
    },
    {
      "sucursal_id": 3,
      "item_id": 31,
      "tipo": "VENTA",
      "cantidad": 0.4,
      "costo_unitario": 1.15,
      "fecha": "2026-11-06T11:30:00",
      "referencia": "CCF-S03-2026-000001",
      "usuario_id": 26,
      "id": 460
    },
    {
      "sucursal_id": 3,
      "item_id": 14,
      "tipo": "VENTA",
      "cantidad": 0.16,
      "costo_unitario": 3.5,
      "fecha": "2026-11-06T11:30:00",
      "referencia": "CCF-S03-2026-000001",
      "usuario_id": 26,
      "id": 461
    },
    {
      "sucursal_id": 3,
      "item_id": 1,
      "tipo": "VENTA",
      "cantidad": 0.5,
      "costo_unitario": 4.85,
      "fecha": "2026-11-06T11:30:00",
      "referencia": "CCF-S03-2026-000001",
      "usuario_id": 26,
      "id": 462
    },
    {
      "sucursal_id": 3,
      "item_id": 19,
      "tipo": "VENTA",
      "cantidad": 0.1,
      "costo_unitario": 0.85,
      "fecha": "2026-11-06T11:30:00",
      "referencia": "CCF-S03-2026-000001",
      "usuario_id": 26,
      "id": 463
    },
    {
      "sucursal_id": 3,
      "item_id": 34,
      "tipo": "VENTA",
      "cantidad": 0.05,
      "costo_unitario": 2.35,
      "fecha": "2026-11-06T11:30:00",
      "referencia": "CCF-S03-2026-000001",
      "usuario_id": 26,
      "id": 464
    },
    {
      "sucursal_id": 3,
      "item_id": 46,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 0.95,
      "fecha": "2026-11-06T11:30:00",
      "referencia": "CCF-S03-2026-000001",
      "usuario_id": 26,
      "id": 465
    },
    {
      "sucursal_id": 3,
      "item_id": 1,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 4.85,
      "fecha": "2026-11-06T18:45:00",
      "referencia": "FCF-S03-2026-000001",
      "usuario_id": 21,
      "id": 466
    },
    {
      "sucursal_id": 3,
      "item_id": 19,
      "tipo": "VENTA",
      "cantidad": 0.2,
      "costo_unitario": 0.85,
      "fecha": "2026-11-06T18:45:00",
      "referencia": "FCF-S03-2026-000001",
      "usuario_id": 21,
      "id": 467
    },
    {
      "sucursal_id": 3,
      "item_id": 34,
      "tipo": "VENTA",
      "cantidad": 0.1,
      "costo_unitario": 2.35,
      "fecha": "2026-11-06T18:45:00",
      "referencia": "FCF-S03-2026-000001",
      "usuario_id": 21,
      "id": 468
    },
    {
      "sucursal_id": 3,
      "item_id": 1,
      "tipo": "VENTA",
      "cantidad": 0.5,
      "costo_unitario": 4.85,
      "fecha": "2026-11-06T18:45:00",
      "referencia": "FCF-S03-2026-000001",
      "usuario_id": 21,
      "id": 469
    },
    {
      "sucursal_id": 3,
      "item_id": 19,
      "tipo": "VENTA",
      "cantidad": 0.1,
      "costo_unitario": 0.85,
      "fecha": "2026-11-06T18:45:00",
      "referencia": "FCF-S03-2026-000001",
      "usuario_id": 21,
      "id": 470
    },
    {
      "sucursal_id": 3,
      "item_id": 34,
      "tipo": "VENTA",
      "cantidad": 0.05,
      "costo_unitario": 2.35,
      "fecha": "2026-11-06T18:45:00",
      "referencia": "FCF-S03-2026-000001",
      "usuario_id": 21,
      "id": 471
    },
    {
      "sucursal_id": 3,
      "item_id": 47,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 1.15,
      "fecha": "2026-11-06T18:45:00",
      "referencia": "FCF-S03-2026-000001",
      "usuario_id": 21,
      "id": 472
    },
    {
      "sucursal_id": 4,
      "item_id": 1,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 4.85,
      "fecha": "2026-11-07T11:30:00",
      "referencia": "TK-S04-2026-000001",
      "usuario_id": 35,
      "id": 473
    },
    {
      "sucursal_id": 4,
      "item_id": 19,
      "tipo": "VENTA",
      "cantidad": 0.2,
      "costo_unitario": 0.85,
      "fecha": "2026-11-07T11:30:00",
      "referencia": "TK-S04-2026-000001",
      "usuario_id": 35,
      "id": 474
    },
    {
      "sucursal_id": 4,
      "item_id": 34,
      "tipo": "VENTA",
      "cantidad": 0.1,
      "costo_unitario": 2.35,
      "fecha": "2026-11-07T11:30:00",
      "referencia": "TK-S04-2026-000001",
      "usuario_id": 35,
      "id": 475
    },
    {
      "sucursal_id": 4,
      "item_id": 1,
      "tipo": "VENTA",
      "cantidad": 0.5,
      "costo_unitario": 4.85,
      "fecha": "2026-11-07T11:30:00",
      "referencia": "TK-S04-2026-000001",
      "usuario_id": 35,
      "id": 476
    },
    {
      "sucursal_id": 4,
      "item_id": 19,
      "tipo": "VENTA",
      "cantidad": 0.1,
      "costo_unitario": 0.85,
      "fecha": "2026-11-07T11:30:00",
      "referencia": "TK-S04-2026-000001",
      "usuario_id": 35,
      "id": 477
    },
    {
      "sucursal_id": 4,
      "item_id": 34,
      "tipo": "VENTA",
      "cantidad": 0.05,
      "costo_unitario": 2.35,
      "fecha": "2026-11-07T11:30:00",
      "referencia": "TK-S04-2026-000001",
      "usuario_id": 35,
      "id": 478
    },
    {
      "sucursal_id": 4,
      "item_id": 48,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 0.95,
      "fecha": "2026-11-07T11:30:00",
      "referencia": "TK-S04-2026-000001",
      "usuario_id": 35,
      "id": 479
    },
    {
      "sucursal_id": 4,
      "item_id": 8,
      "tipo": "VENTA",
      "cantidad": 1.5,
      "costo_unitario": 5.2,
      "fecha": "2026-11-07T18:45:00",
      "referencia": "TK-S04-2026-000002",
      "usuario_id": 36,
      "id": 480
    },
    {
      "sucursal_id": 4,
      "item_id": 26,
      "tipo": "VENTA",
      "cantidad": 0.3,
      "costo_unitario": 1.8,
      "fecha": "2026-11-07T18:45:00",
      "referencia": "TK-S04-2026-000002",
      "usuario_id": 36,
      "id": 481
    },
    {
      "sucursal_id": 4,
      "item_id": 18,
      "tipo": "VENTA",
      "cantidad": 0.3,
      "costo_unitario": 0.75,
      "fecha": "2026-11-07T18:45:00",
      "referencia": "TK-S04-2026-000002",
      "usuario_id": 36,
      "id": 482
    },
    {
      "sucursal_id": 4,
      "item_id": 9,
      "tipo": "VENTA",
      "cantidad": 0.75,
      "costo_unitario": 6.8,
      "fecha": "2026-11-07T18:45:00",
      "referencia": "TK-S04-2026-000002",
      "usuario_id": 36,
      "id": 483
    },
    {
      "sucursal_id": 4,
      "item_id": 26,
      "tipo": "VENTA",
      "cantidad": 0.15,
      "costo_unitario": 1.8,
      "fecha": "2026-11-07T18:45:00",
      "referencia": "TK-S04-2026-000002",
      "usuario_id": 36,
      "id": 484
    },
    {
      "sucursal_id": 4,
      "item_id": 18,
      "tipo": "VENTA",
      "cantidad": 0.15,
      "costo_unitario": 0.75,
      "fecha": "2026-11-07T18:45:00",
      "referencia": "TK-S04-2026-000002",
      "usuario_id": 36,
      "id": 485
    },
    {
      "sucursal_id": 4,
      "item_id": 49,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 0.55,
      "fecha": "2026-11-07T18:45:00",
      "referencia": "TK-S04-2026-000002",
      "usuario_id": 36,
      "id": 486
    },
    {
      "sucursal_id": 5,
      "item_id": 8,
      "tipo": "VENTA",
      "cantidad": 1.5,
      "costo_unitario": 5.2,
      "fecha": "2026-11-08T11:30:00",
      "referencia": "FCF-S05-2026-000001",
      "usuario_id": 45,
      "id": 487
    },
    {
      "sucursal_id": 5,
      "item_id": 26,
      "tipo": "VENTA",
      "cantidad": 0.3,
      "costo_unitario": 1.8,
      "fecha": "2026-11-08T11:30:00",
      "referencia": "FCF-S05-2026-000001",
      "usuario_id": 45,
      "id": 488
    },
    {
      "sucursal_id": 5,
      "item_id": 18,
      "tipo": "VENTA",
      "cantidad": 0.3,
      "costo_unitario": 0.75,
      "fecha": "2026-11-08T11:30:00",
      "referencia": "FCF-S05-2026-000001",
      "usuario_id": 45,
      "id": 489
    },
    {
      "sucursal_id": 5,
      "item_id": 8,
      "tipo": "VENTA",
      "cantidad": 0.75,
      "costo_unitario": 5.2,
      "fecha": "2026-11-08T11:30:00",
      "referencia": "FCF-S05-2026-000001",
      "usuario_id": 45,
      "id": 490
    },
    {
      "sucursal_id": 5,
      "item_id": 26,
      "tipo": "VENTA",
      "cantidad": 0.15,
      "costo_unitario": 1.8,
      "fecha": "2026-11-08T11:30:00",
      "referencia": "FCF-S05-2026-000001",
      "usuario_id": 45,
      "id": 491
    },
    {
      "sucursal_id": 5,
      "item_id": 18,
      "tipo": "VENTA",
      "cantidad": 0.15,
      "costo_unitario": 0.75,
      "fecha": "2026-11-08T11:30:00",
      "referencia": "FCF-S05-2026-000001",
      "usuario_id": 45,
      "id": 492
    },
    {
      "sucursal_id": 5,
      "item_id": 50,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 0.52,
      "fecha": "2026-11-08T11:30:00",
      "referencia": "FCF-S05-2026-000001",
      "usuario_id": 45,
      "id": 493
    },
    {
      "sucursal_id": 5,
      "item_id": 6,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 3.6,
      "fecha": "2026-11-08T18:45:00",
      "referencia": "CCF-S05-2026-000001",
      "usuario_id": 46,
      "id": 494
    },
    {
      "sucursal_id": 5,
      "item_id": 27,
      "tipo": "VENTA",
      "cantidad": 0.4,
      "costo_unitario": 0.8,
      "fecha": "2026-11-08T18:45:00",
      "referencia": "CCF-S05-2026-000001",
      "usuario_id": 46,
      "id": 495
    },
    {
      "sucursal_id": 5,
      "item_id": 28,
      "tipo": "VENTA",
      "cantidad": 0.5,
      "costo_unitario": 0.45,
      "fecha": "2026-11-08T18:45:00",
      "referencia": "CCF-S05-2026-000001",
      "usuario_id": 46,
      "id": 496
    },
    {
      "sucursal_id": 5,
      "item_id": 7,
      "tipo": "VENTA",
      "cantidad": 0.5,
      "costo_unitario": 6.5,
      "fecha": "2026-11-08T18:45:00",
      "referencia": "CCF-S05-2026-000001",
      "usuario_id": 46,
      "id": 497
    },
    {
      "sucursal_id": 5,
      "item_id": 27,
      "tipo": "VENTA",
      "cantidad": 0.2,
      "costo_unitario": 0.8,
      "fecha": "2026-11-08T18:45:00",
      "referencia": "CCF-S05-2026-000001",
      "usuario_id": 46,
      "id": 498
    },
    {
      "sucursal_id": 5,
      "item_id": 28,
      "tipo": "VENTA",
      "cantidad": 0.25,
      "costo_unitario": 0.45,
      "fecha": "2026-11-08T18:45:00",
      "referencia": "CCF-S05-2026-000001",
      "usuario_id": 46,
      "id": 499
    },
    {
      "sucursal_id": 5,
      "item_id": 41,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 0.45,
      "fecha": "2026-11-08T18:45:00",
      "referencia": "CCF-S05-2026-000001",
      "usuario_id": 46,
      "id": 500
    },
    {
      "sucursal_id": 1,
      "item_id": 6,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 3.6,
      "fecha": "2026-11-09T11:30:00",
      "referencia": "TK-S01-2026-000003",
      "usuario_id": 6,
      "id": 501
    },
    {
      "sucursal_id": 1,
      "item_id": 27,
      "tipo": "VENTA",
      "cantidad": 0.4,
      "costo_unitario": 0.8,
      "fecha": "2026-11-09T11:30:00",
      "referencia": "TK-S01-2026-000003",
      "usuario_id": 6,
      "id": 502
    },
    {
      "sucursal_id": 1,
      "item_id": 28,
      "tipo": "VENTA",
      "cantidad": 0.5,
      "costo_unitario": 0.45,
      "fecha": "2026-11-09T11:30:00",
      "referencia": "TK-S01-2026-000003",
      "usuario_id": 6,
      "id": 503
    },
    {
      "sucursal_id": 1,
      "item_id": 6,
      "tipo": "VENTA",
      "cantidad": 0.5,
      "costo_unitario": 3.6,
      "fecha": "2026-11-09T11:30:00",
      "referencia": "TK-S01-2026-000003",
      "usuario_id": 6,
      "id": 504
    },
    {
      "sucursal_id": 1,
      "item_id": 27,
      "tipo": "VENTA",
      "cantidad": 0.2,
      "costo_unitario": 0.8,
      "fecha": "2026-11-09T11:30:00",
      "referencia": "TK-S01-2026-000003",
      "usuario_id": 6,
      "id": 505
    },
    {
      "sucursal_id": 1,
      "item_id": 28,
      "tipo": "VENTA",
      "cantidad": 0.25,
      "costo_unitario": 0.45,
      "fecha": "2026-11-09T11:30:00",
      "referencia": "TK-S01-2026-000003",
      "usuario_id": 6,
      "id": 506
    },
    {
      "sucursal_id": 1,
      "item_id": 42,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 0.45,
      "fecha": "2026-11-09T11:30:00",
      "referencia": "TK-S01-2026-000003",
      "usuario_id": 6,
      "id": 507
    },
    {
      "sucursal_id": 2,
      "item_id": 2,
      "tipo": "VENTA",
      "cantidad": 0.9,
      "costo_unitario": 2.45,
      "fecha": "2026-11-10T11:30:00",
      "referencia": "TK-S02-2026-000002",
      "usuario_id": 15,
      "id": 508
    },
    {
      "sucursal_id": 2,
      "item_id": 32,
      "tipo": "VENTA",
      "cantidad": 0.5,
      "costo_unitario": 0.72,
      "fecha": "2026-11-10T11:30:00",
      "referencia": "TK-S02-2026-000002",
      "usuario_id": 15,
      "id": 509
    },
    {
      "sucursal_id": 2,
      "item_id": 18,
      "tipo": "VENTA",
      "cantidad": 0.3,
      "costo_unitario": 0.75,
      "fecha": "2026-11-10T11:30:00",
      "referencia": "TK-S02-2026-000002",
      "usuario_id": 15,
      "id": 510
    },
    {
      "sucursal_id": 2,
      "item_id": 23,
      "tipo": "VENTA",
      "cantidad": 0.5,
      "costo_unitario": 0.65,
      "fecha": "2026-11-10T11:30:00",
      "referencia": "TK-S02-2026-000002",
      "usuario_id": 15,
      "id": 511
    },
    {
      "sucursal_id": 2,
      "item_id": 3,
      "tipo": "VENTA",
      "cantidad": 0.2,
      "costo_unitario": 3.2,
      "fecha": "2026-11-10T11:30:00",
      "referencia": "TK-S02-2026-000002",
      "usuario_id": 15,
      "id": 512
    },
    {
      "sucursal_id": 2,
      "item_id": 18,
      "tipo": "VENTA",
      "cantidad": 0.1,
      "costo_unitario": 0.75,
      "fecha": "2026-11-10T11:30:00",
      "referencia": "TK-S02-2026-000002",
      "usuario_id": 15,
      "id": 513
    },
    {
      "sucursal_id": 2,
      "item_id": 44,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 0.43,
      "fecha": "2026-11-10T11:30:00",
      "referencia": "TK-S02-2026-000002",
      "usuario_id": 15,
      "id": 514
    },
    {
      "sucursal_id": 2,
      "item_id": 23,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 0.65,
      "fecha": "2026-11-10T18:45:00",
      "referencia": "TK-S02-2026-000003",
      "usuario_id": 16,
      "id": 515
    },
    {
      "sucursal_id": 2,
      "item_id": 3,
      "tipo": "VENTA",
      "cantidad": 0.4,
      "costo_unitario": 3.2,
      "fecha": "2026-11-10T18:45:00",
      "referencia": "TK-S02-2026-000003",
      "usuario_id": 16,
      "id": 516
    },
    {
      "sucursal_id": 2,
      "item_id": 18,
      "tipo": "VENTA",
      "cantidad": 0.2,
      "costo_unitario": 0.75,
      "fecha": "2026-11-10T18:45:00",
      "referencia": "TK-S02-2026-000003",
      "usuario_id": 16,
      "id": 517
    },
    {
      "sucursal_id": 2,
      "item_id": 23,
      "tipo": "VENTA",
      "cantidad": 0.5,
      "costo_unitario": 0.65,
      "fecha": "2026-11-10T18:45:00",
      "referencia": "TK-S02-2026-000003",
      "usuario_id": 16,
      "id": 518
    },
    {
      "sucursal_id": 2,
      "item_id": 3,
      "tipo": "VENTA",
      "cantidad": 0.2,
      "costo_unitario": 3.2,
      "fecha": "2026-11-10T18:45:00",
      "referencia": "TK-S02-2026-000003",
      "usuario_id": 16,
      "id": 519
    },
    {
      "sucursal_id": 2,
      "item_id": 18,
      "tipo": "VENTA",
      "cantidad": 0.1,
      "costo_unitario": 0.75,
      "fecha": "2026-11-10T18:45:00",
      "referencia": "TK-S02-2026-000003",
      "usuario_id": 16,
      "id": 520
    },
    {
      "sucursal_id": 2,
      "item_id": 45,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 0.25,
      "fecha": "2026-11-10T18:45:00",
      "referencia": "TK-S02-2026-000003",
      "usuario_id": 16,
      "id": 521
    },
    {
      "sucursal_id": 3,
      "item_id": 40,
      "tipo": "VENTA",
      "cantidad": 0.12,
      "costo_unitario": 2.4,
      "fecha": "2026-11-11T11:30:00",
      "referencia": "CCF-S03-2026-000002",
      "usuario_id": 21,
      "id": 522
    },
    {
      "sucursal_id": 3,
      "item_id": 33,
      "tipo": "VENTA",
      "cantidad": 0.1,
      "costo_unitario": 0.6,
      "fecha": "2026-11-11T11:30:00",
      "referencia": "CCF-S03-2026-000002",
      "usuario_id": 21,
      "id": 523
    },
    {
      "sucursal_id": 3,
      "item_id": 39,
      "tipo": "VENTA",
      "cantidad": 0.16,
      "costo_unitario": 3.25,
      "fecha": "2026-11-11T11:30:00",
      "referencia": "CCF-S03-2026-000002",
      "usuario_id": 21,
      "id": 524
    },
    {
      "sucursal_id": 3,
      "item_id": 26,
      "tipo": "VENTA",
      "cantidad": 0.06,
      "costo_unitario": 1.8,
      "fecha": "2026-11-11T11:30:00",
      "referencia": "CCF-S03-2026-000002",
      "usuario_id": 21,
      "id": 525
    },
    {
      "sucursal_id": 3,
      "item_id": 33,
      "tipo": "VENTA",
      "cantidad": 0.05,
      "costo_unitario": 0.6,
      "fecha": "2026-11-11T11:30:00",
      "referencia": "CCF-S03-2026-000002",
      "usuario_id": 21,
      "id": 526
    },
    {
      "sucursal_id": 3,
      "item_id": 39,
      "tipo": "VENTA",
      "cantidad": 0.08,
      "costo_unitario": 3.25,
      "fecha": "2026-11-11T11:30:00",
      "referencia": "CCF-S03-2026-000002",
      "usuario_id": 21,
      "id": 527
    },
    {
      "sucursal_id": 3,
      "item_id": 46,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 0.95,
      "fecha": "2026-11-11T11:30:00",
      "referencia": "CCF-S03-2026-000002",
      "usuario_id": 21,
      "id": 528
    },
    {
      "sucursal_id": 3,
      "item_id": 38,
      "tipo": "VENTA",
      "cantidad": 0.12,
      "costo_unitario": 4.9,
      "fecha": "2026-11-11T18:45:00",
      "referencia": "TK-S03-2026-000001",
      "usuario_id": 25,
      "id": 529
    },
    {
      "sucursal_id": 3,
      "item_id": 33,
      "tipo": "VENTA",
      "cantidad": 0.1,
      "costo_unitario": 0.6,
      "fecha": "2026-11-11T18:45:00",
      "referencia": "TK-S03-2026-000001",
      "usuario_id": 25,
      "id": 530
    },
    {
      "sucursal_id": 3,
      "item_id": 39,
      "tipo": "VENTA",
      "cantidad": 0.16,
      "costo_unitario": 3.25,
      "fecha": "2026-11-11T18:45:00",
      "referencia": "TK-S03-2026-000001",
      "usuario_id": 25,
      "id": 531
    },
    {
      "sucursal_id": 3,
      "item_id": 24,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 0.25,
      "fecha": "2026-11-11T18:45:00",
      "referencia": "TK-S03-2026-000001",
      "usuario_id": 25,
      "id": 532
    },
    {
      "sucursal_id": 3,
      "item_id": 14,
      "tipo": "VENTA",
      "cantidad": 0.05,
      "costo_unitario": 3.5,
      "fecha": "2026-11-11T18:45:00",
      "referencia": "TK-S03-2026-000001",
      "usuario_id": 25,
      "id": 533
    },
    {
      "sucursal_id": 3,
      "item_id": 33,
      "tipo": "VENTA",
      "cantidad": 0.08,
      "costo_unitario": 0.6,
      "fecha": "2026-11-11T18:45:00",
      "referencia": "TK-S03-2026-000001",
      "usuario_id": 25,
      "id": 534
    },
    {
      "sucursal_id": 3,
      "item_id": 47,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 1.15,
      "fecha": "2026-11-11T18:45:00",
      "referencia": "TK-S03-2026-000001",
      "usuario_id": 25,
      "id": 535
    },
    {
      "sucursal_id": 4,
      "item_id": 29,
      "tipo": "VENTA",
      "cantidad": 0.5,
      "costo_unitario": 0.68,
      "fecha": "2026-11-12T11:30:00",
      "referencia": "TK-S04-2026-000003",
      "usuario_id": 36,
      "id": 536
    },
    {
      "sucursal_id": 4,
      "item_id": 12,
      "tipo": "VENTA",
      "cantidad": 0.3,
      "costo_unitario": 2.75,
      "fecha": "2026-11-12T11:30:00",
      "referencia": "TK-S04-2026-000003",
      "usuario_id": 36,
      "id": 537
    },
    {
      "sucursal_id": 4,
      "item_id": 21,
      "tipo": "VENTA",
      "cantidad": 0.2,
      "costo_unitario": 3.5,
      "fecha": "2026-11-12T11:30:00",
      "referencia": "TK-S04-2026-000003",
      "usuario_id": 36,
      "id": 538
    },
    {
      "sucursal_id": 4,
      "item_id": 29,
      "tipo": "VENTA",
      "cantidad": 0.25,
      "costo_unitario": 0.68,
      "fecha": "2026-11-12T11:30:00",
      "referencia": "TK-S04-2026-000003",
      "usuario_id": 36,
      "id": 539
    },
    {
      "sucursal_id": 4,
      "item_id": 12,
      "tipo": "VENTA",
      "cantidad": 0.15,
      "costo_unitario": 2.75,
      "fecha": "2026-11-12T11:30:00",
      "referencia": "TK-S04-2026-000003",
      "usuario_id": 36,
      "id": 540
    },
    {
      "sucursal_id": 4,
      "item_id": 22,
      "tipo": "VENTA",
      "cantidad": 0.1,
      "costo_unitario": 1.25,
      "fecha": "2026-11-12T11:30:00",
      "referencia": "TK-S04-2026-000003",
      "usuario_id": 36,
      "id": 541
    },
    {
      "sucursal_id": 4,
      "item_id": 48,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 0.95,
      "fecha": "2026-11-12T11:30:00",
      "referencia": "TK-S04-2026-000003",
      "usuario_id": 36,
      "id": 542
    },
    {
      "sucursal_id": 4,
      "item_id": 29,
      "tipo": "VENTA",
      "cantidad": 0.5,
      "costo_unitario": 0.68,
      "fecha": "2026-11-12T18:45:00",
      "referencia": "FCF-S04-2026-000001",
      "usuario_id": 31,
      "id": 543
    },
    {
      "sucursal_id": 4,
      "item_id": 12,
      "tipo": "VENTA",
      "cantidad": 0.3,
      "costo_unitario": 2.75,
      "fecha": "2026-11-12T18:45:00",
      "referencia": "FCF-S04-2026-000001",
      "usuario_id": 31,
      "id": 544
    },
    {
      "sucursal_id": 4,
      "item_id": 22,
      "tipo": "VENTA",
      "cantidad": 0.2,
      "costo_unitario": 1.25,
      "fecha": "2026-11-12T18:45:00",
      "referencia": "FCF-S04-2026-000001",
      "usuario_id": 31,
      "id": 545
    },
    {
      "sucursal_id": 4,
      "item_id": 29,
      "tipo": "VENTA",
      "cantidad": 0.25,
      "costo_unitario": 0.68,
      "fecha": "2026-11-12T18:45:00",
      "referencia": "FCF-S04-2026-000001",
      "usuario_id": 31,
      "id": 546
    },
    {
      "sucursal_id": 4,
      "item_id": 12,
      "tipo": "VENTA",
      "cantidad": 0.15,
      "costo_unitario": 2.75,
      "fecha": "2026-11-12T18:45:00",
      "referencia": "FCF-S04-2026-000001",
      "usuario_id": 31,
      "id": 547
    },
    {
      "sucursal_id": 4,
      "item_id": 22,
      "tipo": "VENTA",
      "cantidad": 0.1,
      "costo_unitario": 1.25,
      "fecha": "2026-11-12T18:45:00",
      "referencia": "FCF-S04-2026-000001",
      "usuario_id": 31,
      "id": 548
    },
    {
      "sucursal_id": 4,
      "item_id": 49,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 0.55,
      "fecha": "2026-11-12T18:45:00",
      "referencia": "FCF-S04-2026-000001",
      "usuario_id": 31,
      "id": 549
    },
    {
      "sucursal_id": 5,
      "item_id": 30,
      "tipo": "VENTA",
      "cantidad": 0.5,
      "costo_unitario": 0.82,
      "fecha": "2026-11-13T11:30:00",
      "referencia": "TK-S05-2026-000001",
      "usuario_id": 50,
      "id": 550
    },
    {
      "sucursal_id": 5,
      "item_id": 12,
      "tipo": "VENTA",
      "cantidad": 0.3,
      "costo_unitario": 2.75,
      "fecha": "2026-11-13T11:30:00",
      "referencia": "TK-S05-2026-000001",
      "usuario_id": 50,
      "id": 551
    },
    {
      "sucursal_id": 5,
      "item_id": 22,
      "tipo": "VENTA",
      "cantidad": 0.2,
      "costo_unitario": 1.25,
      "fecha": "2026-11-13T11:30:00",
      "referencia": "TK-S05-2026-000001",
      "usuario_id": 50,
      "id": 552
    },
    {
      "sucursal_id": 5,
      "item_id": 30,
      "tipo": "VENTA",
      "cantidad": 0.25,
      "costo_unitario": 0.82,
      "fecha": "2026-11-13T11:30:00",
      "referencia": "TK-S05-2026-000001",
      "usuario_id": 50,
      "id": 553
    },
    {
      "sucursal_id": 5,
      "item_id": 12,
      "tipo": "VENTA",
      "cantidad": 0.15,
      "costo_unitario": 2.75,
      "fecha": "2026-11-13T11:30:00",
      "referencia": "TK-S05-2026-000001",
      "usuario_id": 50,
      "id": 554
    },
    {
      "sucursal_id": 5,
      "item_id": 22,
      "tipo": "VENTA",
      "cantidad": 0.1,
      "costo_unitario": 1.25,
      "fecha": "2026-11-13T11:30:00",
      "referencia": "TK-S05-2026-000001",
      "usuario_id": 50,
      "id": 555
    },
    {
      "sucursal_id": 5,
      "item_id": 50,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 0.52,
      "fecha": "2026-11-13T11:30:00",
      "referencia": "TK-S05-2026-000001",
      "usuario_id": 50,
      "id": 556
    },
    {
      "sucursal_id": 5,
      "item_id": 16,
      "tipo": "VENTA",
      "cantidad": 0.334,
      "costo_unitario": 4.2,
      "fecha": "2026-11-13T18:45:00",
      "referencia": "CCF-S05-2026-000002",
      "usuario_id": 41,
      "id": 557
    },
    {
      "sucursal_id": 5,
      "item_id": 31,
      "tipo": "VENTA",
      "cantidad": 0.4,
      "costo_unitario": 1.15,
      "fecha": "2026-11-13T18:45:00",
      "referencia": "CCF-S05-2026-000002",
      "usuario_id": 41,
      "id": 558
    },
    {
      "sucursal_id": 5,
      "item_id": 14,
      "tipo": "VENTA",
      "cantidad": 0.16,
      "costo_unitario": 3.5,
      "fecha": "2026-11-13T18:45:00",
      "referencia": "CCF-S05-2026-000002",
      "usuario_id": 41,
      "id": 559
    },
    {
      "sucursal_id": 5,
      "item_id": 16,
      "tipo": "VENTA",
      "cantidad": 0.167,
      "costo_unitario": 4.2,
      "fecha": "2026-11-13T18:45:00",
      "referencia": "CCF-S05-2026-000002",
      "usuario_id": 41,
      "id": 560
    },
    {
      "sucursal_id": 5,
      "item_id": 5,
      "tipo": "VENTA",
      "cantidad": 0.2,
      "costo_unitario": 3.4,
      "fecha": "2026-11-13T18:45:00",
      "referencia": "CCF-S05-2026-000002",
      "usuario_id": 41,
      "id": 561
    },
    {
      "sucursal_id": 5,
      "item_id": 14,
      "tipo": "VENTA",
      "cantidad": 0.08,
      "costo_unitario": 3.5,
      "fecha": "2026-11-13T18:45:00",
      "referencia": "CCF-S05-2026-000002",
      "usuario_id": 41,
      "id": 562
    },
    {
      "sucursal_id": 5,
      "item_id": 41,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 0.45,
      "fecha": "2026-11-13T18:45:00",
      "referencia": "CCF-S05-2026-000002",
      "usuario_id": 41,
      "id": 563
    },
    {
      "sucursal_id": 1,
      "item_id": 16,
      "tipo": "VENTA",
      "cantidad": 0.334,
      "costo_unitario": 4.2,
      "fecha": "2026-11-14T11:30:00",
      "referencia": "FCF-S01-2026-000002",
      "usuario_id": 1,
      "id": 564
    },
    {
      "sucursal_id": 1,
      "item_id": 31,
      "tipo": "VENTA",
      "cantidad": 0.4,
      "costo_unitario": 1.15,
      "fecha": "2026-11-14T11:30:00",
      "referencia": "FCF-S01-2026-000002",
      "usuario_id": 1,
      "id": 565
    },
    {
      "sucursal_id": 1,
      "item_id": 14,
      "tipo": "VENTA",
      "cantidad": 0.16,
      "costo_unitario": 3.5,
      "fecha": "2026-11-14T11:30:00",
      "referencia": "FCF-S01-2026-000002",
      "usuario_id": 1,
      "id": 566
    },
    {
      "sucursal_id": 1,
      "item_id": 16,
      "tipo": "VENTA",
      "cantidad": 0.167,
      "costo_unitario": 4.2,
      "fecha": "2026-11-14T11:30:00",
      "referencia": "FCF-S01-2026-000002",
      "usuario_id": 1,
      "id": 567
    },
    {
      "sucursal_id": 1,
      "item_id": 31,
      "tipo": "VENTA",
      "cantidad": 0.2,
      "costo_unitario": 1.15,
      "fecha": "2026-11-14T11:30:00",
      "referencia": "FCF-S01-2026-000002",
      "usuario_id": 1,
      "id": 568
    },
    {
      "sucursal_id": 1,
      "item_id": 14,
      "tipo": "VENTA",
      "cantidad": 0.08,
      "costo_unitario": 3.5,
      "fecha": "2026-11-14T11:30:00",
      "referencia": "FCF-S01-2026-000002",
      "usuario_id": 1,
      "id": 569
    },
    {
      "sucursal_id": 1,
      "item_id": 42,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 0.45,
      "fecha": "2026-11-14T11:30:00",
      "referencia": "FCF-S01-2026-000002",
      "usuario_id": 1,
      "id": 570
    },
    {
      "sucursal_id": 1,
      "item_id": 1,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 4.85,
      "fecha": "2026-11-14T18:45:00",
      "referencia": "TK-S01-2026-000004",
      "usuario_id": 5,
      "id": 571
    },
    {
      "sucursal_id": 1,
      "item_id": 19,
      "tipo": "VENTA",
      "cantidad": 0.2,
      "costo_unitario": 0.85,
      "fecha": "2026-11-14T18:45:00",
      "referencia": "TK-S01-2026-000004",
      "usuario_id": 5,
      "id": 572
    },
    {
      "sucursal_id": 1,
      "item_id": 34,
      "tipo": "VENTA",
      "cantidad": 0.1,
      "costo_unitario": 2.35,
      "fecha": "2026-11-14T18:45:00",
      "referencia": "TK-S01-2026-000004",
      "usuario_id": 5,
      "id": 573
    },
    {
      "sucursal_id": 1,
      "item_id": 1,
      "tipo": "VENTA",
      "cantidad": 0.5,
      "costo_unitario": 4.85,
      "fecha": "2026-11-14T18:45:00",
      "referencia": "TK-S01-2026-000004",
      "usuario_id": 5,
      "id": 574
    },
    {
      "sucursal_id": 1,
      "item_id": 19,
      "tipo": "VENTA",
      "cantidad": 0.1,
      "costo_unitario": 0.85,
      "fecha": "2026-11-14T18:45:00",
      "referencia": "TK-S01-2026-000004",
      "usuario_id": 5,
      "id": 575
    },
    {
      "sucursal_id": 1,
      "item_id": 34,
      "tipo": "VENTA",
      "cantidad": 0.05,
      "costo_unitario": 2.35,
      "fecha": "2026-11-14T18:45:00",
      "referencia": "TK-S01-2026-000004",
      "usuario_id": 5,
      "id": 576
    },
    {
      "sucursal_id": 1,
      "item_id": 43,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 0.42,
      "fecha": "2026-11-14T18:45:00",
      "referencia": "TK-S01-2026-000004",
      "usuario_id": 5,
      "id": 577
    },
    {
      "sucursal_id": 2,
      "item_id": 1,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 4.85,
      "fecha": "2026-11-15T11:30:00",
      "referencia": "TK-S02-2026-000004",
      "usuario_id": 16,
      "id": 578
    },
    {
      "sucursal_id": 2,
      "item_id": 19,
      "tipo": "VENTA",
      "cantidad": 0.2,
      "costo_unitario": 0.85,
      "fecha": "2026-11-15T11:30:00",
      "referencia": "TK-S02-2026-000004",
      "usuario_id": 16,
      "id": 579
    },
    {
      "sucursal_id": 2,
      "item_id": 34,
      "tipo": "VENTA",
      "cantidad": 0.1,
      "costo_unitario": 2.35,
      "fecha": "2026-11-15T11:30:00",
      "referencia": "TK-S02-2026-000004",
      "usuario_id": 16,
      "id": 580
    },
    {
      "sucursal_id": 2,
      "item_id": 1,
      "tipo": "VENTA",
      "cantidad": 0.5,
      "costo_unitario": 4.85,
      "fecha": "2026-11-15T11:30:00",
      "referencia": "TK-S02-2026-000004",
      "usuario_id": 16,
      "id": 581
    },
    {
      "sucursal_id": 2,
      "item_id": 19,
      "tipo": "VENTA",
      "cantidad": 0.1,
      "costo_unitario": 0.85,
      "fecha": "2026-11-15T11:30:00",
      "referencia": "TK-S02-2026-000004",
      "usuario_id": 16,
      "id": 582
    },
    {
      "sucursal_id": 2,
      "item_id": 34,
      "tipo": "VENTA",
      "cantidad": 0.05,
      "costo_unitario": 2.35,
      "fecha": "2026-11-15T11:30:00",
      "referencia": "TK-S02-2026-000004",
      "usuario_id": 16,
      "id": 583
    },
    {
      "sucursal_id": 2,
      "item_id": 44,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 0.43,
      "fecha": "2026-11-15T11:30:00",
      "referencia": "TK-S02-2026-000004",
      "usuario_id": 16,
      "id": 584
    },
    {
      "sucursal_id": 3,
      "item_id": 9,
      "tipo": "VENTA",
      "cantidad": 1.5,
      "costo_unitario": 6.8,
      "fecha": "2026-11-16T11:30:00",
      "referencia": "CCF-S03-2026-000003",
      "usuario_id": 25,
      "id": 585
    },
    {
      "sucursal_id": 3,
      "item_id": 26,
      "tipo": "VENTA",
      "cantidad": 0.3,
      "costo_unitario": 1.8,
      "fecha": "2026-11-16T11:30:00",
      "referencia": "CCF-S03-2026-000003",
      "usuario_id": 25,
      "id": 586
    },
    {
      "sucursal_id": 3,
      "item_id": 18,
      "tipo": "VENTA",
      "cantidad": 0.3,
      "costo_unitario": 0.75,
      "fecha": "2026-11-16T11:30:00",
      "referencia": "CCF-S03-2026-000003",
      "usuario_id": 25,
      "id": 587
    },
    {
      "sucursal_id": 3,
      "item_id": 8,
      "tipo": "VENTA",
      "cantidad": 0.75,
      "costo_unitario": 5.2,
      "fecha": "2026-11-16T11:30:00",
      "referencia": "CCF-S03-2026-000003",
      "usuario_id": 25,
      "id": 588
    },
    {
      "sucursal_id": 3,
      "item_id": 26,
      "tipo": "VENTA",
      "cantidad": 0.15,
      "costo_unitario": 1.8,
      "fecha": "2026-11-16T11:30:00",
      "referencia": "CCF-S03-2026-000003",
      "usuario_id": 25,
      "id": 589
    },
    {
      "sucursal_id": 3,
      "item_id": 18,
      "tipo": "VENTA",
      "cantidad": 0.15,
      "costo_unitario": 0.75,
      "fecha": "2026-11-16T11:30:00",
      "referencia": "CCF-S03-2026-000003",
      "usuario_id": 25,
      "id": 590
    },
    {
      "sucursal_id": 3,
      "item_id": 46,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 0.95,
      "fecha": "2026-11-16T11:30:00",
      "referencia": "CCF-S03-2026-000003",
      "usuario_id": 25,
      "id": 591
    },
    {
      "sucursal_id": 3,
      "item_id": 8,
      "tipo": "VENTA",
      "cantidad": 1.5,
      "costo_unitario": 5.2,
      "fecha": "2026-11-16T18:45:00",
      "referencia": "TK-S03-2026-000002",
      "usuario_id": 26,
      "id": 592
    },
    {
      "sucursal_id": 3,
      "item_id": 26,
      "tipo": "VENTA",
      "cantidad": 0.3,
      "costo_unitario": 1.8,
      "fecha": "2026-11-16T18:45:00",
      "referencia": "TK-S03-2026-000002",
      "usuario_id": 26,
      "id": 593
    },
    {
      "sucursal_id": 3,
      "item_id": 18,
      "tipo": "VENTA",
      "cantidad": 0.3,
      "costo_unitario": 0.75,
      "fecha": "2026-11-16T18:45:00",
      "referencia": "TK-S03-2026-000002",
      "usuario_id": 26,
      "id": 594
    },
    {
      "sucursal_id": 3,
      "item_id": 8,
      "tipo": "VENTA",
      "cantidad": 0.75,
      "costo_unitario": 5.2,
      "fecha": "2026-11-16T18:45:00",
      "referencia": "TK-S03-2026-000002",
      "usuario_id": 26,
      "id": 595
    },
    {
      "sucursal_id": 3,
      "item_id": 26,
      "tipo": "VENTA",
      "cantidad": 0.15,
      "costo_unitario": 1.8,
      "fecha": "2026-11-16T18:45:00",
      "referencia": "TK-S03-2026-000002",
      "usuario_id": 26,
      "id": 596
    },
    {
      "sucursal_id": 3,
      "item_id": 18,
      "tipo": "VENTA",
      "cantidad": 0.15,
      "costo_unitario": 0.75,
      "fecha": "2026-11-16T18:45:00",
      "referencia": "TK-S03-2026-000002",
      "usuario_id": 26,
      "id": 597
    },
    {
      "sucursal_id": 3,
      "item_id": 47,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 1.15,
      "fecha": "2026-11-16T18:45:00",
      "referencia": "TK-S03-2026-000002",
      "usuario_id": 26,
      "id": 598
    },
    {
      "sucursal_id": 4,
      "item_id": 7,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 6.5,
      "fecha": "2026-11-17T11:30:00",
      "referencia": "FCF-S04-2026-000002",
      "usuario_id": 31,
      "id": 599
    },
    {
      "sucursal_id": 4,
      "item_id": 27,
      "tipo": "VENTA",
      "cantidad": 0.4,
      "costo_unitario": 0.8,
      "fecha": "2026-11-17T11:30:00",
      "referencia": "FCF-S04-2026-000002",
      "usuario_id": 31,
      "id": 600
    },
    {
      "sucursal_id": 4,
      "item_id": 28,
      "tipo": "VENTA",
      "cantidad": 0.5,
      "costo_unitario": 0.45,
      "fecha": "2026-11-17T11:30:00",
      "referencia": "FCF-S04-2026-000002",
      "usuario_id": 31,
      "id": 601
    },
    {
      "sucursal_id": 4,
      "item_id": 6,
      "tipo": "VENTA",
      "cantidad": 0.5,
      "costo_unitario": 3.6,
      "fecha": "2026-11-17T11:30:00",
      "referencia": "FCF-S04-2026-000002",
      "usuario_id": 31,
      "id": 602
    },
    {
      "sucursal_id": 4,
      "item_id": 27,
      "tipo": "VENTA",
      "cantidad": 0.2,
      "costo_unitario": 0.8,
      "fecha": "2026-11-17T11:30:00",
      "referencia": "FCF-S04-2026-000002",
      "usuario_id": 31,
      "id": 603
    },
    {
      "sucursal_id": 4,
      "item_id": 28,
      "tipo": "VENTA",
      "cantidad": 0.25,
      "costo_unitario": 0.45,
      "fecha": "2026-11-17T11:30:00",
      "referencia": "FCF-S04-2026-000002",
      "usuario_id": 31,
      "id": 604
    },
    {
      "sucursal_id": 4,
      "item_id": 48,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 0.95,
      "fecha": "2026-11-17T11:30:00",
      "referencia": "FCF-S04-2026-000002",
      "usuario_id": 31,
      "id": 605
    },
    {
      "sucursal_id": 4,
      "item_id": 6,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 3.6,
      "fecha": "2026-11-17T18:45:00",
      "referencia": "TK-S04-2026-000004",
      "usuario_id": 35,
      "id": 606
    },
    {
      "sucursal_id": 4,
      "item_id": 27,
      "tipo": "VENTA",
      "cantidad": 0.4,
      "costo_unitario": 0.8,
      "fecha": "2026-11-17T18:45:00",
      "referencia": "TK-S04-2026-000004",
      "usuario_id": 35,
      "id": 607
    },
    {
      "sucursal_id": 4,
      "item_id": 28,
      "tipo": "VENTA",
      "cantidad": 0.5,
      "costo_unitario": 0.45,
      "fecha": "2026-11-17T18:45:00",
      "referencia": "TK-S04-2026-000004",
      "usuario_id": 35,
      "id": 608
    },
    {
      "sucursal_id": 4,
      "item_id": 2,
      "tipo": "VENTA",
      "cantidad": 0.45,
      "costo_unitario": 2.45,
      "fecha": "2026-11-17T18:45:00",
      "referencia": "TK-S04-2026-000004",
      "usuario_id": 35,
      "id": 609
    },
    {
      "sucursal_id": 4,
      "item_id": 32,
      "tipo": "VENTA",
      "cantidad": 0.25,
      "costo_unitario": 0.72,
      "fecha": "2026-11-17T18:45:00",
      "referencia": "TK-S04-2026-000004",
      "usuario_id": 35,
      "id": 610
    },
    {
      "sucursal_id": 4,
      "item_id": 18,
      "tipo": "VENTA",
      "cantidad": 0.15,
      "costo_unitario": 0.75,
      "fecha": "2026-11-17T18:45:00",
      "referencia": "TK-S04-2026-000004",
      "usuario_id": 35,
      "id": 611
    },
    {
      "sucursal_id": 4,
      "item_id": 49,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 0.55,
      "fecha": "2026-11-17T18:45:00",
      "referencia": "TK-S04-2026-000004",
      "usuario_id": 35,
      "id": 612
    },
    {
      "sucursal_id": 5,
      "item_id": 2,
      "tipo": "VENTA",
      "cantidad": 0.9,
      "costo_unitario": 2.45,
      "fecha": "2026-11-18T11:30:00",
      "referencia": "TK-S05-2026-000002",
      "usuario_id": 45,
      "id": 613
    },
    {
      "sucursal_id": 5,
      "item_id": 32,
      "tipo": "VENTA",
      "cantidad": 0.5,
      "costo_unitario": 0.72,
      "fecha": "2026-11-18T11:30:00",
      "referencia": "TK-S05-2026-000002",
      "usuario_id": 45,
      "id": 614
    },
    {
      "sucursal_id": 5,
      "item_id": 18,
      "tipo": "VENTA",
      "cantidad": 0.3,
      "costo_unitario": 0.75,
      "fecha": "2026-11-18T11:30:00",
      "referencia": "TK-S05-2026-000002",
      "usuario_id": 45,
      "id": 615
    },
    {
      "sucursal_id": 5,
      "item_id": 2,
      "tipo": "VENTA",
      "cantidad": 0.45,
      "costo_unitario": 2.45,
      "fecha": "2026-11-18T11:30:00",
      "referencia": "TK-S05-2026-000002",
      "usuario_id": 45,
      "id": 616
    },
    {
      "sucursal_id": 5,
      "item_id": 32,
      "tipo": "VENTA",
      "cantidad": 0.25,
      "costo_unitario": 0.72,
      "fecha": "2026-11-18T11:30:00",
      "referencia": "TK-S05-2026-000002",
      "usuario_id": 45,
      "id": 617
    },
    {
      "sucursal_id": 5,
      "item_id": 18,
      "tipo": "VENTA",
      "cantidad": 0.15,
      "costo_unitario": 0.75,
      "fecha": "2026-11-18T11:30:00",
      "referencia": "TK-S05-2026-000002",
      "usuario_id": 45,
      "id": 618
    },
    {
      "sucursal_id": 5,
      "item_id": 50,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 0.52,
      "fecha": "2026-11-18T11:30:00",
      "referencia": "TK-S05-2026-000002",
      "usuario_id": 45,
      "id": 619
    },
    {
      "sucursal_id": 5,
      "item_id": 23,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 0.65,
      "fecha": "2026-11-18T18:45:00",
      "referencia": "CCF-S05-2026-000003",
      "usuario_id": 46,
      "id": 620
    },
    {
      "sucursal_id": 5,
      "item_id": 3,
      "tipo": "VENTA",
      "cantidad": 0.4,
      "costo_unitario": 3.2,
      "fecha": "2026-11-18T18:45:00",
      "referencia": "CCF-S05-2026-000003",
      "usuario_id": 46,
      "id": 621
    },
    {
      "sucursal_id": 5,
      "item_id": 18,
      "tipo": "VENTA",
      "cantidad": 0.2,
      "costo_unitario": 0.75,
      "fecha": "2026-11-18T18:45:00",
      "referencia": "CCF-S05-2026-000003",
      "usuario_id": 46,
      "id": 622
    },
    {
      "sucursal_id": 5,
      "item_id": 23,
      "tipo": "VENTA",
      "cantidad": 0.5,
      "costo_unitario": 0.65,
      "fecha": "2026-11-18T18:45:00",
      "referencia": "CCF-S05-2026-000003",
      "usuario_id": 46,
      "id": 623
    },
    {
      "sucursal_id": 5,
      "item_id": 3,
      "tipo": "VENTA",
      "cantidad": 0.2,
      "costo_unitario": 3.2,
      "fecha": "2026-11-18T18:45:00",
      "referencia": "CCF-S05-2026-000003",
      "usuario_id": 46,
      "id": 624
    },
    {
      "sucursal_id": 5,
      "item_id": 18,
      "tipo": "VENTA",
      "cantidad": 0.1,
      "costo_unitario": 0.75,
      "fecha": "2026-11-18T18:45:00",
      "referencia": "CCF-S05-2026-000003",
      "usuario_id": 46,
      "id": 625
    },
    {
      "sucursal_id": 5,
      "item_id": 41,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 0.45,
      "fecha": "2026-11-18T18:45:00",
      "referencia": "CCF-S05-2026-000003",
      "usuario_id": 46,
      "id": 626
    },
    {
      "sucursal_id": 1,
      "item_id": 23,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 0.65,
      "fecha": "2026-11-19T11:30:00",
      "referencia": "TK-S01-2026-000005",
      "usuario_id": 5,
      "id": 627
    },
    {
      "sucursal_id": 1,
      "item_id": 3,
      "tipo": "VENTA",
      "cantidad": 0.4,
      "costo_unitario": 3.2,
      "fecha": "2026-11-19T11:30:00",
      "referencia": "TK-S01-2026-000005",
      "usuario_id": 5,
      "id": 628
    },
    {
      "sucursal_id": 1,
      "item_id": 18,
      "tipo": "VENTA",
      "cantidad": 0.2,
      "costo_unitario": 0.75,
      "fecha": "2026-11-19T11:30:00",
      "referencia": "TK-S01-2026-000005",
      "usuario_id": 5,
      "id": 629
    },
    {
      "sucursal_id": 1,
      "item_id": 38,
      "tipo": "VENTA",
      "cantidad": 0.06,
      "costo_unitario": 4.9,
      "fecha": "2026-11-19T11:30:00",
      "referencia": "TK-S01-2026-000005",
      "usuario_id": 5,
      "id": 630
    },
    {
      "sucursal_id": 1,
      "item_id": 33,
      "tipo": "VENTA",
      "cantidad": 0.05,
      "costo_unitario": 0.6,
      "fecha": "2026-11-19T11:30:00",
      "referencia": "TK-S01-2026-000005",
      "usuario_id": 5,
      "id": 631
    },
    {
      "sucursal_id": 1,
      "item_id": 39,
      "tipo": "VENTA",
      "cantidad": 0.08,
      "costo_unitario": 3.25,
      "fecha": "2026-11-19T11:30:00",
      "referencia": "TK-S01-2026-000005",
      "usuario_id": 5,
      "id": 632
    },
    {
      "sucursal_id": 1,
      "item_id": 42,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 0.45,
      "fecha": "2026-11-19T11:30:00",
      "referencia": "TK-S01-2026-000005",
      "usuario_id": 5,
      "id": 633
    },
    {
      "sucursal_id": 1,
      "item_id": 26,
      "tipo": "VENTA",
      "cantidad": 0.12,
      "costo_unitario": 1.8,
      "fecha": "2026-11-19T18:45:00",
      "referencia": "TK-S01-2026-000006",
      "usuario_id": 6,
      "id": 634
    },
    {
      "sucursal_id": 1,
      "item_id": 33,
      "tipo": "VENTA",
      "cantidad": 0.1,
      "costo_unitario": 0.6,
      "fecha": "2026-11-19T18:45:00",
      "referencia": "TK-S01-2026-000006",
      "usuario_id": 6,
      "id": 635
    },
    {
      "sucursal_id": 1,
      "item_id": 39,
      "tipo": "VENTA",
      "cantidad": 0.16,
      "costo_unitario": 3.25,
      "fecha": "2026-11-19T18:45:00",
      "referencia": "TK-S01-2026-000006",
      "usuario_id": 6,
      "id": 636
    },
    {
      "sucursal_id": 1,
      "item_id": 38,
      "tipo": "VENTA",
      "cantidad": 0.06,
      "costo_unitario": 4.9,
      "fecha": "2026-11-19T18:45:00",
      "referencia": "TK-S01-2026-000006",
      "usuario_id": 6,
      "id": 637
    },
    {
      "sucursal_id": 1,
      "item_id": 33,
      "tipo": "VENTA",
      "cantidad": 0.05,
      "costo_unitario": 0.6,
      "fecha": "2026-11-19T18:45:00",
      "referencia": "TK-S01-2026-000006",
      "usuario_id": 6,
      "id": 638
    },
    {
      "sucursal_id": 1,
      "item_id": 39,
      "tipo": "VENTA",
      "cantidad": 0.08,
      "costo_unitario": 3.25,
      "fecha": "2026-11-19T18:45:00",
      "referencia": "TK-S01-2026-000006",
      "usuario_id": 6,
      "id": 639
    },
    {
      "sucursal_id": 1,
      "item_id": 43,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 0.42,
      "fecha": "2026-11-19T18:45:00",
      "referencia": "TK-S01-2026-000006",
      "usuario_id": 6,
      "id": 640
    },
    {
      "sucursal_id": 2,
      "item_id": 24,
      "tipo": "VENTA",
      "cantidad": 2,
      "costo_unitario": 0.25,
      "fecha": "2026-11-20T11:30:00",
      "referencia": "FCF-S02-2026-000003",
      "usuario_id": 11,
      "id": 641
    },
    {
      "sucursal_id": 2,
      "item_id": 14,
      "tipo": "VENTA",
      "cantidad": 0.1,
      "costo_unitario": 3.5,
      "fecha": "2026-11-20T11:30:00",
      "referencia": "FCF-S02-2026-000003",
      "usuario_id": 11,
      "id": 642
    },
    {
      "sucursal_id": 2,
      "item_id": 33,
      "tipo": "VENTA",
      "cantidad": 0.16,
      "costo_unitario": 0.6,
      "fecha": "2026-11-20T11:30:00",
      "referencia": "FCF-S02-2026-000003",
      "usuario_id": 11,
      "id": 643
    },
    {
      "sucursal_id": 2,
      "item_id": 29,
      "tipo": "VENTA",
      "cantidad": 0.25,
      "costo_unitario": 0.68,
      "fecha": "2026-11-20T11:30:00",
      "referencia": "FCF-S02-2026-000003",
      "usuario_id": 11,
      "id": 644
    },
    {
      "sucursal_id": 2,
      "item_id": 12,
      "tipo": "VENTA",
      "cantidad": 0.15,
      "costo_unitario": 2.75,
      "fecha": "2026-11-20T11:30:00",
      "referencia": "FCF-S02-2026-000003",
      "usuario_id": 11,
      "id": 645
    },
    {
      "sucursal_id": 2,
      "item_id": 22,
      "tipo": "VENTA",
      "cantidad": 0.1,
      "costo_unitario": 1.25,
      "fecha": "2026-11-20T11:30:00",
      "referencia": "FCF-S02-2026-000003",
      "usuario_id": 11,
      "id": 646
    },
    {
      "sucursal_id": 2,
      "item_id": 44,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 0.43,
      "fecha": "2026-11-20T11:30:00",
      "referencia": "FCF-S02-2026-000003",
      "usuario_id": 11,
      "id": 647
    },
    {
      "sucursal_id": 2,
      "item_id": 29,
      "tipo": "VENTA",
      "cantidad": 0.5,
      "costo_unitario": 0.68,
      "fecha": "2026-11-20T18:45:00",
      "referencia": "TK-S02-2026-000005",
      "usuario_id": 15,
      "id": 648
    },
    {
      "sucursal_id": 2,
      "item_id": 12,
      "tipo": "VENTA",
      "cantidad": 0.3,
      "costo_unitario": 2.75,
      "fecha": "2026-11-20T18:45:00",
      "referencia": "TK-S02-2026-000005",
      "usuario_id": 15,
      "id": 649
    },
    {
      "sucursal_id": 2,
      "item_id": 22,
      "tipo": "VENTA",
      "cantidad": 0.2,
      "costo_unitario": 1.25,
      "fecha": "2026-11-20T18:45:00",
      "referencia": "TK-S02-2026-000005",
      "usuario_id": 15,
      "id": 650
    },
    {
      "sucursal_id": 2,
      "item_id": 29,
      "tipo": "VENTA",
      "cantidad": 0.25,
      "costo_unitario": 0.68,
      "fecha": "2026-11-20T18:45:00",
      "referencia": "TK-S02-2026-000005",
      "usuario_id": 15,
      "id": 651
    },
    {
      "sucursal_id": 2,
      "item_id": 3,
      "tipo": "VENTA",
      "cantidad": 0.15,
      "costo_unitario": 3.2,
      "fecha": "2026-11-20T18:45:00",
      "referencia": "TK-S02-2026-000005",
      "usuario_id": 15,
      "id": 652
    },
    {
      "sucursal_id": 2,
      "item_id": 22,
      "tipo": "VENTA",
      "cantidad": 0.1,
      "costo_unitario": 1.25,
      "fecha": "2026-11-20T18:45:00",
      "referencia": "TK-S02-2026-000005",
      "usuario_id": 15,
      "id": 653
    },
    {
      "sucursal_id": 2,
      "item_id": 45,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 0.25,
      "fecha": "2026-11-20T18:45:00",
      "referencia": "TK-S02-2026-000005",
      "usuario_id": 15,
      "id": 654
    },
    {
      "sucursal_id": 3,
      "item_id": 29,
      "tipo": "VENTA",
      "cantidad": 0.5,
      "costo_unitario": 0.68,
      "fecha": "2026-11-21T11:30:00",
      "referencia": "CCF-S03-2026-000004",
      "usuario_id": 26,
      "id": 655
    },
    {
      "sucursal_id": 3,
      "item_id": 12,
      "tipo": "VENTA",
      "cantidad": 0.3,
      "costo_unitario": 2.75,
      "fecha": "2026-11-21T11:30:00",
      "referencia": "CCF-S03-2026-000004",
      "usuario_id": 26,
      "id": 656
    },
    {
      "sucursal_id": 3,
      "item_id": 22,
      "tipo": "VENTA",
      "cantidad": 0.2,
      "costo_unitario": 1.25,
      "fecha": "2026-11-21T11:30:00",
      "referencia": "CCF-S03-2026-000004",
      "usuario_id": 26,
      "id": 657
    },
    {
      "sucursal_id": 3,
      "item_id": 29,
      "tipo": "VENTA",
      "cantidad": 0.25,
      "costo_unitario": 0.68,
      "fecha": "2026-11-21T11:30:00",
      "referencia": "CCF-S03-2026-000004",
      "usuario_id": 26,
      "id": 658
    },
    {
      "sucursal_id": 3,
      "item_id": 12,
      "tipo": "VENTA",
      "cantidad": 0.15,
      "costo_unitario": 2.75,
      "fecha": "2026-11-21T11:30:00",
      "referencia": "CCF-S03-2026-000004",
      "usuario_id": 26,
      "id": 659
    },
    {
      "sucursal_id": 3,
      "item_id": 9,
      "tipo": "VENTA",
      "cantidad": 0.1,
      "costo_unitario": 6.8,
      "fecha": "2026-11-21T11:30:00",
      "referencia": "CCF-S03-2026-000004",
      "usuario_id": 26,
      "id": 660
    },
    {
      "sucursal_id": 3,
      "item_id": 46,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 0.95,
      "fecha": "2026-11-21T11:30:00",
      "referencia": "CCF-S03-2026-000004",
      "usuario_id": 26,
      "id": 661
    },
    {
      "sucursal_id": 4,
      "item_id": 16,
      "tipo": "VENTA",
      "cantidad": 0.334,
      "costo_unitario": 4.2,
      "fecha": "2026-11-22T11:30:00",
      "referencia": "TK-S04-2026-000005",
      "usuario_id": 35,
      "id": 662
    },
    {
      "sucursal_id": 4,
      "item_id": 5,
      "tipo": "VENTA",
      "cantidad": 0.4,
      "costo_unitario": 3.4,
      "fecha": "2026-11-22T11:30:00",
      "referencia": "TK-S04-2026-000005",
      "usuario_id": 35,
      "id": 663
    },
    {
      "sucursal_id": 4,
      "item_id": 14,
      "tipo": "VENTA",
      "cantidad": 0.16,
      "costo_unitario": 3.5,
      "fecha": "2026-11-22T11:30:00",
      "referencia": "TK-S04-2026-000005",
      "usuario_id": 35,
      "id": 664
    },
    {
      "sucursal_id": 4,
      "item_id": 16,
      "tipo": "VENTA",
      "cantidad": 0.167,
      "costo_unitario": 4.2,
      "fecha": "2026-11-22T11:30:00",
      "referencia": "TK-S04-2026-000005",
      "usuario_id": 35,
      "id": 665
    },
    {
      "sucursal_id": 4,
      "item_id": 31,
      "tipo": "VENTA",
      "cantidad": 0.2,
      "costo_unitario": 1.15,
      "fecha": "2026-11-22T11:30:00",
      "referencia": "TK-S04-2026-000005",
      "usuario_id": 35,
      "id": 666
    },
    {
      "sucursal_id": 4,
      "item_id": 14,
      "tipo": "VENTA",
      "cantidad": 0.08,
      "costo_unitario": 3.5,
      "fecha": "2026-11-22T11:30:00",
      "referencia": "TK-S04-2026-000005",
      "usuario_id": 35,
      "id": 667
    },
    {
      "sucursal_id": 4,
      "item_id": 48,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 0.95,
      "fecha": "2026-11-22T11:30:00",
      "referencia": "TK-S04-2026-000005",
      "usuario_id": 35,
      "id": 668
    },
    {
      "sucursal_id": 4,
      "item_id": 16,
      "tipo": "VENTA",
      "cantidad": 0.334,
      "costo_unitario": 4.2,
      "fecha": "2026-11-22T18:45:00",
      "referencia": "TK-S04-2026-000006",
      "usuario_id": 36,
      "id": 669
    },
    {
      "sucursal_id": 4,
      "item_id": 31,
      "tipo": "VENTA",
      "cantidad": 0.4,
      "costo_unitario": 1.15,
      "fecha": "2026-11-22T18:45:00",
      "referencia": "TK-S04-2026-000006",
      "usuario_id": 36,
      "id": 670
    },
    {
      "sucursal_id": 4,
      "item_id": 14,
      "tipo": "VENTA",
      "cantidad": 0.16,
      "costo_unitario": 3.5,
      "fecha": "2026-11-22T18:45:00",
      "referencia": "TK-S04-2026-000006",
      "usuario_id": 36,
      "id": 671
    },
    {
      "sucursal_id": 4,
      "item_id": 16,
      "tipo": "VENTA",
      "cantidad": 0.167,
      "costo_unitario": 4.2,
      "fecha": "2026-11-22T18:45:00",
      "referencia": "TK-S04-2026-000006",
      "usuario_id": 36,
      "id": 672
    },
    {
      "sucursal_id": 4,
      "item_id": 31,
      "tipo": "VENTA",
      "cantidad": 0.2,
      "costo_unitario": 1.15,
      "fecha": "2026-11-22T18:45:00",
      "referencia": "TK-S04-2026-000006",
      "usuario_id": 36,
      "id": 673
    },
    {
      "sucursal_id": 4,
      "item_id": 14,
      "tipo": "VENTA",
      "cantidad": 0.08,
      "costo_unitario": 3.5,
      "fecha": "2026-11-22T18:45:00",
      "referencia": "TK-S04-2026-000006",
      "usuario_id": 36,
      "id": 674
    },
    {
      "sucursal_id": 4,
      "item_id": 49,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 0.55,
      "fecha": "2026-11-22T18:45:00",
      "referencia": "TK-S04-2026-000006",
      "usuario_id": 36,
      "id": 675
    },
    {
      "sucursal_id": 5,
      "item_id": 1,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 4.85,
      "fecha": "2026-11-23T11:30:00",
      "referencia": "FCF-S05-2026-000002",
      "usuario_id": 50,
      "id": 676
    },
    {
      "sucursal_id": 5,
      "item_id": 19,
      "tipo": "VENTA",
      "cantidad": 0.2,
      "costo_unitario": 0.85,
      "fecha": "2026-11-23T11:30:00",
      "referencia": "FCF-S05-2026-000002",
      "usuario_id": 50,
      "id": 677
    },
    {
      "sucursal_id": 5,
      "item_id": 34,
      "tipo": "VENTA",
      "cantidad": 0.1,
      "costo_unitario": 2.35,
      "fecha": "2026-11-23T11:30:00",
      "referencia": "FCF-S05-2026-000002",
      "usuario_id": 50,
      "id": 678
    },
    {
      "sucursal_id": 5,
      "item_id": 1,
      "tipo": "VENTA",
      "cantidad": 0.5,
      "costo_unitario": 4.85,
      "fecha": "2026-11-23T11:30:00",
      "referencia": "FCF-S05-2026-000002",
      "usuario_id": 50,
      "id": 679
    },
    {
      "sucursal_id": 5,
      "item_id": 19,
      "tipo": "VENTA",
      "cantidad": 0.1,
      "costo_unitario": 0.85,
      "fecha": "2026-11-23T11:30:00",
      "referencia": "FCF-S05-2026-000002",
      "usuario_id": 50,
      "id": 680
    },
    {
      "sucursal_id": 5,
      "item_id": 34,
      "tipo": "VENTA",
      "cantidad": 0.05,
      "costo_unitario": 2.35,
      "fecha": "2026-11-23T11:30:00",
      "referencia": "FCF-S05-2026-000002",
      "usuario_id": 50,
      "id": 681
    },
    {
      "sucursal_id": 5,
      "item_id": 50,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 0.52,
      "fecha": "2026-11-23T11:30:00",
      "referencia": "FCF-S05-2026-000002",
      "usuario_id": 50,
      "id": 682
    },
    {
      "sucursal_id": 5,
      "item_id": 1,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 4.85,
      "fecha": "2026-11-23T18:45:00",
      "referencia": "CCF-S05-2026-000004",
      "usuario_id": 41,
      "id": 683
    },
    {
      "sucursal_id": 5,
      "item_id": 19,
      "tipo": "VENTA",
      "cantidad": 0.2,
      "costo_unitario": 0.85,
      "fecha": "2026-11-23T18:45:00",
      "referencia": "CCF-S05-2026-000004",
      "usuario_id": 41,
      "id": 684
    },
    {
      "sucursal_id": 5,
      "item_id": 34,
      "tipo": "VENTA",
      "cantidad": 0.1,
      "costo_unitario": 2.35,
      "fecha": "2026-11-23T18:45:00",
      "referencia": "CCF-S05-2026-000004",
      "usuario_id": 41,
      "id": 685
    },
    {
      "sucursal_id": 5,
      "item_id": 1,
      "tipo": "VENTA",
      "cantidad": 0.5,
      "costo_unitario": 4.85,
      "fecha": "2026-11-23T18:45:00",
      "referencia": "CCF-S05-2026-000004",
      "usuario_id": 41,
      "id": 686
    },
    {
      "sucursal_id": 5,
      "item_id": 19,
      "tipo": "VENTA",
      "cantidad": 0.1,
      "costo_unitario": 0.85,
      "fecha": "2026-11-23T18:45:00",
      "referencia": "CCF-S05-2026-000004",
      "usuario_id": 41,
      "id": 687
    },
    {
      "sucursal_id": 5,
      "item_id": 34,
      "tipo": "VENTA",
      "cantidad": 0.05,
      "costo_unitario": 2.35,
      "fecha": "2026-11-23T18:45:00",
      "referencia": "CCF-S05-2026-000004",
      "usuario_id": 41,
      "id": 688
    },
    {
      "sucursal_id": 5,
      "item_id": 41,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 0.45,
      "fecha": "2026-11-23T18:45:00",
      "referencia": "CCF-S05-2026-000004",
      "usuario_id": 41,
      "id": 689
    },
    {
      "sucursal_id": 1,
      "item_id": 1,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 4.85,
      "fecha": "2026-11-24T11:30:00",
      "referencia": "TK-S01-2026-000007",
      "usuario_id": 6,
      "id": 690
    },
    {
      "sucursal_id": 1,
      "item_id": 19,
      "tipo": "VENTA",
      "cantidad": 0.2,
      "costo_unitario": 0.85,
      "fecha": "2026-11-24T11:30:00",
      "referencia": "TK-S01-2026-000007",
      "usuario_id": 6,
      "id": 691
    },
    {
      "sucursal_id": 1,
      "item_id": 34,
      "tipo": "VENTA",
      "cantidad": 0.1,
      "costo_unitario": 2.35,
      "fecha": "2026-11-24T11:30:00",
      "referencia": "TK-S01-2026-000007",
      "usuario_id": 6,
      "id": 692
    },
    {
      "sucursal_id": 1,
      "item_id": 8,
      "tipo": "VENTA",
      "cantidad": 0.75,
      "costo_unitario": 5.2,
      "fecha": "2026-11-24T11:30:00",
      "referencia": "TK-S01-2026-000007",
      "usuario_id": 6,
      "id": 693
    },
    {
      "sucursal_id": 1,
      "item_id": 26,
      "tipo": "VENTA",
      "cantidad": 0.15,
      "costo_unitario": 1.8,
      "fecha": "2026-11-24T11:30:00",
      "referencia": "TK-S01-2026-000007",
      "usuario_id": 6,
      "id": 694
    },
    {
      "sucursal_id": 1,
      "item_id": 18,
      "tipo": "VENTA",
      "cantidad": 0.15,
      "costo_unitario": 0.75,
      "fecha": "2026-11-24T11:30:00",
      "referencia": "TK-S01-2026-000007",
      "usuario_id": 6,
      "id": 695
    },
    {
      "sucursal_id": 1,
      "item_id": 42,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 0.45,
      "fecha": "2026-11-24T11:30:00",
      "referencia": "TK-S01-2026-000007",
      "usuario_id": 6,
      "id": 696
    },
    {
      "sucursal_id": 1,
      "item_id": 8,
      "tipo": "VENTA",
      "cantidad": 1.5,
      "costo_unitario": 5.2,
      "fecha": "2026-11-24T18:45:00",
      "referencia": "FCF-S01-2026-000003",
      "usuario_id": 1,
      "id": 697
    },
    {
      "sucursal_id": 1,
      "item_id": 26,
      "tipo": "VENTA",
      "cantidad": 0.3,
      "costo_unitario": 1.8,
      "fecha": "2026-11-24T18:45:00",
      "referencia": "FCF-S01-2026-000003",
      "usuario_id": 1,
      "id": 698
    },
    {
      "sucursal_id": 1,
      "item_id": 18,
      "tipo": "VENTA",
      "cantidad": 0.3,
      "costo_unitario": 0.75,
      "fecha": "2026-11-24T18:45:00",
      "referencia": "FCF-S01-2026-000003",
      "usuario_id": 1,
      "id": 699
    },
    {
      "sucursal_id": 1,
      "item_id": 8,
      "tipo": "VENTA",
      "cantidad": 0.75,
      "costo_unitario": 5.2,
      "fecha": "2026-11-24T18:45:00",
      "referencia": "FCF-S01-2026-000003",
      "usuario_id": 1,
      "id": 700
    },
    {
      "sucursal_id": 1,
      "item_id": 26,
      "tipo": "VENTA",
      "cantidad": 0.15,
      "costo_unitario": 1.8,
      "fecha": "2026-11-24T18:45:00",
      "referencia": "FCF-S01-2026-000003",
      "usuario_id": 1,
      "id": 701
    },
    {
      "sucursal_id": 1,
      "item_id": 18,
      "tipo": "VENTA",
      "cantidad": 0.15,
      "costo_unitario": 0.75,
      "fecha": "2026-11-24T18:45:00",
      "referencia": "FCF-S01-2026-000003",
      "usuario_id": 1,
      "id": 702
    },
    {
      "sucursal_id": 1,
      "item_id": 43,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 0.42,
      "fecha": "2026-11-24T18:45:00",
      "referencia": "FCF-S01-2026-000003",
      "usuario_id": 1,
      "id": 703
    },
    {
      "sucursal_id": 2,
      "item_id": 8,
      "tipo": "VENTA",
      "cantidad": 1.5,
      "costo_unitario": 5.2,
      "fecha": "2026-11-25T11:30:00",
      "referencia": "TK-S02-2026-000006",
      "usuario_id": 15,
      "id": 704
    },
    {
      "sucursal_id": 2,
      "item_id": 26,
      "tipo": "VENTA",
      "cantidad": 0.3,
      "costo_unitario": 1.8,
      "fecha": "2026-11-25T11:30:00",
      "referencia": "TK-S02-2026-000006",
      "usuario_id": 15,
      "id": 705
    },
    {
      "sucursal_id": 2,
      "item_id": 18,
      "tipo": "VENTA",
      "cantidad": 0.3,
      "costo_unitario": 0.75,
      "fecha": "2026-11-25T11:30:00",
      "referencia": "TK-S02-2026-000006",
      "usuario_id": 15,
      "id": 706
    },
    {
      "sucursal_id": 2,
      "item_id": 6,
      "tipo": "VENTA",
      "cantidad": 0.5,
      "costo_unitario": 3.6,
      "fecha": "2026-11-25T11:30:00",
      "referencia": "TK-S02-2026-000006",
      "usuario_id": 15,
      "id": 707
    },
    {
      "sucursal_id": 2,
      "item_id": 27,
      "tipo": "VENTA",
      "cantidad": 0.2,
      "costo_unitario": 0.8,
      "fecha": "2026-11-25T11:30:00",
      "referencia": "TK-S02-2026-000006",
      "usuario_id": 15,
      "id": 708
    },
    {
      "sucursal_id": 2,
      "item_id": 28,
      "tipo": "VENTA",
      "cantidad": 0.25,
      "costo_unitario": 0.45,
      "fecha": "2026-11-25T11:30:00",
      "referencia": "TK-S02-2026-000006",
      "usuario_id": 15,
      "id": 709
    },
    {
      "sucursal_id": 2,
      "item_id": 44,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 0.43,
      "fecha": "2026-11-25T11:30:00",
      "referencia": "TK-S02-2026-000006",
      "usuario_id": 15,
      "id": 710
    },
    {
      "sucursal_id": 3,
      "item_id": 2,
      "tipo": "VENTA",
      "cantidad": 0.9,
      "costo_unitario": 2.45,
      "fecha": "2026-11-26T11:30:00",
      "referencia": "CCF-S03-2026-000005",
      "usuario_id": 21,
      "id": 711
    },
    {
      "sucursal_id": 3,
      "item_id": 32,
      "tipo": "VENTA",
      "cantidad": 0.5,
      "costo_unitario": 0.72,
      "fecha": "2026-11-26T11:30:00",
      "referencia": "CCF-S03-2026-000005",
      "usuario_id": 21,
      "id": 712
    },
    {
      "sucursal_id": 3,
      "item_id": 18,
      "tipo": "VENTA",
      "cantidad": 0.3,
      "costo_unitario": 0.75,
      "fecha": "2026-11-26T11:30:00",
      "referencia": "CCF-S03-2026-000005",
      "usuario_id": 21,
      "id": 713
    },
    {
      "sucursal_id": 3,
      "item_id": 2,
      "tipo": "VENTA",
      "cantidad": 0.45,
      "costo_unitario": 2.45,
      "fecha": "2026-11-26T11:30:00",
      "referencia": "CCF-S03-2026-000005",
      "usuario_id": 21,
      "id": 714
    },
    {
      "sucursal_id": 3,
      "item_id": 32,
      "tipo": "VENTA",
      "cantidad": 0.25,
      "costo_unitario": 0.72,
      "fecha": "2026-11-26T11:30:00",
      "referencia": "CCF-S03-2026-000005",
      "usuario_id": 21,
      "id": 715
    },
    {
      "sucursal_id": 3,
      "item_id": 18,
      "tipo": "VENTA",
      "cantidad": 0.15,
      "costo_unitario": 0.75,
      "fecha": "2026-11-26T11:30:00",
      "referencia": "CCF-S03-2026-000005",
      "usuario_id": 21,
      "id": 716
    },
    {
      "sucursal_id": 3,
      "item_id": 46,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 0.95,
      "fecha": "2026-11-26T11:30:00",
      "referencia": "CCF-S03-2026-000005",
      "usuario_id": 21,
      "id": 717
    },
    {
      "sucursal_id": 1,
      "item_id": 2,
      "tipo": "VENTA",
      "cantidad": 0.9,
      "costo_unitario": 2.45,
      "fecha": "2026-11-27T18:45:00",
      "referencia": "TK-S01-2026-000008",
      "usuario_id": 5,
      "id": 718
    },
    {
      "sucursal_id": 1,
      "item_id": 32,
      "tipo": "VENTA",
      "cantidad": 0.5,
      "costo_unitario": 0.72,
      "fecha": "2026-11-27T18:45:00",
      "referencia": "TK-S01-2026-000008",
      "usuario_id": 5,
      "id": 719
    },
    {
      "sucursal_id": 1,
      "item_id": 18,
      "tipo": "VENTA",
      "cantidad": 0.3,
      "costo_unitario": 0.75,
      "fecha": "2026-11-27T18:45:00",
      "referencia": "TK-S01-2026-000008",
      "usuario_id": 5,
      "id": 720
    },
    {
      "sucursal_id": 1,
      "item_id": 2,
      "tipo": "VENTA",
      "cantidad": 0.45,
      "costo_unitario": 2.45,
      "fecha": "2026-11-27T18:45:00",
      "referencia": "TK-S01-2026-000008",
      "usuario_id": 5,
      "id": 721
    },
    {
      "sucursal_id": 1,
      "item_id": 32,
      "tipo": "VENTA",
      "cantidad": 0.25,
      "costo_unitario": 0.72,
      "fecha": "2026-11-27T18:45:00",
      "referencia": "TK-S01-2026-000008",
      "usuario_id": 5,
      "id": 722
    },
    {
      "sucursal_id": 1,
      "item_id": 18,
      "tipo": "VENTA",
      "cantidad": 0.15,
      "costo_unitario": 0.75,
      "fecha": "2026-11-27T18:45:00",
      "referencia": "TK-S01-2026-000008",
      "usuario_id": 5,
      "id": 723
    },
    {
      "sucursal_id": 1,
      "item_id": 47,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 1.15,
      "fecha": "2026-11-27T18:45:00",
      "referencia": "TK-S01-2026-000008",
      "usuario_id": 5,
      "id": 724
    },
    {
      "sucursal_id": 2,
      "item_id": 23,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 0.65,
      "fecha": "2026-11-27T11:30:00",
      "referencia": "TK-S02-2026-000008",
      "usuario_id": 16,
      "id": 725
    },
    {
      "sucursal_id": 2,
      "item_id": 3,
      "tipo": "VENTA",
      "cantidad": 0.4,
      "costo_unitario": 3.2,
      "fecha": "2026-11-27T11:30:00",
      "referencia": "TK-S02-2026-000008",
      "usuario_id": 16,
      "id": 726
    },
    {
      "sucursal_id": 2,
      "item_id": 18,
      "tipo": "VENTA",
      "cantidad": 0.2,
      "costo_unitario": 0.75,
      "fecha": "2026-11-27T11:30:00",
      "referencia": "TK-S02-2026-000008",
      "usuario_id": 16,
      "id": 727
    },
    {
      "sucursal_id": 2,
      "item_id": 23,
      "tipo": "VENTA",
      "cantidad": 0.5,
      "costo_unitario": 0.65,
      "fecha": "2026-11-27T11:30:00",
      "referencia": "TK-S02-2026-000008",
      "usuario_id": 16,
      "id": 728
    },
    {
      "sucursal_id": 2,
      "item_id": 3,
      "tipo": "VENTA",
      "cantidad": 0.2,
      "costo_unitario": 3.2,
      "fecha": "2026-11-27T11:30:00",
      "referencia": "TK-S02-2026-000008",
      "usuario_id": 16,
      "id": 729
    },
    {
      "sucursal_id": 2,
      "item_id": 18,
      "tipo": "VENTA",
      "cantidad": 0.1,
      "costo_unitario": 0.75,
      "fecha": "2026-11-27T11:30:00",
      "referencia": "TK-S02-2026-000008",
      "usuario_id": 16,
      "id": 730
    },
    {
      "sucursal_id": 2,
      "item_id": 48,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 0.95,
      "fecha": "2026-11-27T11:30:00",
      "referencia": "TK-S02-2026-000008",
      "usuario_id": 16,
      "id": 731
    },
    {
      "sucursal_id": 3,
      "item_id": 38,
      "tipo": "VENTA",
      "cantidad": 0.12,
      "costo_unitario": 4.9,
      "fecha": "2026-11-27T18:45:00",
      "referencia": "FCF-S03-2026-000003",
      "usuario_id": 21,
      "id": 732
    },
    {
      "sucursal_id": 3,
      "item_id": 33,
      "tipo": "VENTA",
      "cantidad": 0.1,
      "costo_unitario": 0.6,
      "fecha": "2026-11-27T18:45:00",
      "referencia": "FCF-S03-2026-000003",
      "usuario_id": 21,
      "id": 733
    },
    {
      "sucursal_id": 3,
      "item_id": 39,
      "tipo": "VENTA",
      "cantidad": 0.16,
      "costo_unitario": 3.25,
      "fecha": "2026-11-27T18:45:00",
      "referencia": "FCF-S03-2026-000003",
      "usuario_id": 21,
      "id": 734
    },
    {
      "sucursal_id": 3,
      "item_id": 40,
      "tipo": "VENTA",
      "cantidad": 0.06,
      "costo_unitario": 2.4,
      "fecha": "2026-11-27T18:45:00",
      "referencia": "FCF-S03-2026-000003",
      "usuario_id": 21,
      "id": 735
    },
    {
      "sucursal_id": 3,
      "item_id": 33,
      "tipo": "VENTA",
      "cantidad": 0.05,
      "costo_unitario": 0.6,
      "fecha": "2026-11-27T18:45:00",
      "referencia": "FCF-S03-2026-000003",
      "usuario_id": 21,
      "id": 736
    },
    {
      "sucursal_id": 3,
      "item_id": 39,
      "tipo": "VENTA",
      "cantidad": 0.08,
      "costo_unitario": 3.25,
      "fecha": "2026-11-27T18:45:00",
      "referencia": "FCF-S03-2026-000003",
      "usuario_id": 21,
      "id": 737
    },
    {
      "sucursal_id": 3,
      "item_id": 49,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 0.55,
      "fecha": "2026-11-27T18:45:00",
      "referencia": "FCF-S03-2026-000003",
      "usuario_id": 21,
      "id": 738
    },
    {
      "sucursal_id": 4,
      "item_id": 38,
      "tipo": "VENTA",
      "cantidad": 0.12,
      "costo_unitario": 4.9,
      "fecha": "2026-11-27T11:30:00",
      "referencia": "TK-S04-2026-000007",
      "usuario_id": 35,
      "id": 739
    },
    {
      "sucursal_id": 4,
      "item_id": 33,
      "tipo": "VENTA",
      "cantidad": 0.1,
      "costo_unitario": 0.6,
      "fecha": "2026-11-27T11:30:00",
      "referencia": "TK-S04-2026-000007",
      "usuario_id": 35,
      "id": 740
    },
    {
      "sucursal_id": 4,
      "item_id": 39,
      "tipo": "VENTA",
      "cantidad": 0.16,
      "costo_unitario": 3.25,
      "fecha": "2026-11-27T11:30:00",
      "referencia": "TK-S04-2026-000007",
      "usuario_id": 35,
      "id": 741
    },
    {
      "sucursal_id": 4,
      "item_id": 38,
      "tipo": "VENTA",
      "cantidad": 0.06,
      "costo_unitario": 4.9,
      "fecha": "2026-11-27T11:30:00",
      "referencia": "TK-S04-2026-000007",
      "usuario_id": 35,
      "id": 742
    },
    {
      "sucursal_id": 4,
      "item_id": 33,
      "tipo": "VENTA",
      "cantidad": 0.05,
      "costo_unitario": 0.6,
      "fecha": "2026-11-27T11:30:00",
      "referencia": "TK-S04-2026-000007",
      "usuario_id": 35,
      "id": 743
    },
    {
      "sucursal_id": 4,
      "item_id": 39,
      "tipo": "VENTA",
      "cantidad": 0.08,
      "costo_unitario": 3.25,
      "fecha": "2026-11-27T11:30:00",
      "referencia": "TK-S04-2026-000007",
      "usuario_id": 35,
      "id": 744
    },
    {
      "sucursal_id": 4,
      "item_id": 50,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 0.52,
      "fecha": "2026-11-27T11:30:00",
      "referencia": "TK-S04-2026-000007",
      "usuario_id": 35,
      "id": 745
    },
    {
      "sucursal_id": 5,
      "item_id": 29,
      "tipo": "VENTA",
      "cantidad": 0.5,
      "costo_unitario": 0.68,
      "fecha": "2026-11-27T18:45:00",
      "referencia": "CCF-S05-2026-000005",
      "usuario_id": 46,
      "id": 746
    },
    {
      "sucursal_id": 5,
      "item_id": 12,
      "tipo": "VENTA",
      "cantidad": 0.3,
      "costo_unitario": 2.75,
      "fecha": "2026-11-27T18:45:00",
      "referencia": "CCF-S05-2026-000005",
      "usuario_id": 46,
      "id": 747
    },
    {
      "sucursal_id": 5,
      "item_id": 22,
      "tipo": "VENTA",
      "cantidad": 0.2,
      "costo_unitario": 1.25,
      "fecha": "2026-11-27T18:45:00",
      "referencia": "CCF-S05-2026-000005",
      "usuario_id": 46,
      "id": 748
    },
    {
      "sucursal_id": 5,
      "item_id": 29,
      "tipo": "VENTA",
      "cantidad": 0.25,
      "costo_unitario": 0.68,
      "fecha": "2026-11-27T18:45:00",
      "referencia": "CCF-S05-2026-000005",
      "usuario_id": 46,
      "id": 749
    },
    {
      "sucursal_id": 5,
      "item_id": 12,
      "tipo": "VENTA",
      "cantidad": 0.15,
      "costo_unitario": 2.75,
      "fecha": "2026-11-27T18:45:00",
      "referencia": "CCF-S05-2026-000005",
      "usuario_id": 46,
      "id": 750
    },
    {
      "sucursal_id": 5,
      "item_id": 21,
      "tipo": "VENTA",
      "cantidad": 0.1,
      "costo_unitario": 3.5,
      "fecha": "2026-11-27T18:45:00",
      "referencia": "CCF-S05-2026-000005",
      "usuario_id": 46,
      "id": 751
    },
    {
      "sucursal_id": 5,
      "item_id": 41,
      "tipo": "VENTA",
      "cantidad": 1,
      "costo_unitario": 0.45,
      "fecha": "2026-11-27T18:45:00",
      "referencia": "CCF-S05-2026-000005",
      "usuario_id": 46,
      "id": 752
    },
    {
      "sucursal_id": 1,
      "item_id": 18,
      "tipo": "MERMA",
      "cantidad": 1.5,
      "costo_unitario": 0.75,
      "fecha": "2026-11-11T20:00:00",
      "referencia": "MERMA-S01-001",
      "usuario_id": 2,
      "id": 753
    },
    {
      "sucursal_id": 2,
      "item_id": 19,
      "tipo": "MERMA",
      "cantidad": 1.5,
      "costo_unitario": 0.85,
      "fecha": "2026-11-12T20:00:00",
      "referencia": "MERMA-S02-002",
      "usuario_id": 12,
      "id": 754
    },
    {
      "sucursal_id": 3,
      "item_id": 20,
      "tipo": "MERMA",
      "cantidad": 1.5,
      "costo_unitario": 0.9,
      "fecha": "2026-11-13T20:00:00",
      "referencia": "MERMA-S03-003",
      "usuario_id": 22,
      "id": 755
    },
    {
      "sucursal_id": 4,
      "item_id": 21,
      "tipo": "MERMA",
      "cantidad": 1.5,
      "costo_unitario": 3.5,
      "fecha": "2026-11-14T20:00:00",
      "referencia": "MERMA-S04-004",
      "usuario_id": 32,
      "id": 756
    },
    {
      "sucursal_id": 5,
      "item_id": 22,
      "tipo": "MERMA",
      "cantidad": 1.5,
      "costo_unitario": 1.25,
      "fecha": "2026-11-15T20:00:00",
      "referencia": "MERMA-S05-005",
      "usuario_id": 42,
      "id": 757
    },
    {
      "sucursal_id": 1,
      "item_id": 23,
      "tipo": "MERMA",
      "cantidad": 1.5,
      "costo_unitario": 0.65,
      "fecha": "2026-11-16T20:00:00",
      "referencia": "MERMA-S01-006",
      "usuario_id": 2,
      "id": 758
    },
    {
      "sucursal_id": 2,
      "item_id": 24,
      "tipo": "MERMA",
      "cantidad": 1.5,
      "costo_unitario": 0.25,
      "fecha": "2026-11-17T20:00:00",
      "referencia": "MERMA-S02-007",
      "usuario_id": 12,
      "id": 759
    },
    {
      "sucursal_id": 3,
      "item_id": 25,
      "tipo": "MERMA",
      "cantidad": 1.5,
      "costo_unitario": 0.75,
      "fecha": "2026-11-18T20:00:00",
      "referencia": "MERMA-S03-008",
      "usuario_id": 22,
      "id": 760
    },
    {
      "sucursal_id": 4,
      "item_id": 26,
      "tipo": "MERMA",
      "cantidad": 1.5,
      "costo_unitario": 1.8,
      "fecha": "2026-11-19T20:00:00",
      "referencia": "MERMA-S04-009",
      "usuario_id": 32,
      "id": 761
    },
    {
      "sucursal_id": 5,
      "item_id": 27,
      "tipo": "MERMA",
      "cantidad": 1.5,
      "costo_unitario": 0.8,
      "fecha": "2026-11-20T20:00:00",
      "referencia": "MERMA-S05-010",
      "usuario_id": 42,
      "id": 762
    },
    {
      "sucursal_id": 1,
      "item_id": 41,
      "tipo": "DEVOLUCION",
      "cantidad": 2,
      "costo_unitario": 0.45,
      "fecha": "2026-11-20T15:00:00",
      "referencia": "DEV-CLI-S01",
      "usuario_id": 5,
      "id": 763
    },
    {
      "sucursal_id": 2,
      "item_id": 42,
      "tipo": "DEVOLUCION",
      "cantidad": 2,
      "costo_unitario": 0.45,
      "fecha": "2026-11-20T15:00:00",
      "referencia": "DEV-CLI-S02",
      "usuario_id": 15,
      "id": 764
    },
    {
      "sucursal_id": 3,
      "item_id": 43,
      "tipo": "DEVOLUCION",
      "cantidad": 2,
      "costo_unitario": 0.42,
      "fecha": "2026-11-20T15:00:00",
      "referencia": "DEV-CLI-S03",
      "usuario_id": 25,
      "id": 765
    },
    {
      "sucursal_id": 4,
      "item_id": 44,
      "tipo": "DEVOLUCION",
      "cantidad": 2,
      "costo_unitario": 0.43,
      "fecha": "2026-11-20T15:00:00",
      "referencia": "DEV-CLI-S04",
      "usuario_id": 35,
      "id": 766
    },
    {
      "sucursal_id": 5,
      "item_id": 45,
      "tipo": "DEVOLUCION",
      "cantidad": 2,
      "costo_unitario": 0.25,
      "fecha": "2026-11-20T15:00:00",
      "referencia": "DEV-CLI-S05",
      "usuario_id": 45,
      "id": 767
    }
  ],
  "inventario_sucursal": [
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
  ]
};

module.exports = {
  async up(queryInterface) { await insertarDatosDemo(queryInterface, datos); },
  async down(queryInterface) { await retirarDatosDemo(queryInterface, datos); }
};
