'use strict';

const { insertarDatosDemo, retirarDatosDemo } = require('../scripts/seed-data');

// Datos de demostracion: IDs explicitos, dinero decimal y dependencias estables.
const datos = {
  "items_inventario": [
    {
      "nombre": "Lomo de Res",
      "categoria_id": 11,
      "unidad_id": 2,
      "costo_promedio": 4.85,
      "activo": 1,
      "id": 1
    },
    {
      "nombre": "Pechuga de Pollo",
      "categoria_id": 11,
      "unidad_id": 2,
      "costo_promedio": 2.45,
      "activo": 1,
      "id": 2
    },
    {
      "nombre": "Chicharrón de Cerdo Prensado",
      "categoria_id": 11,
      "unidad_id": 2,
      "costo_promedio": 3.2,
      "activo": 1,
      "id": 3
    },
    {
      "nombre": "Posta de Cerdo",
      "categoria_id": 11,
      "unidad_id": 2,
      "costo_promedio": 2.9,
      "activo": 1,
      "id": 4
    },
    {
      "nombre": "Chorizo Copán Artesanal",
      "categoria_id": 11,
      "unidad_id": 2,
      "costo_promedio": 3.4,
      "activo": 1,
      "id": 5
    },
    {
      "nombre": "Costilla de Res para Sopa",
      "categoria_id": 11,
      "unidad_id": 2,
      "costo_promedio": 3.6,
      "activo": 1,
      "id": 6
    },
    {
      "nombre": "Gallina India Entera",
      "categoria_id": 11,
      "unidad_id": 1,
      "costo_promedio": 6.5,
      "activo": 1,
      "id": 7
    },
    {
      "nombre": "Pargo Rojo Entero",
      "categoria_id": 12,
      "unidad_id": 2,
      "costo_promedio": 5.2,
      "activo": 1,
      "id": 8
    },
    {
      "nombre": "Camarón Grande Pelado",
      "categoria_id": 12,
      "unidad_id": 2,
      "costo_promedio": 6.8,
      "activo": 1,
      "id": 9
    },
    {
      "nombre": "Filete de Curvina",
      "categoria_id": 12,
      "unidad_id": 2,
      "costo_promedio": 4.9,
      "activo": 1,
      "id": 10
    },
    {
      "nombre": "Almejas y Mejillones Mixtos",
      "categoria_id": 12,
      "unidad_id": 2,
      "costo_promedio": 4.1,
      "activo": 1,
      "id": 11
    },
    {
      "nombre": "Quesillo Especial para Pupusas",
      "categoria_id": 13,
      "unidad_id": 2,
      "costo_promedio": 2.75,
      "activo": 1,
      "id": 12
    },
    {
      "nombre": "Queso Duro Viejo Rallado",
      "categoria_id": 13,
      "unidad_id": 2,
      "costo_promedio": 3.9,
      "activo": 1,
      "id": 13
    },
    {
      "nombre": "Crema Pura Salvadoreña",
      "categoria_id": 13,
      "unidad_id": 6,
      "costo_promedio": 3.5,
      "activo": 1,
      "id": 14
    },
    {
      "nombre": "Cuajada Fresca",
      "categoria_id": 13,
      "unidad_id": 2,
      "costo_promedio": 2.6,
      "activo": 1,
      "id": 15
    },
    {
      "nombre": "Huevo Blanco Grade A",
      "categoria_id": 13,
      "unidad_id": 9,
      "costo_promedio": 4.2,
      "activo": 1,
      "id": 16
    },
    {
      "nombre": "Mantequilla Lavada",
      "categoria_id": 13,
      "unidad_id": 2,
      "costo_promedio": 3.8,
      "activo": 1,
      "id": 17
    },
    {
      "nombre": "Tomate de Cocina",
      "categoria_id": 14,
      "unidad_id": 2,
      "costo_promedio": 0.75,
      "activo": 1,
      "id": 18
    },
    {
      "nombre": "Cebolla Blanca",
      "categoria_id": 14,
      "unidad_id": 2,
      "costo_promedio": 0.85,
      "activo": 1,
      "id": 19
    },
    {
      "nombre": "Chile Verde Dulce",
      "categoria_id": 14,
      "unidad_id": 2,
      "costo_promedio": 0.9,
      "activo": 1,
      "id": 20
    },
    {
      "nombre": "Loroco Fresco",
      "categoria_id": 14,
      "unidad_id": 2,
      "costo_promedio": 3.5,
      "activo": 1,
      "id": 21
    },
    {
      "nombre": "Repollo Blanco",
      "categoria_id": 14,
      "unidad_id": 1,
      "costo_promedio": 1.25,
      "activo": 1,
      "id": 22
    },
    {
      "nombre": "Yuca Fresca",
      "categoria_id": 14,
      "unidad_id": 2,
      "costo_promedio": 0.65,
      "activo": 1,
      "id": 23
    },
    {
      "nombre": "Plátano Maduro",
      "categoria_id": 14,
      "unidad_id": 1,
      "costo_promedio": 0.25,
      "activo": 1,
      "id": 24
    },
    {
      "nombre": "Aguacate Hass",
      "categoria_id": 14,
      "unidad_id": 1,
      "costo_promedio": 0.75,
      "activo": 1,
      "id": 25
    },
    {
      "nombre": "Limón Pérsico",
      "categoria_id": 14,
      "unidad_id": 9,
      "costo_promedio": 1.8,
      "activo": 1,
      "id": 26
    },
    {
      "nombre": "Ayote Tierno",
      "categoria_id": 14,
      "unidad_id": 2,
      "costo_promedio": 0.8,
      "activo": 1,
      "id": 27
    },
    {
      "nombre": "Güisquil",
      "categoria_id": 14,
      "unidad_id": 1,
      "costo_promedio": 0.45,
      "activo": 1,
      "id": 28
    },
    {
      "nombre": "Harina de Maíz Nixtamalizado",
      "categoria_id": 15,
      "unidad_id": 2,
      "costo_promedio": 0.68,
      "activo": 1,
      "id": 29
    },
    {
      "nombre": "Harina de Arroz para Pupusas",
      "categoria_id": 15,
      "unidad_id": 2,
      "costo_promedio": 0.82,
      "activo": 1,
      "id": 30
    },
    {
      "nombre": "Frijol Rojo de Seda",
      "categoria_id": 15,
      "unidad_id": 2,
      "costo_promedio": 1.15,
      "activo": 1,
      "id": 31
    },
    {
      "nombre": "Arroz Blanco Pre-cocido",
      "categoria_id": 15,
      "unidad_id": 2,
      "costo_promedio": 0.72,
      "activo": 1,
      "id": 32
    },
    {
      "nombre": "Azúcar Morena Refinada",
      "categoria_id": 15,
      "unidad_id": 2,
      "costo_promedio": 0.6,
      "activo": 1,
      "id": 33
    },
    {
      "nombre": "Aceite Vegetal Comestible",
      "categoria_id": 16,
      "unidad_id": 6,
      "costo_promedio": 2.35,
      "activo": 1,
      "id": 34
    },
    {
      "nombre": "Sal Yodada Refinada",
      "categoria_id": 16,
      "unidad_id": 2,
      "costo_promedio": 0.3,
      "activo": 1,
      "id": 35
    },
    {
      "nombre": "Salsa Inglesa / Condimento Mix",
      "categoria_id": 16,
      "unidad_id": 6,
      "costo_promedio": 3.1,
      "activo": 1,
      "id": 36
    },
    {
      "nombre": "Vinagre Blanco Natural",
      "categoria_id": 16,
      "unidad_id": 6,
      "costo_promedio": 1.2,
      "activo": 1,
      "id": 37
    },
    {
      "nombre": "Café Molido de Altura",
      "categoria_id": 17,
      "unidad_id": 2,
      "costo_promedio": 4.9,
      "activo": 1,
      "id": 38
    },
    {
      "nombre": "Polvo de Horchata de Morro",
      "categoria_id": 17,
      "unidad_id": 2,
      "costo_promedio": 3.25,
      "activo": 1,
      "id": 39
    },
    {
      "nombre": "Pulpa de Tamarindo Natural",
      "categoria_id": 17,
      "unidad_id": 2,
      "costo_promedio": 2.4,
      "activo": 1,
      "id": 40
    },
    {
      "nombre": "Coca-Cola Lata 355ml",
      "categoria_id": 9,
      "unidad_id": 1,
      "costo_promedio": 0.45,
      "activo": 1,
      "id": 41
    },
    {
      "nombre": "Coca-Cola Zero Lata 355ml",
      "categoria_id": 9,
      "unidad_id": 1,
      "costo_promedio": 0.45,
      "activo": 1,
      "id": 42
    },
    {
      "nombre": "Kolashampan Vidrio 355ml",
      "categoria_id": 9,
      "unidad_id": 8,
      "costo_promedio": 0.42,
      "activo": 1,
      "id": 43
    },
    {
      "nombre": "Fanta Naranja Lata 355ml",
      "categoria_id": 9,
      "unidad_id": 1,
      "costo_promedio": 0.43,
      "activo": 1,
      "id": 44
    },
    {
      "nombre": "Agua Cristal Botella 500ml",
      "categoria_id": 9,
      "unidad_id": 8,
      "costo_promedio": 0.25,
      "activo": 1,
      "id": 45
    },
    {
      "nombre": "Cerveza Pilsener 355ml",
      "categoria_id": 9,
      "unidad_id": 8,
      "costo_promedio": 0.95,
      "activo": 1,
      "id": 46
    },
    {
      "nombre": "Cerveza Suprema 355ml",
      "categoria_id": 9,
      "unidad_id": 8,
      "costo_promedio": 1.15,
      "activo": 1,
      "id": 47
    },
    {
      "nombre": "Cerveza Golden 355ml",
      "categoria_id": 9,
      "unidad_id": 8,
      "costo_promedio": 0.95,
      "activo": 1,
      "id": 48
    },
    {
      "nombre": "Jugo Del Valle Naranja 413ml",
      "categoria_id": 9,
      "unidad_id": 8,
      "costo_promedio": 0.55,
      "activo": 1,
      "id": 49
    },
    {
      "nombre": "Té Frío Limón Lata 355ml",
      "categoria_id": 9,
      "unidad_id": 1,
      "costo_promedio": 0.52,
      "activo": 1,
      "id": 50
    }
  ],
  "productos": [
    {
      "nombre": "Pupusa Revuelta (Maíz)",
      "categoria_id": 1,
      "precio_venta": 1.1,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 1
    },
    {
      "nombre": "Pupusa de Queso con Loroco (Maíz)",
      "categoria_id": 1,
      "precio_venta": 1.25,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 2
    },
    {
      "nombre": "Pupusa de Frijol con Queso (Maíz)",
      "categoria_id": 1,
      "precio_venta": 1,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 3
    },
    {
      "nombre": "Pupusa de Chicharrón con Queso",
      "categoria_id": 1,
      "precio_venta": 1.15,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 4
    },
    {
      "nombre": "Pupusa de Ayote con Queso",
      "categoria_id": 1,
      "precio_venta": 1.15,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 5
    },
    {
      "nombre": "Pupusa de Pollo con Queso",
      "categoria_id": 1,
      "precio_venta": 1.35,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 6
    },
    {
      "nombre": "Pupusa de Camarón con Queso",
      "categoria_id": 1,
      "precio_venta": 2.25,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 7
    },
    {
      "nombre": "Pupusa Revuelta de Arroz",
      "categoria_id": 1,
      "precio_venta": 1.25,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 8
    },
    {
      "nombre": "Pupusa de Queso con Loroco (Arroz)",
      "categoria_id": 1,
      "precio_venta": 1.35,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 9
    },
    {
      "nombre": "Combo 3 Pupusas Típicas + Bebida",
      "categoria_id": 1,
      "precio_venta": 4.25,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 10
    },
    {
      "nombre": "Desayuno Típico Salvadoreño",
      "categoria_id": 2,
      "precio_venta": 5.95,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 11
    },
    {
      "nombre": "Desayuno Ranchero con Chorizo",
      "categoria_id": 2,
      "precio_venta": 6.5,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 12
    },
    {
      "nombre": "Desayuno Guanaco Especial",
      "categoria_id": 2,
      "precio_venta": 6.95,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 13
    },
    {
      "nombre": "Plátanos Fritos con Frijol y Crema",
      "categoria_id": 2,
      "precio_venta": 3.75,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 14
    },
    {
      "nombre": "Huevos Picados con Loroco y Queso",
      "categoria_id": 2,
      "precio_venta": 4.95,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 15
    },
    {
      "nombre": "Omelette de Quesillo y Vegetales",
      "categoria_id": 2,
      "precio_venta": 5.25,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 16
    },
    {
      "nombre": "Churrasco Típico Salvadoreño",
      "categoria_id": 3,
      "precio_venta": 12.95,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 17
    },
    {
      "nombre": "Puyazo a la Parrilla 10oz",
      "categoria_id": 3,
      "precio_venta": 14.5,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 18
    },
    {
      "nombre": "Pechuga de Pollo a la Plancha",
      "categoria_id": 3,
      "precio_venta": 8.75,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 19
    },
    {
      "nombre": "Lomo de Cerdo en Salsa Criolla",
      "categoria_id": 3,
      "precio_venta": 9.25,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 20
    },
    {
      "nombre": "Parrillada Mixta para Dos",
      "categoria_id": 3,
      "precio_venta": 22,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 21
    },
    {
      "nombre": "Choripán Artesanal con Chimol",
      "categoria_id": 3,
      "precio_venta": 5.5,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 22
    },
    {
      "nombre": "Pinchos de Res y Pollo",
      "categoria_id": 3,
      "precio_venta": 9.5,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 23
    },
    {
      "nombre": "Costilla de Res Asada",
      "categoria_id": 3,
      "precio_venta": 11.75,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 24
    },
    {
      "nombre": "Pescado Frito Entero del Puerto",
      "categoria_id": 4,
      "precio_venta": 13.5,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 25
    },
    {
      "nombre": "Camarones al Ajillo",
      "categoria_id": 4,
      "precio_venta": 14.25,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 26
    },
    {
      "nombre": "Filete de Curvina a la Plancha",
      "categoria_id": 4,
      "precio_venta": 11.95,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 27
    },
    {
      "nombre": "Ceviche de Camarón Clásico",
      "categoria_id": 4,
      "precio_venta": 9.75,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 28
    },
    {
      "nombre": "Coctel de Camarón y Almejas",
      "categoria_id": 4,
      "precio_venta": 10.5,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 29
    },
    {
      "nombre": "Mariscada en Crema Especial",
      "categoria_id": 4,
      "precio_venta": 15.95,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 30
    },
    {
      "nombre": "Sopa de Res Tradicional",
      "categoria_id": 5,
      "precio_venta": 7.95,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 31
    },
    {
      "nombre": "Sopa de Gallina India Asada",
      "categoria_id": 5,
      "precio_venta": 9.95,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 32
    },
    {
      "nombre": "Sopa Marinera del Puerto",
      "categoria_id": 5,
      "precio_venta": 13.95,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 33
    },
    {
      "nombre": "Sopa de Frijoles con Chicharrón",
      "categoria_id": 5,
      "precio_venta": 6.95,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 34
    },
    {
      "nombre": "Caldo de Pollo Casero",
      "categoria_id": 5,
      "precio_venta": 6.5,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 35
    },
    {
      "nombre": "Plato Ejecutivo de Pollo Encebollado",
      "categoria_id": 6,
      "precio_venta": 6.75,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 36
    },
    {
      "nombre": "Plato Ejecutivo de Carne Guisada",
      "categoria_id": 6,
      "precio_venta": 7.25,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 37
    },
    {
      "nombre": "Casamiento con Carne Asada",
      "categoria_id": 6,
      "precio_venta": 7.5,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 38
    },
    {
      "nombre": "Arroz con Camarones Salteados",
      "categoria_id": 6,
      "precio_venta": 10.25,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 39
    },
    {
      "nombre": "Bistec Encebollado con Arroz",
      "categoria_id": 6,
      "precio_venta": 8.5,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 40
    },
    {
      "nombre": "Yuca Frita con Chicharrón",
      "categoria_id": 7,
      "precio_venta": 4.75,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 41
    },
    {
      "nombre": "Yuca Sancochada con Chicharrón",
      "categoria_id": 7,
      "precio_venta": 4.5,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 42
    },
    {
      "nombre": "Nachos con Queso y Chorizo",
      "categoria_id": 7,
      "precio_venta": 6.25,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 43
    },
    {
      "nombre": "Guacamol Fresco con Chips",
      "categoria_id": 7,
      "precio_venta": 4.25,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 44
    },
    {
      "nombre": "Horchata de Morro Natural (Vaso)",
      "categoria_id": 8,
      "precio_venta": 2.25,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 45
    },
    {
      "nombre": "Fresco de Tamarindo Natural (Vaso)",
      "categoria_id": 8,
      "precio_venta": 2,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 46
    },
    {
      "nombre": "Limonada Natural con Hierbabuena",
      "categoria_id": 8,
      "precio_venta": 2.25,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 47
    },
    {
      "nombre": "Café Americano de Altura",
      "categoria_id": 8,
      "precio_venta": 1.95,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 48
    },
    {
      "nombre": "Café con Leche / Crema",
      "categoria_id": 8,
      "precio_venta": 2.5,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 49
    },
    {
      "nombre": "Empanada de Plátano con Leche (2u)",
      "categoria_id": 10,
      "precio_venta": 2.75,
      "tipo": "ELABORADO",
      "item_id": null,
      "activo": 1,
      "id": 50
    },
    {
      "nombre": "Coca-Cola Lata 355ml",
      "categoria_id": 9,
      "precio_venta": 1.5,
      "tipo": "REVENTA",
      "item_id": 41,
      "activo": 1,
      "id": 51
    },
    {
      "nombre": "Coca-Cola Zero Lata 355ml",
      "categoria_id": 9,
      "precio_venta": 1.5,
      "tipo": "REVENTA",
      "item_id": 42,
      "activo": 1,
      "id": 52
    },
    {
      "nombre": "Kolashampan Vidrio 355ml",
      "categoria_id": 9,
      "precio_venta": 1.35,
      "tipo": "REVENTA",
      "item_id": 43,
      "activo": 1,
      "id": 53
    },
    {
      "nombre": "Fanta Naranja Lata 355ml",
      "categoria_id": 9,
      "precio_venta": 1.5,
      "tipo": "REVENTA",
      "item_id": 44,
      "activo": 1,
      "id": 54
    },
    {
      "nombre": "Agua Cristal Botella 500ml",
      "categoria_id": 9,
      "precio_venta": 1,
      "tipo": "REVENTA",
      "item_id": 45,
      "activo": 1,
      "id": 55
    },
    {
      "nombre": "Cerveza Pilsener 355ml",
      "categoria_id": 9,
      "precio_venta": 2.5,
      "tipo": "REVENTA",
      "item_id": 46,
      "activo": 1,
      "id": 56
    },
    {
      "nombre": "Cerveza Suprema 355ml",
      "categoria_id": 9,
      "precio_venta": 3,
      "tipo": "REVENTA",
      "item_id": 47,
      "activo": 1,
      "id": 57
    },
    {
      "nombre": "Cerveza Golden 355ml",
      "categoria_id": 9,
      "precio_venta": 2.5,
      "tipo": "REVENTA",
      "item_id": 48,
      "activo": 1,
      "id": 58
    },
    {
      "nombre": "Jugo Del Valle Naranja 413ml",
      "categoria_id": 9,
      "precio_venta": 1.75,
      "tipo": "REVENTA",
      "item_id": 49,
      "activo": 1,
      "id": 59
    },
    {
      "nombre": "Té Frío Limón Lata 355ml",
      "categoria_id": 9,
      "precio_venta": 1.6,
      "tipo": "REVENTA",
      "item_id": 50,
      "activo": 1,
      "id": 60
    }
  ],
  "recetas": [
    {
      "producto_id": 1,
      "descripcion": "Receta estándar para preparación de Pupusa Revuelta (Maíz)",
      "id": 1
    },
    {
      "producto_id": 2,
      "descripcion": "Receta estándar para preparación de Pupusa de Queso con Loroco (Maíz)",
      "id": 2
    },
    {
      "producto_id": 3,
      "descripcion": "Receta estándar para preparación de Pupusa de Frijol con Queso (Maíz)",
      "id": 3
    },
    {
      "producto_id": 4,
      "descripcion": "Receta estándar para preparación de Pupusa de Chicharrón con Queso",
      "id": 4
    },
    {
      "producto_id": 5,
      "descripcion": "Receta estándar para preparación de Pupusa de Ayote con Queso",
      "id": 5
    },
    {
      "producto_id": 6,
      "descripcion": "Receta estándar para preparación de Pupusa de Pollo con Queso",
      "id": 6
    },
    {
      "producto_id": 7,
      "descripcion": "Receta estándar para preparación de Pupusa de Camarón con Queso",
      "id": 7
    },
    {
      "producto_id": 8,
      "descripcion": "Receta estándar para preparación de Pupusa Revuelta de Arroz",
      "id": 8
    },
    {
      "producto_id": 9,
      "descripcion": "Receta estándar para preparación de Pupusa de Queso con Loroco (Arroz)",
      "id": 9
    },
    {
      "producto_id": 10,
      "descripcion": "Receta estándar para preparación de Combo 3 Pupusas Típicas + Bebida",
      "id": 10
    },
    {
      "producto_id": 11,
      "descripcion": "Receta estándar para preparación de Desayuno Típico Salvadoreño",
      "id": 11
    },
    {
      "producto_id": 12,
      "descripcion": "Receta estándar para preparación de Desayuno Ranchero con Chorizo",
      "id": 12
    },
    {
      "producto_id": 13,
      "descripcion": "Receta estándar para preparación de Desayuno Guanaco Especial",
      "id": 13
    },
    {
      "producto_id": 14,
      "descripcion": "Receta estándar para preparación de Plátanos Fritos con Frijol y Crema",
      "id": 14
    },
    {
      "producto_id": 15,
      "descripcion": "Receta estándar para preparación de Huevos Picados con Loroco y Queso",
      "id": 15
    },
    {
      "producto_id": 16,
      "descripcion": "Receta estándar para preparación de Omelette de Quesillo y Vegetales",
      "id": 16
    },
    {
      "producto_id": 17,
      "descripcion": "Receta estándar para preparación de Churrasco Típico Salvadoreño",
      "id": 17
    },
    {
      "producto_id": 18,
      "descripcion": "Receta estándar para preparación de Puyazo a la Parrilla 10oz",
      "id": 18
    },
    {
      "producto_id": 19,
      "descripcion": "Receta estándar para preparación de Pechuga de Pollo a la Plancha",
      "id": 19
    },
    {
      "producto_id": 20,
      "descripcion": "Receta estándar para preparación de Lomo de Cerdo en Salsa Criolla",
      "id": 20
    },
    {
      "producto_id": 21,
      "descripcion": "Receta estándar para preparación de Parrillada Mixta para Dos",
      "id": 21
    },
    {
      "producto_id": 22,
      "descripcion": "Receta estándar para preparación de Choripán Artesanal con Chimol",
      "id": 22
    },
    {
      "producto_id": 23,
      "descripcion": "Receta estándar para preparación de Pinchos de Res y Pollo",
      "id": 23
    },
    {
      "producto_id": 24,
      "descripcion": "Receta estándar para preparación de Costilla de Res Asada",
      "id": 24
    },
    {
      "producto_id": 25,
      "descripcion": "Receta estándar para preparación de Pescado Frito Entero del Puerto",
      "id": 25
    },
    {
      "producto_id": 26,
      "descripcion": "Receta estándar para preparación de Camarones al Ajillo",
      "id": 26
    },
    {
      "producto_id": 27,
      "descripcion": "Receta estándar para preparación de Filete de Curvina a la Plancha",
      "id": 27
    },
    {
      "producto_id": 28,
      "descripcion": "Receta estándar para preparación de Ceviche de Camarón Clásico",
      "id": 28
    },
    {
      "producto_id": 29,
      "descripcion": "Receta estándar para preparación de Coctel de Camarón y Almejas",
      "id": 29
    },
    {
      "producto_id": 30,
      "descripcion": "Receta estándar para preparación de Mariscada en Crema Especial",
      "id": 30
    },
    {
      "producto_id": 31,
      "descripcion": "Receta estándar para preparación de Sopa de Res Tradicional",
      "id": 31
    },
    {
      "producto_id": 32,
      "descripcion": "Receta estándar para preparación de Sopa de Gallina India Asada",
      "id": 32
    },
    {
      "producto_id": 33,
      "descripcion": "Receta estándar para preparación de Sopa Marinera del Puerto",
      "id": 33
    },
    {
      "producto_id": 34,
      "descripcion": "Receta estándar para preparación de Sopa de Frijoles con Chicharrón",
      "id": 34
    },
    {
      "producto_id": 35,
      "descripcion": "Receta estándar para preparación de Caldo de Pollo Casero",
      "id": 35
    },
    {
      "producto_id": 36,
      "descripcion": "Receta estándar para preparación de Plato Ejecutivo de Pollo Encebollado",
      "id": 36
    },
    {
      "producto_id": 37,
      "descripcion": "Receta estándar para preparación de Plato Ejecutivo de Carne Guisada",
      "id": 37
    },
    {
      "producto_id": 38,
      "descripcion": "Receta estándar para preparación de Casamiento con Carne Asada",
      "id": 38
    },
    {
      "producto_id": 39,
      "descripcion": "Receta estándar para preparación de Arroz con Camarones Salteados",
      "id": 39
    },
    {
      "producto_id": 40,
      "descripcion": "Receta estándar para preparación de Bistec Encebollado con Arroz",
      "id": 40
    },
    {
      "producto_id": 41,
      "descripcion": "Receta estándar para preparación de Yuca Frita con Chicharrón",
      "id": 41
    },
    {
      "producto_id": 42,
      "descripcion": "Receta estándar para preparación de Yuca Sancochada con Chicharrón",
      "id": 42
    },
    {
      "producto_id": 43,
      "descripcion": "Receta estándar para preparación de Nachos con Queso y Chorizo",
      "id": 43
    },
    {
      "producto_id": 44,
      "descripcion": "Receta estándar para preparación de Guacamol Fresco con Chips",
      "id": 44
    },
    {
      "producto_id": 45,
      "descripcion": "Receta estándar para preparación de Horchata de Morro Natural (Vaso)",
      "id": 45
    },
    {
      "producto_id": 46,
      "descripcion": "Receta estándar para preparación de Fresco de Tamarindo Natural (Vaso)",
      "id": 46
    },
    {
      "producto_id": 47,
      "descripcion": "Receta estándar para preparación de Limonada Natural con Hierbabuena",
      "id": 47
    },
    {
      "producto_id": 48,
      "descripcion": "Receta estándar para preparación de Café Americano de Altura",
      "id": 48
    },
    {
      "producto_id": 49,
      "descripcion": "Receta estándar para preparación de Café con Leche / Crema",
      "id": 49
    },
    {
      "producto_id": 50,
      "descripcion": "Receta estándar para preparación de Empanada de Plátano con Leche (2u)",
      "id": 50
    }
  ],
  "receta_detalle": [
    {
      "receta_id": 1,
      "item_id": 29,
      "cantidad": 0.25,
      "id": 1
    },
    {
      "receta_id": 1,
      "item_id": 12,
      "cantidad": 0.15,
      "id": 2
    },
    {
      "receta_id": 1,
      "item_id": 22,
      "cantidad": 0.1,
      "id": 3
    },
    {
      "receta_id": 2,
      "item_id": 29,
      "cantidad": 0.25,
      "id": 4
    },
    {
      "receta_id": 2,
      "item_id": 12,
      "cantidad": 0.15,
      "id": 5
    },
    {
      "receta_id": 2,
      "item_id": 21,
      "cantidad": 0.1,
      "id": 6
    },
    {
      "receta_id": 3,
      "item_id": 29,
      "cantidad": 0.25,
      "id": 7
    },
    {
      "receta_id": 3,
      "item_id": 12,
      "cantidad": 0.15,
      "id": 8
    },
    {
      "receta_id": 3,
      "item_id": 22,
      "cantidad": 0.1,
      "id": 9
    },
    {
      "receta_id": 4,
      "item_id": 29,
      "cantidad": 0.25,
      "id": 10
    },
    {
      "receta_id": 4,
      "item_id": 3,
      "cantidad": 0.15,
      "id": 11
    },
    {
      "receta_id": 4,
      "item_id": 22,
      "cantidad": 0.1,
      "id": 12
    },
    {
      "receta_id": 5,
      "item_id": 29,
      "cantidad": 0.25,
      "id": 13
    },
    {
      "receta_id": 5,
      "item_id": 12,
      "cantidad": 0.15,
      "id": 14
    },
    {
      "receta_id": 5,
      "item_id": 22,
      "cantidad": 0.1,
      "id": 15
    },
    {
      "receta_id": 6,
      "item_id": 29,
      "cantidad": 0.25,
      "id": 16
    },
    {
      "receta_id": 6,
      "item_id": 12,
      "cantidad": 0.15,
      "id": 17
    },
    {
      "receta_id": 6,
      "item_id": 22,
      "cantidad": 0.1,
      "id": 18
    },
    {
      "receta_id": 7,
      "item_id": 29,
      "cantidad": 0.25,
      "id": 19
    },
    {
      "receta_id": 7,
      "item_id": 12,
      "cantidad": 0.15,
      "id": 20
    },
    {
      "receta_id": 7,
      "item_id": 9,
      "cantidad": 0.1,
      "id": 21
    },
    {
      "receta_id": 8,
      "item_id": 30,
      "cantidad": 0.25,
      "id": 22
    },
    {
      "receta_id": 8,
      "item_id": 12,
      "cantidad": 0.15,
      "id": 23
    },
    {
      "receta_id": 8,
      "item_id": 22,
      "cantidad": 0.1,
      "id": 24
    },
    {
      "receta_id": 9,
      "item_id": 30,
      "cantidad": 0.25,
      "id": 25
    },
    {
      "receta_id": 9,
      "item_id": 12,
      "cantidad": 0.15,
      "id": 26
    },
    {
      "receta_id": 9,
      "item_id": 22,
      "cantidad": 0.1,
      "id": 27
    },
    {
      "receta_id": 10,
      "item_id": 29,
      "cantidad": 0.25,
      "id": 28
    },
    {
      "receta_id": 10,
      "item_id": 12,
      "cantidad": 0.15,
      "id": 29
    },
    {
      "receta_id": 10,
      "item_id": 22,
      "cantidad": 0.1,
      "id": 30
    },
    {
      "receta_id": 11,
      "item_id": 16,
      "cantidad": 0.167,
      "id": 31
    },
    {
      "receta_id": 11,
      "item_id": 31,
      "cantidad": 0.2,
      "id": 32
    },
    {
      "receta_id": 11,
      "item_id": 14,
      "cantidad": 0.08,
      "id": 33
    },
    {
      "receta_id": 12,
      "item_id": 16,
      "cantidad": 0.167,
      "id": 34
    },
    {
      "receta_id": 12,
      "item_id": 5,
      "cantidad": 0.2,
      "id": 35
    },
    {
      "receta_id": 12,
      "item_id": 14,
      "cantidad": 0.08,
      "id": 36
    },
    {
      "receta_id": 13,
      "item_id": 16,
      "cantidad": 0.167,
      "id": 37
    },
    {
      "receta_id": 13,
      "item_id": 31,
      "cantidad": 0.2,
      "id": 38
    },
    {
      "receta_id": 13,
      "item_id": 14,
      "cantidad": 0.08,
      "id": 39
    },
    {
      "receta_id": 14,
      "item_id": 16,
      "cantidad": 0.167,
      "id": 40
    },
    {
      "receta_id": 14,
      "item_id": 31,
      "cantidad": 0.2,
      "id": 41
    },
    {
      "receta_id": 14,
      "item_id": 14,
      "cantidad": 0.08,
      "id": 42
    },
    {
      "receta_id": 15,
      "item_id": 16,
      "cantidad": 0.167,
      "id": 43
    },
    {
      "receta_id": 15,
      "item_id": 31,
      "cantidad": 0.2,
      "id": 44
    },
    {
      "receta_id": 15,
      "item_id": 14,
      "cantidad": 0.08,
      "id": 45
    },
    {
      "receta_id": 16,
      "item_id": 16,
      "cantidad": 0.167,
      "id": 46
    },
    {
      "receta_id": 16,
      "item_id": 31,
      "cantidad": 0.2,
      "id": 47
    },
    {
      "receta_id": 16,
      "item_id": 14,
      "cantidad": 0.08,
      "id": 48
    },
    {
      "receta_id": 17,
      "item_id": 1,
      "cantidad": 0.5,
      "id": 49
    },
    {
      "receta_id": 17,
      "item_id": 19,
      "cantidad": 0.1,
      "id": 50
    },
    {
      "receta_id": 17,
      "item_id": 34,
      "cantidad": 0.05,
      "id": 51
    },
    {
      "receta_id": 18,
      "item_id": 1,
      "cantidad": 0.5,
      "id": 52
    },
    {
      "receta_id": 18,
      "item_id": 19,
      "cantidad": 0.1,
      "id": 53
    },
    {
      "receta_id": 18,
      "item_id": 34,
      "cantidad": 0.05,
      "id": 54
    },
    {
      "receta_id": 19,
      "item_id": 1,
      "cantidad": 0.5,
      "id": 55
    },
    {
      "receta_id": 19,
      "item_id": 19,
      "cantidad": 0.1,
      "id": 56
    },
    {
      "receta_id": 19,
      "item_id": 34,
      "cantidad": 0.05,
      "id": 57
    },
    {
      "receta_id": 20,
      "item_id": 1,
      "cantidad": 0.5,
      "id": 58
    },
    {
      "receta_id": 20,
      "item_id": 19,
      "cantidad": 0.1,
      "id": 59
    },
    {
      "receta_id": 20,
      "item_id": 34,
      "cantidad": 0.05,
      "id": 60
    },
    {
      "receta_id": 21,
      "item_id": 1,
      "cantidad": 0.5,
      "id": 61
    },
    {
      "receta_id": 21,
      "item_id": 19,
      "cantidad": 0.1,
      "id": 62
    },
    {
      "receta_id": 21,
      "item_id": 34,
      "cantidad": 0.05,
      "id": 63
    },
    {
      "receta_id": 22,
      "item_id": 1,
      "cantidad": 0.5,
      "id": 64
    },
    {
      "receta_id": 22,
      "item_id": 19,
      "cantidad": 0.1,
      "id": 65
    },
    {
      "receta_id": 22,
      "item_id": 34,
      "cantidad": 0.05,
      "id": 66
    },
    {
      "receta_id": 23,
      "item_id": 1,
      "cantidad": 0.5,
      "id": 67
    },
    {
      "receta_id": 23,
      "item_id": 19,
      "cantidad": 0.1,
      "id": 68
    },
    {
      "receta_id": 23,
      "item_id": 34,
      "cantidad": 0.05,
      "id": 69
    },
    {
      "receta_id": 24,
      "item_id": 1,
      "cantidad": 0.5,
      "id": 70
    },
    {
      "receta_id": 24,
      "item_id": 19,
      "cantidad": 0.1,
      "id": 71
    },
    {
      "receta_id": 24,
      "item_id": 34,
      "cantidad": 0.05,
      "id": 72
    },
    {
      "receta_id": 25,
      "item_id": 8,
      "cantidad": 0.75,
      "id": 73
    },
    {
      "receta_id": 25,
      "item_id": 26,
      "cantidad": 0.15,
      "id": 74
    },
    {
      "receta_id": 25,
      "item_id": 18,
      "cantidad": 0.15,
      "id": 75
    },
    {
      "receta_id": 26,
      "item_id": 9,
      "cantidad": 0.75,
      "id": 76
    },
    {
      "receta_id": 26,
      "item_id": 26,
      "cantidad": 0.15,
      "id": 77
    },
    {
      "receta_id": 26,
      "item_id": 18,
      "cantidad": 0.15,
      "id": 78
    },
    {
      "receta_id": 27,
      "item_id": 8,
      "cantidad": 0.75,
      "id": 79
    },
    {
      "receta_id": 27,
      "item_id": 26,
      "cantidad": 0.15,
      "id": 80
    },
    {
      "receta_id": 27,
      "item_id": 18,
      "cantidad": 0.15,
      "id": 81
    },
    {
      "receta_id": 28,
      "item_id": 8,
      "cantidad": 0.75,
      "id": 82
    },
    {
      "receta_id": 28,
      "item_id": 26,
      "cantidad": 0.15,
      "id": 83
    },
    {
      "receta_id": 28,
      "item_id": 18,
      "cantidad": 0.15,
      "id": 84
    },
    {
      "receta_id": 29,
      "item_id": 8,
      "cantidad": 0.75,
      "id": 85
    },
    {
      "receta_id": 29,
      "item_id": 26,
      "cantidad": 0.15,
      "id": 86
    },
    {
      "receta_id": 29,
      "item_id": 18,
      "cantidad": 0.15,
      "id": 87
    },
    {
      "receta_id": 30,
      "item_id": 8,
      "cantidad": 0.75,
      "id": 88
    },
    {
      "receta_id": 30,
      "item_id": 26,
      "cantidad": 0.15,
      "id": 89
    },
    {
      "receta_id": 30,
      "item_id": 18,
      "cantidad": 0.15,
      "id": 90
    },
    {
      "receta_id": 31,
      "item_id": 6,
      "cantidad": 0.5,
      "id": 91
    },
    {
      "receta_id": 31,
      "item_id": 27,
      "cantidad": 0.2,
      "id": 92
    },
    {
      "receta_id": 31,
      "item_id": 28,
      "cantidad": 0.25,
      "id": 93
    },
    {
      "receta_id": 32,
      "item_id": 7,
      "cantidad": 0.5,
      "id": 94
    },
    {
      "receta_id": 32,
      "item_id": 27,
      "cantidad": 0.2,
      "id": 95
    },
    {
      "receta_id": 32,
      "item_id": 28,
      "cantidad": 0.25,
      "id": 96
    },
    {
      "receta_id": 33,
      "item_id": 6,
      "cantidad": 0.5,
      "id": 97
    },
    {
      "receta_id": 33,
      "item_id": 27,
      "cantidad": 0.2,
      "id": 98
    },
    {
      "receta_id": 33,
      "item_id": 28,
      "cantidad": 0.25,
      "id": 99
    },
    {
      "receta_id": 34,
      "item_id": 6,
      "cantidad": 0.5,
      "id": 100
    },
    {
      "receta_id": 34,
      "item_id": 27,
      "cantidad": 0.2,
      "id": 101
    },
    {
      "receta_id": 34,
      "item_id": 28,
      "cantidad": 0.25,
      "id": 102
    },
    {
      "receta_id": 35,
      "item_id": 6,
      "cantidad": 0.5,
      "id": 103
    },
    {
      "receta_id": 35,
      "item_id": 27,
      "cantidad": 0.2,
      "id": 104
    },
    {
      "receta_id": 35,
      "item_id": 28,
      "cantidad": 0.25,
      "id": 105
    },
    {
      "receta_id": 36,
      "item_id": 2,
      "cantidad": 0.45,
      "id": 106
    },
    {
      "receta_id": 36,
      "item_id": 32,
      "cantidad": 0.25,
      "id": 107
    },
    {
      "receta_id": 36,
      "item_id": 18,
      "cantidad": 0.15,
      "id": 108
    },
    {
      "receta_id": 37,
      "item_id": 2,
      "cantidad": 0.45,
      "id": 109
    },
    {
      "receta_id": 37,
      "item_id": 32,
      "cantidad": 0.25,
      "id": 110
    },
    {
      "receta_id": 37,
      "item_id": 18,
      "cantidad": 0.15,
      "id": 111
    },
    {
      "receta_id": 38,
      "item_id": 2,
      "cantidad": 0.45,
      "id": 112
    },
    {
      "receta_id": 38,
      "item_id": 32,
      "cantidad": 0.25,
      "id": 113
    },
    {
      "receta_id": 38,
      "item_id": 18,
      "cantidad": 0.15,
      "id": 114
    },
    {
      "receta_id": 39,
      "item_id": 2,
      "cantidad": 0.45,
      "id": 115
    },
    {
      "receta_id": 39,
      "item_id": 32,
      "cantidad": 0.25,
      "id": 116
    },
    {
      "receta_id": 39,
      "item_id": 18,
      "cantidad": 0.15,
      "id": 117
    },
    {
      "receta_id": 40,
      "item_id": 2,
      "cantidad": 0.45,
      "id": 118
    },
    {
      "receta_id": 40,
      "item_id": 32,
      "cantidad": 0.25,
      "id": 119
    },
    {
      "receta_id": 40,
      "item_id": 18,
      "cantidad": 0.15,
      "id": 120
    },
    {
      "receta_id": 41,
      "item_id": 23,
      "cantidad": 0.5,
      "id": 121
    },
    {
      "receta_id": 41,
      "item_id": 3,
      "cantidad": 0.2,
      "id": 122
    },
    {
      "receta_id": 41,
      "item_id": 18,
      "cantidad": 0.1,
      "id": 123
    },
    {
      "receta_id": 42,
      "item_id": 23,
      "cantidad": 0.5,
      "id": 124
    },
    {
      "receta_id": 42,
      "item_id": 3,
      "cantidad": 0.2,
      "id": 125
    },
    {
      "receta_id": 42,
      "item_id": 18,
      "cantidad": 0.1,
      "id": 126
    },
    {
      "receta_id": 43,
      "item_id": 23,
      "cantidad": 0.5,
      "id": 127
    },
    {
      "receta_id": 43,
      "item_id": 3,
      "cantidad": 0.2,
      "id": 128
    },
    {
      "receta_id": 43,
      "item_id": 18,
      "cantidad": 0.1,
      "id": 129
    },
    {
      "receta_id": 44,
      "item_id": 23,
      "cantidad": 0.5,
      "id": 130
    },
    {
      "receta_id": 44,
      "item_id": 3,
      "cantidad": 0.2,
      "id": 131
    },
    {
      "receta_id": 44,
      "item_id": 18,
      "cantidad": 0.1,
      "id": 132
    },
    {
      "receta_id": 45,
      "item_id": 38,
      "cantidad": 0.06,
      "id": 133
    },
    {
      "receta_id": 45,
      "item_id": 33,
      "cantidad": 0.05,
      "id": 134
    },
    {
      "receta_id": 45,
      "item_id": 39,
      "cantidad": 0.08,
      "id": 135
    },
    {
      "receta_id": 46,
      "item_id": 40,
      "cantidad": 0.06,
      "id": 136
    },
    {
      "receta_id": 46,
      "item_id": 33,
      "cantidad": 0.05,
      "id": 137
    },
    {
      "receta_id": 46,
      "item_id": 39,
      "cantidad": 0.08,
      "id": 138
    },
    {
      "receta_id": 47,
      "item_id": 26,
      "cantidad": 0.06,
      "id": 139
    },
    {
      "receta_id": 47,
      "item_id": 33,
      "cantidad": 0.05,
      "id": 140
    },
    {
      "receta_id": 47,
      "item_id": 39,
      "cantidad": 0.08,
      "id": 141
    },
    {
      "receta_id": 48,
      "item_id": 38,
      "cantidad": 0.06,
      "id": 142
    },
    {
      "receta_id": 48,
      "item_id": 33,
      "cantidad": 0.05,
      "id": 143
    },
    {
      "receta_id": 48,
      "item_id": 39,
      "cantidad": 0.08,
      "id": 144
    },
    {
      "receta_id": 49,
      "item_id": 38,
      "cantidad": 0.06,
      "id": 145
    },
    {
      "receta_id": 49,
      "item_id": 33,
      "cantidad": 0.05,
      "id": 146
    },
    {
      "receta_id": 49,
      "item_id": 39,
      "cantidad": 0.08,
      "id": 147
    },
    {
      "receta_id": 50,
      "item_id": 24,
      "cantidad": 1,
      "id": 148
    },
    {
      "receta_id": 50,
      "item_id": 14,
      "cantidad": 0.05,
      "id": 149
    },
    {
      "receta_id": 50,
      "item_id": 33,
      "cantidad": 0.08,
      "id": 150
    }
  ]
};

module.exports = {
  async up(queryInterface) { await insertarDatosDemo(queryInterface, datos); },
  async down(queryInterface) { await retirarDatosDemo(queryInterface, datos); }
};
