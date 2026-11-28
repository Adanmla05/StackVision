'use strict';

/**
 * Seeder 03: Ítems de inventario, productos del menú, recetas y detalle de recetas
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
    const itemsInventario = [
          {
                "nombre": "Lomo de Res",
                "categoria_id": 11,
                "unidad_id": 2,
                "costo_promedio": 4.85,
                "activo": 1
          },
          {
                "nombre": "Pechuga de Pollo",
                "categoria_id": 11,
                "unidad_id": 2,
                "costo_promedio": 2.45,
                "activo": 1
          },
          {
                "nombre": "Chicharrón de Cerdo Prensado",
                "categoria_id": 11,
                "unidad_id": 2,
                "costo_promedio": 3.2,
                "activo": 1
          },
          {
                "nombre": "Posta de Cerdo",
                "categoria_id": 11,
                "unidad_id": 2,
                "costo_promedio": 2.9,
                "activo": 1
          },
          {
                "nombre": "Chorizo Copán Artesanal",
                "categoria_id": 11,
                "unidad_id": 2,
                "costo_promedio": 3.4,
                "activo": 1
          },
          {
                "nombre": "Costilla de Res para Sopa",
                "categoria_id": 11,
                "unidad_id": 2,
                "costo_promedio": 3.6,
                "activo": 1
          },
          {
                "nombre": "Gallina India Entera",
                "categoria_id": 11,
                "unidad_id": 1,
                "costo_promedio": 6.5,
                "activo": 1
          },
          {
                "nombre": "Pargo Rojo Entero",
                "categoria_id": 12,
                "unidad_id": 2,
                "costo_promedio": 5.2,
                "activo": 1
          },
          {
                "nombre": "Camarón Grande Pelado",
                "categoria_id": 12,
                "unidad_id": 2,
                "costo_promedio": 6.8,
                "activo": 1
          },
          {
                "nombre": "Filete de Curvina",
                "categoria_id": 12,
                "unidad_id": 2,
                "costo_promedio": 4.9,
                "activo": 1
          },
          {
                "nombre": "Almejas y Mejillones Mixtos",
                "categoria_id": 12,
                "unidad_id": 2,
                "costo_promedio": 4.1,
                "activo": 1
          },
          {
                "nombre": "Quesillo Especial para Pupusas",
                "categoria_id": 13,
                "unidad_id": 2,
                "costo_promedio": 2.75,
                "activo": 1
          },
          {
                "nombre": "Queso Duro Viejo Rallado",
                "categoria_id": 13,
                "unidad_id": 2,
                "costo_promedio": 3.9,
                "activo": 1
          },
          {
                "nombre": "Crema Pura Salvadoreña",
                "categoria_id": 13,
                "unidad_id": 6,
                "costo_promedio": 3.5,
                "activo": 1
          },
          {
                "nombre": "Cuajada Fresca",
                "categoria_id": 13,
                "unidad_id": 2,
                "costo_promedio": 2.6,
                "activo": 1
          },
          {
                "nombre": "Huevo Blanco Grade A",
                "categoria_id": 13,
                "unidad_id": 9,
                "costo_promedio": 4.2,
                "activo": 1
          },
          {
                "nombre": "Mantequilla Lavada",
                "categoria_id": 13,
                "unidad_id": 2,
                "costo_promedio": 3.8,
                "activo": 1
          },
          {
                "nombre": "Tomate de Cocina",
                "categoria_id": 14,
                "unidad_id": 2,
                "costo_promedio": 0.75,
                "activo": 1
          },
          {
                "nombre": "Cebolla Blanca",
                "categoria_id": 14,
                "unidad_id": 2,
                "costo_promedio": 0.85,
                "activo": 1
          },
          {
                "nombre": "Chile Verde Dulce",
                "categoria_id": 14,
                "unidad_id": 2,
                "costo_promedio": 0.9,
                "activo": 1
          },
          {
                "nombre": "Loroco Fresco",
                "categoria_id": 14,
                "unidad_id": 2,
                "costo_promedio": 3.5,
                "activo": 1
          },
          {
                "nombre": "Repollo Blanco",
                "categoria_id": 14,
                "unidad_id": 1,
                "costo_promedio": 1.25,
                "activo": 1
          },
          {
                "nombre": "Yuca Fresca",
                "categoria_id": 14,
                "unidad_id": 2,
                "costo_promedio": 0.65,
                "activo": 1
          },
          {
                "nombre": "Plátano Maduro",
                "categoria_id": 14,
                "unidad_id": 1,
                "costo_promedio": 0.25,
                "activo": 1
          },
          {
                "nombre": "Aguacate Hass",
                "categoria_id": 14,
                "unidad_id": 1,
                "costo_promedio": 0.75,
                "activo": 1
          },
          {
                "nombre": "Limón Pérsico",
                "categoria_id": 14,
                "unidad_id": 9,
                "costo_promedio": 1.8,
                "activo": 1
          },
          {
                "nombre": "Ayote Tierno",
                "categoria_id": 14,
                "unidad_id": 2,
                "costo_promedio": 0.8,
                "activo": 1
          },
          {
                "nombre": "Güisquil",
                "categoria_id": 14,
                "unidad_id": 1,
                "costo_promedio": 0.45,
                "activo": 1
          },
          {
                "nombre": "Harina de Maíz Nixtamalizado",
                "categoria_id": 15,
                "unidad_id": 2,
                "costo_promedio": 0.68,
                "activo": 1
          },
          {
                "nombre": "Harina de Arroz para Pupusas",
                "categoria_id": 15,
                "unidad_id": 2,
                "costo_promedio": 0.82,
                "activo": 1
          },
          {
                "nombre": "Frijol Rojo de Seda",
                "categoria_id": 15,
                "unidad_id": 2,
                "costo_promedio": 1.15,
                "activo": 1
          },
          {
                "nombre": "Arroz Blanco Pre-cocido",
                "categoria_id": 15,
                "unidad_id": 2,
                "costo_promedio": 0.72,
                "activo": 1
          },
          {
                "nombre": "Azúcar Morena Refinada",
                "categoria_id": 15,
                "unidad_id": 2,
                "costo_promedio": 0.6,
                "activo": 1
          },
          {
                "nombre": "Aceite Vegetal Comestible",
                "categoria_id": 16,
                "unidad_id": 6,
                "costo_promedio": 2.35,
                "activo": 1
          },
          {
                "nombre": "Sal Yodada Refinada",
                "categoria_id": 16,
                "unidad_id": 2,
                "costo_promedio": 0.3,
                "activo": 1
          },
          {
                "nombre": "Salsa Inglesa / Condimento Mix",
                "categoria_id": 16,
                "unidad_id": 6,
                "costo_promedio": 3.1,
                "activo": 1
          },
          {
                "nombre": "Vinagre Blanco Natural",
                "categoria_id": 16,
                "unidad_id": 6,
                "costo_promedio": 1.2,
                "activo": 1
          },
          {
                "nombre": "Café Molido de Altura",
                "categoria_id": 17,
                "unidad_id": 2,
                "costo_promedio": 4.9,
                "activo": 1
          },
          {
                "nombre": "Polvo de Horchata de Morro",
                "categoria_id": 17,
                "unidad_id": 2,
                "costo_promedio": 3.25,
                "activo": 1
          },
          {
                "nombre": "Pulpa de Tamarindo Natural",
                "categoria_id": 17,
                "unidad_id": 2,
                "costo_promedio": 2.4,
                "activo": 1
          },
          {
                "nombre": "Coca-Cola Lata 355ml",
                "categoria_id": 9,
                "unidad_id": 1,
                "costo_promedio": 0.45,
                "activo": 1
          },
          {
                "nombre": "Coca-Cola Zero Lata 355ml",
                "categoria_id": 9,
                "unidad_id": 1,
                "costo_promedio": 0.45,
                "activo": 1
          },
          {
                "nombre": "Kolashampan Vidrio 355ml",
                "categoria_id": 9,
                "unidad_id": 8,
                "costo_promedio": 0.42,
                "activo": 1
          },
          {
                "nombre": "Fanta Naranja Lata 355ml",
                "categoria_id": 9,
                "unidad_id": 1,
                "costo_promedio": 0.43,
                "activo": 1
          },
          {
                "nombre": "Agua Cristal Botella 500ml",
                "categoria_id": 9,
                "unidad_id": 8,
                "costo_promedio": 0.25,
                "activo": 1
          },
          {
                "nombre": "Cerveza Pilsener 355ml",
                "categoria_id": 9,
                "unidad_id": 8,
                "costo_promedio": 0.95,
                "activo": 1
          },
          {
                "nombre": "Cerveza Suprema 355ml",
                "categoria_id": 9,
                "unidad_id": 8,
                "costo_promedio": 1.15,
                "activo": 1
          },
          {
                "nombre": "Cerveza Golden 355ml",
                "categoria_id": 9,
                "unidad_id": 8,
                "costo_promedio": 0.95,
                "activo": 1
          },
          {
                "nombre": "Jugo Del Valle Naranja 413ml",
                "categoria_id": 9,
                "unidad_id": 8,
                "costo_promedio": 0.55,
                "activo": 1
          },
          {
                "nombre": "Té Frío Limón Lata 355ml",
                "categoria_id": 9,
                "unidad_id": 1,
                "costo_promedio": 0.52,
                "activo": 1
          }
    ];

    const productos = [
          {
                "nombre": "Pupusa Revuelta (Maíz)",
                "categoria_id": 1,
                "precio_venta": 1.1,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Pupusa de Queso con Loroco (Maíz)",
                "categoria_id": 1,
                "precio_venta": 1.25,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Pupusa de Frijol con Queso (Maíz)",
                "categoria_id": 1,
                "precio_venta": 1,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Pupusa de Chicharrón con Queso",
                "categoria_id": 1,
                "precio_venta": 1.15,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Pupusa de Ayote con Queso",
                "categoria_id": 1,
                "precio_venta": 1.15,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Pupusa de Pollo con Queso",
                "categoria_id": 1,
                "precio_venta": 1.35,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Pupusa de Camarón con Queso",
                "categoria_id": 1,
                "precio_venta": 2.25,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Pupusa Revuelta de Arroz",
                "categoria_id": 1,
                "precio_venta": 1.25,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Pupusa de Queso con Loroco (Arroz)",
                "categoria_id": 1,
                "precio_venta": 1.35,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Combo 3 Pupusas Típicas + Bebida",
                "categoria_id": 1,
                "precio_venta": 4.25,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Desayuno Típico Salvadoreño",
                "categoria_id": 2,
                "precio_venta": 5.95,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Desayuno Ranchero con Chorizo",
                "categoria_id": 2,
                "precio_venta": 6.5,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Desayuno Guanaco Especial",
                "categoria_id": 2,
                "precio_venta": 6.95,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Plátanos Fritos con Frijol y Crema",
                "categoria_id": 2,
                "precio_venta": 3.75,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Huevos Picados con Loroco y Queso",
                "categoria_id": 2,
                "precio_venta": 4.95,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Omelette de Quesillo y Vegetales",
                "categoria_id": 2,
                "precio_venta": 5.25,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Churrasco Típico Salvadoreño",
                "categoria_id": 3,
                "precio_venta": 12.95,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Puyazo a la Parrilla 10oz",
                "categoria_id": 3,
                "precio_venta": 14.5,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Pechuga de Pollo a la Plancha",
                "categoria_id": 3,
                "precio_venta": 8.75,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Lomo de Cerdo en Salsa Criolla",
                "categoria_id": 3,
                "precio_venta": 9.25,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Parrillada Mixta para Dos",
                "categoria_id": 3,
                "precio_venta": 22,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Choripán Artesanal con Chimol",
                "categoria_id": 3,
                "precio_venta": 5.5,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Pinchos de Res y Pollo",
                "categoria_id": 3,
                "precio_venta": 9.5,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Costilla de Res Asada",
                "categoria_id": 3,
                "precio_venta": 11.75,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Pescado Frito Entero del Puerto",
                "categoria_id": 4,
                "precio_venta": 13.5,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Camarones al Ajillo",
                "categoria_id": 4,
                "precio_venta": 14.25,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Filete de Curvina a la Plancha",
                "categoria_id": 4,
                "precio_venta": 11.95,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Ceviche de Camarón Clásico",
                "categoria_id": 4,
                "precio_venta": 9.75,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Coctel de Camarón y Almejas",
                "categoria_id": 4,
                "precio_venta": 10.5,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Mariscada en Crema Especial",
                "categoria_id": 4,
                "precio_venta": 15.95,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Sopa de Res Tradicional",
                "categoria_id": 5,
                "precio_venta": 7.95,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Sopa de Gallina India Asada",
                "categoria_id": 5,
                "precio_venta": 9.95,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Sopa Marinera del Puerto",
                "categoria_id": 5,
                "precio_venta": 13.95,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Sopa de Frijoles con Chicharrón",
                "categoria_id": 5,
                "precio_venta": 6.95,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Caldo de Pollo Casero",
                "categoria_id": 5,
                "precio_venta": 6.5,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Plato Ejecutivo de Pollo Encebollado",
                "categoria_id": 6,
                "precio_venta": 6.75,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Plato Ejecutivo de Carne Guisada",
                "categoria_id": 6,
                "precio_venta": 7.25,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Casamiento con Carne Asada",
                "categoria_id": 6,
                "precio_venta": 7.5,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Arroz con Camarones Salteados",
                "categoria_id": 6,
                "precio_venta": 10.25,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Bistec Encebollado con Arroz",
                "categoria_id": 6,
                "precio_venta": 8.5,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Yuca Frita con Chicharrón",
                "categoria_id": 7,
                "precio_venta": 4.75,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Yuca Sancochada con Chicharrón",
                "categoria_id": 7,
                "precio_venta": 4.5,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Nachos con Queso y Chorizo",
                "categoria_id": 7,
                "precio_venta": 6.25,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Guacamol Fresco con Chips",
                "categoria_id": 7,
                "precio_venta": 4.25,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Horchata de Morro Natural (Vaso)",
                "categoria_id": 8,
                "precio_venta": 2.25,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Fresco de Tamarindo Natural (Vaso)",
                "categoria_id": 8,
                "precio_venta": 2,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Limonada Natural con Hierbabuena",
                "categoria_id": 8,
                "precio_venta": 2.25,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Café Americano de Altura",
                "categoria_id": 8,
                "precio_venta": 1.95,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Café con Leche / Crema",
                "categoria_id": 8,
                "precio_venta": 2.5,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Empanada de Plátano con Leche (2u)",
                "categoria_id": 10,
                "precio_venta": 2.75,
                "tipo": "ELABORADO",
                "item_id": null,
                "activo": 1
          },
          {
                "nombre": "Coca-Cola Lata 355ml",
                "categoria_id": 9,
                "precio_venta": 1.5,
                "tipo": "REVENTA",
                "item_id": 41,
                "activo": 1
          },
          {
                "nombre": "Coca-Cola Zero Lata 355ml",
                "categoria_id": 9,
                "precio_venta": 1.5,
                "tipo": "REVENTA",
                "item_id": 42,
                "activo": 1
          },
          {
                "nombre": "Kolashampan Vidrio 355ml",
                "categoria_id": 9,
                "precio_venta": 1.35,
                "tipo": "REVENTA",
                "item_id": 43,
                "activo": 1
          },
          {
                "nombre": "Fanta Naranja Lata 355ml",
                "categoria_id": 9,
                "precio_venta": 1.5,
                "tipo": "REVENTA",
                "item_id": 44,
                "activo": 1
          },
          {
                "nombre": "Agua Cristal Botella 500ml",
                "categoria_id": 9,
                "precio_venta": 1,
                "tipo": "REVENTA",
                "item_id": 45,
                "activo": 1
          },
          {
                "nombre": "Cerveza Pilsener 355ml",
                "categoria_id": 9,
                "precio_venta": 2.5,
                "tipo": "REVENTA",
                "item_id": 46,
                "activo": 1
          },
          {
                "nombre": "Cerveza Suprema 355ml",
                "categoria_id": 9,
                "precio_venta": 3,
                "tipo": "REVENTA",
                "item_id": 47,
                "activo": 1
          },
          {
                "nombre": "Cerveza Golden 355ml",
                "categoria_id": 9,
                "precio_venta": 2.5,
                "tipo": "REVENTA",
                "item_id": 48,
                "activo": 1
          },
          {
                "nombre": "Jugo Del Valle Naranja 413ml",
                "categoria_id": 9,
                "precio_venta": 1.75,
                "tipo": "REVENTA",
                "item_id": 49,
                "activo": 1
          },
          {
                "nombre": "Té Frío Limón Lata 355ml",
                "categoria_id": 9,
                "precio_venta": 1.6,
                "tipo": "REVENTA",
                "item_id": 50,
                "activo": 1
          }
    ];

    const recetas = [
          {
                "producto_id": 1,
                "descripcion": "Receta estándar para preparación de Pupusa Revuelta (Maíz)"
          },
          {
                "producto_id": 2,
                "descripcion": "Receta estándar para preparación de Pupusa de Queso con Loroco (Maíz)"
          },
          {
                "producto_id": 3,
                "descripcion": "Receta estándar para preparación de Pupusa de Frijol con Queso (Maíz)"
          },
          {
                "producto_id": 4,
                "descripcion": "Receta estándar para preparación de Pupusa de Chicharrón con Queso"
          },
          {
                "producto_id": 5,
                "descripcion": "Receta estándar para preparación de Pupusa de Ayote con Queso"
          },
          {
                "producto_id": 6,
                "descripcion": "Receta estándar para preparación de Pupusa de Pollo con Queso"
          },
          {
                "producto_id": 7,
                "descripcion": "Receta estándar para preparación de Pupusa de Camarón con Queso"
          },
          {
                "producto_id": 8,
                "descripcion": "Receta estándar para preparación de Pupusa Revuelta de Arroz"
          },
          {
                "producto_id": 9,
                "descripcion": "Receta estándar para preparación de Pupusa de Queso con Loroco (Arroz)"
          },
          {
                "producto_id": 10,
                "descripcion": "Receta estándar para preparación de Combo 3 Pupusas Típicas + Bebida"
          },
          {
                "producto_id": 11,
                "descripcion": "Receta estándar para preparación de Desayuno Típico Salvadoreño"
          },
          {
                "producto_id": 12,
                "descripcion": "Receta estándar para preparación de Desayuno Ranchero con Chorizo"
          },
          {
                "producto_id": 13,
                "descripcion": "Receta estándar para preparación de Desayuno Guanaco Especial"
          },
          {
                "producto_id": 14,
                "descripcion": "Receta estándar para preparación de Plátanos Fritos con Frijol y Crema"
          },
          {
                "producto_id": 15,
                "descripcion": "Receta estándar para preparación de Huevos Picados con Loroco y Queso"
          },
          {
                "producto_id": 16,
                "descripcion": "Receta estándar para preparación de Omelette de Quesillo y Vegetales"
          },
          {
                "producto_id": 17,
                "descripcion": "Receta estándar para preparación de Churrasco Típico Salvadoreño"
          },
          {
                "producto_id": 18,
                "descripcion": "Receta estándar para preparación de Puyazo a la Parrilla 10oz"
          },
          {
                "producto_id": 19,
                "descripcion": "Receta estándar para preparación de Pechuga de Pollo a la Plancha"
          },
          {
                "producto_id": 20,
                "descripcion": "Receta estándar para preparación de Lomo de Cerdo en Salsa Criolla"
          },
          {
                "producto_id": 21,
                "descripcion": "Receta estándar para preparación de Parrillada Mixta para Dos"
          },
          {
                "producto_id": 22,
                "descripcion": "Receta estándar para preparación de Choripán Artesanal con Chimol"
          },
          {
                "producto_id": 23,
                "descripcion": "Receta estándar para preparación de Pinchos de Res y Pollo"
          },
          {
                "producto_id": 24,
                "descripcion": "Receta estándar para preparación de Costilla de Res Asada"
          },
          {
                "producto_id": 25,
                "descripcion": "Receta estándar para preparación de Pescado Frito Entero del Puerto"
          },
          {
                "producto_id": 26,
                "descripcion": "Receta estándar para preparación de Camarones al Ajillo"
          },
          {
                "producto_id": 27,
                "descripcion": "Receta estándar para preparación de Filete de Curvina a la Plancha"
          },
          {
                "producto_id": 28,
                "descripcion": "Receta estándar para preparación de Ceviche de Camarón Clásico"
          },
          {
                "producto_id": 29,
                "descripcion": "Receta estándar para preparación de Coctel de Camarón y Almejas"
          },
          {
                "producto_id": 30,
                "descripcion": "Receta estándar para preparación de Mariscada en Crema Especial"
          },
          {
                "producto_id": 31,
                "descripcion": "Receta estándar para preparación de Sopa de Res Tradicional"
          },
          {
                "producto_id": 32,
                "descripcion": "Receta estándar para preparación de Sopa de Gallina India Asada"
          },
          {
                "producto_id": 33,
                "descripcion": "Receta estándar para preparación de Sopa Marinera del Puerto"
          },
          {
                "producto_id": 34,
                "descripcion": "Receta estándar para preparación de Sopa de Frijoles con Chicharrón"
          },
          {
                "producto_id": 35,
                "descripcion": "Receta estándar para preparación de Caldo de Pollo Casero"
          },
          {
                "producto_id": 36,
                "descripcion": "Receta estándar para preparación de Plato Ejecutivo de Pollo Encebollado"
          },
          {
                "producto_id": 37,
                "descripcion": "Receta estándar para preparación de Plato Ejecutivo de Carne Guisada"
          },
          {
                "producto_id": 38,
                "descripcion": "Receta estándar para preparación de Casamiento con Carne Asada"
          },
          {
                "producto_id": 39,
                "descripcion": "Receta estándar para preparación de Arroz con Camarones Salteados"
          },
          {
                "producto_id": 40,
                "descripcion": "Receta estándar para preparación de Bistec Encebollado con Arroz"
          },
          {
                "producto_id": 41,
                "descripcion": "Receta estándar para preparación de Yuca Frita con Chicharrón"
          },
          {
                "producto_id": 42,
                "descripcion": "Receta estándar para preparación de Yuca Sancochada con Chicharrón"
          },
          {
                "producto_id": 43,
                "descripcion": "Receta estándar para preparación de Nachos con Queso y Chorizo"
          },
          {
                "producto_id": 44,
                "descripcion": "Receta estándar para preparación de Guacamol Fresco con Chips"
          },
          {
                "producto_id": 45,
                "descripcion": "Receta estándar para preparación de Horchata de Morro Natural (Vaso)"
          },
          {
                "producto_id": 46,
                "descripcion": "Receta estándar para preparación de Fresco de Tamarindo Natural (Vaso)"
          },
          {
                "producto_id": 47,
                "descripcion": "Receta estándar para preparación de Limonada Natural con Hierbabuena"
          },
          {
                "producto_id": 48,
                "descripcion": "Receta estándar para preparación de Café Americano de Altura"
          },
          {
                "producto_id": 49,
                "descripcion": "Receta estándar para preparación de Café con Leche / Crema"
          },
          {
                "producto_id": 50,
                "descripcion": "Receta estándar para preparación de Empanada de Plátano con Leche (2u)"
          }
    ];

    const recetaDetalle = [
          {
                "receta_id": 1,
                "item_id": 29,
                "cantidad": 0.25
          },
          {
                "receta_id": 1,
                "item_id": 12,
                "cantidad": 0.15
          },
          {
                "receta_id": 1,
                "item_id": 22,
                "cantidad": 0.1
          },
          {
                "receta_id": 2,
                "item_id": 29,
                "cantidad": 0.25
          },
          {
                "receta_id": 2,
                "item_id": 12,
                "cantidad": 0.15
          },
          {
                "receta_id": 2,
                "item_id": 21,
                "cantidad": 0.1
          },
          {
                "receta_id": 3,
                "item_id": 29,
                "cantidad": 0.25
          },
          {
                "receta_id": 3,
                "item_id": 12,
                "cantidad": 0.15
          },
          {
                "receta_id": 3,
                "item_id": 22,
                "cantidad": 0.1
          },
          {
                "receta_id": 4,
                "item_id": 29,
                "cantidad": 0.25
          },
          {
                "receta_id": 4,
                "item_id": 3,
                "cantidad": 0.15
          },
          {
                "receta_id": 4,
                "item_id": 22,
                "cantidad": 0.1
          },
          {
                "receta_id": 5,
                "item_id": 29,
                "cantidad": 0.25
          },
          {
                "receta_id": 5,
                "item_id": 12,
                "cantidad": 0.15
          },
          {
                "receta_id": 5,
                "item_id": 22,
                "cantidad": 0.1
          },
          {
                "receta_id": 6,
                "item_id": 29,
                "cantidad": 0.25
          },
          {
                "receta_id": 6,
                "item_id": 12,
                "cantidad": 0.15
          },
          {
                "receta_id": 6,
                "item_id": 22,
                "cantidad": 0.1
          },
          {
                "receta_id": 7,
                "item_id": 29,
                "cantidad": 0.25
          },
          {
                "receta_id": 7,
                "item_id": 12,
                "cantidad": 0.15
          },
          {
                "receta_id": 7,
                "item_id": 9,
                "cantidad": 0.1
          },
          {
                "receta_id": 8,
                "item_id": 30,
                "cantidad": 0.25
          },
          {
                "receta_id": 8,
                "item_id": 12,
                "cantidad": 0.15
          },
          {
                "receta_id": 8,
                "item_id": 22,
                "cantidad": 0.1
          },
          {
                "receta_id": 9,
                "item_id": 30,
                "cantidad": 0.25
          },
          {
                "receta_id": 9,
                "item_id": 12,
                "cantidad": 0.15
          },
          {
                "receta_id": 9,
                "item_id": 22,
                "cantidad": 0.1
          },
          {
                "receta_id": 10,
                "item_id": 29,
                "cantidad": 0.25
          },
          {
                "receta_id": 10,
                "item_id": 12,
                "cantidad": 0.15
          },
          {
                "receta_id": 10,
                "item_id": 22,
                "cantidad": 0.1
          },
          {
                "receta_id": 11,
                "item_id": 16,
                "cantidad": 0.167
          },
          {
                "receta_id": 11,
                "item_id": 31,
                "cantidad": 0.2
          },
          {
                "receta_id": 11,
                "item_id": 14,
                "cantidad": 0.08
          },
          {
                "receta_id": 12,
                "item_id": 16,
                "cantidad": 0.167
          },
          {
                "receta_id": 12,
                "item_id": 5,
                "cantidad": 0.2
          },
          {
                "receta_id": 12,
                "item_id": 14,
                "cantidad": 0.08
          },
          {
                "receta_id": 13,
                "item_id": 16,
                "cantidad": 0.167
          },
          {
                "receta_id": 13,
                "item_id": 31,
                "cantidad": 0.2
          },
          {
                "receta_id": 13,
                "item_id": 14,
                "cantidad": 0.08
          },
          {
                "receta_id": 14,
                "item_id": 16,
                "cantidad": 0.167
          },
          {
                "receta_id": 14,
                "item_id": 31,
                "cantidad": 0.2
          },
          {
                "receta_id": 14,
                "item_id": 14,
                "cantidad": 0.08
          },
          {
                "receta_id": 15,
                "item_id": 16,
                "cantidad": 0.167
          },
          {
                "receta_id": 15,
                "item_id": 31,
                "cantidad": 0.2
          },
          {
                "receta_id": 15,
                "item_id": 14,
                "cantidad": 0.08
          },
          {
                "receta_id": 16,
                "item_id": 16,
                "cantidad": 0.167
          },
          {
                "receta_id": 16,
                "item_id": 31,
                "cantidad": 0.2
          },
          {
                "receta_id": 16,
                "item_id": 14,
                "cantidad": 0.08
          },
          {
                "receta_id": 17,
                "item_id": 1,
                "cantidad": 0.5
          },
          {
                "receta_id": 17,
                "item_id": 19,
                "cantidad": 0.1
          },
          {
                "receta_id": 17,
                "item_id": 34,
                "cantidad": 0.05
          },
          {
                "receta_id": 18,
                "item_id": 1,
                "cantidad": 0.5
          },
          {
                "receta_id": 18,
                "item_id": 19,
                "cantidad": 0.1
          },
          {
                "receta_id": 18,
                "item_id": 34,
                "cantidad": 0.05
          },
          {
                "receta_id": 19,
                "item_id": 1,
                "cantidad": 0.5
          },
          {
                "receta_id": 19,
                "item_id": 19,
                "cantidad": 0.1
          },
          {
                "receta_id": 19,
                "item_id": 34,
                "cantidad": 0.05
          },
          {
                "receta_id": 20,
                "item_id": 1,
                "cantidad": 0.5
          },
          {
                "receta_id": 20,
                "item_id": 19,
                "cantidad": 0.1
          },
          {
                "receta_id": 20,
                "item_id": 34,
                "cantidad": 0.05
          },
          {
                "receta_id": 21,
                "item_id": 1,
                "cantidad": 0.5
          },
          {
                "receta_id": 21,
                "item_id": 19,
                "cantidad": 0.1
          },
          {
                "receta_id": 21,
                "item_id": 34,
                "cantidad": 0.05
          },
          {
                "receta_id": 22,
                "item_id": 1,
                "cantidad": 0.5
          },
          {
                "receta_id": 22,
                "item_id": 19,
                "cantidad": 0.1
          },
          {
                "receta_id": 22,
                "item_id": 34,
                "cantidad": 0.05
          },
          {
                "receta_id": 23,
                "item_id": 1,
                "cantidad": 0.5
          },
          {
                "receta_id": 23,
                "item_id": 19,
                "cantidad": 0.1
          },
          {
                "receta_id": 23,
                "item_id": 34,
                "cantidad": 0.05
          },
          {
                "receta_id": 24,
                "item_id": 1,
                "cantidad": 0.5
          },
          {
                "receta_id": 24,
                "item_id": 19,
                "cantidad": 0.1
          },
          {
                "receta_id": 24,
                "item_id": 34,
                "cantidad": 0.05
          },
          {
                "receta_id": 25,
                "item_id": 8,
                "cantidad": 0.75
          },
          {
                "receta_id": 25,
                "item_id": 26,
                "cantidad": 0.15
          },
          {
                "receta_id": 25,
                "item_id": 18,
                "cantidad": 0.15
          },
          {
                "receta_id": 26,
                "item_id": 9,
                "cantidad": 0.75
          },
          {
                "receta_id": 26,
                "item_id": 26,
                "cantidad": 0.15
          },
          {
                "receta_id": 26,
                "item_id": 18,
                "cantidad": 0.15
          },
          {
                "receta_id": 27,
                "item_id": 8,
                "cantidad": 0.75
          },
          {
                "receta_id": 27,
                "item_id": 26,
                "cantidad": 0.15
          },
          {
                "receta_id": 27,
                "item_id": 18,
                "cantidad": 0.15
          },
          {
                "receta_id": 28,
                "item_id": 8,
                "cantidad": 0.75
          },
          {
                "receta_id": 28,
                "item_id": 26,
                "cantidad": 0.15
          },
          {
                "receta_id": 28,
                "item_id": 18,
                "cantidad": 0.15
          },
          {
                "receta_id": 29,
                "item_id": 8,
                "cantidad": 0.75
          },
          {
                "receta_id": 29,
                "item_id": 26,
                "cantidad": 0.15
          },
          {
                "receta_id": 29,
                "item_id": 18,
                "cantidad": 0.15
          },
          {
                "receta_id": 30,
                "item_id": 8,
                "cantidad": 0.75
          },
          {
                "receta_id": 30,
                "item_id": 26,
                "cantidad": 0.15
          },
          {
                "receta_id": 30,
                "item_id": 18,
                "cantidad": 0.15
          },
          {
                "receta_id": 31,
                "item_id": 6,
                "cantidad": 0.5
          },
          {
                "receta_id": 31,
                "item_id": 27,
                "cantidad": 0.2
          },
          {
                "receta_id": 31,
                "item_id": 28,
                "cantidad": 0.25
          },
          {
                "receta_id": 32,
                "item_id": 7,
                "cantidad": 0.5
          },
          {
                "receta_id": 32,
                "item_id": 27,
                "cantidad": 0.2
          },
          {
                "receta_id": 32,
                "item_id": 28,
                "cantidad": 0.25
          },
          {
                "receta_id": 33,
                "item_id": 6,
                "cantidad": 0.5
          },
          {
                "receta_id": 33,
                "item_id": 27,
                "cantidad": 0.2
          },
          {
                "receta_id": 33,
                "item_id": 28,
                "cantidad": 0.25
          },
          {
                "receta_id": 34,
                "item_id": 6,
                "cantidad": 0.5
          },
          {
                "receta_id": 34,
                "item_id": 27,
                "cantidad": 0.2
          },
          {
                "receta_id": 34,
                "item_id": 28,
                "cantidad": 0.25
          },
          {
                "receta_id": 35,
                "item_id": 6,
                "cantidad": 0.5
          },
          {
                "receta_id": 35,
                "item_id": 27,
                "cantidad": 0.2
          },
          {
                "receta_id": 35,
                "item_id": 28,
                "cantidad": 0.25
          },
          {
                "receta_id": 36,
                "item_id": 2,
                "cantidad": 0.45
          },
          {
                "receta_id": 36,
                "item_id": 32,
                "cantidad": 0.25
          },
          {
                "receta_id": 36,
                "item_id": 18,
                "cantidad": 0.15
          },
          {
                "receta_id": 37,
                "item_id": 2,
                "cantidad": 0.45
          },
          {
                "receta_id": 37,
                "item_id": 32,
                "cantidad": 0.25
          },
          {
                "receta_id": 37,
                "item_id": 18,
                "cantidad": 0.15
          },
          {
                "receta_id": 38,
                "item_id": 2,
                "cantidad": 0.45
          },
          {
                "receta_id": 38,
                "item_id": 32,
                "cantidad": 0.25
          },
          {
                "receta_id": 38,
                "item_id": 18,
                "cantidad": 0.15
          },
          {
                "receta_id": 39,
                "item_id": 2,
                "cantidad": 0.45
          },
          {
                "receta_id": 39,
                "item_id": 32,
                "cantidad": 0.25
          },
          {
                "receta_id": 39,
                "item_id": 18,
                "cantidad": 0.15
          },
          {
                "receta_id": 40,
                "item_id": 2,
                "cantidad": 0.45
          },
          {
                "receta_id": 40,
                "item_id": 32,
                "cantidad": 0.25
          },
          {
                "receta_id": 40,
                "item_id": 18,
                "cantidad": 0.15
          },
          {
                "receta_id": 41,
                "item_id": 23,
                "cantidad": 0.5
          },
          {
                "receta_id": 41,
                "item_id": 3,
                "cantidad": 0.2
          },
          {
                "receta_id": 41,
                "item_id": 18,
                "cantidad": 0.1
          },
          {
                "receta_id": 42,
                "item_id": 23,
                "cantidad": 0.5
          },
          {
                "receta_id": 42,
                "item_id": 3,
                "cantidad": 0.2
          },
          {
                "receta_id": 42,
                "item_id": 18,
                "cantidad": 0.1
          },
          {
                "receta_id": 43,
                "item_id": 23,
                "cantidad": 0.5
          },
          {
                "receta_id": 43,
                "item_id": 3,
                "cantidad": 0.2
          },
          {
                "receta_id": 43,
                "item_id": 18,
                "cantidad": 0.1
          },
          {
                "receta_id": 44,
                "item_id": 23,
                "cantidad": 0.5
          },
          {
                "receta_id": 44,
                "item_id": 3,
                "cantidad": 0.2
          },
          {
                "receta_id": 44,
                "item_id": 18,
                "cantidad": 0.1
          },
          {
                "receta_id": 45,
                "item_id": 38,
                "cantidad": 0.06
          },
          {
                "receta_id": 45,
                "item_id": 33,
                "cantidad": 0.05
          },
          {
                "receta_id": 45,
                "item_id": 39,
                "cantidad": 0.08
          },
          {
                "receta_id": 46,
                "item_id": 40,
                "cantidad": 0.06
          },
          {
                "receta_id": 46,
                "item_id": 33,
                "cantidad": 0.05
          },
          {
                "receta_id": 46,
                "item_id": 39,
                "cantidad": 0.08
          },
          {
                "receta_id": 47,
                "item_id": 26,
                "cantidad": 0.06
          },
          {
                "receta_id": 47,
                "item_id": 33,
                "cantidad": 0.05
          },
          {
                "receta_id": 47,
                "item_id": 39,
                "cantidad": 0.08
          },
          {
                "receta_id": 48,
                "item_id": 38,
                "cantidad": 0.06
          },
          {
                "receta_id": 48,
                "item_id": 33,
                "cantidad": 0.05
          },
          {
                "receta_id": 48,
                "item_id": 39,
                "cantidad": 0.08
          },
          {
                "receta_id": 49,
                "item_id": 38,
                "cantidad": 0.06
          },
          {
                "receta_id": 49,
                "item_id": 33,
                "cantidad": 0.05
          },
          {
                "receta_id": 49,
                "item_id": 39,
                "cantidad": 0.08
          },
          {
                "receta_id": 50,
                "item_id": 24,
                "cantidad": 1
          },
          {
                "receta_id": 50,
                "item_id": 14,
                "cantidad": 0.05
          },
          {
                "receta_id": 50,
                "item_id": 33,
                "cantidad": 0.08
          }
    ];

    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.bulkInsert('items_inventario', itemsInventario, { transaction });
      await queryInterface.bulkInsert('productos', productos, { transaction });
      await queryInterface.bulkInsert('recetas', recetas, { transaction });
      await insertInChunks(queryInterface, 'receta_detalle', recetaDetalle, 100, transaction);
    });
  },

  async down(queryInterface) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.sequelize.query(`
        DELETE FROM [receta_detalle];
        DBCC CHECKIDENT ('[receta_detalle]', RESEED, 0);
      `, { transaction });

      await queryInterface.sequelize.query(`
        DELETE FROM [recetas];
        DBCC CHECKIDENT ('[recetas]', RESEED, 0);
      `, { transaction });

      await queryInterface.sequelize.query(`
        DELETE FROM [productos];
        DBCC CHECKIDENT ('[productos]', RESEED, 0);
      `, { transaction });

      await queryInterface.sequelize.query(`
        DELETE FROM [items_inventario];
        DBCC CHECKIDENT ('[items_inventario]', RESEED, 0);
      `, { transaction });
    });
  }
};
