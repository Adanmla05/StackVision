'use strict';

const { insertarDatosDemo, retirarDatosDemo } = require('../scripts/seed-data');

// Datos de demostracion: IDs explicitos, dinero decimal y dependencias estables.
const datos = {
  "compras": [
    {
      "proveedor_id": 1,
      "sucursal_id": 1,
      "numero_factura": "CCF-10013",
      "fecha": "2026-10-03",
      "subtotal": 403,
      "iva": 52.39,
      "total": 455.39,
      "condicion": "CREDITO",
      "tipo": "COSTO",
      "id": 1
    },
    {
      "proveedor_id": 2,
      "sucursal_id": 2,
      "numero_factura": "CCF-10026",
      "fecha": "2026-10-05",
      "subtotal": 928,
      "iva": 120.64,
      "total": 1048.64,
      "condicion": "CREDITO",
      "tipo": "COSTO",
      "id": 2
    },
    {
      "proveedor_id": 3,
      "sucursal_id": 3,
      "numero_factura": "CCF-10039",
      "fecha": "2026-10-07",
      "subtotal": 546,
      "iva": 70.98,
      "total": 616.98,
      "condicion": "CREDITO",
      "tipo": "COSTO",
      "id": 3
    },
    {
      "proveedor_id": 4,
      "sucursal_id": 4,
      "numero_factura": "CCF-10052",
      "fecha": "2026-10-09",
      "subtotal": 382,
      "iva": 49.66,
      "total": 431.66,
      "condicion": "CREDITO",
      "tipo": "COSTO",
      "id": 4
    },
    {
      "proveedor_id": 5,
      "sucursal_id": 5,
      "numero_factura": "CCF-10065",
      "fecha": "2026-10-11",
      "subtotal": 228,
      "iva": 29.64,
      "total": 257.64,
      "condicion": "CREDITO",
      "tipo": "COSTO",
      "id": 5
    },
    {
      "proveedor_id": 6,
      "sucursal_id": 1,
      "numero_factura": "CCF-10078",
      "fecha": "2026-10-13",
      "subtotal": 236.5,
      "iva": 30.75,
      "total": 267.25,
      "condicion": "CREDITO",
      "tipo": "GASTO",
      "id": 6
    },
    {
      "proveedor_id": 7,
      "sucursal_id": 2,
      "numero_factura": "CCF-10091",
      "fecha": "2026-10-15",
      "subtotal": 97.5,
      "iva": 12.68,
      "total": 110.18,
      "condicion": "CREDITO",
      "tipo": "COSTO",
      "id": 7
    },
    {
      "proveedor_id": 8,
      "sucursal_id": 3,
      "numero_factura": "CCF-10104",
      "fecha": "2026-10-17",
      "subtotal": 161.5,
      "iva": 21,
      "total": 182.5,
      "condicion": "CREDITO",
      "tipo": "COSTO",
      "id": 8
    },
    {
      "proveedor_id": 9,
      "sucursal_id": 4,
      "numero_factura": "CCF-10117",
      "fecha": "2026-10-19",
      "subtotal": 65.2,
      "iva": 8.48,
      "total": 73.68,
      "condicion": "CREDITO",
      "tipo": "COSTO",
      "id": 9
    },
    {
      "proveedor_id": 10,
      "sucursal_id": 5,
      "numero_factura": "CCF-10130",
      "fecha": "2026-10-21",
      "subtotal": 68.6,
      "iva": 8.92,
      "total": 77.52,
      "condicion": "CREDITO",
      "tipo": "COSTO",
      "id": 10
    },
    {
      "proveedor_id": 11,
      "sucursal_id": 1,
      "numero_factura": "CCF-10143",
      "fecha": "2026-10-23",
      "subtotal": 237.5,
      "iva": 30.88,
      "total": 268.38,
      "condicion": "CREDITO",
      "tipo": "COSTO",
      "id": 11
    },
    {
      "proveedor_id": 12,
      "sucursal_id": 2,
      "numero_factura": "CCF-10156",
      "fecha": "2026-10-25",
      "subtotal": 488,
      "iva": 63.44,
      "total": 551.44,
      "condicion": "CREDITO",
      "tipo": "GASTO",
      "id": 12
    },
    {
      "proveedor_id": 13,
      "sucursal_id": 3,
      "numero_factura": "CCF-10169",
      "fecha": "2026-10-27",
      "subtotal": 156,
      "iva": 20.28,
      "total": 176.28,
      "condicion": "CREDITO",
      "tipo": "COSTO",
      "id": 13
    },
    {
      "proveedor_id": 14,
      "sucursal_id": 4,
      "numero_factura": "CCF-10182",
      "fecha": "2026-10-02",
      "subtotal": 41.3,
      "iva": 5.37,
      "total": 46.67,
      "condicion": "CREDITO",
      "tipo": "COSTO",
      "id": 14
    },
    {
      "proveedor_id": 15,
      "sucursal_id": 5,
      "numero_factura": "CCF-10195",
      "fecha": "2026-10-04",
      "subtotal": 91.5,
      "iva": 11.9,
      "total": 103.4,
      "condicion": "CREDITO",
      "tipo": "COSTO",
      "id": 15
    },
    {
      "proveedor_id": 16,
      "sucursal_id": 1,
      "numero_factura": "CCF-10208",
      "fecha": "2026-10-06",
      "subtotal": 279.8,
      "iva": 36.37,
      "total": 316.17,
      "condicion": "CREDITO",
      "tipo": "COSTO",
      "id": 16
    },
    {
      "proveedor_id": 17,
      "sucursal_id": 2,
      "numero_factura": "CCF-10221",
      "fecha": "2026-10-08",
      "subtotal": 432,
      "iva": 56.16,
      "total": 488.16,
      "condicion": "CREDITO",
      "tipo": "COSTO",
      "id": 17
    },
    {
      "proveedor_id": 18,
      "sucursal_id": 3,
      "numero_factura": "CCF-10234",
      "fecha": "2026-10-10",
      "subtotal": 516,
      "iva": 67.08,
      "total": 583.08,
      "condicion": "CREDITO",
      "tipo": "GASTO",
      "id": 18
    },
    {
      "proveedor_id": 19,
      "sucursal_id": 4,
      "numero_factura": "CCF-10247",
      "fecha": "2026-10-12",
      "subtotal": 595,
      "iva": 77.35,
      "total": 672.35,
      "condicion": "CREDITO",
      "tipo": "COSTO",
      "id": 19
    },
    {
      "proveedor_id": 20,
      "sucursal_id": 5,
      "numero_factura": "CCF-10260",
      "fecha": "2026-10-14",
      "subtotal": 320.5,
      "iva": 41.67,
      "total": 362.17,
      "condicion": "CREDITO",
      "tipo": "COSTO",
      "id": 20
    },
    {
      "proveedor_id": 21,
      "sucursal_id": 1,
      "numero_factura": "CCF-10273",
      "fecha": "2026-10-16",
      "subtotal": 419,
      "iva": 54.47,
      "total": 473.47,
      "condicion": "CREDITO",
      "tipo": "COSTO",
      "id": 21
    },
    {
      "proveedor_id": 22,
      "sucursal_id": 2,
      "numero_factura": "CCF-10286",
      "fecha": "2026-10-18",
      "subtotal": 240.5,
      "iva": 31.27,
      "total": 271.77,
      "condicion": "CREDITO",
      "tipo": "COSTO",
      "id": 22
    },
    {
      "proveedor_id": 23,
      "sucursal_id": 3,
      "numero_factura": "CCF-10299",
      "fecha": "2026-10-20",
      "subtotal": 280,
      "iva": 36.4,
      "total": 316.4,
      "condicion": "CREDITO",
      "tipo": "COSTO",
      "id": 23
    },
    {
      "proveedor_id": 24,
      "sucursal_id": 4,
      "numero_factura": "CCF-10312",
      "fecha": "2026-10-22",
      "subtotal": 66.5,
      "iva": 8.65,
      "total": 75.15,
      "condicion": "CREDITO",
      "tipo": "GASTO",
      "id": 24
    },
    {
      "proveedor_id": 25,
      "sucursal_id": 5,
      "numero_factura": "CCF-10325",
      "fecha": "2026-10-24",
      "subtotal": 78,
      "iva": 10.14,
      "total": 88.14,
      "condicion": "CREDITO",
      "tipo": "COSTO",
      "id": 25
    },
    {
      "proveedor_id": 26,
      "sucursal_id": 1,
      "numero_factura": "CCF-10338",
      "fecha": "2026-10-26",
      "subtotal": 110.7,
      "iva": 14.39,
      "total": 125.09,
      "condicion": "CREDITO",
      "tipo": "COSTO",
      "id": 26
    },
    {
      "proveedor_id": 27,
      "sucursal_id": 2,
      "numero_factura": "CCF-10351",
      "fecha": "2026-10-01",
      "subtotal": 199.8,
      "iva": 25.97,
      "total": 225.77,
      "condicion": "CREDITO",
      "tipo": "COSTO",
      "id": 27
    },
    {
      "proveedor_id": 28,
      "sucursal_id": 3,
      "numero_factura": "CCF-10364",
      "fecha": "2026-10-03",
      "subtotal": 225,
      "iva": 29.25,
      "total": 254.25,
      "condicion": "CREDITO",
      "tipo": "COSTO",
      "id": 28
    },
    {
      "proveedor_id": 29,
      "sucursal_id": 4,
      "numero_factura": "CCF-10377",
      "fecha": "2026-10-05",
      "subtotal": 431,
      "iva": 56.03,
      "total": 487.03,
      "condicion": "CREDITO",
      "tipo": "COSTO",
      "id": 29
    },
    {
      "proveedor_id": 30,
      "sucursal_id": 5,
      "numero_factura": "CCF-10390",
      "fecha": "2026-10-07",
      "subtotal": 39.3,
      "iva": 5.11,
      "total": 44.41,
      "condicion": "CREDITO",
      "tipo": "GASTO",
      "id": 30
    },
    {
      "proveedor_id": 31,
      "sucursal_id": 1,
      "numero_factura": "CCF-10403",
      "fecha": "2026-11-09",
      "subtotal": 70.4,
      "iva": 9.15,
      "total": 79.55,
      "condicion": "CREDITO",
      "tipo": "COSTO",
      "id": 31
    },
    {
      "proveedor_id": 32,
      "sucursal_id": 2,
      "numero_factura": "CCF-10416",
      "fecha": "2026-11-11",
      "subtotal": 126.5,
      "iva": 16.45,
      "total": 142.95,
      "condicion": "CREDITO",
      "tipo": "COSTO",
      "id": 32
    },
    {
      "proveedor_id": 33,
      "sucursal_id": 3,
      "numero_factura": "CCF-10429",
      "fecha": "2026-11-13",
      "subtotal": 366,
      "iva": 47.58,
      "total": 413.58,
      "condicion": "CREDITO",
      "tipo": "COSTO",
      "id": 33
    },
    {
      "proveedor_id": 34,
      "sucursal_id": 4,
      "numero_factura": "CCF-10442",
      "fecha": "2026-11-15",
      "subtotal": 352,
      "iva": 45.76,
      "total": 397.76,
      "condicion": "CREDITO",
      "tipo": "COSTO",
      "id": 34
    },
    {
      "proveedor_id": 35,
      "sucursal_id": 5,
      "numero_factura": "CCF-10455",
      "fecha": "2026-11-17",
      "subtotal": 475,
      "iva": 61.75,
      "total": 536.75,
      "condicion": "CREDITO",
      "tipo": "COSTO",
      "id": 35
    },
    {
      "proveedor_id": 36,
      "sucursal_id": 1,
      "numero_factura": "CCF-10468",
      "fecha": "2026-11-19",
      "subtotal": 605,
      "iva": 78.65,
      "total": 683.65,
      "condicion": "CREDITO",
      "tipo": "GASTO",
      "id": 36
    },
    {
      "proveedor_id": 37,
      "sucursal_id": 2,
      "numero_factura": "CCF-10481",
      "fecha": "2026-11-21",
      "subtotal": 515,
      "iva": 66.95,
      "total": 581.95,
      "condicion": "CREDITO",
      "tipo": "COSTO",
      "id": 37
    },
    {
      "proveedor_id": 38,
      "sucursal_id": 3,
      "numero_factura": "CCF-10494",
      "fecha": "2026-11-23",
      "subtotal": 458,
      "iva": 59.54,
      "total": 517.54,
      "condicion": "CREDITO",
      "tipo": "COSTO",
      "id": 38
    },
    {
      "proveedor_id": 39,
      "sucursal_id": 4,
      "numero_factura": "CCF-10507",
      "fecha": "2026-11-25",
      "subtotal": 89,
      "iva": 11.57,
      "total": 100.57,
      "condicion": "CREDITO",
      "tipo": "COSTO",
      "id": 39
    },
    {
      "proveedor_id": 40,
      "sucursal_id": 5,
      "numero_factura": "CCF-10520",
      "fecha": "2026-11-27",
      "subtotal": 133.5,
      "iva": 17.36,
      "total": 150.86,
      "condicion": "CREDITO",
      "tipo": "COSTO",
      "id": 40
    },
    {
      "proveedor_id": 41,
      "sucursal_id": 1,
      "numero_factura": "CCF-10533",
      "fecha": "2026-11-02",
      "subtotal": 127.5,
      "iva": 16.58,
      "total": 144.08,
      "condicion": "CREDITO",
      "tipo": "COSTO",
      "id": 41
    },
    {
      "proveedor_id": 42,
      "sucursal_id": 2,
      "numero_factura": "CCF-10546",
      "fecha": "2026-11-04",
      "subtotal": 95.3,
      "iva": 12.39,
      "total": 107.69,
      "condicion": "CREDITO",
      "tipo": "GASTO",
      "id": 42
    },
    {
      "proveedor_id": 43,
      "sucursal_id": 3,
      "numero_factura": "CCF-10559",
      "fecha": "2026-11-06",
      "subtotal": 124.4,
      "iva": 16.17,
      "total": 140.57,
      "condicion": "CREDITO",
      "tipo": "COSTO",
      "id": 43
    },
    {
      "proveedor_id": 44,
      "sucursal_id": 4,
      "numero_factura": "CCF-10572",
      "fecha": "2026-11-08",
      "subtotal": 92,
      "iva": 11.96,
      "total": 103.96,
      "condicion": "CREDITO",
      "tipo": "COSTO",
      "id": 44
    },
    {
      "proveedor_id": 45,
      "sucursal_id": 5,
      "numero_factura": "CCF-10585",
      "fecha": "2026-11-10",
      "subtotal": 294,
      "iva": 38.22,
      "total": 332.22,
      "condicion": "CREDITO",
      "tipo": "COSTO",
      "id": 45
    },
    {
      "proveedor_id": 46,
      "sucursal_id": 1,
      "numero_factura": "CCF-10598",
      "fecha": "2026-11-12",
      "subtotal": 216,
      "iva": 28.08,
      "total": 244.08,
      "condicion": "CREDITO",
      "tipo": "COSTO",
      "id": 46
    },
    {
      "proveedor_id": 47,
      "sucursal_id": 2,
      "numero_factura": "CCF-10611",
      "fecha": "2026-11-14",
      "subtotal": 64.8,
      "iva": 8.42,
      "total": 73.22,
      "condicion": "CREDITO",
      "tipo": "COSTO",
      "id": 47
    },
    {
      "proveedor_id": 48,
      "sucursal_id": 3,
      "numero_factura": "CCF-10624",
      "fecha": "2026-11-16",
      "subtotal": 92.5,
      "iva": 12.03,
      "total": 104.53,
      "condicion": "CREDITO",
      "tipo": "GASTO",
      "id": 48
    },
    {
      "proveedor_id": 49,
      "sucursal_id": 4,
      "numero_factura": "CCF-10637",
      "fecha": "2026-11-18",
      "subtotal": 83.6,
      "iva": 10.87,
      "total": 94.47,
      "condicion": "CREDITO",
      "tipo": "COSTO",
      "id": 49
    },
    {
      "proveedor_id": 50,
      "sucursal_id": 5,
      "numero_factura": "CCF-10650",
      "fecha": "2026-11-20",
      "subtotal": 298.5,
      "iva": 38.81,
      "total": 337.31,
      "condicion": "CREDITO",
      "tipo": "COSTO",
      "id": 50
    },
    {
      "proveedor_id": 1,
      "sucursal_id": 1,
      "numero_factura": "CCF-10663",
      "fecha": "2026-11-22",
      "subtotal": 403,
      "iva": 52.39,
      "total": 455.39,
      "condicion": "CONTADO",
      "tipo": "COSTO",
      "id": 51
    },
    {
      "proveedor_id": 2,
      "sucursal_id": 2,
      "numero_factura": "CCF-10676",
      "fecha": "2026-11-24",
      "subtotal": 928,
      "iva": 120.64,
      "total": 1048.64,
      "condicion": "CONTADO",
      "tipo": "COSTO",
      "id": 52
    },
    {
      "proveedor_id": 3,
      "sucursal_id": 3,
      "numero_factura": "CCF-10689",
      "fecha": "2026-11-26",
      "subtotal": 546,
      "iva": 70.98,
      "total": 616.98,
      "condicion": "CONTADO",
      "tipo": "COSTO",
      "id": 53
    },
    {
      "proveedor_id": 4,
      "sucursal_id": 4,
      "numero_factura": "CCF-10702",
      "fecha": "2026-11-01",
      "subtotal": 382,
      "iva": 49.66,
      "total": 431.66,
      "condicion": "CONTADO",
      "tipo": "GASTO",
      "id": 54
    },
    {
      "proveedor_id": 5,
      "sucursal_id": 5,
      "numero_factura": "CCF-10715",
      "fecha": "2026-11-03",
      "subtotal": 228,
      "iva": 29.64,
      "total": 257.64,
      "condicion": "CONTADO",
      "tipo": "COSTO",
      "id": 55
    },
    {
      "proveedor_id": 6,
      "sucursal_id": 1,
      "numero_factura": "CCF-10728",
      "fecha": "2026-11-05",
      "subtotal": 236.5,
      "iva": 30.75,
      "total": 267.25,
      "condicion": "CONTADO",
      "tipo": "COSTO",
      "id": 56
    },
    {
      "proveedor_id": 7,
      "sucursal_id": 2,
      "numero_factura": "CCF-10741",
      "fecha": "2026-11-07",
      "subtotal": 97.5,
      "iva": 12.68,
      "total": 110.18,
      "condicion": "CONTADO",
      "tipo": "COSTO",
      "id": 57
    },
    {
      "proveedor_id": 8,
      "sucursal_id": 3,
      "numero_factura": "CCF-10754",
      "fecha": "2026-11-09",
      "subtotal": 161.5,
      "iva": 21,
      "total": 182.5,
      "condicion": "CONTADO",
      "tipo": "COSTO",
      "id": 58
    },
    {
      "proveedor_id": 9,
      "sucursal_id": 4,
      "numero_factura": "CCF-10767",
      "fecha": "2026-11-11",
      "subtotal": 65.2,
      "iva": 8.48,
      "total": 73.68,
      "condicion": "CONTADO",
      "tipo": "COSTO",
      "id": 59
    },
    {
      "proveedor_id": 10,
      "sucursal_id": 5,
      "numero_factura": "CCF-10780",
      "fecha": "2026-11-13",
      "subtotal": 68.6,
      "iva": 8.92,
      "total": 77.52,
      "condicion": "CONTADO",
      "tipo": "GASTO",
      "id": 60
    }
  ],
  "compra_detalle": [
    {
      "compra_id": 1,
      "item_id": 4,
      "cantidad": 30,
      "costo_unitario": 2.9,
      "subtotal": 87,
      "id": 1
    },
    {
      "compra_id": 1,
      "item_id": 5,
      "cantidad": 40,
      "costo_unitario": 3.4,
      "subtotal": 136,
      "id": 2
    },
    {
      "compra_id": 1,
      "item_id": 6,
      "cantidad": 50,
      "costo_unitario": 3.6,
      "subtotal": 180,
      "id": 3
    },
    {
      "compra_id": 2,
      "item_id": 7,
      "cantidad": 40,
      "costo_unitario": 6.5,
      "subtotal": 260,
      "id": 4
    },
    {
      "compra_id": 2,
      "item_id": 8,
      "cantidad": 50,
      "costo_unitario": 5.2,
      "subtotal": 260,
      "id": 5
    },
    {
      "compra_id": 2,
      "item_id": 9,
      "cantidad": 60,
      "costo_unitario": 6.8,
      "subtotal": 408,
      "id": 6
    },
    {
      "compra_id": 3,
      "item_id": 10,
      "cantidad": 50,
      "costo_unitario": 4.9,
      "subtotal": 245,
      "id": 7
    },
    {
      "compra_id": 3,
      "item_id": 11,
      "cantidad": 60,
      "costo_unitario": 4.1,
      "subtotal": 246,
      "id": 8
    },
    {
      "compra_id": 3,
      "item_id": 12,
      "cantidad": 20,
      "costo_unitario": 2.75,
      "subtotal": 55,
      "id": 9
    },
    {
      "compra_id": 4,
      "item_id": 13,
      "cantidad": 60,
      "costo_unitario": 3.9,
      "subtotal": 234,
      "id": 10
    },
    {
      "compra_id": 4,
      "item_id": 14,
      "cantidad": 20,
      "costo_unitario": 3.5,
      "subtotal": 70,
      "id": 11
    },
    {
      "compra_id": 4,
      "item_id": 15,
      "cantidad": 30,
      "costo_unitario": 2.6,
      "subtotal": 78,
      "id": 12
    },
    {
      "compra_id": 5,
      "item_id": 16,
      "cantidad": 20,
      "costo_unitario": 4.2,
      "subtotal": 84,
      "id": 13
    },
    {
      "compra_id": 5,
      "item_id": 17,
      "cantidad": 30,
      "costo_unitario": 3.8,
      "subtotal": 114,
      "id": 14
    },
    {
      "compra_id": 5,
      "item_id": 18,
      "cantidad": 40,
      "costo_unitario": 0.75,
      "subtotal": 30,
      "id": 15
    },
    {
      "compra_id": 6,
      "item_id": 19,
      "cantidad": 30,
      "costo_unitario": 0.85,
      "subtotal": 25.5,
      "id": 16
    },
    {
      "compra_id": 6,
      "item_id": 20,
      "cantidad": 40,
      "costo_unitario": 0.9,
      "subtotal": 36,
      "id": 17
    },
    {
      "compra_id": 6,
      "item_id": 21,
      "cantidad": 50,
      "costo_unitario": 3.5,
      "subtotal": 175,
      "id": 18
    },
    {
      "compra_id": 7,
      "item_id": 22,
      "cantidad": 40,
      "costo_unitario": 1.25,
      "subtotal": 50,
      "id": 19
    },
    {
      "compra_id": 7,
      "item_id": 23,
      "cantidad": 50,
      "costo_unitario": 0.65,
      "subtotal": 32.5,
      "id": 20
    },
    {
      "compra_id": 7,
      "item_id": 24,
      "cantidad": 60,
      "costo_unitario": 0.25,
      "subtotal": 15,
      "id": 21
    },
    {
      "compra_id": 8,
      "item_id": 25,
      "cantidad": 50,
      "costo_unitario": 0.75,
      "subtotal": 37.5,
      "id": 22
    },
    {
      "compra_id": 8,
      "item_id": 26,
      "cantidad": 60,
      "costo_unitario": 1.8,
      "subtotal": 108,
      "id": 23
    },
    {
      "compra_id": 8,
      "item_id": 27,
      "cantidad": 20,
      "costo_unitario": 0.8,
      "subtotal": 16,
      "id": 24
    },
    {
      "compra_id": 9,
      "item_id": 28,
      "cantidad": 60,
      "costo_unitario": 0.45,
      "subtotal": 27,
      "id": 25
    },
    {
      "compra_id": 9,
      "item_id": 29,
      "cantidad": 20,
      "costo_unitario": 0.68,
      "subtotal": 13.6,
      "id": 26
    },
    {
      "compra_id": 9,
      "item_id": 30,
      "cantidad": 30,
      "costo_unitario": 0.82,
      "subtotal": 24.6,
      "id": 27
    },
    {
      "compra_id": 10,
      "item_id": 31,
      "cantidad": 20,
      "costo_unitario": 1.15,
      "subtotal": 23,
      "id": 28
    },
    {
      "compra_id": 10,
      "item_id": 32,
      "cantidad": 30,
      "costo_unitario": 0.72,
      "subtotal": 21.6,
      "id": 29
    },
    {
      "compra_id": 10,
      "item_id": 33,
      "cantidad": 40,
      "costo_unitario": 0.6,
      "subtotal": 24,
      "id": 30
    },
    {
      "compra_id": 11,
      "item_id": 34,
      "cantidad": 30,
      "costo_unitario": 2.35,
      "subtotal": 70.5,
      "id": 31
    },
    {
      "compra_id": 11,
      "item_id": 35,
      "cantidad": 40,
      "costo_unitario": 0.3,
      "subtotal": 12,
      "id": 32
    },
    {
      "compra_id": 11,
      "item_id": 36,
      "cantidad": 50,
      "costo_unitario": 3.1,
      "subtotal": 155,
      "id": 33
    },
    {
      "compra_id": 12,
      "item_id": 37,
      "cantidad": 40,
      "costo_unitario": 1.2,
      "subtotal": 48,
      "id": 34
    },
    {
      "compra_id": 12,
      "item_id": 38,
      "cantidad": 50,
      "costo_unitario": 4.9,
      "subtotal": 245,
      "id": 35
    },
    {
      "compra_id": 12,
      "item_id": 39,
      "cantidad": 60,
      "costo_unitario": 3.25,
      "subtotal": 195,
      "id": 36
    },
    {
      "compra_id": 13,
      "item_id": 40,
      "cantidad": 50,
      "costo_unitario": 2.4,
      "subtotal": 120,
      "id": 37
    },
    {
      "compra_id": 13,
      "item_id": 41,
      "cantidad": 60,
      "costo_unitario": 0.45,
      "subtotal": 27,
      "id": 38
    },
    {
      "compra_id": 13,
      "item_id": 42,
      "cantidad": 20,
      "costo_unitario": 0.45,
      "subtotal": 9,
      "id": 39
    },
    {
      "compra_id": 14,
      "item_id": 43,
      "cantidad": 60,
      "costo_unitario": 0.42,
      "subtotal": 25.2,
      "id": 40
    },
    {
      "compra_id": 14,
      "item_id": 44,
      "cantidad": 20,
      "costo_unitario": 0.43,
      "subtotal": 8.6,
      "id": 41
    },
    {
      "compra_id": 14,
      "item_id": 45,
      "cantidad": 30,
      "costo_unitario": 0.25,
      "subtotal": 7.5,
      "id": 42
    },
    {
      "compra_id": 15,
      "item_id": 46,
      "cantidad": 20,
      "costo_unitario": 0.95,
      "subtotal": 19,
      "id": 43
    },
    {
      "compra_id": 15,
      "item_id": 47,
      "cantidad": 30,
      "costo_unitario": 1.15,
      "subtotal": 34.5,
      "id": 44
    },
    {
      "compra_id": 15,
      "item_id": 48,
      "cantidad": 40,
      "costo_unitario": 0.95,
      "subtotal": 38,
      "id": 45
    },
    {
      "compra_id": 16,
      "item_id": 49,
      "cantidad": 30,
      "costo_unitario": 0.55,
      "subtotal": 16.5,
      "id": 46
    },
    {
      "compra_id": 16,
      "item_id": 50,
      "cantidad": 40,
      "costo_unitario": 0.52,
      "subtotal": 20.8,
      "id": 47
    },
    {
      "compra_id": 16,
      "item_id": 1,
      "cantidad": 50,
      "costo_unitario": 4.85,
      "subtotal": 242.5,
      "id": 48
    },
    {
      "compra_id": 17,
      "item_id": 2,
      "cantidad": 40,
      "costo_unitario": 2.45,
      "subtotal": 98,
      "id": 49
    },
    {
      "compra_id": 17,
      "item_id": 3,
      "cantidad": 50,
      "costo_unitario": 3.2,
      "subtotal": 160,
      "id": 50
    },
    {
      "compra_id": 17,
      "item_id": 4,
      "cantidad": 60,
      "costo_unitario": 2.9,
      "subtotal": 174,
      "id": 51
    },
    {
      "compra_id": 18,
      "item_id": 5,
      "cantidad": 50,
      "costo_unitario": 3.4,
      "subtotal": 170,
      "id": 52
    },
    {
      "compra_id": 18,
      "item_id": 6,
      "cantidad": 60,
      "costo_unitario": 3.6,
      "subtotal": 216,
      "id": 53
    },
    {
      "compra_id": 18,
      "item_id": 7,
      "cantidad": 20,
      "costo_unitario": 6.5,
      "subtotal": 130,
      "id": 54
    },
    {
      "compra_id": 19,
      "item_id": 8,
      "cantidad": 60,
      "costo_unitario": 5.2,
      "subtotal": 312,
      "id": 55
    },
    {
      "compra_id": 19,
      "item_id": 9,
      "cantidad": 20,
      "costo_unitario": 6.8,
      "subtotal": 136,
      "id": 56
    },
    {
      "compra_id": 19,
      "item_id": 10,
      "cantidad": 30,
      "costo_unitario": 4.9,
      "subtotal": 147,
      "id": 57
    },
    {
      "compra_id": 20,
      "item_id": 11,
      "cantidad": 20,
      "costo_unitario": 4.1,
      "subtotal": 82,
      "id": 58
    },
    {
      "compra_id": 20,
      "item_id": 12,
      "cantidad": 30,
      "costo_unitario": 2.75,
      "subtotal": 82.5,
      "id": 59
    },
    {
      "compra_id": 20,
      "item_id": 13,
      "cantidad": 40,
      "costo_unitario": 3.9,
      "subtotal": 156,
      "id": 60
    },
    {
      "compra_id": 21,
      "item_id": 14,
      "cantidad": 30,
      "costo_unitario": 3.5,
      "subtotal": 105,
      "id": 61
    },
    {
      "compra_id": 21,
      "item_id": 15,
      "cantidad": 40,
      "costo_unitario": 2.6,
      "subtotal": 104,
      "id": 62
    },
    {
      "compra_id": 21,
      "item_id": 16,
      "cantidad": 50,
      "costo_unitario": 4.2,
      "subtotal": 210,
      "id": 63
    },
    {
      "compra_id": 22,
      "item_id": 17,
      "cantidad": 40,
      "costo_unitario": 3.8,
      "subtotal": 152,
      "id": 64
    },
    {
      "compra_id": 22,
      "item_id": 18,
      "cantidad": 50,
      "costo_unitario": 0.75,
      "subtotal": 37.5,
      "id": 65
    },
    {
      "compra_id": 22,
      "item_id": 19,
      "cantidad": 60,
      "costo_unitario": 0.85,
      "subtotal": 51,
      "id": 66
    },
    {
      "compra_id": 23,
      "item_id": 20,
      "cantidad": 50,
      "costo_unitario": 0.9,
      "subtotal": 45,
      "id": 67
    },
    {
      "compra_id": 23,
      "item_id": 21,
      "cantidad": 60,
      "costo_unitario": 3.5,
      "subtotal": 210,
      "id": 68
    },
    {
      "compra_id": 23,
      "item_id": 22,
      "cantidad": 20,
      "costo_unitario": 1.25,
      "subtotal": 25,
      "id": 69
    },
    {
      "compra_id": 24,
      "item_id": 23,
      "cantidad": 60,
      "costo_unitario": 0.65,
      "subtotal": 39,
      "id": 70
    },
    {
      "compra_id": 24,
      "item_id": 24,
      "cantidad": 20,
      "costo_unitario": 0.25,
      "subtotal": 5,
      "id": 71
    },
    {
      "compra_id": 24,
      "item_id": 25,
      "cantidad": 30,
      "costo_unitario": 0.75,
      "subtotal": 22.5,
      "id": 72
    },
    {
      "compra_id": 25,
      "item_id": 26,
      "cantidad": 20,
      "costo_unitario": 1.8,
      "subtotal": 36,
      "id": 73
    },
    {
      "compra_id": 25,
      "item_id": 27,
      "cantidad": 30,
      "costo_unitario": 0.8,
      "subtotal": 24,
      "id": 74
    },
    {
      "compra_id": 25,
      "item_id": 28,
      "cantidad": 40,
      "costo_unitario": 0.45,
      "subtotal": 18,
      "id": 75
    },
    {
      "compra_id": 26,
      "item_id": 29,
      "cantidad": 30,
      "costo_unitario": 0.68,
      "subtotal": 20.4,
      "id": 76
    },
    {
      "compra_id": 26,
      "item_id": 30,
      "cantidad": 40,
      "costo_unitario": 0.82,
      "subtotal": 32.8,
      "id": 77
    },
    {
      "compra_id": 26,
      "item_id": 31,
      "cantidad": 50,
      "costo_unitario": 1.15,
      "subtotal": 57.5,
      "id": 78
    },
    {
      "compra_id": 27,
      "item_id": 32,
      "cantidad": 40,
      "costo_unitario": 0.72,
      "subtotal": 28.8,
      "id": 79
    },
    {
      "compra_id": 27,
      "item_id": 33,
      "cantidad": 50,
      "costo_unitario": 0.6,
      "subtotal": 30,
      "id": 80
    },
    {
      "compra_id": 27,
      "item_id": 34,
      "cantidad": 60,
      "costo_unitario": 2.35,
      "subtotal": 141,
      "id": 81
    },
    {
      "compra_id": 28,
      "item_id": 35,
      "cantidad": 50,
      "costo_unitario": 0.3,
      "subtotal": 15,
      "id": 82
    },
    {
      "compra_id": 28,
      "item_id": 36,
      "cantidad": 60,
      "costo_unitario": 3.1,
      "subtotal": 186,
      "id": 83
    },
    {
      "compra_id": 28,
      "item_id": 37,
      "cantidad": 20,
      "costo_unitario": 1.2,
      "subtotal": 24,
      "id": 84
    },
    {
      "compra_id": 29,
      "item_id": 38,
      "cantidad": 60,
      "costo_unitario": 4.9,
      "subtotal": 294,
      "id": 85
    },
    {
      "compra_id": 29,
      "item_id": 39,
      "cantidad": 20,
      "costo_unitario": 3.25,
      "subtotal": 65,
      "id": 86
    },
    {
      "compra_id": 29,
      "item_id": 40,
      "cantidad": 30,
      "costo_unitario": 2.4,
      "subtotal": 72,
      "id": 87
    },
    {
      "compra_id": 30,
      "item_id": 41,
      "cantidad": 20,
      "costo_unitario": 0.45,
      "subtotal": 9,
      "id": 88
    },
    {
      "compra_id": 30,
      "item_id": 42,
      "cantidad": 30,
      "costo_unitario": 0.45,
      "subtotal": 13.5,
      "id": 89
    },
    {
      "compra_id": 30,
      "item_id": 43,
      "cantidad": 40,
      "costo_unitario": 0.42,
      "subtotal": 16.8,
      "id": 90
    },
    {
      "compra_id": 31,
      "item_id": 44,
      "cantidad": 30,
      "costo_unitario": 0.43,
      "subtotal": 12.9,
      "id": 91
    },
    {
      "compra_id": 31,
      "item_id": 45,
      "cantidad": 40,
      "costo_unitario": 0.25,
      "subtotal": 10,
      "id": 92
    },
    {
      "compra_id": 31,
      "item_id": 46,
      "cantidad": 50,
      "costo_unitario": 0.95,
      "subtotal": 47.5,
      "id": 93
    },
    {
      "compra_id": 32,
      "item_id": 47,
      "cantidad": 40,
      "costo_unitario": 1.15,
      "subtotal": 46,
      "id": 94
    },
    {
      "compra_id": 32,
      "item_id": 48,
      "cantidad": 50,
      "costo_unitario": 0.95,
      "subtotal": 47.5,
      "id": 95
    },
    {
      "compra_id": 32,
      "item_id": 49,
      "cantidad": 60,
      "costo_unitario": 0.55,
      "subtotal": 33,
      "id": 96
    },
    {
      "compra_id": 33,
      "item_id": 50,
      "cantidad": 50,
      "costo_unitario": 0.52,
      "subtotal": 26,
      "id": 97
    },
    {
      "compra_id": 33,
      "item_id": 1,
      "cantidad": 60,
      "costo_unitario": 4.85,
      "subtotal": 291,
      "id": 98
    },
    {
      "compra_id": 33,
      "item_id": 2,
      "cantidad": 20,
      "costo_unitario": 2.45,
      "subtotal": 49,
      "id": 99
    },
    {
      "compra_id": 34,
      "item_id": 3,
      "cantidad": 60,
      "costo_unitario": 3.2,
      "subtotal": 192,
      "id": 100
    },
    {
      "compra_id": 34,
      "item_id": 4,
      "cantidad": 20,
      "costo_unitario": 2.9,
      "subtotal": 58,
      "id": 101
    },
    {
      "compra_id": 34,
      "item_id": 5,
      "cantidad": 30,
      "costo_unitario": 3.4,
      "subtotal": 102,
      "id": 102
    },
    {
      "compra_id": 35,
      "item_id": 6,
      "cantidad": 20,
      "costo_unitario": 3.6,
      "subtotal": 72,
      "id": 103
    },
    {
      "compra_id": 35,
      "item_id": 7,
      "cantidad": 30,
      "costo_unitario": 6.5,
      "subtotal": 195,
      "id": 104
    },
    {
      "compra_id": 35,
      "item_id": 8,
      "cantidad": 40,
      "costo_unitario": 5.2,
      "subtotal": 208,
      "id": 105
    },
    {
      "compra_id": 36,
      "item_id": 9,
      "cantidad": 30,
      "costo_unitario": 6.8,
      "subtotal": 204,
      "id": 106
    },
    {
      "compra_id": 36,
      "item_id": 10,
      "cantidad": 40,
      "costo_unitario": 4.9,
      "subtotal": 196,
      "id": 107
    },
    {
      "compra_id": 36,
      "item_id": 11,
      "cantidad": 50,
      "costo_unitario": 4.1,
      "subtotal": 205,
      "id": 108
    },
    {
      "compra_id": 37,
      "item_id": 12,
      "cantidad": 40,
      "costo_unitario": 2.75,
      "subtotal": 110,
      "id": 109
    },
    {
      "compra_id": 37,
      "item_id": 13,
      "cantidad": 50,
      "costo_unitario": 3.9,
      "subtotal": 195,
      "id": 110
    },
    {
      "compra_id": 37,
      "item_id": 14,
      "cantidad": 60,
      "costo_unitario": 3.5,
      "subtotal": 210,
      "id": 111
    },
    {
      "compra_id": 38,
      "item_id": 15,
      "cantidad": 50,
      "costo_unitario": 2.6,
      "subtotal": 130,
      "id": 112
    },
    {
      "compra_id": 38,
      "item_id": 16,
      "cantidad": 60,
      "costo_unitario": 4.2,
      "subtotal": 252,
      "id": 113
    },
    {
      "compra_id": 38,
      "item_id": 17,
      "cantidad": 20,
      "costo_unitario": 3.8,
      "subtotal": 76,
      "id": 114
    },
    {
      "compra_id": 39,
      "item_id": 18,
      "cantidad": 60,
      "costo_unitario": 0.75,
      "subtotal": 45,
      "id": 115
    },
    {
      "compra_id": 39,
      "item_id": 19,
      "cantidad": 20,
      "costo_unitario": 0.85,
      "subtotal": 17,
      "id": 116
    },
    {
      "compra_id": 39,
      "item_id": 20,
      "cantidad": 30,
      "costo_unitario": 0.9,
      "subtotal": 27,
      "id": 117
    },
    {
      "compra_id": 40,
      "item_id": 21,
      "cantidad": 20,
      "costo_unitario": 3.5,
      "subtotal": 70,
      "id": 118
    },
    {
      "compra_id": 40,
      "item_id": 22,
      "cantidad": 30,
      "costo_unitario": 1.25,
      "subtotal": 37.5,
      "id": 119
    },
    {
      "compra_id": 40,
      "item_id": 23,
      "cantidad": 40,
      "costo_unitario": 0.65,
      "subtotal": 26,
      "id": 120
    },
    {
      "compra_id": 41,
      "item_id": 24,
      "cantidad": 30,
      "costo_unitario": 0.25,
      "subtotal": 7.5,
      "id": 121
    },
    {
      "compra_id": 41,
      "item_id": 25,
      "cantidad": 40,
      "costo_unitario": 0.75,
      "subtotal": 30,
      "id": 122
    },
    {
      "compra_id": 41,
      "item_id": 26,
      "cantidad": 50,
      "costo_unitario": 1.8,
      "subtotal": 90,
      "id": 123
    },
    {
      "compra_id": 42,
      "item_id": 27,
      "cantidad": 40,
      "costo_unitario": 0.8,
      "subtotal": 32,
      "id": 124
    },
    {
      "compra_id": 42,
      "item_id": 28,
      "cantidad": 50,
      "costo_unitario": 0.45,
      "subtotal": 22.5,
      "id": 125
    },
    {
      "compra_id": 42,
      "item_id": 29,
      "cantidad": 60,
      "costo_unitario": 0.68,
      "subtotal": 40.8,
      "id": 126
    },
    {
      "compra_id": 43,
      "item_id": 30,
      "cantidad": 50,
      "costo_unitario": 0.82,
      "subtotal": 41,
      "id": 127
    },
    {
      "compra_id": 43,
      "item_id": 31,
      "cantidad": 60,
      "costo_unitario": 1.15,
      "subtotal": 69,
      "id": 128
    },
    {
      "compra_id": 43,
      "item_id": 32,
      "cantidad": 20,
      "costo_unitario": 0.72,
      "subtotal": 14.4,
      "id": 129
    },
    {
      "compra_id": 44,
      "item_id": 33,
      "cantidad": 60,
      "costo_unitario": 0.6,
      "subtotal": 36,
      "id": 130
    },
    {
      "compra_id": 44,
      "item_id": 34,
      "cantidad": 20,
      "costo_unitario": 2.35,
      "subtotal": 47,
      "id": 131
    },
    {
      "compra_id": 44,
      "item_id": 35,
      "cantidad": 30,
      "costo_unitario": 0.3,
      "subtotal": 9,
      "id": 132
    },
    {
      "compra_id": 45,
      "item_id": 36,
      "cantidad": 20,
      "costo_unitario": 3.1,
      "subtotal": 62,
      "id": 133
    },
    {
      "compra_id": 45,
      "item_id": 37,
      "cantidad": 30,
      "costo_unitario": 1.2,
      "subtotal": 36,
      "id": 134
    },
    {
      "compra_id": 45,
      "item_id": 38,
      "cantidad": 40,
      "costo_unitario": 4.9,
      "subtotal": 196,
      "id": 135
    },
    {
      "compra_id": 46,
      "item_id": 39,
      "cantidad": 30,
      "costo_unitario": 3.25,
      "subtotal": 97.5,
      "id": 136
    },
    {
      "compra_id": 46,
      "item_id": 40,
      "cantidad": 40,
      "costo_unitario": 2.4,
      "subtotal": 96,
      "id": 137
    },
    {
      "compra_id": 46,
      "item_id": 41,
      "cantidad": 50,
      "costo_unitario": 0.45,
      "subtotal": 22.5,
      "id": 138
    },
    {
      "compra_id": 47,
      "item_id": 42,
      "cantidad": 40,
      "costo_unitario": 0.45,
      "subtotal": 18,
      "id": 139
    },
    {
      "compra_id": 47,
      "item_id": 43,
      "cantidad": 50,
      "costo_unitario": 0.42,
      "subtotal": 21,
      "id": 140
    },
    {
      "compra_id": 47,
      "item_id": 44,
      "cantidad": 60,
      "costo_unitario": 0.43,
      "subtotal": 25.8,
      "id": 141
    },
    {
      "compra_id": 48,
      "item_id": 45,
      "cantidad": 50,
      "costo_unitario": 0.25,
      "subtotal": 12.5,
      "id": 142
    },
    {
      "compra_id": 48,
      "item_id": 46,
      "cantidad": 60,
      "costo_unitario": 0.95,
      "subtotal": 57,
      "id": 143
    },
    {
      "compra_id": 48,
      "item_id": 47,
      "cantidad": 20,
      "costo_unitario": 1.15,
      "subtotal": 23,
      "id": 144
    },
    {
      "compra_id": 49,
      "item_id": 48,
      "cantidad": 60,
      "costo_unitario": 0.95,
      "subtotal": 57,
      "id": 145
    },
    {
      "compra_id": 49,
      "item_id": 49,
      "cantidad": 20,
      "costo_unitario": 0.55,
      "subtotal": 11,
      "id": 146
    },
    {
      "compra_id": 49,
      "item_id": 50,
      "cantidad": 30,
      "costo_unitario": 0.52,
      "subtotal": 15.6,
      "id": 147
    },
    {
      "compra_id": 50,
      "item_id": 1,
      "cantidad": 20,
      "costo_unitario": 4.85,
      "subtotal": 97,
      "id": 148
    },
    {
      "compra_id": 50,
      "item_id": 2,
      "cantidad": 30,
      "costo_unitario": 2.45,
      "subtotal": 73.5,
      "id": 149
    },
    {
      "compra_id": 50,
      "item_id": 3,
      "cantidad": 40,
      "costo_unitario": 3.2,
      "subtotal": 128,
      "id": 150
    },
    {
      "compra_id": 51,
      "item_id": 4,
      "cantidad": 30,
      "costo_unitario": 2.9,
      "subtotal": 87,
      "id": 151
    },
    {
      "compra_id": 51,
      "item_id": 5,
      "cantidad": 40,
      "costo_unitario": 3.4,
      "subtotal": 136,
      "id": 152
    },
    {
      "compra_id": 51,
      "item_id": 6,
      "cantidad": 50,
      "costo_unitario": 3.6,
      "subtotal": 180,
      "id": 153
    },
    {
      "compra_id": 52,
      "item_id": 7,
      "cantidad": 40,
      "costo_unitario": 6.5,
      "subtotal": 260,
      "id": 154
    },
    {
      "compra_id": 52,
      "item_id": 8,
      "cantidad": 50,
      "costo_unitario": 5.2,
      "subtotal": 260,
      "id": 155
    },
    {
      "compra_id": 52,
      "item_id": 9,
      "cantidad": 60,
      "costo_unitario": 6.8,
      "subtotal": 408,
      "id": 156
    },
    {
      "compra_id": 53,
      "item_id": 10,
      "cantidad": 50,
      "costo_unitario": 4.9,
      "subtotal": 245,
      "id": 157
    },
    {
      "compra_id": 53,
      "item_id": 11,
      "cantidad": 60,
      "costo_unitario": 4.1,
      "subtotal": 246,
      "id": 158
    },
    {
      "compra_id": 53,
      "item_id": 12,
      "cantidad": 20,
      "costo_unitario": 2.75,
      "subtotal": 55,
      "id": 159
    },
    {
      "compra_id": 54,
      "item_id": 13,
      "cantidad": 60,
      "costo_unitario": 3.9,
      "subtotal": 234,
      "id": 160
    },
    {
      "compra_id": 54,
      "item_id": 14,
      "cantidad": 20,
      "costo_unitario": 3.5,
      "subtotal": 70,
      "id": 161
    },
    {
      "compra_id": 54,
      "item_id": 15,
      "cantidad": 30,
      "costo_unitario": 2.6,
      "subtotal": 78,
      "id": 162
    },
    {
      "compra_id": 55,
      "item_id": 16,
      "cantidad": 20,
      "costo_unitario": 4.2,
      "subtotal": 84,
      "id": 163
    },
    {
      "compra_id": 55,
      "item_id": 17,
      "cantidad": 30,
      "costo_unitario": 3.8,
      "subtotal": 114,
      "id": 164
    },
    {
      "compra_id": 55,
      "item_id": 18,
      "cantidad": 40,
      "costo_unitario": 0.75,
      "subtotal": 30,
      "id": 165
    },
    {
      "compra_id": 56,
      "item_id": 19,
      "cantidad": 30,
      "costo_unitario": 0.85,
      "subtotal": 25.5,
      "id": 166
    },
    {
      "compra_id": 56,
      "item_id": 20,
      "cantidad": 40,
      "costo_unitario": 0.9,
      "subtotal": 36,
      "id": 167
    },
    {
      "compra_id": 56,
      "item_id": 21,
      "cantidad": 50,
      "costo_unitario": 3.5,
      "subtotal": 175,
      "id": 168
    },
    {
      "compra_id": 57,
      "item_id": 22,
      "cantidad": 40,
      "costo_unitario": 1.25,
      "subtotal": 50,
      "id": 169
    },
    {
      "compra_id": 57,
      "item_id": 23,
      "cantidad": 50,
      "costo_unitario": 0.65,
      "subtotal": 32.5,
      "id": 170
    },
    {
      "compra_id": 57,
      "item_id": 24,
      "cantidad": 60,
      "costo_unitario": 0.25,
      "subtotal": 15,
      "id": 171
    },
    {
      "compra_id": 58,
      "item_id": 25,
      "cantidad": 50,
      "costo_unitario": 0.75,
      "subtotal": 37.5,
      "id": 172
    },
    {
      "compra_id": 58,
      "item_id": 26,
      "cantidad": 60,
      "costo_unitario": 1.8,
      "subtotal": 108,
      "id": 173
    },
    {
      "compra_id": 58,
      "item_id": 27,
      "cantidad": 20,
      "costo_unitario": 0.8,
      "subtotal": 16,
      "id": 174
    },
    {
      "compra_id": 59,
      "item_id": 28,
      "cantidad": 60,
      "costo_unitario": 0.45,
      "subtotal": 27,
      "id": 175
    },
    {
      "compra_id": 59,
      "item_id": 29,
      "cantidad": 20,
      "costo_unitario": 0.68,
      "subtotal": 13.6,
      "id": 176
    },
    {
      "compra_id": 59,
      "item_id": 30,
      "cantidad": 30,
      "costo_unitario": 0.82,
      "subtotal": 24.6,
      "id": 177
    },
    {
      "compra_id": 60,
      "item_id": 31,
      "cantidad": 20,
      "costo_unitario": 1.15,
      "subtotal": 23,
      "id": 178
    },
    {
      "compra_id": 60,
      "item_id": 32,
      "cantidad": 30,
      "costo_unitario": 0.72,
      "subtotal": 21.6,
      "id": 179
    },
    {
      "compra_id": 60,
      "item_id": 33,
      "cantidad": 40,
      "costo_unitario": 0.6,
      "subtotal": 24,
      "id": 180
    }
  ],
  "cuentas_por_pagar": [
    {
      "compra_id": 1,
      "monto_original": 455.39,
      "saldo": 0,
      "fecha_vencimiento": "2026-10-03",
      "estado": "PAGADA",
      "id": 1
    },
    {
      "compra_id": 2,
      "monto_original": 1048.64,
      "saldo": 0,
      "fecha_vencimiento": "2026-10-20",
      "estado": "PAGADA",
      "id": 2
    },
    {
      "compra_id": 3,
      "monto_original": 616.98,
      "saldo": 0,
      "fecha_vencimiento": "2026-11-06",
      "estado": "PAGADA",
      "id": 3
    },
    {
      "compra_id": 4,
      "monto_original": 431.66,
      "saldo": 0,
      "fecha_vencimiento": "2026-11-08",
      "estado": "PAGADA",
      "id": 4
    },
    {
      "compra_id": 5,
      "monto_original": 257.64,
      "saldo": 0,
      "fecha_vencimiento": "2026-11-25",
      "estado": "PAGADA",
      "id": 5
    },
    {
      "compra_id": 6,
      "monto_original": 267.25,
      "saldo": 0,
      "fecha_vencimiento": "2026-10-13",
      "estado": "PAGADA",
      "id": 6
    },
    {
      "compra_id": 7,
      "monto_original": 110.18,
      "saldo": 0,
      "fecha_vencimiento": "2026-10-30",
      "estado": "PAGADA",
      "id": 7
    },
    {
      "compra_id": 8,
      "monto_original": 182.5,
      "saldo": 0,
      "fecha_vencimiento": "2026-11-16",
      "estado": "PAGADA",
      "id": 8
    },
    {
      "compra_id": 9,
      "monto_original": 73.68,
      "saldo": 0,
      "fecha_vencimiento": "2026-11-18",
      "estado": "PAGADA",
      "id": 9
    },
    {
      "compra_id": 10,
      "monto_original": 77.52,
      "saldo": 0,
      "fecha_vencimiento": "2026-12-05",
      "estado": "PAGADA",
      "id": 10
    },
    {
      "compra_id": 11,
      "monto_original": 268.38,
      "saldo": 0,
      "fecha_vencimiento": "2026-10-23",
      "estado": "PAGADA",
      "id": 11
    },
    {
      "compra_id": 12,
      "monto_original": 551.44,
      "saldo": 0,
      "fecha_vencimiento": "2026-11-09",
      "estado": "PAGADA",
      "id": 12
    },
    {
      "compra_id": 13,
      "monto_original": 176.28,
      "saldo": 0,
      "fecha_vencimiento": "2026-11-26",
      "estado": "PAGADA",
      "id": 13
    },
    {
      "compra_id": 14,
      "monto_original": 46.67,
      "saldo": 0,
      "fecha_vencimiento": "2026-11-01",
      "estado": "PAGADA",
      "id": 14
    },
    {
      "compra_id": 15,
      "monto_original": 103.4,
      "saldo": 0,
      "fecha_vencimiento": "2026-11-18",
      "estado": "PAGADA",
      "id": 15
    },
    {
      "compra_id": 16,
      "monto_original": 316.17,
      "saldo": 0,
      "fecha_vencimiento": "2026-10-06",
      "estado": "PAGADA",
      "id": 16
    },
    {
      "compra_id": 17,
      "monto_original": 488.16,
      "saldo": 0,
      "fecha_vencimiento": "2026-10-23",
      "estado": "PAGADA",
      "id": 17
    },
    {
      "compra_id": 18,
      "monto_original": 583.08,
      "saldo": 0,
      "fecha_vencimiento": "2026-11-09",
      "estado": "PAGADA",
      "id": 18
    },
    {
      "compra_id": 19,
      "monto_original": 672.35,
      "saldo": 0,
      "fecha_vencimiento": "2026-11-11",
      "estado": "PAGADA",
      "id": 19
    },
    {
      "compra_id": 20,
      "monto_original": 362.17,
      "saldo": 0,
      "fecha_vencimiento": "2026-11-28",
      "estado": "PAGADA",
      "id": 20
    },
    {
      "compra_id": 21,
      "monto_original": 473.47,
      "saldo": 0,
      "fecha_vencimiento": "2026-10-16",
      "estado": "PAGADA",
      "id": 21
    },
    {
      "compra_id": 22,
      "monto_original": 271.77,
      "saldo": 0,
      "fecha_vencimiento": "2026-11-02",
      "estado": "PAGADA",
      "id": 22
    },
    {
      "compra_id": 23,
      "monto_original": 316.4,
      "saldo": 0,
      "fecha_vencimiento": "2026-11-19",
      "estado": "PAGADA",
      "id": 23
    },
    {
      "compra_id": 24,
      "monto_original": 75.15,
      "saldo": 0,
      "fecha_vencimiento": "2026-11-21",
      "estado": "PAGADA",
      "id": 24
    },
    {
      "compra_id": 25,
      "monto_original": 88.14,
      "saldo": 0,
      "fecha_vencimiento": "2026-12-08",
      "estado": "PAGADA",
      "id": 25
    },
    {
      "compra_id": 26,
      "monto_original": 125.09,
      "saldo": 62.54,
      "fecha_vencimiento": "2026-10-26",
      "estado": "VENCIDA",
      "id": 26
    },
    {
      "compra_id": 27,
      "monto_original": 225.77,
      "saldo": 112.88,
      "fecha_vencimiento": "2026-10-16",
      "estado": "VENCIDA",
      "id": 27
    },
    {
      "compra_id": 28,
      "monto_original": 254.25,
      "saldo": 127.12,
      "fecha_vencimiento": "2026-11-02",
      "estado": "VENCIDA",
      "id": 28
    },
    {
      "compra_id": 29,
      "monto_original": 487.03,
      "saldo": 243.51,
      "fecha_vencimiento": "2026-11-04",
      "estado": "VENCIDA",
      "id": 29
    },
    {
      "compra_id": 30,
      "monto_original": 44.41,
      "saldo": 22.2,
      "fecha_vencimiento": "2026-11-21",
      "estado": "VENCIDA",
      "id": 30
    },
    {
      "compra_id": 31,
      "monto_original": 79.55,
      "saldo": 39.77,
      "fecha_vencimiento": "2026-11-09",
      "estado": "VENCIDA",
      "id": 31
    },
    {
      "compra_id": 32,
      "monto_original": 142.95,
      "saldo": 71.48,
      "fecha_vencimiento": "2026-11-26",
      "estado": "VENCIDA",
      "id": 32
    },
    {
      "compra_id": 33,
      "monto_original": 413.58,
      "saldo": 206.79,
      "fecha_vencimiento": "2026-12-13",
      "estado": "PENDIENTE",
      "id": 33
    },
    {
      "compra_id": 34,
      "monto_original": 397.76,
      "saldo": 198.88,
      "fecha_vencimiento": "2026-12-15",
      "estado": "PENDIENTE",
      "id": 34
    },
    {
      "compra_id": 35,
      "monto_original": 536.75,
      "saldo": 268.37,
      "fecha_vencimiento": "2027-01-01",
      "estado": "PENDIENTE",
      "id": 35
    },
    {
      "compra_id": 36,
      "monto_original": 683.65,
      "saldo": 341.82,
      "fecha_vencimiento": "2026-11-19",
      "estado": "VENCIDA",
      "id": 36
    },
    {
      "compra_id": 37,
      "monto_original": 581.95,
      "saldo": 290.97,
      "fecha_vencimiento": "2026-12-06",
      "estado": "PENDIENTE",
      "id": 37
    },
    {
      "compra_id": 38,
      "monto_original": 517.54,
      "saldo": 258.77,
      "fecha_vencimiento": "2026-12-23",
      "estado": "PENDIENTE",
      "id": 38
    },
    {
      "compra_id": 39,
      "monto_original": 100.57,
      "saldo": 50.28,
      "fecha_vencimiento": "2026-12-25",
      "estado": "PENDIENTE",
      "id": 39
    },
    {
      "compra_id": 40,
      "monto_original": 150.86,
      "saldo": 75.43,
      "fecha_vencimiento": "2027-01-11",
      "estado": "PENDIENTE",
      "id": 40
    },
    {
      "compra_id": 41,
      "monto_original": 144.08,
      "saldo": 28.82,
      "fecha_vencimiento": "2026-11-02",
      "estado": "VENCIDA",
      "id": 41
    },
    {
      "compra_id": 42,
      "monto_original": 107.69,
      "saldo": 21.53,
      "fecha_vencimiento": "2026-11-19",
      "estado": "VENCIDA",
      "id": 42
    },
    {
      "compra_id": 43,
      "monto_original": 140.57,
      "saldo": 28.11,
      "fecha_vencimiento": "2026-12-06",
      "estado": "PENDIENTE",
      "id": 43
    },
    {
      "compra_id": 44,
      "monto_original": 103.96,
      "saldo": 20.8,
      "fecha_vencimiento": "2026-12-08",
      "estado": "PENDIENTE",
      "id": 44
    },
    {
      "compra_id": 45,
      "monto_original": 332.22,
      "saldo": 66.44,
      "fecha_vencimiento": "2026-12-25",
      "estado": "PENDIENTE",
      "id": 45
    },
    {
      "compra_id": 46,
      "monto_original": 244.08,
      "saldo": 244.08,
      "fecha_vencimiento": "2026-11-12",
      "estado": "VENCIDA",
      "id": 46
    },
    {
      "compra_id": 47,
      "monto_original": 73.22,
      "saldo": 73.22,
      "fecha_vencimiento": "2026-11-29",
      "estado": "PENDIENTE",
      "id": 47
    },
    {
      "compra_id": 48,
      "monto_original": 104.53,
      "saldo": 104.53,
      "fecha_vencimiento": "2026-12-16",
      "estado": "PENDIENTE",
      "id": 48
    },
    {
      "compra_id": 49,
      "monto_original": 94.47,
      "saldo": 94.47,
      "fecha_vencimiento": "2026-12-18",
      "estado": "PENDIENTE",
      "id": 49
    },
    {
      "compra_id": 50,
      "monto_original": 337.31,
      "saldo": 337.31,
      "fecha_vencimiento": "2027-01-04",
      "estado": "PENDIENTE",
      "id": 50
    }
  ],
  "pagos_proveedor": [
    {
      "cuenta_id": 1,
      "fecha": "2026-10-08T10:30:00",
      "monto": 455.39,
      "metodo_pago_id": 2,
      "referencia": "PAG-PROV-0001",
      "id": 1
    },
    {
      "cuenta_id": 2,
      "fecha": "2026-10-10T10:30:00",
      "monto": 1048.64,
      "metodo_pago_id": 3,
      "referencia": "PAG-PROV-0002",
      "id": 2
    },
    {
      "cuenta_id": 3,
      "fecha": "2026-10-12T10:30:00",
      "monto": 616.98,
      "metodo_pago_id": 4,
      "referencia": "PAG-PROV-0003",
      "id": 3
    },
    {
      "cuenta_id": 4,
      "fecha": "2026-10-14T10:30:00",
      "monto": 431.66,
      "metodo_pago_id": 2,
      "referencia": "PAG-PROV-0004",
      "id": 4
    },
    {
      "cuenta_id": 5,
      "fecha": "2026-10-16T10:30:00",
      "monto": 257.64,
      "metodo_pago_id": 3,
      "referencia": "PAG-PROV-0005",
      "id": 5
    },
    {
      "cuenta_id": 6,
      "fecha": "2026-10-18T10:30:00",
      "monto": 267.25,
      "metodo_pago_id": 4,
      "referencia": "PAG-PROV-0006",
      "id": 6
    },
    {
      "cuenta_id": 7,
      "fecha": "2026-10-20T10:30:00",
      "monto": 110.18,
      "metodo_pago_id": 2,
      "referencia": "PAG-PROV-0007",
      "id": 7
    },
    {
      "cuenta_id": 8,
      "fecha": "2026-10-22T10:30:00",
      "monto": 182.5,
      "metodo_pago_id": 3,
      "referencia": "PAG-PROV-0008",
      "id": 8
    },
    {
      "cuenta_id": 9,
      "fecha": "2026-10-24T10:30:00",
      "monto": 73.68,
      "metodo_pago_id": 4,
      "referencia": "PAG-PROV-0009",
      "id": 9
    },
    {
      "cuenta_id": 10,
      "fecha": "2026-10-26T10:30:00",
      "monto": 77.52,
      "metodo_pago_id": 2,
      "referencia": "PAG-PROV-0010",
      "id": 10
    },
    {
      "cuenta_id": 11,
      "fecha": "2026-10-28T10:30:00",
      "monto": 268.38,
      "metodo_pago_id": 3,
      "referencia": "PAG-PROV-0011",
      "id": 11
    },
    {
      "cuenta_id": 12,
      "fecha": "2026-10-30T10:30:00",
      "monto": 551.44,
      "metodo_pago_id": 4,
      "referencia": "PAG-PROV-0012",
      "id": 12
    },
    {
      "cuenta_id": 13,
      "fecha": "2026-11-01T10:30:00",
      "monto": 176.28,
      "metodo_pago_id": 2,
      "referencia": "PAG-PROV-0013",
      "id": 13
    },
    {
      "cuenta_id": 14,
      "fecha": "2026-10-07T10:30:00",
      "monto": 46.67,
      "metodo_pago_id": 3,
      "referencia": "PAG-PROV-0014",
      "id": 14
    },
    {
      "cuenta_id": 15,
      "fecha": "2026-10-09T10:30:00",
      "monto": 103.4,
      "metodo_pago_id": 4,
      "referencia": "PAG-PROV-0015",
      "id": 15
    },
    {
      "cuenta_id": 16,
      "fecha": "2026-10-11T10:30:00",
      "monto": 316.17,
      "metodo_pago_id": 2,
      "referencia": "PAG-PROV-0016",
      "id": 16
    },
    {
      "cuenta_id": 17,
      "fecha": "2026-10-13T10:30:00",
      "monto": 488.16,
      "metodo_pago_id": 3,
      "referencia": "PAG-PROV-0017",
      "id": 17
    },
    {
      "cuenta_id": 18,
      "fecha": "2026-10-15T10:30:00",
      "monto": 583.08,
      "metodo_pago_id": 4,
      "referencia": "PAG-PROV-0018",
      "id": 18
    },
    {
      "cuenta_id": 19,
      "fecha": "2026-10-17T10:30:00",
      "monto": 672.35,
      "metodo_pago_id": 2,
      "referencia": "PAG-PROV-0019",
      "id": 19
    },
    {
      "cuenta_id": 20,
      "fecha": "2026-10-19T10:30:00",
      "monto": 362.17,
      "metodo_pago_id": 3,
      "referencia": "PAG-PROV-0020",
      "id": 20
    },
    {
      "cuenta_id": 21,
      "fecha": "2026-10-21T10:30:00",
      "monto": 473.47,
      "metodo_pago_id": 4,
      "referencia": "PAG-PROV-0021",
      "id": 21
    },
    {
      "cuenta_id": 22,
      "fecha": "2026-10-23T10:30:00",
      "monto": 271.77,
      "metodo_pago_id": 2,
      "referencia": "PAG-PROV-0022",
      "id": 22
    },
    {
      "cuenta_id": 23,
      "fecha": "2026-10-25T10:30:00",
      "monto": 316.4,
      "metodo_pago_id": 3,
      "referencia": "PAG-PROV-0023",
      "id": 23
    },
    {
      "cuenta_id": 24,
      "fecha": "2026-10-27T10:30:00",
      "monto": 75.15,
      "metodo_pago_id": 4,
      "referencia": "PAG-PROV-0024",
      "id": 24
    },
    {
      "cuenta_id": 25,
      "fecha": "2026-10-29T10:30:00",
      "monto": 88.14,
      "metodo_pago_id": 2,
      "referencia": "PAG-PROV-0025",
      "id": 25
    },
    {
      "cuenta_id": 26,
      "fecha": "2026-11-02T14:15:00",
      "monto": 62.55,
      "metodo_pago_id": 3,
      "referencia": "TRF-ABONO-0026",
      "id": 26
    },
    {
      "cuenta_id": 27,
      "fecha": "2026-10-08T14:15:00",
      "monto": 112.89,
      "metodo_pago_id": 3,
      "referencia": "TRF-ABONO-0027",
      "id": 27
    },
    {
      "cuenta_id": 28,
      "fecha": "2026-10-10T14:15:00",
      "monto": 127.13,
      "metodo_pago_id": 3,
      "referencia": "TRF-ABONO-0028",
      "id": 28
    },
    {
      "cuenta_id": 29,
      "fecha": "2026-10-12T14:15:00",
      "monto": 243.52,
      "metodo_pago_id": 3,
      "referencia": "TRF-ABONO-0029",
      "id": 29
    },
    {
      "cuenta_id": 30,
      "fecha": "2026-10-14T14:15:00",
      "monto": 22.21,
      "metodo_pago_id": 3,
      "referencia": "TRF-ABONO-0030",
      "id": 30
    },
    {
      "cuenta_id": 31,
      "fecha": "2026-11-16T14:15:00",
      "monto": 39.78,
      "metodo_pago_id": 3,
      "referencia": "TRF-ABONO-0031",
      "id": 31
    },
    {
      "cuenta_id": 32,
      "fecha": "2026-11-18T14:15:00",
      "monto": 71.47,
      "metodo_pago_id": 3,
      "referencia": "TRF-ABONO-0032",
      "id": 32
    },
    {
      "cuenta_id": 33,
      "fecha": "2026-11-20T14:15:00",
      "monto": 206.79,
      "metodo_pago_id": 3,
      "referencia": "TRF-ABONO-0033",
      "id": 33
    },
    {
      "cuenta_id": 34,
      "fecha": "2026-11-22T14:15:00",
      "monto": 198.88,
      "metodo_pago_id": 3,
      "referencia": "TRF-ABONO-0034",
      "id": 34
    },
    {
      "cuenta_id": 35,
      "fecha": "2026-11-24T14:15:00",
      "monto": 268.38,
      "metodo_pago_id": 3,
      "referencia": "TRF-ABONO-0035",
      "id": 35
    },
    {
      "cuenta_id": 36,
      "fecha": "2026-11-26T14:15:00",
      "monto": 341.83,
      "metodo_pago_id": 3,
      "referencia": "TRF-ABONO-0036",
      "id": 36
    },
    {
      "cuenta_id": 37,
      "fecha": "2026-11-28T14:15:00",
      "monto": 290.98,
      "metodo_pago_id": 3,
      "referencia": "TRF-ABONO-0037",
      "id": 37
    },
    {
      "cuenta_id": 38,
      "fecha": "2026-11-30T14:15:00",
      "monto": 258.77,
      "metodo_pago_id": 3,
      "referencia": "TRF-ABONO-0038",
      "id": 38
    },
    {
      "cuenta_id": 39,
      "fecha": "2026-12-02T14:15:00",
      "monto": 50.29,
      "metodo_pago_id": 3,
      "referencia": "TRF-ABONO-0039",
      "id": 39
    },
    {
      "cuenta_id": 40,
      "fecha": "2026-12-04T14:15:00",
      "monto": 75.43,
      "metodo_pago_id": 3,
      "referencia": "TRF-ABONO-0040",
      "id": 40
    },
    {
      "cuenta_id": 41,
      "fecha": "2026-11-05T09:00:00",
      "monto": 57.63,
      "metodo_pago_id": 3,
      "referencia": "TRF-P1-0041",
      "id": 41
    },
    {
      "cuenta_id": 41,
      "fecha": "2026-11-10T16:00:00",
      "monto": 57.63,
      "metodo_pago_id": 5,
      "referencia": "CHQ-P2-0041",
      "id": 42
    },
    {
      "cuenta_id": 42,
      "fecha": "2026-11-07T09:00:00",
      "monto": 43.08,
      "metodo_pago_id": 3,
      "referencia": "TRF-P1-0042",
      "id": 43
    },
    {
      "cuenta_id": 42,
      "fecha": "2026-11-12T16:00:00",
      "monto": 43.08,
      "metodo_pago_id": 5,
      "referencia": "CHQ-P2-0042",
      "id": 44
    },
    {
      "cuenta_id": 43,
      "fecha": "2026-11-09T09:00:00",
      "monto": 56.23,
      "metodo_pago_id": 3,
      "referencia": "TRF-P1-0043",
      "id": 45
    },
    {
      "cuenta_id": 43,
      "fecha": "2026-11-14T16:00:00",
      "monto": 56.23,
      "metodo_pago_id": 5,
      "referencia": "CHQ-P2-0043",
      "id": 46
    },
    {
      "cuenta_id": 44,
      "fecha": "2026-11-11T09:00:00",
      "monto": 41.58,
      "metodo_pago_id": 3,
      "referencia": "TRF-P1-0044",
      "id": 47
    },
    {
      "cuenta_id": 44,
      "fecha": "2026-11-16T16:00:00",
      "monto": 41.58,
      "metodo_pago_id": 5,
      "referencia": "CHQ-P2-0044",
      "id": 48
    },
    {
      "cuenta_id": 45,
      "fecha": "2026-11-13T09:00:00",
      "monto": 132.89,
      "metodo_pago_id": 3,
      "referencia": "TRF-P1-0045",
      "id": 49
    },
    {
      "cuenta_id": 45,
      "fecha": "2026-11-18T16:00:00",
      "monto": 132.89,
      "metodo_pago_id": 5,
      "referencia": "CHQ-P2-0045",
      "id": 50
    }
  ]
};

module.exports = {
  async up(queryInterface) { await insertarDatosDemo(queryInterface, datos); },
  async down(queryInterface) { await retirarDatosDemo(queryInterface, datos); }
};
