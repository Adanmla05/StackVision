'use strict';

const { insertarDatosDemo, retirarDatosDemo } = require('../scripts/seed-data');

// Datos de demostracion: IDs explicitos, dinero decimal y dependencias estables.
const datos = {
  "roles": [
    {
      "nombre": "ADMIN",
      "descripcion": "Administrador general del sistema con acceso total",
      "id": 1
    },
    {
      "nombre": "GERENTE",
      "descripcion": "Gerente de sucursal encargado de operaciones y planillas",
      "id": 2
    },
    {
      "nombre": "CAJERO",
      "descripcion": "Operador de punto de venta, cobros y arqueo de caja",
      "id": 3
    },
    {
      "nombre": "MESERO",
      "descripcion": "Personal de salón encargado de toma de pedidos y atención",
      "id": 4
    },
    {
      "nombre": "COCINERO",
      "descripcion": "Personal de cocina encargado de preparación y recetas",
      "id": 5
    },
    {
      "nombre": "BODEGUERO",
      "descripcion": "Encargado de compras, recepción de insumos e inventario",
      "id": 6
    }
  ],
  "puestos": [
    {
      "nombre": "Gerente General",
      "salario_base": 1450,
      "id": 1
    },
    {
      "nombre": "Gerente de Sucursal",
      "salario_base": 950,
      "id": 2
    },
    {
      "nombre": "Chef Ejecutivo",
      "salario_base": 850,
      "id": 3
    },
    {
      "nombre": "Cocinero",
      "salario_base": 520,
      "id": 4
    },
    {
      "nombre": "Auxiliar de Cocina",
      "salario_base": 410,
      "id": 5
    },
    {
      "nombre": "Cajero",
      "salario_base": 440,
      "id": 6
    },
    {
      "nombre": "Mesero",
      "salario_base": "408.80",
      "id": 7
    },
    {
      "nombre": "Bartender",
      "salario_base": 450,
      "id": 8
    },
    {
      "nombre": "Encargado de Bodega",
      "salario_base": 500,
      "id": 9
    },
    {
      "nombre": "Auxiliar de Limpieza",
      "salario_base": "408.80",
      "id": 10
    },
    {
      "nombre": "Repartidor",
      "salario_base": 420,
      "id": 11
    },
    {
      "nombre": "Auxiliar Contable",
      "salario_base": 620,
      "id": 12
    }
  ],
  "sucursales": [
    {
      "nombre": "Sucursal Escalón",
      "direccion": "Paseo General Escalón #4512, Col. Escalón, San Salvador",
      "telefono": "2263-1100",
      "activa": 1,
      "id": 1
    },
    {
      "nombre": "Sucursal Santa Elena",
      "direccion": "Blvd. Orden de Malta #210, Antiguo Cuscatlán, La Libertad",
      "telefono": "2241-2200",
      "activa": 1,
      "id": 2
    },
    {
      "nombre": "Sucursal Metrocentro",
      "direccion": "Blvd. de los Héroes, C.C. Metrocentro Local 18-B, San Salvador",
      "telefono": "2260-3300",
      "activa": 1,
      "id": 3
    },
    {
      "nombre": "Sucursal Santa Ana",
      "direccion": "Av. Independencia Sur #45, Barrio San Juan, Santa Ana",
      "telefono": "2440-4400",
      "activa": 1,
      "id": 4
    },
    {
      "nombre": "Sucursal San Miguel",
      "direccion": "Av. Roosevelt Sur #308, Col. Ciudad Jardín, San Miguel",
      "telefono": "2661-5500",
      "activa": 1,
      "id": 5
    }
  ],
  "categorias": [
    {
      "nombre": "Pupusas y Típicos",
      "tipo": "PRODUCTO",
      "id": 1
    },
    {
      "nombre": "Desayunos Salvadoreños",
      "tipo": "PRODUCTO",
      "id": 2
    },
    {
      "nombre": "Carnes y Parrillada",
      "tipo": "PRODUCTO",
      "id": 3
    },
    {
      "nombre": "Mariscos y Pescados",
      "tipo": "PRODUCTO",
      "id": 4
    },
    {
      "nombre": "Sopas y Caldos",
      "tipo": "PRODUCTO",
      "id": 5
    },
    {
      "nombre": "Platos Ejecutivos",
      "tipo": "PRODUCTO",
      "id": 6
    },
    {
      "nombre": "Entradas y Boquitas",
      "tipo": "PRODUCTO",
      "id": 7
    },
    {
      "nombre": "Bebidas Naturales y Café",
      "tipo": "PRODUCTO",
      "id": 8
    },
    {
      "nombre": "Bebidas Embotelladas",
      "tipo": "PRODUCTO",
      "id": 9
    },
    {
      "nombre": "Postres Típicos",
      "tipo": "PRODUCTO",
      "id": 10
    },
    {
      "nombre": "Carnes y Aves",
      "tipo": "INSUMO",
      "id": 11
    },
    {
      "nombre": "Pescados y Mariscos",
      "tipo": "INSUMO",
      "id": 12
    },
    {
      "nombre": "Lácteos y Huevos",
      "tipo": "INSUMO",
      "id": 13
    },
    {
      "nombre": "Frutas y Verduras",
      "tipo": "INSUMO",
      "id": 14
    },
    {
      "nombre": "Granos y Harinas",
      "tipo": "INSUMO",
      "id": 15
    },
    {
      "nombre": "Abarrotes y Condimentos",
      "tipo": "INSUMO",
      "id": 16
    },
    {
      "nombre": "Insumos de Bebidas",
      "tipo": "INSUMO",
      "id": 17
    },
    {
      "nombre": "Empaques y Desechables",
      "tipo": "INSUMO",
      "id": 18
    }
  ],
  "unidades_medida": [
    {
      "nombre": "Unidad",
      "abreviatura": "und",
      "factor_conversion": 1,
      "id": 1
    },
    {
      "nombre": "Libra",
      "abreviatura": "lb",
      "factor_conversion": 453.592,
      "id": 2
    },
    {
      "nombre": "Kilogramo",
      "abreviatura": "kg",
      "factor_conversion": 1000,
      "id": 3
    },
    {
      "nombre": "Gramo",
      "abreviatura": "g",
      "factor_conversion": 1,
      "id": 4
    },
    {
      "nombre": "Onza",
      "abreviatura": "oz",
      "factor_conversion": 28.3495,
      "id": 5
    },
    {
      "nombre": "Litro",
      "abreviatura": "L",
      "factor_conversion": 1000,
      "id": 6
    },
    {
      "nombre": "Mililitro",
      "abreviatura": "ml",
      "factor_conversion": 1,
      "id": 7
    },
    {
      "nombre": "Botella",
      "abreviatura": "bot",
      "factor_conversion": 1,
      "id": 8
    },
    {
      "nombre": "Docena",
      "abreviatura": "doc",
      "factor_conversion": 12,
      "id": 9
    },
    {
      "nombre": "Paquete",
      "abreviatura": "paq",
      "factor_conversion": 1,
      "id": 10
    }
  ],
  "metodos_pago": [
    {
      "nombre": "Efectivo",
      "requiere_referencia": 0,
      "activo": 1,
      "id": 1
    },
    {
      "nombre": "Tarjeta de Crédito/Débito",
      "requiere_referencia": 1,
      "activo": 1,
      "id": 2
    },
    {
      "nombre": "Transferencia Bancaria",
      "requiere_referencia": 1,
      "activo": 1,
      "id": 3
    },
    {
      "nombre": "Chivo Wallet / Bitcoin",
      "requiere_referencia": 1,
      "activo": 1,
      "id": 4
    },
    {
      "nombre": "Cheque",
      "requiere_referencia": 1,
      "activo": 1,
      "id": 5
    }
  ],
  "tipos_documento": [
    {
      "nombre": "Ticket de Venta",
      "codigo": "TICKET",
      "aplica_iva": 1,
      "id": 1
    },
    {
      "nombre": "Factura Consumidor Final",
      "codigo": "FCF",
      "aplica_iva": 1,
      "id": 2
    },
    {
      "nombre": "Comprobante de Crédito Fiscal",
      "codigo": "CCF",
      "aplica_iva": 1,
      "id": 3
    },
    {
      "nombre": "Nota de Crédito",
      "codigo": "NC",
      "aplica_iva": 1,
      "id": 4
    },
    {
      "nombre": "Factura de Sujeto Excluido",
      "codigo": "FSE",
      "aplica_iva": 0,
      "id": 5
    }
  ],
  "parametros_legales": [
    {
      "nombre": "IVA",
      "valor": 0.13,
      "tope": null,
      "vigente_desde": "2024-01-01",
      "vigente_hasta": null,
      "id": 1
    },
    {
      "nombre": "ISSS_LABORAL",
      "valor": 0.03,
      "tope": 1000,
      "vigente_desde": "2024-01-01",
      "vigente_hasta": null,
      "id": 2
    },
    {
      "nombre": "ISSS_PATRONAL",
      "valor": 0.075,
      "tope": 1000,
      "vigente_desde": "2024-01-01",
      "vigente_hasta": null,
      "id": 3
    },
    {
      "nombre": "AFP_LABORAL",
      "valor": 0.0725,
      "tope": null,
      "vigente_desde": "2024-01-01",
      "vigente_hasta": null,
      "id": 4
    },
    {
      "nombre": "AFP_PATRONAL",
      "valor": 0.0875,
      "tope": null,
      "vigente_desde": "2024-01-01",
      "vigente_hasta": null,
      "id": 5
    },
    {
      "nombre": "INSAFORP",
      "valor": 0.01,
      "tope": null,
      "vigente_desde": "2024-01-01",
      "vigente_hasta": null,
      "id": 6
    },
    {
      "nombre": "SALARIO_MINIMO_SERVICIOS",
      "valor": 365,
      "tope": null,
      "vigente_desde": "2024-01-01",
      "vigente_hasta": "2025-05-31",
      "id": 7
    },
    {
      "nombre": "SALARIO_MINIMO_SERVICIOS",
      "valor": "408.80",
      "tope": null,
      "vigente_desde": "2025-06-01",
      "vigente_hasta": null,
      "id": 8
    }
  ],
  "tramos_renta": [
    {
      "desde": 0,
      "hasta": 472,
      "cuota_fija": 0,
      "porcentaje": 0,
      "exceso_sobre": 0,
      "vigente_desde": "2024-01-01",
      "vigente_hasta": "2025-05-07",
      "id": 1,
      "periodicidad": "MENSUAL"
    },
    {
      "desde": 472.01,
      "hasta": 895.24,
      "cuota_fija": 17.67,
      "porcentaje": 0.1,
      "exceso_sobre": 472,
      "vigente_desde": "2024-01-01",
      "vigente_hasta": "2025-05-07",
      "id": 2,
      "periodicidad": "MENSUAL"
    },
    {
      "desde": 895.25,
      "hasta": 2038.1,
      "cuota_fija": 60,
      "porcentaje": 0.2,
      "exceso_sobre": 895.24,
      "vigente_desde": "2024-01-01",
      "vigente_hasta": "2025-05-07",
      "id": 3,
      "periodicidad": "MENSUAL"
    },
    {
      "desde": 2038.11,
      "hasta": null,
      "cuota_fija": 288.57,
      "porcentaje": 0.3,
      "exceso_sobre": 2038.1,
      "vigente_desde": "2024-01-01",
      "vigente_hasta": "2025-05-07",
      "id": 4,
      "periodicidad": "MENSUAL"
    },
    {
      "desde": "0.00",
      "hasta": "550.00",
      "exceso_sobre": "0.00",
      "cuota_fija": "0.00",
      "porcentaje": "0",
      "periodicidad": "MENSUAL",
      "vigente_desde": "2025-05-08",
      "vigente_hasta": null,
      "id": 5
    },
    {
      "desde": "550.01",
      "hasta": "895.24",
      "exceso_sobre": "550.00",
      "cuota_fija": "17.67",
      "porcentaje": "0.1",
      "periodicidad": "MENSUAL",
      "vigente_desde": "2025-05-08",
      "vigente_hasta": null,
      "id": 6
    },
    {
      "desde": "895.25",
      "hasta": "2038.10",
      "exceso_sobre": "895.24",
      "cuota_fija": "60.00",
      "porcentaje": "0.2",
      "periodicidad": "MENSUAL",
      "vigente_desde": "2025-05-08",
      "vigente_hasta": null,
      "id": 7
    },
    {
      "desde": "2038.11",
      "hasta": null,
      "exceso_sobre": "2038.10",
      "cuota_fija": "288.57",
      "porcentaje": "0.3",
      "periodicidad": "MENSUAL",
      "vigente_desde": "2025-05-08",
      "vigente_hasta": null,
      "id": 8
    },
    {
      "desde": "0.00",
      "hasta": "275.00",
      "exceso_sobre": "0.00",
      "cuota_fija": "0.00",
      "porcentaje": "0",
      "periodicidad": "QUINCENAL",
      "vigente_desde": "2025-05-08",
      "vigente_hasta": null,
      "id": 9
    },
    {
      "desde": "275.01",
      "hasta": "447.62",
      "exceso_sobre": "275.00",
      "cuota_fija": "8.83",
      "porcentaje": "0.1",
      "periodicidad": "QUINCENAL",
      "vigente_desde": "2025-05-08",
      "vigente_hasta": null,
      "id": 10
    },
    {
      "desde": "447.63",
      "hasta": "1019.05",
      "exceso_sobre": "447.62",
      "cuota_fija": "30.00",
      "porcentaje": "0.2",
      "periodicidad": "QUINCENAL",
      "vigente_desde": "2025-05-08",
      "vigente_hasta": null,
      "id": 11
    },
    {
      "desde": "1019.06",
      "hasta": null,
      "exceso_sobre": "1019.05",
      "cuota_fija": "144.28",
      "porcentaje": "0.3",
      "periodicidad": "QUINCENAL",
      "vigente_desde": "2025-05-08",
      "vigente_hasta": null,
      "id": 12
    },
    {
      "desde": "0.00",
      "hasta": "137.50",
      "exceso_sobre": "0.00",
      "cuota_fija": "0.00",
      "porcentaje": "0",
      "periodicidad": "SEMANAL",
      "vigente_desde": "2025-05-08",
      "vigente_hasta": null,
      "id": 13
    },
    {
      "desde": "137.51",
      "hasta": "223.81",
      "exceso_sobre": "137.50",
      "cuota_fija": "4.42",
      "porcentaje": "0.1",
      "periodicidad": "SEMANAL",
      "vigente_desde": "2025-05-08",
      "vigente_hasta": null,
      "id": 14
    },
    {
      "desde": "223.82",
      "hasta": "509.52",
      "exceso_sobre": "223.81",
      "cuota_fija": "15.00",
      "porcentaje": "0.2",
      "periodicidad": "SEMANAL",
      "vigente_desde": "2025-05-08",
      "vigente_hasta": null,
      "id": 15
    },
    {
      "desde": "509.53",
      "hasta": null,
      "exceso_sobre": "509.52",
      "cuota_fija": "72.14",
      "porcentaje": "0.3",
      "periodicidad": "SEMANAL",
      "vigente_desde": "2025-05-08",
      "vigente_hasta": null,
      "id": 16
    }
  ]
};

module.exports = {
  async up(queryInterface) { await insertarDatosDemo(queryInterface, datos); },
  async down(queryInterface) { await retirarDatosDemo(queryInterface, datos); }
};
