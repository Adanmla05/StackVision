'use strict';

/**
 * Seeder 01: Catálogos base del sistema y parámetros legales de El Salvador
 * @type {import('sequelize-cli').Migration}
 */
module.exports = {
  async up(queryInterface) {
    const roles = [
          {
                "nombre": "ADMIN",
                "descripcion": "Administrador general del sistema con acceso total"
          },
          {
                "nombre": "GERENTE",
                "descripcion": "Gerente de sucursal encargado de operaciones y planillas"
          },
          {
                "nombre": "CAJERO",
                "descripcion": "Operador de punto de venta, cobros y arqueo de caja"
          },
          {
                "nombre": "MESERO",
                "descripcion": "Personal de salón encargado de toma de pedidos y atención"
          },
          {
                "nombre": "COCINERO",
                "descripcion": "Personal de cocina encargado de preparación y recetas"
          },
          {
                "nombre": "BODEGUERO",
                "descripcion": "Encargado de compras, recepción de insumos e inventario"
          }
    ];

    const puestos = [
          {
                "nombre": "Gerente General",
                "salario_base": 1450
          },
          {
                "nombre": "Gerente de Sucursal",
                "salario_base": 950
          },
          {
                "nombre": "Chef Ejecutivo",
                "salario_base": 850
          },
          {
                "nombre": "Cocinero",
                "salario_base": 520
          },
          {
                "nombre": "Auxiliar de Cocina",
                "salario_base": 410
          },
          {
                "nombre": "Cajero",
                "salario_base": 440
          },
          {
                "nombre": "Mesero",
                "salario_base": 390
          },
          {
                "nombre": "Bartender",
                "salario_base": 450
          },
          {
                "nombre": "Encargado de Bodega",
                "salario_base": 500
          },
          {
                "nombre": "Auxiliar de Limpieza",
                "salario_base": 380
          },
          {
                "nombre": "Repartidor",
                "salario_base": 420
          },
          {
                "nombre": "Auxiliar Contable",
                "salario_base": 620
          }
    ];

    const sucursales = [
          {
                "nombre": "Sucursal Escalón",
                "direccion": "Paseo General Escalón #4512, Col. Escalón, San Salvador",
                "telefono": "2263-1100",
                "activa": 1
          },
          {
                "nombre": "Sucursal Santa Elena",
                "direccion": "Blvd. Orden de Malta #210, Antiguo Cuscatlán, La Libertad",
                "telefono": "2241-2200",
                "activa": 1
          },
          {
                "nombre": "Sucursal Metrocentro",
                "direccion": "Blvd. de los Héroes, C.C. Metrocentro Local 18-B, San Salvador",
                "telefono": "2260-3300",
                "activa": 1
          },
          {
                "nombre": "Sucursal Santa Ana",
                "direccion": "Av. Independencia Sur #45, Barrio San Juan, Santa Ana",
                "telefono": "2440-4400",
                "activa": 1
          },
          {
                "nombre": "Sucursal San Miguel",
                "direccion": "Av. Roosevelt Sur #308, Col. Ciudad Jardín, San Miguel",
                "telefono": "2661-5500",
                "activa": 1
          }
    ];

    const categorias = [
          {
                "nombre": "Pupusas y Típicos",
                "tipo": "PRODUCTO"
          },
          {
                "nombre": "Desayunos Salvadoreños",
                "tipo": "PRODUCTO"
          },
          {
                "nombre": "Carnes y Parrillada",
                "tipo": "PRODUCTO"
          },
          {
                "nombre": "Mariscos y Pescados",
                "tipo": "PRODUCTO"
          },
          {
                "nombre": "Sopas y Caldos",
                "tipo": "PRODUCTO"
          },
          {
                "nombre": "Platos Ejecutivos",
                "tipo": "PRODUCTO"
          },
          {
                "nombre": "Entradas y Boquitas",
                "tipo": "PRODUCTO"
          },
          {
                "nombre": "Bebidas Naturales y Café",
                "tipo": "PRODUCTO"
          },
          {
                "nombre": "Bebidas Embotelladas",
                "tipo": "PRODUCTO"
          },
          {
                "nombre": "Postres Típicos",
                "tipo": "PRODUCTO"
          },
          {
                "nombre": "Carnes y Aves",
                "tipo": "INSUMO"
          },
          {
                "nombre": "Pescados y Mariscos",
                "tipo": "INSUMO"
          },
          {
                "nombre": "Lácteos y Huevos",
                "tipo": "INSUMO"
          },
          {
                "nombre": "Frutas y Verduras",
                "tipo": "INSUMO"
          },
          {
                "nombre": "Granos y Harinas",
                "tipo": "INSUMO"
          },
          {
                "nombre": "Abarrotes y Condimentos",
                "tipo": "INSUMO"
          },
          {
                "nombre": "Insumos de Bebidas",
                "tipo": "INSUMO"
          },
          {
                "nombre": "Empaques y Desechables",
                "tipo": "INSUMO"
          }
    ];

    const unidadesMedida = [
          {
                "nombre": "Unidad",
                "abreviatura": "und",
                "factor_conversion": 1
          },
          {
                "nombre": "Libra",
                "abreviatura": "lb",
                "factor_conversion": 453.592
          },
          {
                "nombre": "Kilogramo",
                "abreviatura": "kg",
                "factor_conversion": 1000
          },
          {
                "nombre": "Gramo",
                "abreviatura": "g",
                "factor_conversion": 1
          },
          {
                "nombre": "Onza",
                "abreviatura": "oz",
                "factor_conversion": 28.3495
          },
          {
                "nombre": "Litro",
                "abreviatura": "L",
                "factor_conversion": 1000
          },
          {
                "nombre": "Mililitro",
                "abreviatura": "ml",
                "factor_conversion": 1
          },
          {
                "nombre": "Botella",
                "abreviatura": "bot",
                "factor_conversion": 1
          },
          {
                "nombre": "Docena",
                "abreviatura": "doc",
                "factor_conversion": 12
          },
          {
                "nombre": "Paquete",
                "abreviatura": "paq",
                "factor_conversion": 1
          }
    ];

    const metodosPago = [
          {
                "nombre": "Efectivo",
                "requiere_referencia": 0,
                "activo": 1
          },
          {
                "nombre": "Tarjeta de Crédito/Débito",
                "requiere_referencia": 1,
                "activo": 1
          },
          {
                "nombre": "Transferencia Bancaria",
                "requiere_referencia": 1,
                "activo": 1
          },
          {
                "nombre": "Chivo Wallet / Bitcoin",
                "requiere_referencia": 1,
                "activo": 1
          },
          {
                "nombre": "Cheque",
                "requiere_referencia": 1,
                "activo": 1
          }
    ];

    const tiposDocumento = [
          {
                "nombre": "Ticket de Venta",
                "codigo": "TICKET",
                "aplica_iva": 1
          },
          {
                "nombre": "Factura Consumidor Final",
                "codigo": "FCF",
                "aplica_iva": 1
          },
          {
                "nombre": "Comprobante de Crédito Fiscal",
                "codigo": "CCF",
                "aplica_iva": 1
          },
          {
                "nombre": "Nota de Crédito",
                "codigo": "NC",
                "aplica_iva": 1
          },
          {
                "nombre": "Factura de Sujeto Excluido",
                "codigo": "FSE",
                "aplica_iva": 0
          }
    ];

    const parametrosLegales = [
          {
                "nombre": "IVA",
                "valor": 0.13,
                "tope": null,
                "vigente_desde": "2024-01-01",
                "vigente_hasta": null
          },
          {
                "nombre": "ISSS_LABORAL",
                "valor": 0.03,
                "tope": 1000,
                "vigente_desde": "2024-01-01",
                "vigente_hasta": null
          },
          {
                "nombre": "ISSS_PATRONAL",
                "valor": 0.075,
                "tope": 1000,
                "vigente_desde": "2024-01-01",
                "vigente_hasta": null
          },
          {
                "nombre": "AFP_LABORAL",
                "valor": 0.0725,
                "tope": null,
                "vigente_desde": "2024-01-01",
                "vigente_hasta": null
          },
          {
                "nombre": "AFP_PATRONAL",
                "valor": 0.0875,
                "tope": null,
                "vigente_desde": "2024-01-01",
                "vigente_hasta": null
          },
          {
                "nombre": "INSAFORP",
                "valor": 0.01,
                "tope": null,
                "vigente_desde": "2024-01-01",
                "vigente_hasta": null
          },
          {
                "nombre": "SALARIO_MINIMO_SERVICIOS",
                "valor": 365,
                "tope": null,
                "vigente_desde": "2024-01-01",
                "vigente_hasta": null
          }
    ];

    const tramosRenta = [
          {
                "desde": 0,
                "hasta": 472,
                "cuota_fija": 0,
                "porcentaje": 0,
                "exceso_sobre": 0,
                "vigente_desde": "2024-01-01",
                "vigente_hasta": null
          },
          {
                "desde": 472.01,
                "hasta": 895.24,
                "cuota_fija": 17.67,
                "porcentaje": 0.1,
                "exceso_sobre": 472,
                "vigente_desde": "2024-01-01",
                "vigente_hasta": null
          },
          {
                "desde": 895.25,
                "hasta": 2038.1,
                "cuota_fija": 60,
                "porcentaje": 0.2,
                "exceso_sobre": 895.24,
                "vigente_desde": "2024-01-01",
                "vigente_hasta": null
          },
          {
                "desde": 2038.11,
                "hasta": null,
                "cuota_fija": 288.57,
                "porcentaje": 0.3,
                "exceso_sobre": 2038.1,
                "vigente_desde": "2024-01-01",
                "vigente_hasta": null
          }
    ];

    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.bulkInsert('roles', roles, { transaction });
      await queryInterface.bulkInsert('puestos', puestos, { transaction });
      await queryInterface.bulkInsert('sucursales', sucursales, { transaction });
      await queryInterface.bulkInsert('categorias', categorias, { transaction });
      await queryInterface.bulkInsert('unidades_medida', unidadesMedida, { transaction });
      await queryInterface.bulkInsert('metodos_pago', metodosPago, { transaction });
      await queryInterface.bulkInsert('tipos_documento', tiposDocumento, { transaction });
      await queryInterface.bulkInsert('parametros_legales', parametrosLegales, { transaction });
      await queryInterface.bulkInsert('tramos_renta', tramosRenta, { transaction });
    });
  },

  async down(queryInterface) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.sequelize.query(`
        DELETE FROM [tramos_renta];
        DBCC CHECKIDENT ('[tramos_renta]', RESEED, 0);
      `, { transaction });

      await queryInterface.sequelize.query(`
        DELETE FROM [parametros_legales];
        DBCC CHECKIDENT ('[parametros_legales]', RESEED, 0);
      `, { transaction });

      await queryInterface.sequelize.query(`
        DELETE FROM [tipos_documento];
        DBCC CHECKIDENT ('[tipos_documento]', RESEED, 0);
      `, { transaction });

      await queryInterface.sequelize.query(`
        DELETE FROM [metodos_pago];
        DBCC CHECKIDENT ('[metodos_pago]', RESEED, 0);
      `, { transaction });

      await queryInterface.sequelize.query(`
        DELETE FROM [unidades_medida];
        DBCC CHECKIDENT ('[unidades_medida]', RESEED, 0);
      `, { transaction });

      await queryInterface.sequelize.query(`
        DELETE FROM [categorias];
        DBCC CHECKIDENT ('[categorias]', RESEED, 0);
      `, { transaction });

      await queryInterface.sequelize.query(`
        DELETE FROM [sucursales];
        DBCC CHECKIDENT ('[sucursales]', RESEED, 0);
      `, { transaction });

      await queryInterface.sequelize.query(`
        DELETE FROM [puestos];
        DBCC CHECKIDENT ('[puestos]', RESEED, 0);
      `, { transaction });

      await queryInterface.sequelize.query(`
        DELETE FROM [roles];
        DBCC CHECKIDENT ('[roles]', RESEED, 0);
      `, { transaction });
    });
  }
};
