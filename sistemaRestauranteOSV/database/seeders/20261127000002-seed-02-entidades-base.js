'use strict';

let bcrypt;
try {
  bcrypt = require('bcryptjs');
} catch {
  bcrypt = require('../../backend/node_modules/bcryptjs');
}

/**
 * Seeder 02: Proveedores, clientes, cajas, correlativos, empleados y usuarios
 * @type {import('sequelize-cli').Migration}
 */
module.exports = {
  async up(queryInterface) {
    const proveedores = [
          {
                "nombre": "Distribuidora La Constancia S.A. de C.V.",
                "nit": "0614-100180-100-1",
                "nrc": "120450-1",
                "telefono": "2210-1000",
                "correo": "ventas@prov01.com.sv",
                "direccion": "Calle Principal #11, San Salvador",
                "dias_credito": 0
          },
          {
                "nombre": "Avícola Salvadoreña S.A.",
                "nit": "0614-100293-101-2",
                "nrc": "120523-2",
                "telefono": "2211-1037",
                "correo": "ventas@prov02.com.sv",
                "direccion": "Calle Principal #12, Antiguo Cuscatlán",
                "dias_credito": 15
          },
          {
                "nombre": "Carnes Selectas El Ganadero",
                "nit": "0614-100406-102-3",
                "nrc": "120596-3",
                "telefono": "2212-1074",
                "correo": "ventas@prov03.com.sv",
                "direccion": "Calle Principal #13, Santa Tecla",
                "dias_credito": 30
          },
          {
                "nombre": "Lácteos de Oriente S.A. de C.V.",
                "nit": "0614-100519-103-4",
                "nrc": "120669-4",
                "telefono": "2213-1111",
                "correo": "ventas@prov04.com.sv",
                "direccion": "Calle Principal #14, Soyapango",
                "dias_credito": 30
          },
          {
                "nombre": "Mercado Mayorista La Tiendona",
                "nit": "0614-100632-104-5",
                "nrc": "120742-5",
                "telefono": "2214-1148",
                "correo": "ventas@prov05.com.sv",
                "direccion": "Calle Principal #15, Santa Ana",
                "dias_credito": 45
          },
          {
                "nombre": "Molinos de El Salvador (MOLSA)",
                "nit": "0614-100745-105-6",
                "nrc": "120815-6",
                "telefono": "2215-1185",
                "correo": "ventas@prov06.com.sv",
                "direccion": "Calle Principal #16, San Miguel",
                "dias_credito": 0
          },
          {
                "nombre": "Mariscos del Puerto La Libertad",
                "nit": "0614-100858-106-7",
                "nrc": "120888-7",
                "telefono": "2216-1222",
                "correo": "ventas@prov07.com.sv",
                "direccion": "Calle Principal #17, Mejicanos",
                "dias_credito": 15
          },
          {
                "nombre": "Café de Altura Apaneca S.A.",
                "nit": "0614-100971-107-8",
                "nrc": "120961-8",
                "telefono": "2217-1259",
                "correo": "ventas@prov08.com.sv",
                "direccion": "Calle Principal #18, Apopa",
                "dias_credito": 30
          },
          {
                "nombre": "Embutidos Don Pollo",
                "nit": "0614-101084-108-9",
                "nrc": "121034-9",
                "telefono": "2218-1296",
                "correo": "ventas@prov09.com.sv",
                "direccion": "Calle Principal #19, Lourdes Colón",
                "dias_credito": 30
          },
          {
                "nombre": "Productos Alimenticios Diana",
                "nit": "0614-101197-109-0",
                "nrc": "121107-0",
                "telefono": "2219-1333",
                "correo": "ventas@prov10.com.sv",
                "direccion": "Calle Principal #20, Sonsonate",
                "dias_credito": 45
          },
          {
                "nombre": "Importadora Cuscatleca de Alimentos",
                "nit": "0614-101310-110-1",
                "nrc": "121180-1",
                "telefono": "2220-1370",
                "correo": "ventas@prov11.com.sv",
                "direccion": "Calle Principal #21, San Salvador",
                "dias_credito": 0
          },
          {
                "nombre": "Quesos Artesanales Chalatenango",
                "nit": "0614-101423-111-2",
                "nrc": "121253-2",
                "telefono": "2221-1407",
                "correo": "ventas@prov12.com.sv",
                "direccion": "Calle Principal #22, Antiguo Cuscatlán",
                "dias_credito": 15
          },
          {
                "nombre": "Panadería y Repostería San Martín",
                "nit": "0614-101536-112-3",
                "nrc": "121326-3",
                "telefono": "2222-1444",
                "correo": "ventas@prov13.com.sv",
                "direccion": "Calle Principal #23, Santa Tecla",
                "dias_credito": 30
          },
          {
                "nombre": "Verduras Frescas Las Pilas",
                "nit": "0614-101649-113-4",
                "nrc": "121399-4",
                "telefono": "2223-1481",
                "correo": "ventas@prov14.com.sv",
                "direccion": "Calle Principal #24, Soyapango",
                "dias_credito": 30
          },
          {
                "nombre": "Tropigas de El Salvador",
                "nit": "0614-101762-114-5",
                "nrc": "121472-5",
                "telefono": "2224-1518",
                "correo": "ventas@prov15.com.sv",
                "direccion": "Calle Principal #25, Santa Ana",
                "dias_credito": 45
          },
          {
                "nombre": "Empaques Biodegradables S.A.",
                "nit": "0614-101875-115-6",
                "nrc": "121545-6",
                "telefono": "2225-1555",
                "correo": "ventas@prov16.com.sv",
                "direccion": "Calle Principal #26, San Miguel",
                "dias_credito": 0
          },
          {
                "nombre": "Hielo Cristalino del Pacífico",
                "nit": "0614-101988-116-7",
                "nrc": "121618-7",
                "telefono": "2226-1592",
                "correo": "ventas@prov17.com.sv",
                "direccion": "Calle Principal #27, Mejicanos",
                "dias_credito": 15
          },
          {
                "nombre": "Aceites y Mantecas El Dorado",
                "nit": "0614-102101-117-8",
                "nrc": "121691-8",
                "telefono": "2227-1629",
                "correo": "ventas@prov18.com.sv",
                "direccion": "Calle Principal #28, Apopa",
                "dias_credito": 30
          },
          {
                "nombre": "Granos Básicos San Vicente",
                "nit": "0614-102214-118-9",
                "nrc": "121764-9",
                "telefono": "2228-1666",
                "correo": "ventas@prov19.com.sv",
                "direccion": "Calle Principal #29, Lourdes Colón",
                "dias_credito": 30
          },
          {
                "nombre": "Bebidas del Valle S.A. de C.V.",
                "nit": "0614-102327-119-0",
                "nrc": "121837-0",
                "telefono": "2229-1703",
                "correo": "ventas@prov20.com.sv",
                "direccion": "Calle Principal #30, Sonsonate",
                "dias_credito": 45
          },
          {
                "nombre": "Frigorífico Central de San Salvador",
                "nit": "0614-102440-120-1",
                "nrc": "121910-1",
                "telefono": "2230-1740",
                "correo": "ventas@prov21.com.sv",
                "direccion": "Calle Principal #31, San Salvador",
                "dias_credito": 0
          },
          {
                "nombre": "Salsas y Condimentos Doña Blanca",
                "nit": "0614-102553-121-2",
                "nrc": "121983-2",
                "telefono": "2231-1777",
                "correo": "ventas@prov22.com.sv",
                "direccion": "Calle Principal #32, Antiguo Cuscatlán",
                "dias_credito": 15
          },
          {
                "nombre": "Pescadería Bahía de Jiquilisco",
                "nit": "0614-102666-122-3",
                "nrc": "122056-3",
                "telefono": "2232-1814",
                "correo": "ventas@prov23.com.sv",
                "direccion": "Calle Principal #33, Santa Tecla",
                "dias_credito": 30
          },
          {
                "nombre": "Lácteos El Jobo",
                "nit": "0614-102779-123-4",
                "nrc": "122129-4",
                "telefono": "2233-1851",
                "correo": "ventas@prov24.com.sv",
                "direccion": "Calle Principal #34, Soyapango",
                "dias_credito": 30
          },
          {
                "nombre": "Harinas del Sur S.A. de C.V.",
                "nit": "0614-102892-124-5",
                "nrc": "122202-5",
                "telefono": "2234-1888",
                "correo": "ventas@prov25.com.sv",
                "direccion": "Calle Principal #35, Santa Ana",
                "dias_credito": 45
          },
          {
                "nombre": "Distribuidora El Buen Gusto",
                "nit": "0614-103005-125-6",
                "nrc": "122275-6",
                "telefono": "2235-1925",
                "correo": "ventas@prov26.com.sv",
                "direccion": "Calle Principal #36, San Miguel",
                "dias_credito": 0
          },
          {
                "nombre": "Cervecería Artesanal Cadejo",
                "nit": "0614-103118-126-7",
                "nrc": "122348-7",
                "telefono": "2236-1962",
                "correo": "ventas@prov27.com.sv",
                "direccion": "Calle Principal #37, Mejicanos",
                "dias_credito": 15
          },
          {
                "nombre": "Suministros de Limpieza Prolimpia",
                "nit": "0614-103231-127-8",
                "nrc": "122421-8",
                "telefono": "2237-1999",
                "correo": "ventas@prov28.com.sv",
                "direccion": "Calle Principal #38, Apopa",
                "dias_credito": 30
          },
          {
                "nombre": "Carnicería La Hacienda Real",
                "nit": "0614-103344-128-9",
                "nrc": "122494-9",
                "telefono": "2238-2036",
                "correo": "ventas@prov29.com.sv",
                "direccion": "Calle Principal #39, Lourdes Colón",
                "dias_credito": 30
          },
          {
                "nombre": "Huevos Frescos La Granja",
                "nit": "0614-103457-129-0",
                "nrc": "122567-0",
                "telefono": "2239-2073",
                "correo": "ventas@prov30.com.sv",
                "direccion": "Calle Principal #40, Sonsonate",
                "dias_credito": 45
          },
          {
                "nombre": "Agrícola Zapotitán S.A.",
                "nit": "0614-103570-130-1",
                "nrc": "122640-1",
                "telefono": "2240-2110",
                "correo": "ventas@prov31.com.sv",
                "direccion": "Calle Principal #41, San Salvador",
                "dias_credito": 0
          },
          {
                "nombre": "Dulcería Típica San Miguel",
                "nit": "0614-103683-131-2",
                "nrc": "122713-2",
                "telefono": "2241-2147",
                "correo": "ventas@prov32.com.sv",
                "direccion": "Calle Principal #42, Antiguo Cuscatlán",
                "dias_credito": 15
          },
          {
                "nombre": "Plásticos y Desechables OSV",
                "nit": "0614-103796-132-3",
                "nrc": "122786-3",
                "telefono": "2242-2184",
                "correo": "ventas@prov33.com.sv",
                "direccion": "Calle Principal #43, Santa Tecla",
                "dias_credito": 30
          },
          {
                "nombre": "Especias y Chiles El Volcán",
                "nit": "0614-103909-133-4",
                "nrc": "122859-4",
                "telefono": "2243-2221",
                "correo": "ventas@prov34.com.sv",
                "direccion": "Calle Principal #44, Soyapango",
                "dias_credito": 30
          },
          {
                "nombre": "Abarrotes Mayoristas La Económica",
                "nit": "0614-104022-134-5",
                "nrc": "122932-5",
                "telefono": "2244-2258",
                "correo": "ventas@prov35.com.sv",
                "direccion": "Calle Principal #45, Santa Ana",
                "dias_credito": 45
          },
          {
                "nombre": "Vinos y Licores El Sommelier",
                "nit": "0614-104135-135-6",
                "nrc": "123005-6",
                "telefono": "2245-2295",
                "correo": "ventas@prov36.com.sv",
                "direccion": "Calle Principal #46, San Miguel",
                "dias_credito": 0
          },
          {
                "nombre": "Café Pacas Santa Ana",
                "nit": "0614-104248-136-7",
                "nrc": "123078-7",
                "telefono": "2246-2332",
                "correo": "ventas@prov37.com.sv",
                "direccion": "Calle Principal #47, Mejicanos",
                "dias_credito": 15
          },
          {
                "nombre": "Productos del Mar Acajutla",
                "nit": "0614-104361-137-8",
                "nrc": "123151-8",
                "telefono": "2247-2369",
                "correo": "ventas@prov38.com.sv",
                "direccion": "Calle Principal #48, Apopa",
                "dias_credito": 30
          },
          {
                "nombre": "Lácteos Monte Verde",
                "nit": "0614-104474-138-9",
                "nrc": "123224-9",
                "telefono": "2248-2406",
                "correo": "ventas@prov39.com.sv",
                "direccion": "Calle Principal #49, Lourdes Colón",
                "dias_credito": 30
          },
          {
                "nombre": "Comercializadora San Jacinto",
                "nit": "0614-104587-139-0",
                "nrc": "123297-0",
                "telefono": "2249-2443",
                "correo": "ventas@prov40.com.sv",
                "direccion": "Calle Principal #50, Sonsonate",
                "dias_credito": 45
          },
          {
                "nombre": "Panificadora El Rosario",
                "nit": "0614-104700-140-1",
                "nrc": "123370-1",
                "telefono": "2250-2480",
                "correo": "ventas@prov41.com.sv",
                "direccion": "Calle Principal #51, San Salvador",
                "dias_credito": 0
          },
          {
                "nombre": "Carnes Premium Santa Tecla",
                "nit": "0614-104813-141-2",
                "nrc": "123443-2",
                "telefono": "2251-2517",
                "correo": "ventas@prov42.com.sv",
                "direccion": "Calle Principal #52, Antiguo Cuscatlán",
                "dias_credito": 15
          },
          {
                "nombre": "Verduras Hidropónicas El Boquerón",
                "nit": "0614-104926-142-3",
                "nrc": "123516-3",
                "telefono": "2252-2554",
                "correo": "ventas@prov43.com.sv",
                "direccion": "Calle Principal #53, Santa Tecla",
                "dias_credito": 30
          },
          {
                "nombre": "Distribuidora de Azúcar Izalco",
                "nit": "0614-105039-143-4",
                "nrc": "123589-4",
                "telefono": "2253-2591",
                "correo": "ventas@prov44.com.sv",
                "direccion": "Calle Principal #54, Soyapango",
                "dias_credito": 30
          },
          {
                "nombre": "Tostaduría Nacional",
                "nit": "0614-105152-144-5",
                "nrc": "123662-5",
                "telefono": "2254-2628",
                "correo": "ventas@prov45.com.sv",
                "direccion": "Calle Principal #55, Santa Ana",
                "dias_credito": 45
          },
          {
                "nombre": "Fábrica de Hielo Polar",
                "nit": "0614-105265-145-6",
                "nrc": "123735-6",
                "telefono": "2255-2665",
                "correo": "ventas@prov46.com.sv",
                "direccion": "Calle Principal #56, San Miguel",
                "dias_credito": 0
          },
          {
                "nombre": "Servilletas y Papel El Trébol",
                "nit": "0614-105378-146-7",
                "nrc": "123808-7",
                "telefono": "2256-2702",
                "correo": "ventas@prov47.com.sv",
                "direccion": "Calle Principal #57, Mejicanos",
                "dias_credito": 15
          },
          {
                "nombre": "Arrocera San Francisco",
                "nit": "0614-105491-147-8",
                "nrc": "123881-8",
                "telefono": "2257-2739",
                "correo": "ventas@prov48.com.sv",
                "direccion": "Calle Principal #58, Apopa",
                "dias_credito": 30
          },
          {
                "nombre": "Frijoles Rojos del Campo",
                "nit": "0614-105604-148-9",
                "nrc": "123954-9",
                "telefono": "2258-2776",
                "correo": "ventas@prov49.com.sv",
                "direccion": "Calle Principal #59, Lourdes Colón",
                "dias_credito": 30
          },
          {
                "nombre": "Proveedora Gastronómica Integral",
                "nit": "0614-105717-149-0",
                "nrc": "124027-0",
                "telefono": "2259-2813",
                "correo": "ventas@prov50.com.sv",
                "direccion": "Calle Principal #60, Sonsonate",
                "dias_credito": 45
          }
    ];

    const clientes = [
          {
                "nombre": "Inversiones Cuscatlán S.A. de C.V.",
                "nit": "0614-200500-101-1",
                "nrc": "240100-1",
                "giro": "Servicios empresariales y comercio",
                "direccion": "Blvd. Los Próceres #100, San Salvador",
                "telefono": "2515-2000",
                "correo": "facturacion@empresa1.com.sv"
          },
          {
                "nombre": "Grupo Empresarial Salvadoreño",
                "nit": "0614-200649-102-2",
                "nrc": "240189-2",
                "giro": "Servicios empresariales y comercio",
                "direccion": "Blvd. Los Próceres #105, Antiguo Cuscatlán",
                "telefono": "2516-2041",
                "correo": "facturacion@empresa2.com.sv"
          },
          {
                "nombre": "Banco Agrícola S.A. (Eventos)",
                "nit": "0614-200798-103-3",
                "nrc": "240278-3",
                "giro": "Servicios empresariales y comercio",
                "direccion": "Blvd. Los Próceres #110, Santa Tecla",
                "telefono": "2517-2082",
                "correo": "facturacion@empresa3.com.sv"
          },
          {
                "nombre": "Constructora El Progreso S.A.",
                "nit": "0614-200947-104-4",
                "nrc": "240367-4",
                "giro": "Servicios empresariales y comercio",
                "direccion": "Blvd. Los Próceres #115, Soyapango",
                "telefono": "2518-2123",
                "correo": "facturacion@empresa4.com.sv"
          },
          {
                "nombre": "Consultores Asociados Centroamérica",
                "nit": "0614-201096-105-5",
                "nrc": "240456-5",
                "giro": "Servicios empresariales y comercio",
                "direccion": "Blvd. Los Próceres #120, Santa Ana",
                "telefono": "2519-2164",
                "correo": "facturacion@empresa5.com.sv"
          },
          {
                "nombre": "Clínica Médica San Rafael",
                "nit": "0614-201245-106-6",
                "nrc": "240545-6",
                "giro": "Servicios empresariales y comercio",
                "direccion": "Blvd. Los Próceres #125, San Miguel",
                "telefono": "2520-2205",
                "correo": "facturacion@empresa6.com.sv"
          },
          {
                "nombre": "Transportes del Pacífico S.A.",
                "nit": "0614-201394-107-7",
                "nrc": "240634-7",
                "giro": "Servicios empresariales y comercio",
                "direccion": "Blvd. Los Próceres #130, Mejicanos",
                "telefono": "2521-2246",
                "correo": "facturacion@empresa7.com.sv"
          },
          {
                "nombre": "Tecnología y Redes OSV S.A.",
                "nit": "0614-201543-108-8",
                "nrc": "240723-8",
                "giro": "Servicios empresariales y comercio",
                "direccion": "Blvd. Los Próceres #135, Apopa",
                "telefono": "2522-2287",
                "correo": "facturacion@empresa8.com.sv"
          },
          {
                "nombre": "Bufete Legal Hernández & Cía.",
                "nit": "0614-201692-109-9",
                "nrc": "240812-9",
                "giro": "Servicios empresariales y comercio",
                "direccion": "Blvd. Los Próceres #140, Lourdes Colón",
                "telefono": "2523-2328",
                "correo": "facturacion@empresa9.com.sv"
          },
          {
                "nombre": "Farmacias Económicas de Occidente",
                "nit": "0614-201841-110-0",
                "nrc": "240901-0",
                "giro": "Servicios empresariales y comercio",
                "direccion": "Blvd. Los Próceres #145, Sonsonate",
                "telefono": "2524-2369",
                "correo": "facturacion@empresa10.com.sv"
          },
          {
                "nombre": "Colegio Bilingüe San José",
                "nit": "0614-201990-111-1",
                "nrc": "240990-1",
                "giro": "Servicios empresariales y comercio",
                "direccion": "Blvd. Los Próceres #150, San Salvador",
                "telefono": "2525-2410",
                "correo": "facturacion@empresa11.com.sv"
          },
          {
                "nombre": "Agencia Publicitaria Creativa SV",
                "nit": "0614-202139-112-2",
                "nrc": "241079-2",
                "giro": "Servicios empresariales y comercio",
                "direccion": "Blvd. Los Próceres #155, Antiguo Cuscatlán",
                "telefono": "2526-2451",
                "correo": "facturacion@empresa12.com.sv"
          },
          {
                "nombre": "Ingeniería Civil del Norte S.A.",
                "nit": "0614-202288-113-3",
                "nrc": "241168-3",
                "giro": "Servicios empresariales y comercio",
                "direccion": "Blvd. Los Próceres #160, Santa Tecla",
                "telefono": "2527-2492",
                "correo": "facturacion@empresa13.com.sv"
          },
          {
                "nombre": "Comercializadora Santa Elena",
                "nit": "0614-202437-114-4",
                "nrc": "241257-4",
                "giro": "Servicios empresariales y comercio",
                "direccion": "Blvd. Los Próceres #165, Soyapango",
                "telefono": "2528-2533",
                "correo": "facturacion@empresa14.com.sv"
          },
          {
                "nombre": "Laboratorios Médicos Salvadoreños",
                "nit": "0614-202586-115-5",
                "nrc": "241346-5",
                "giro": "Servicios empresariales y comercio",
                "direccion": "Blvd. Los Próceres #170, Santa Ana",
                "telefono": "2529-2574",
                "correo": "facturacion@empresa15.com.sv"
          },
          {
                "nombre": "Carlos Castro Rivas",
                "nit": "0614-153550-115-6",
                "nrc": "311205-6",
                "giro": "Servicios profesionales independientes",
                "direccion": "Col. Jardines #35, San Miguel",
                "telefono": "7355-3795",
                "correo": "carlos.castro16@gmail.com"
          },
          {
                "nombre": "Ana Méndez Portillo",
                "nit": "0614-153761-116-7",
                "nrc": "311272-7",
                "giro": "Comercio al por menor",
                "direccion": "Col. Jardines #36, Mejicanos",
                "telefono": "7372-3848",
                "correo": "ana.mendez17@gmail.com"
          },
          {
                "nombre": "Juan Ortiz Bonilla",
                "nit": "0614-153972-117-8",
                "nrc": "311339-8",
                "giro": "Servicios técnicos y mantenimiento",
                "direccion": "Col. Jardines #37, Apopa",
                "telefono": "7389-3901",
                "correo": "juan.ortiz18@gmail.com"
          },
          {
                "nombre": "Karla Chávez Hernández",
                "nit": "0614-154183-118-9",
                "nrc": "311406-9",
                "giro": "Venta de productos alimenticios",
                "direccion": "Col. Jardines #38, Lourdes Colón",
                "telefono": "7406-3954",
                "correo": "karla.chavez19@gmail.com"
          },
          {
                "nombre": "Miguel Aguilar Martínez",
                "nit": "0614-154394-119-0",
                "nrc": "311473-0",
                "giro": "Persona Natural",
                "direccion": "Col. Jardines #39, Sonsonate",
                "telefono": "7423-4007",
                "correo": "miguel.aguilar20@gmail.com"
          },
          {
                "nombre": "Lucía Alvarado López",
                "nit": "0614-154605-120-1",
                "nrc": "311540-1",
                "giro": "Servicios profesionales independientes",
                "direccion": "Col. Jardines #40, San Salvador",
                "telefono": "7440-4060",
                "correo": "lucia.alvarado21@gmail.com"
          },
          {
                "nombre": "Roberto Mejía García",
                "nit": "0614-154816-121-2",
                "nrc": "311607-2",
                "giro": "Comercio al por menor",
                "direccion": "Col. Jardines #41, Antiguo Cuscatlán",
                "telefono": "7457-4113",
                "correo": "roberto.mejia22@gmail.com"
          },
          {
                "nombre": "Andrea Rivas Rodríguez",
                "nit": "0614-155027-122-3",
                "nrc": "311674-3",
                "giro": "Servicios técnicos y mantenimiento",
                "direccion": "Col. Jardines #42, Santa Tecla",
                "telefono": "7474-4166",
                "correo": "andrea.rivas23@gmail.com"
          },
          {
                "nombre": "Jorge Portillo Pérez",
                "nit": "0614-155238-123-4",
                "nrc": "311741-4",
                "giro": "Venta de productos alimenticios",
                "direccion": "Col. Jardines #43, Soyapango",
                "telefono": "7491-4219",
                "correo": "jorge.portillo24@gmail.com"
          },
          {
                "nombre": "Patricia Bonilla Sánchez",
                "nit": "0614-155449-124-5",
                "nrc": "311808-5",
                "giro": "Persona Natural",
                "direccion": "Col. Jardines #44, Santa Ana",
                "telefono": "7508-4272",
                "correo": "patricia.bonilla25@gmail.com"
          },
          {
                "nombre": "Rafael Hernández Ramírez",
                "nit": "0614-155660-125-6",
                "nrc": "311875-6",
                "giro": "Servicios profesionales independientes",
                "direccion": "Col. Jardines #45, San Miguel",
                "telefono": "7525-4325",
                "correo": "rafael.hernandez26@gmail.com"
          },
          {
                "nombre": "Verónica Martínez Flores",
                "nit": "0614-155871-126-7",
                "nrc": "311942-7",
                "giro": "Comercio al por menor",
                "direccion": "Col. Jardines #46, Mejicanos",
                "telefono": "7542-4378",
                "correo": "veronica.martinez27@gmail.com"
          },
          {
                "nombre": "Héctor López Rivera",
                "nit": "0614-156082-127-8",
                "nrc": "312009-8",
                "giro": "Servicios técnicos y mantenimiento",
                "direccion": "Col. Jardines #47, Apopa",
                "telefono": "7559-4431",
                "correo": "hector.lopez28@gmail.com"
          },
          {
                "nombre": "Roxana García Gómez",
                "nit": "0614-156293-128-9",
                "nrc": "312076-9",
                "giro": "Venta de productos alimenticios",
                "direccion": "Col. Jardines #48, Lourdes Colón",
                "telefono": "7576-4484",
                "correo": "roxana.garcia29@gmail.com"
          },
          {
                "nombre": "Francisco Rodríguez Díaz",
                "nit": "0614-156504-129-0",
                "nrc": "312143-0",
                "giro": "Persona Natural",
                "direccion": "Col. Jardines #49, Sonsonate",
                "telefono": "7593-4537",
                "correo": "francisco.rodriguez30@gmail.com"
          },
          {
                "nombre": "Xiomara Pérez Reyes",
                "nit": "0614-156715-130-1",
                "nrc": "312210-1",
                "giro": "Servicios profesionales independientes",
                "direccion": "Col. Jardines #50, San Salvador",
                "telefono": "7610-4590",
                "correo": "xiomara.perez31@gmail.com"
          },
          {
                "nombre": "Eduardo Sánchez Morales",
                "nit": "0614-156926-131-2",
                "nrc": "312277-2",
                "giro": "Comercio al por menor",
                "direccion": "Col. Jardines #51, Antiguo Cuscatlán",
                "telefono": "7627-4643",
                "correo": "eduardo.sanchez32@gmail.com"
          },
          {
                "nombre": "Valeria Ramírez Vásquez",
                "nit": "0614-157137-132-3",
                "nrc": "312344-3",
                "giro": "Servicios técnicos y mantenimiento",
                "direccion": "Col. Jardines #52, Santa Tecla",
                "telefono": "7644-4696",
                "correo": "valeria.ramirez33@gmail.com"
          },
          {
                "nombre": "Alejandro Flores Castro",
                "nit": "0614-157348-133-4",
                "nrc": "312411-4",
                "giro": "Venta de productos alimenticios",
                "direccion": "Col. Jardines #53, Soyapango",
                "telefono": "7661-4749",
                "correo": "alejandro.flores34@gmail.com"
          },
          {
                "nombre": "Carmen Rivera Méndez",
                "nit": "0614-157559-134-5",
                "nrc": "312478-5",
                "giro": "Persona Natural",
                "direccion": "Col. Jardines #54, Santa Ana",
                "telefono": "7678-4802",
                "correo": "carmen.rivera35@gmail.com"
          },
          {
                "nombre": "Kevin Gómez Ortiz",
                "nit": "0614-157770-135-6",
                "nrc": "312545-6",
                "giro": "Servicios profesionales independientes",
                "direccion": "Col. Jardines #55, San Miguel",
                "telefono": "7695-4855",
                "correo": "kevin.gomez36@gmail.com"
          },
          {
                "nombre": "Evelyn Díaz Chávez",
                "nit": "0614-157981-136-7",
                "nrc": "312612-7",
                "giro": "Comercio al por menor",
                "direccion": "Col. Jardines #56, Mejicanos",
                "telefono": "7712-4908",
                "correo": "evelyn.diaz37@gmail.com"
          },
          {
                "nombre": "Edwin Reyes Aguilar",
                "nit": "0614-158192-137-8",
                "nrc": "312679-8",
                "giro": "Servicios técnicos y mantenimiento",
                "direccion": "Col. Jardines #57, Apopa",
                "telefono": "7729-4961",
                "correo": "edwin.reyes38@gmail.com"
          },
          {
                "nombre": "Lorena Morales Alvarado",
                "nit": "0614-158403-138-9",
                "nrc": "312746-9",
                "giro": "Venta de productos alimenticios",
                "direccion": "Col. Jardines #58, Lourdes Colón",
                "telefono": "7746-5014",
                "correo": "lorena.morales39@gmail.com"
          },
          {
                "nombre": "Nelson Vásquez Mejía",
                "nit": "0614-158614-139-0",
                "nrc": "312813-0",
                "giro": "Persona Natural",
                "direccion": "Col. Jardines #59, Sonsonate",
                "telefono": "7763-5067",
                "correo": "nelson.vasquez40@gmail.com"
          },
          {
                "nombre": "María Castro Rivas",
                "nit": "0614-158825-140-1",
                "nrc": "312880-1",
                "giro": "Servicios profesionales independientes",
                "direccion": "Col. Jardines #60, San Salvador",
                "telefono": "7780-5120",
                "correo": "maria.castro41@gmail.com"
          },
          {
                "nombre": "José Méndez Portillo",
                "nit": "0614-159036-141-2",
                "nrc": "312947-2",
                "giro": "Comercio al por menor",
                "direccion": "Col. Jardines #61, Antiguo Cuscatlán",
                "telefono": "7797-5173",
                "correo": "jose.mendez42@gmail.com"
          },
          {
                "nombre": "Sofía Ortiz Bonilla",
                "nit": "0614-159247-142-3",
                "nrc": "313014-3",
                "giro": "Servicios técnicos y mantenimiento",
                "direccion": "Col. Jardines #62, Santa Tecla",
                "telefono": "7814-5226",
                "correo": "sofia.ortiz43@gmail.com"
          },
          {
                "nombre": "Luis Chávez Hernández",
                "nit": "0614-159458-143-4",
                "nrc": "313081-4",
                "giro": "Venta de productos alimenticios",
                "direccion": "Col. Jardines #63, Soyapango",
                "telefono": "7831-5279",
                "correo": "luis.chavez44@gmail.com"
          },
          {
                "nombre": "Gabriela Aguilar Martínez",
                "nit": "0614-159669-144-5",
                "nrc": "313148-5",
                "giro": "Persona Natural",
                "direccion": "Col. Jardines #64, Santa Ana",
                "telefono": "7848-5332",
                "correo": "gabriela.aguilar45@gmail.com"
          },
          {
                "nombre": "David Alvarado López",
                "nit": "0614-159880-145-6",
                "nrc": "313215-6",
                "giro": "Servicios profesionales independientes",
                "direccion": "Col. Jardines #65, San Miguel",
                "telefono": "7865-5385",
                "correo": "david.alvarado46@gmail.com"
          },
          {
                "nombre": "Claudia Mejía García",
                "nit": "0614-160091-146-7",
                "nrc": "313282-7",
                "giro": "Comercio al por menor",
                "direccion": "Col. Jardines #66, Mejicanos",
                "telefono": "7882-5438",
                "correo": "claudia.mejia47@gmail.com"
          },
          {
                "nombre": "Fernando Rivas Rodríguez",
                "nit": "0614-160302-147-8",
                "nrc": "313349-8",
                "giro": "Servicios técnicos y mantenimiento",
                "direccion": "Col. Jardines #67, Apopa",
                "telefono": "7899-5491",
                "correo": "fernando.rivas48@gmail.com"
          },
          {
                "nombre": "Beatriz Portillo Pérez",
                "nit": "0614-160513-148-9",
                "nrc": "313416-9",
                "giro": "Venta de productos alimenticios",
                "direccion": "Col. Jardines #68, Lourdes Colón",
                "telefono": "7916-5544",
                "correo": "beatriz.portillo49@gmail.com"
          },
          {
                "nombre": "Mario Bonilla Sánchez",
                "nit": "0614-160724-149-0",
                "nrc": "313483-0",
                "giro": "Persona Natural",
                "direccion": "Col. Jardines #69, Sonsonate",
                "telefono": "7933-5597",
                "correo": "mario.bonilla50@gmail.com"
          }
    ];

    const cajas = [
          {
                "sucursal_id": 1,
                "nombre": "Caja Principal S1",
                "activa": 1
          },
          {
                "sucursal_id": 1,
                "nombre": "Caja Para Llevar S1",
                "activa": 1
          },
          {
                "sucursal_id": 2,
                "nombre": "Caja Principal S2",
                "activa": 1
          },
          {
                "sucursal_id": 2,
                "nombre": "Caja Para Llevar S2",
                "activa": 1
          },
          {
                "sucursal_id": 3,
                "nombre": "Caja Principal S3",
                "activa": 1
          },
          {
                "sucursal_id": 3,
                "nombre": "Caja Para Llevar S3",
                "activa": 1
          },
          {
                "sucursal_id": 4,
                "nombre": "Caja Principal S4",
                "activa": 1
          },
          {
                "sucursal_id": 4,
                "nombre": "Caja Para Llevar S4",
                "activa": 1
          },
          {
                "sucursal_id": 5,
                "nombre": "Caja Principal S5",
                "activa": 1
          },
          {
                "sucursal_id": 5,
                "nombre": "Caja Para Llevar S5",
                "activa": 1
          }
    ];

    const correlativos = [
          {
                "sucursal_id": 1,
                "tipo_documento_id": 1,
                "serie": "TK-S01-2026",
                "ultimo_numero": 8,
                "activo": 1
          },
          {
                "sucursal_id": 1,
                "tipo_documento_id": 2,
                "serie": "FCF-S01-2026",
                "ultimo_numero": 3,
                "activo": 1
          },
          {
                "sucursal_id": 1,
                "tipo_documento_id": 3,
                "serie": "CCF-S01-2026",
                "ultimo_numero": 0,
                "activo": 1
          },
          {
                "sucursal_id": 1,
                "tipo_documento_id": 4,
                "serie": "NC-S01-2026",
                "ultimo_numero": 0,
                "activo": 1
          },
          {
                "sucursal_id": 2,
                "tipo_documento_id": 1,
                "serie": "TK-S02-2026",
                "ultimo_numero": 8,
                "activo": 1
          },
          {
                "sucursal_id": 2,
                "tipo_documento_id": 2,
                "serie": "FCF-S02-2026",
                "ultimo_numero": 3,
                "activo": 1
          },
          {
                "sucursal_id": 2,
                "tipo_documento_id": 3,
                "serie": "CCF-S02-2026",
                "ultimo_numero": 0,
                "activo": 1
          },
          {
                "sucursal_id": 2,
                "tipo_documento_id": 4,
                "serie": "NC-S02-2026",
                "ultimo_numero": 0,
                "activo": 1
          },
          {
                "sucursal_id": 3,
                "tipo_documento_id": 1,
                "serie": "TK-S03-2026",
                "ultimo_numero": 2,
                "activo": 1
          },
          {
                "sucursal_id": 3,
                "tipo_documento_id": 2,
                "serie": "FCF-S03-2026",
                "ultimo_numero": 3,
                "activo": 1
          },
          {
                "sucursal_id": 3,
                "tipo_documento_id": 3,
                "serie": "CCF-S03-2026",
                "ultimo_numero": 5,
                "activo": 1
          },
          {
                "sucursal_id": 3,
                "tipo_documento_id": 4,
                "serie": "NC-S03-2026",
                "ultimo_numero": 0,
                "activo": 1
          },
          {
                "sucursal_id": 4,
                "tipo_documento_id": 1,
                "serie": "TK-S04-2026",
                "ultimo_numero": 7,
                "activo": 1
          },
          {
                "sucursal_id": 4,
                "tipo_documento_id": 2,
                "serie": "FCF-S04-2026",
                "ultimo_numero": 2,
                "activo": 1
          },
          {
                "sucursal_id": 4,
                "tipo_documento_id": 3,
                "serie": "CCF-S04-2026",
                "ultimo_numero": 0,
                "activo": 1
          },
          {
                "sucursal_id": 4,
                "tipo_documento_id": 4,
                "serie": "NC-S04-2026",
                "ultimo_numero": 0,
                "activo": 1
          },
          {
                "sucursal_id": 5,
                "tipo_documento_id": 1,
                "serie": "TK-S05-2026",
                "ultimo_numero": 2,
                "activo": 1
          },
          {
                "sucursal_id": 5,
                "tipo_documento_id": 2,
                "serie": "FCF-S05-2026",
                "ultimo_numero": 2,
                "activo": 1
          },
          {
                "sucursal_id": 5,
                "tipo_documento_id": 3,
                "serie": "CCF-S05-2026",
                "ultimo_numero": 5,
                "activo": 1
          },
          {
                "sucursal_id": 5,
                "tipo_documento_id": 4,
                "serie": "NC-S05-2026",
                "ultimo_numero": 0,
                "activo": 1
          }
    ];

    const empleados = [
          {
                "puesto_id": 1,
                "sucursal_id": 1,
                "nombres": "Carlos David",
                "apellidos": "Hernández Rodríguez",
                "dui": "01000000-1",
                "nit": "0614-120490-100-4",
                "nup_afp": "NUP-3000000000",
                "num_isss": "100000000",
                "fecha_ingreso": "2022-01-01",
                "salario": 1450,
                "activo": 1
          },
          {
                "puesto_id": 3,
                "sucursal_id": 1,
                "nombres": "Ana Claudia",
                "apellidos": "García Ramírez",
                "dui": "01017321-2",
                "nit": "0614-120807-101-5",
                "nup_afp": "NUP-3000123456",
                "num_isss": "100098765",
                "fecha_ingreso": "2023-02-04",
                "salario": 865,
                "activo": 1
          },
          {
                "puesto_id": 4,
                "sucursal_id": 1,
                "nombres": "Juan Fernando",
                "apellidos": "Sánchez Gómez",
                "dui": "01034642-3",
                "nit": "0614-121124-102-6",
                "nup_afp": "NUP-3000246912",
                "num_isss": "100197530",
                "fecha_ingreso": "2024-03-07",
                "salario": 550,
                "activo": 1
          },
          {
                "puesto_id": 5,
                "sucursal_id": 1,
                "nombres": "Karla Beatriz",
                "apellidos": "Rivera Morales",
                "dui": "01051963-4",
                "nit": "0614-121441-103-7",
                "nup_afp": "NUP-3000370368",
                "num_isss": "100296295",
                "fecha_ingreso": "2025-04-10",
                "salario": 410,
                "activo": 1
          },
          {
                "puesto_id": 6,
                "sucursal_id": 1,
                "nombres": "Miguel Mario",
                "apellidos": "Reyes Méndez",
                "dui": "01069284-5",
                "nit": "0614-121758-104-8",
                "nup_afp": "NUP-3000493824",
                "num_isss": "100395060",
                "fecha_ingreso": "2022-05-13",
                "salario": 455,
                "activo": 1
          },
          {
                "puesto_id": 6,
                "sucursal_id": 1,
                "nombres": "Lucía Elena",
                "apellidos": "Castro Aguilar",
                "dui": "01086605-6",
                "nit": "0614-122075-105-9",
                "nup_afp": "NUP-3000617280",
                "num_isss": "100493825",
                "fecha_ingreso": "2023-06-16",
                "salario": 470,
                "activo": 1
          },
          {
                "puesto_id": 7,
                "sucursal_id": 1,
                "nombres": "Roberto Óscar",
                "apellidos": "Chávez Rivas",
                "dui": "01103926-7",
                "nit": "0614-122392-106-0",
                "nup_afp": "NUP-3000740736",
                "num_isss": "100592590",
                "fecha_ingreso": "2024-07-19",
                "salario": 390,
                "activo": 1
          },
          {
                "puesto_id": 7,
                "sucursal_id": 1,
                "nombres": "Andrea Mónica",
                "apellidos": "Mejía Hernández",
                "dui": "01121247-8",
                "nit": "0614-122709-107-1",
                "nup_afp": "NUP-3000864192",
                "num_isss": "100691355",
                "fecha_ingreso": "2025-08-22",
                "salario": 405,
                "activo": 1
          },
          {
                "puesto_id": 7,
                "sucursal_id": 1,
                "nombres": "Jorge Mauricio",
                "apellidos": "Bonilla García",
                "dui": "01138568-9",
                "nit": "0614-123026-108-2",
                "nup_afp": "NUP-3000987648",
                "num_isss": "100790120",
                "fecha_ingreso": "2022-09-25",
                "salario": 420,
                "activo": 1
          },
          {
                "puesto_id": 9,
                "sucursal_id": 1,
                "nombres": "Patricia Dinora",
                "apellidos": "López Sánchez",
                "dui": "01155889-0",
                "nit": "0614-123343-109-3",
                "nup_afp": "NUP-3001111104",
                "num_isss": "100888885",
                "fecha_ingreso": "2023-10-28",
                "salario": 500,
                "activo": 1
          },
          {
                "puesto_id": 2,
                "sucursal_id": 2,
                "nombres": "Rafael Ricardo",
                "apellidos": "Pérez Rivera",
                "dui": "01173210-1",
                "nit": "0614-123660-110-4",
                "nup_afp": "NUP-3001234560",
                "num_isss": "100987650",
                "fecha_ingreso": "2024-11-03",
                "salario": 950,
                "activo": 1
          },
          {
                "puesto_id": 3,
                "sucursal_id": 2,
                "nombres": "Verónica Fátima",
                "apellidos": "Flores Reyes",
                "dui": "01190531-2",
                "nit": "0614-123977-111-5",
                "nup_afp": "NUP-3001358016",
                "num_isss": "101086415",
                "fecha_ingreso": "2025-12-06",
                "salario": 865,
                "activo": 1
          },
          {
                "puesto_id": 4,
                "sucursal_id": 2,
                "nombres": "Héctor Diego",
                "apellidos": "Díaz Castro",
                "dui": "01207852-3",
                "nit": "0614-124294-112-6",
                "nup_afp": "NUP-3001481472",
                "num_isss": "101185180",
                "fecha_ingreso": "2022-01-09",
                "salario": 550,
                "activo": 1
          },
          {
                "puesto_id": 5,
                "sucursal_id": 2,
                "nombres": "Roxana Daniela",
                "apellidos": "Vásquez Chávez",
                "dui": "01225173-4",
                "nit": "0614-124611-113-7",
                "nup_afp": "NUP-3001604928",
                "num_isss": "101283945",
                "fecha_ingreso": "2023-02-12",
                "salario": 410,
                "activo": 1
          },
          {
                "puesto_id": 6,
                "sucursal_id": 2,
                "nombres": "Francisco Ernesto",
                "apellidos": "Ortiz Mejía",
                "dui": "01242494-5",
                "nit": "0614-124928-114-8",
                "nup_afp": "NUP-3001728384",
                "num_isss": "101382710",
                "fecha_ingreso": "2024-03-15",
                "salario": 455,
                "activo": 1
          },
          {
                "puesto_id": 6,
                "sucursal_id": 2,
                "nombres": "Xiomara Wendy",
                "apellidos": "Alvarado Bonilla",
                "dui": "01259815-6",
                "nit": "0614-125245-115-9",
                "nup_afp": "NUP-3001851840",
                "num_isss": "101481475",
                "fecha_ingreso": "2025-04-18",
                "salario": 470,
                "activo": 1
          },
          {
                "puesto_id": 7,
                "sucursal_id": 2,
                "nombres": "Eduardo Bryan",
                "apellidos": "Portillo López",
                "dui": "01277136-7",
                "nit": "0614-125562-116-0",
                "nup_afp": "NUP-3001975296",
                "num_isss": "101580240",
                "fecha_ingreso": "2022-05-21",
                "salario": 390,
                "activo": 1
          },
          {
                "puesto_id": 7,
                "sucursal_id": 2,
                "nombres": "Valeria Marisol",
                "apellidos": "Martínez Pérez",
                "dui": "01294457-8",
                "nit": "0614-125879-117-1",
                "nup_afp": "NUP-3002098752",
                "num_isss": "101679005",
                "fecha_ingreso": "2023-06-24",
                "salario": 405,
                "activo": 1
          },
          {
                "puesto_id": 7,
                "sucursal_id": 2,
                "nombres": "Alejandro Walter",
                "apellidos": "Rodríguez Flores",
                "dui": "01311778-9",
                "nit": "0614-126196-118-2",
                "nup_afp": "NUP-3002222208",
                "num_isss": "101777770",
                "fecha_ingreso": "2024-07-27",
                "salario": 420,
                "activo": 1
          },
          {
                "puesto_id": 9,
                "sucursal_id": 2,
                "nombres": "Carmen Yessenia",
                "apellidos": "Ramírez Díaz",
                "dui": "01329099-0",
                "nit": "0614-126513-119-3",
                "nup_afp": "NUP-3002345664",
                "num_isss": "101876535",
                "fecha_ingreso": "2025-08-02",
                "salario": 500,
                "activo": 1
          },
          {
                "puesto_id": 2,
                "sucursal_id": 3,
                "nombres": "Kevin Carlos",
                "apellidos": "Gómez Vásquez",
                "dui": "01346420-1",
                "nit": "0614-126830-120-4",
                "nup_afp": "NUP-3002469120",
                "num_isss": "101975300",
                "fecha_ingreso": "2022-09-05",
                "salario": 950,
                "activo": 1
          },
          {
                "puesto_id": 3,
                "sucursal_id": 3,
                "nombres": "Evelyn Ana",
                "apellidos": "Morales Ortiz",
                "dui": "01363741-2",
                "nit": "0614-127147-121-5",
                "nup_afp": "NUP-3002592576",
                "num_isss": "102074065",
                "fecha_ingreso": "2023-10-08",
                "salario": 865,
                "activo": 1
          },
          {
                "puesto_id": 4,
                "sucursal_id": 3,
                "nombres": "Edwin Juan",
                "apellidos": "Méndez Alvarado",
                "dui": "01381062-3",
                "nit": "0614-127464-122-6",
                "nup_afp": "NUP-3002716032",
                "num_isss": "102172830",
                "fecha_ingreso": "2024-11-11",
                "salario": 550,
                "activo": 1
          },
          {
                "puesto_id": 5,
                "sucursal_id": 3,
                "nombres": "Lorena Karla",
                "apellidos": "Aguilar Portillo",
                "dui": "01398383-4",
                "nit": "0614-127781-123-7",
                "nup_afp": "NUP-3002839488",
                "num_isss": "102271595",
                "fecha_ingreso": "2025-12-14",
                "salario": 410,
                "activo": 1
          },
          {
                "puesto_id": 6,
                "sucursal_id": 3,
                "nombres": "Nelson Miguel",
                "apellidos": "Rivas Martínez",
                "dui": "01415704-5",
                "nit": "0614-128098-124-8",
                "nup_afp": "NUP-3002962944",
                "num_isss": "102370360",
                "fecha_ingreso": "2022-01-17",
                "salario": 455,
                "activo": 1
          },
          {
                "puesto_id": 6,
                "sucursal_id": 3,
                "nombres": "María Lucía",
                "apellidos": "Hernández Rodríguez",
                "dui": "01433025-6",
                "nit": "0614-128415-125-9",
                "nup_afp": "NUP-3003086400",
                "num_isss": "102469125",
                "fecha_ingreso": "2023-02-20",
                "salario": 470,
                "activo": 1
          },
          {
                "puesto_id": 7,
                "sucursal_id": 3,
                "nombres": "José Roberto",
                "apellidos": "García Ramírez",
                "dui": "01450346-7",
                "nit": "0614-128732-126-0",
                "nup_afp": "NUP-3003209856",
                "num_isss": "102567890",
                "fecha_ingreso": "2024-03-23",
                "salario": 390,
                "activo": 1
          },
          {
                "puesto_id": 7,
                "sucursal_id": 3,
                "nombres": "Sofía Andrea",
                "apellidos": "Sánchez Gómez",
                "dui": "01467667-8",
                "nit": "0614-129049-127-1",
                "nup_afp": "NUP-3003333312",
                "num_isss": "102666655",
                "fecha_ingreso": "2025-04-26",
                "salario": 405,
                "activo": 1
          },
          {
                "puesto_id": 7,
                "sucursal_id": 3,
                "nombres": "Luis Jorge",
                "apellidos": "Rivera Morales",
                "dui": "01484988-9",
                "nit": "0614-129366-128-2",
                "nup_afp": "NUP-3003456768",
                "num_isss": "102765420",
                "fecha_ingreso": "2022-05-01",
                "salario": 420,
                "activo": 1
          },
          {
                "puesto_id": 9,
                "sucursal_id": 3,
                "nombres": "Gabriela Patricia",
                "apellidos": "Reyes Méndez",
                "dui": "01502309-0",
                "nit": "0614-129683-129-3",
                "nup_afp": "NUP-3003580224",
                "num_isss": "102864185",
                "fecha_ingreso": "2023-06-04",
                "salario": 500,
                "activo": 1
          },
          {
                "puesto_id": 2,
                "sucursal_id": 4,
                "nombres": "David Rafael",
                "apellidos": "Castro Aguilar",
                "dui": "01519630-1",
                "nit": "0614-130000-130-4",
                "nup_afp": "NUP-3003703680",
                "num_isss": "102962950",
                "fecha_ingreso": "2024-07-07",
                "salario": 950,
                "activo": 1
          },
          {
                "puesto_id": 3,
                "sucursal_id": 4,
                "nombres": "Claudia Verónica",
                "apellidos": "Chávez Rivas",
                "dui": "01536951-2",
                "nit": "0614-130317-131-5",
                "nup_afp": "NUP-3003827136",
                "num_isss": "103061715",
                "fecha_ingreso": "2025-08-10",
                "salario": 865,
                "activo": 1
          },
          {
                "puesto_id": 4,
                "sucursal_id": 4,
                "nombres": "Fernando Héctor",
                "apellidos": "Mejía Hernández",
                "dui": "01554272-3",
                "nit": "0614-130634-132-6",
                "nup_afp": "NUP-3003950592",
                "num_isss": "103160480",
                "fecha_ingreso": "2022-09-13",
                "salario": 550,
                "activo": 1
          },
          {
                "puesto_id": 5,
                "sucursal_id": 4,
                "nombres": "Beatriz Roxana",
                "apellidos": "Bonilla García",
                "dui": "01571593-4",
                "nit": "0614-130951-133-7",
                "nup_afp": "NUP-3004074048",
                "num_isss": "103259245",
                "fecha_ingreso": "2023-10-16",
                "salario": 410,
                "activo": 1
          },
          {
                "puesto_id": 6,
                "sucursal_id": 4,
                "nombres": "Mario Francisco",
                "apellidos": "López Sánchez",
                "dui": "01588914-5",
                "nit": "0614-131268-134-8",
                "nup_afp": "NUP-3004197504",
                "num_isss": "103358010",
                "fecha_ingreso": "2024-11-19",
                "salario": 455,
                "activo": 1
          },
          {
                "puesto_id": 6,
                "sucursal_id": 4,
                "nombres": "Elena Xiomara",
                "apellidos": "Pérez Rivera",
                "dui": "01606235-6",
                "nit": "0614-131585-135-9",
                "nup_afp": "NUP-3004320960",
                "num_isss": "103456775",
                "fecha_ingreso": "2025-12-22",
                "salario": 470,
                "activo": 1
          },
          {
                "puesto_id": 7,
                "sucursal_id": 4,
                "nombres": "Óscar Eduardo",
                "apellidos": "Flores Reyes",
                "dui": "01623556-7",
                "nit": "0614-131902-136-0",
                "nup_afp": "NUP-3004444416",
                "num_isss": "103555540",
                "fecha_ingreso": "2022-01-25",
                "salario": 390,
                "activo": 1
          },
          {
                "puesto_id": 7,
                "sucursal_id": 4,
                "nombres": "Mónica Valeria",
                "apellidos": "Díaz Castro",
                "dui": "01640877-8",
                "nit": "0614-132219-137-1",
                "nup_afp": "NUP-3004567872",
                "num_isss": "103654305",
                "fecha_ingreso": "2023-02-28",
                "salario": 405,
                "activo": 1
          },
          {
                "puesto_id": 7,
                "sucursal_id": 4,
                "nombres": "Mauricio Alejandro",
                "apellidos": "Vásquez Chávez",
                "dui": "01658198-9",
                "nit": "0614-132536-138-2",
                "nup_afp": "NUP-3004691328",
                "num_isss": "103753070",
                "fecha_ingreso": "2024-03-03",
                "salario": 420,
                "activo": 1
          },
          {
                "puesto_id": 9,
                "sucursal_id": 4,
                "nombres": "Dinora Carmen",
                "apellidos": "Ortiz Mejía",
                "dui": "01675519-0",
                "nit": "0614-132853-139-3",
                "nup_afp": "NUP-3004814784",
                "num_isss": "103851835",
                "fecha_ingreso": "2025-04-06",
                "salario": 500,
                "activo": 1
          },
          {
                "puesto_id": 2,
                "sucursal_id": 5,
                "nombres": "Ricardo Kevin",
                "apellidos": "Alvarado Bonilla",
                "dui": "01692840-1",
                "nit": "0614-133170-140-4",
                "nup_afp": "NUP-3004938240",
                "num_isss": "103950600",
                "fecha_ingreso": "2022-05-09",
                "salario": 950,
                "activo": 1
          },
          {
                "puesto_id": 3,
                "sucursal_id": 5,
                "nombres": "Fátima Evelyn",
                "apellidos": "Portillo López",
                "dui": "01710161-2",
                "nit": "0614-133487-141-5",
                "nup_afp": "NUP-3005061696",
                "num_isss": "104049365",
                "fecha_ingreso": "2023-06-12",
                "salario": 865,
                "activo": 1
          },
          {
                "puesto_id": 4,
                "sucursal_id": 5,
                "nombres": "Diego Edwin",
                "apellidos": "Martínez Pérez",
                "dui": "01727482-3",
                "nit": "0614-133804-142-6",
                "nup_afp": "NUP-3005185152",
                "num_isss": "104148130",
                "fecha_ingreso": "2024-07-15",
                "salario": 550,
                "activo": 1
          },
          {
                "puesto_id": 5,
                "sucursal_id": 5,
                "nombres": "Daniela Lorena",
                "apellidos": "Rodríguez Flores",
                "dui": "01744803-4",
                "nit": "0614-134121-143-7",
                "nup_afp": "NUP-3005308608",
                "num_isss": "104246895",
                "fecha_ingreso": "2025-08-18",
                "salario": 410,
                "activo": 1
          },
          {
                "puesto_id": 6,
                "sucursal_id": 5,
                "nombres": "Ernesto Nelson",
                "apellidos": "Ramírez Díaz",
                "dui": "01762124-5",
                "nit": "0614-134438-144-8",
                "nup_afp": "NUP-3005432064",
                "num_isss": "104345660",
                "fecha_ingreso": "2022-09-21",
                "salario": 455,
                "activo": 1
          },
          {
                "puesto_id": 6,
                "sucursal_id": 5,
                "nombres": "Wendy María",
                "apellidos": "Gómez Vásquez",
                "dui": "01779445-6",
                "nit": "0614-134755-145-9",
                "nup_afp": "NUP-3005555520",
                "num_isss": "104444425",
                "fecha_ingreso": "2023-10-24",
                "salario": 470,
                "activo": 1
          },
          {
                "puesto_id": 7,
                "sucursal_id": 5,
                "nombres": "Bryan José",
                "apellidos": "Morales Ortiz",
                "dui": "01796766-7",
                "nit": "0614-135072-146-0",
                "nup_afp": "NUP-3005678976",
                "num_isss": "104543190",
                "fecha_ingreso": "2024-11-27",
                "salario": 390,
                "activo": 1
          },
          {
                "puesto_id": 7,
                "sucursal_id": 5,
                "nombres": "Marisol Sofía",
                "apellidos": "Méndez Alvarado",
                "dui": "01814087-8",
                "nit": "0614-135389-147-1",
                "nup_afp": "NUP-3005802432",
                "num_isss": "104641955",
                "fecha_ingreso": "2025-12-02",
                "salario": 405,
                "activo": 1
          },
          {
                "puesto_id": 7,
                "sucursal_id": 5,
                "nombres": "Walter Luis",
                "apellidos": "Aguilar Portillo",
                "dui": "01831408-9",
                "nit": "0614-135706-148-2",
                "nup_afp": "NUP-3005925888",
                "num_isss": "104740720",
                "fecha_ingreso": "2022-01-05",
                "salario": 420,
                "activo": 0
          },
          {
                "puesto_id": 12,
                "sucursal_id": 5,
                "nombres": "Yessenia Gabriela",
                "apellidos": "Rivas Martínez",
                "dui": "01848729-0",
                "nit": "0614-136023-149-3",
                "nup_afp": "NUP-3006049344",
                "num_isss": "104839485",
                "fecha_ingreso": "2023-02-08",
                "salario": 620,
                "activo": 1
          }
    ];

    const usuarios = [
          {
                "empleado_id": 1,
                "rol_id": 1,
                "username": "carlos.hernandez",
                "password_hash": "$2b$10$OSV2026SeedHashVal01abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 2,
                "rol_id": 5,
                "username": "ana.garcia",
                "password_hash": "$2b$10$OSV2026SeedHashVal02abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 3,
                "rol_id": 5,
                "username": "juan.sanchez",
                "password_hash": "$2b$10$OSV2026SeedHashVal03abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 4,
                "rol_id": 5,
                "username": "karla.rivera",
                "password_hash": "$2b$10$OSV2026SeedHashVal04abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 5,
                "rol_id": 3,
                "username": "miguel.reyes",
                "password_hash": "$2b$10$OSV2026SeedHashVal05abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 6,
                "rol_id": 3,
                "username": "lucia.castro",
                "password_hash": "$2b$10$OSV2026SeedHashVal06abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 7,
                "rol_id": 4,
                "username": "roberto.chavez",
                "password_hash": "$2b$10$OSV2026SeedHashVal07abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 8,
                "rol_id": 4,
                "username": "andrea.mejia",
                "password_hash": "$2b$10$OSV2026SeedHashVal08abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 9,
                "rol_id": 4,
                "username": "jorge.bonilla",
                "password_hash": "$2b$10$OSV2026SeedHashVal09abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 10,
                "rol_id": 6,
                "username": "patricia.lopez",
                "password_hash": "$2b$10$OSV2026SeedHashVal10abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 11,
                "rol_id": 2,
                "username": "rafael.perez",
                "password_hash": "$2b$10$OSV2026SeedHashVal11abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 12,
                "rol_id": 5,
                "username": "veronica.flores",
                "password_hash": "$2b$10$OSV2026SeedHashVal12abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 13,
                "rol_id": 5,
                "username": "hector.diaz",
                "password_hash": "$2b$10$OSV2026SeedHashVal13abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 14,
                "rol_id": 5,
                "username": "roxana.vasquez",
                "password_hash": "$2b$10$OSV2026SeedHashVal14abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 15,
                "rol_id": 3,
                "username": "francisco.ortiz",
                "password_hash": "$2b$10$OSV2026SeedHashVal15abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 16,
                "rol_id": 3,
                "username": "xiomara.alvarado",
                "password_hash": "$2b$10$OSV2026SeedHashVal16abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 17,
                "rol_id": 4,
                "username": "eduardo.portillo",
                "password_hash": "$2b$10$OSV2026SeedHashVal17abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 18,
                "rol_id": 4,
                "username": "valeria.martinez",
                "password_hash": "$2b$10$OSV2026SeedHashVal18abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 19,
                "rol_id": 4,
                "username": "alejandro.rodriguez",
                "password_hash": "$2b$10$OSV2026SeedHashVal19abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 20,
                "rol_id": 6,
                "username": "carmen.ramirez",
                "password_hash": "$2b$10$OSV2026SeedHashVal20abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 21,
                "rol_id": 2,
                "username": "kevin.gomez",
                "password_hash": "$2b$10$OSV2026SeedHashVal21abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 22,
                "rol_id": 5,
                "username": "evelyn.morales",
                "password_hash": "$2b$10$OSV2026SeedHashVal22abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 23,
                "rol_id": 5,
                "username": "edwin.mendez",
                "password_hash": "$2b$10$OSV2026SeedHashVal23abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 24,
                "rol_id": 5,
                "username": "lorena.aguilar",
                "password_hash": "$2b$10$OSV2026SeedHashVal24abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 25,
                "rol_id": 3,
                "username": "nelson.rivas",
                "password_hash": "$2b$10$OSV2026SeedHashVal25abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 26,
                "rol_id": 3,
                "username": "maria.hernandez",
                "password_hash": "$2b$10$OSV2026SeedHashVal26abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 27,
                "rol_id": 4,
                "username": "jose.garcia",
                "password_hash": "$2b$10$OSV2026SeedHashVal27abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 28,
                "rol_id": 4,
                "username": "sofia.sanchez",
                "password_hash": "$2b$10$OSV2026SeedHashVal28abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 29,
                "rol_id": 4,
                "username": "luis.rivera",
                "password_hash": "$2b$10$OSV2026SeedHashVal29abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 30,
                "rol_id": 6,
                "username": "gabriela.reyes",
                "password_hash": "$2b$10$OSV2026SeedHashVal30abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 31,
                "rol_id": 2,
                "username": "david.castro",
                "password_hash": "$2b$10$OSV2026SeedHashVal31abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 32,
                "rol_id": 5,
                "username": "claudia.chavez",
                "password_hash": "$2b$10$OSV2026SeedHashVal32abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 33,
                "rol_id": 5,
                "username": "fernando.mejia",
                "password_hash": "$2b$10$OSV2026SeedHashVal33abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 34,
                "rol_id": 5,
                "username": "beatriz.bonilla",
                "password_hash": "$2b$10$OSV2026SeedHashVal34abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 35,
                "rol_id": 3,
                "username": "mario.lopez",
                "password_hash": "$2b$10$OSV2026SeedHashVal35abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 36,
                "rol_id": 3,
                "username": "elena.perez",
                "password_hash": "$2b$10$OSV2026SeedHashVal36abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 37,
                "rol_id": 4,
                "username": "oscar.flores",
                "password_hash": "$2b$10$OSV2026SeedHashVal37abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 38,
                "rol_id": 4,
                "username": "monica.diaz",
                "password_hash": "$2b$10$OSV2026SeedHashVal38abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 39,
                "rol_id": 4,
                "username": "mauricio.vasquez",
                "password_hash": "$2b$10$OSV2026SeedHashVal39abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 40,
                "rol_id": 6,
                "username": "dinora.ortiz",
                "password_hash": "$2b$10$OSV2026SeedHashVal40abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 41,
                "rol_id": 2,
                "username": "ricardo.alvarado",
                "password_hash": "$2b$10$OSV2026SeedHashVal41abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 42,
                "rol_id": 5,
                "username": "fatima.portillo",
                "password_hash": "$2b$10$OSV2026SeedHashVal42abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 43,
                "rol_id": 5,
                "username": "diego.martinez",
                "password_hash": "$2b$10$OSV2026SeedHashVal43abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 44,
                "rol_id": 5,
                "username": "daniela.rodriguez",
                "password_hash": "$2b$10$OSV2026SeedHashVal44abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 45,
                "rol_id": 3,
                "username": "ernesto.ramirez",
                "password_hash": "$2b$10$OSV2026SeedHashVal45abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 46,
                "rol_id": 3,
                "username": "wendy.gomez",
                "password_hash": "$2b$10$OSV2026SeedHashVal46abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 47,
                "rol_id": 4,
                "username": "bryan.morales",
                "password_hash": "$2b$10$OSV2026SeedHashVal47abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 48,
                "rol_id": 4,
                "username": "marisol.mendez",
                "password_hash": "$2b$10$OSV2026SeedHashVal48abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          },
          {
                "empleado_id": 49,
                "rol_id": 4,
                "username": "walter.aguilar",
                "password_hash": "$2b$10$OSV2026SeedHashVal49abcdefghijklmnopqrstuvwxyz12",
                "activo": 0
          },
          {
                "empleado_id": 50,
                "rol_id": 2,
                "username": "yessenia.rivas",
                "password_hash": "$2b$10$OSV2026SeedHashVal50abcdefghijklmnopqrstuvwxyz12",
                "activo": 1
          }
    ];

    const symbols = ['!', '*', '#', '$', '@'];
    const usuariosHashed = await Promise.all(
      usuarios.map(async (u, idx) => {
        const firstName = u.username.split('.')[0];
        const capName = firstName.charAt(0).toUpperCase() + firstName.slice(1);
        const plainPassword = `${capName}${2026 + (idx % 3)}${symbols[idx % symbols.length]}${String(u.empleado_id).padStart(2, '0')}`;
        const password_hash = await bcrypt.hash(plainPassword, 10);
        return {
          empleado_id: u.empleado_id,
          rol_id: u.rol_id,
          username: u.username,
          password_hash,
          activo: u.activo
        };
      })
    );

    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.bulkInsert('proveedores', proveedores, { transaction });
      await queryInterface.bulkInsert('clientes', clientes, { transaction });
      await queryInterface.bulkInsert('cajas', cajas, { transaction });
      await queryInterface.bulkInsert('correlativos', correlativos, { transaction });
      await queryInterface.bulkInsert('empleados', empleados, { transaction });
      await queryInterface.bulkInsert('usuarios', usuariosHashed, { transaction });
    });
  },

  async down(queryInterface) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.sequelize.query(`
        DELETE FROM [usuarios];
        DBCC CHECKIDENT ('[usuarios]', RESEED, 0);
      `, { transaction });

      await queryInterface.sequelize.query(`
        DELETE FROM [empleados];
        DBCC CHECKIDENT ('[empleados]', RESEED, 0);
      `, { transaction });

      await queryInterface.sequelize.query(`
        DELETE FROM [correlativos];
        DBCC CHECKIDENT ('[correlativos]', RESEED, 0);
      `, { transaction });

      await queryInterface.sequelize.query(`
        DELETE FROM [cajas];
        DBCC CHECKIDENT ('[cajas]', RESEED, 0);
      `, { transaction });

      await queryInterface.sequelize.query(`
        DELETE FROM [clientes];
        DBCC CHECKIDENT ('[clientes]', RESEED, 0);
      `, { transaction });

      await queryInterface.sequelize.query(`
        DELETE FROM [proveedores];
        DBCC CHECKIDENT ('[proveedores]', RESEED, 0);
      `, { transaction });
    });
  }
};
