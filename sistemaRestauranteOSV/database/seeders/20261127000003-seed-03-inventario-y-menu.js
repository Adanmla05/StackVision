'use strict';

/**
 * Seeder 03: Ítems de inventario, productos del menú (50 elaborados + 10 reventa),
 * recetas y detalle coherente de ingredientes por platillo.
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
      { nombre: 'Lomo de Res', categoria_id: 11, unidad_id: 2, costo_promedio: 4.85, activo: 1 },
      { nombre: 'Pechuga de Pollo', categoria_id: 11, unidad_id: 2, costo_promedio: 2.45, activo: 1 },
      { nombre: 'Chicharrón de Cerdo Prensado', categoria_id: 11, unidad_id: 2, costo_promedio: 3.2, activo: 1 },
      { nombre: 'Posta de Cerdo', categoria_id: 11, unidad_id: 2, costo_promedio: 2.9, activo: 1 },
      { nombre: 'Chorizo Copán Artesanal', categoria_id: 11, unidad_id: 2, costo_promedio: 3.4, activo: 1 },
      { nombre: 'Costilla de Res para Sopa', categoria_id: 11, unidad_id: 2, costo_promedio: 3.6, activo: 1 },
      { nombre: 'Gallina India Entera', categoria_id: 11, unidad_id: 1, costo_promedio: 6.5, activo: 1 },
      { nombre: 'Pargo Rojo Entero', categoria_id: 12, unidad_id: 2, costo_promedio: 5.2, activo: 1 },
      { nombre: 'Camarón Grande Pelado', categoria_id: 12, unidad_id: 2, costo_promedio: 6.8, activo: 1 },
      { nombre: 'Filete de Curvina', categoria_id: 12, unidad_id: 2, costo_promedio: 4.9, activo: 1 },
      { nombre: 'Almejas y Mejillones Mixtos', categoria_id: 12, unidad_id: 2, costo_promedio: 4.1, activo: 1 },
      { nombre: 'Quesillo Especial para Pupusas', categoria_id: 13, unidad_id: 2, costo_promedio: 2.75, activo: 1 },
      { nombre: 'Queso Duro Viejo Rallado', categoria_id: 13, unidad_id: 2, costo_promedio: 3.9, activo: 1 },
      { nombre: 'Crema Pura Salvadoreña', categoria_id: 13, unidad_id: 6, costo_promedio: 3.5, activo: 1 },
      { nombre: 'Cuajada Fresca', categoria_id: 13, unidad_id: 2, costo_promedio: 2.6, activo: 1 },
      { nombre: 'Huevo Blanco Grade A', categoria_id: 13, unidad_id: 9, costo_promedio: 4.2, activo: 1 },
      { nombre: 'Mantequilla Lavada', categoria_id: 13, unidad_id: 2, costo_promedio: 3.8, activo: 1 },
      { nombre: 'Tomate de Cocina', categoria_id: 14, unidad_id: 2, costo_promedio: 0.75, activo: 1 },
      { nombre: 'Cebolla Blanca', categoria_id: 14, unidad_id: 2, costo_promedio: 0.85, activo: 1 },
      { nombre: 'Chile Verde Dulce', categoria_id: 14, unidad_id: 2, costo_promedio: 0.9, activo: 1 },
      { nombre: 'Loroco Fresco', categoria_id: 14, unidad_id: 2, costo_promedio: 3.5, activo: 1 },
      { nombre: 'Repollo Blanco', categoria_id: 14, unidad_id: 1, costo_promedio: 1.25, activo: 1 },
      { nombre: 'Yuca Fresca', categoria_id: 14, unidad_id: 2, costo_promedio: 0.65, activo: 1 },
      { nombre: 'Plátano Maduro', categoria_id: 14, unidad_id: 1, costo_promedio: 0.25, activo: 1 },
      { nombre: 'Aguacate Hass', categoria_id: 14, unidad_id: 1, costo_promedio: 0.75, activo: 1 },
      { nombre: 'Limón Pérsico', categoria_id: 14, unidad_id: 9, costo_promedio: 1.8, activo: 1 },
      { nombre: 'Ayote Tierno', categoria_id: 14, unidad_id: 2, costo_promedio: 0.8, activo: 1 },
      { nombre: 'Güisquil', categoria_id: 14, unidad_id: 1, costo_promedio: 0.45, activo: 1 },
      { nombre: 'Harina de Maíz Nixtamalizado', categoria_id: 15, unidad_id: 2, costo_promedio: 0.68, activo: 1 },
      { nombre: 'Harina de Arroz para Pupusas', categoria_id: 15, unidad_id: 2, costo_promedio: 0.82, activo: 1 },
      { nombre: 'Frijol Rojo de Seda', categoria_id: 15, unidad_id: 2, costo_promedio: 1.15, activo: 1 },
      { nombre: 'Arroz Blanco Pre-cocido', categoria_id: 15, unidad_id: 2, costo_promedio: 0.72, activo: 1 },
      { nombre: 'Azúcar Morena Refinada', categoria_id: 15, unidad_id: 2, costo_promedio: 0.6, activo: 1 },
      { nombre: 'Aceite Vegetal Comestible', categoria_id: 16, unidad_id: 6, costo_promedio: 2.35, activo: 1 },
      { nombre: 'Sal Yodada Refinada', categoria_id: 16, unidad_id: 2, costo_promedio: 0.3, activo: 1 },
      { nombre: 'Salsa Inglesa / Condimento Mix', categoria_id: 16, unidad_id: 6, costo_promedio: 3.1, activo: 1 },
      { nombre: 'Vinagre Blanco Natural', categoria_id: 16, unidad_id: 6, costo_promedio: 1.2, activo: 1 },
      { nombre: 'Café Molido de Altura', categoria_id: 17, unidad_id: 2, costo_promedio: 4.9, activo: 1 },
      { nombre: 'Polvo de Horchata de Morro', categoria_id: 17, unidad_id: 2, costo_promedio: 3.25, activo: 1 },
      { nombre: 'Pulpa de Tamarindo Natural', categoria_id: 17, unidad_id: 2, costo_promedio: 2.4, activo: 1 },
      { nombre: 'Coca-Cola Lata 355ml', categoria_id: 9, unidad_id: 1, costo_promedio: 0.45, activo: 1 },
      { nombre: 'Coca-Cola Zero Lata 355ml', categoria_id: 9, unidad_id: 1, costo_promedio: 0.45, activo: 1 },
      { nombre: 'Kolashampan Vidrio 355ml', categoria_id: 9, unidad_id: 8, costo_promedio: 0.42, activo: 1 },
      { nombre: 'Fanta Naranja Lata 355ml', categoria_id: 9, unidad_id: 1, costo_promedio: 0.43, activo: 1 },
      { nombre: 'Agua Cristal Botella 500ml', categoria_id: 9, unidad_id: 8, costo_promedio: 0.25, activo: 1 },
      { nombre: 'Cerveza Pilsener 355ml', categoria_id: 9, unidad_id: 8, costo_promedio: 0.95, activo: 1 },
      { nombre: 'Cerveza Suprema 355ml', categoria_id: 9, unidad_id: 8, costo_promedio: 1.15, activo: 1 },
      { nombre: 'Cerveza Golden 355ml', categoria_id: 9, unidad_id: 8, costo_promedio: 0.95, activo: 1 },
      { nombre: 'Jugo Del Valle Naranja 413ml', categoria_id: 9, unidad_id: 8, costo_promedio: 0.55, activo: 1 },
      { nombre: 'Té Frío Limón Lata 355ml', categoria_id: 9, unidad_id: 1, costo_promedio: 0.52, activo: 1 }
    ];

    const productos = [
      // 50 PRODUCTOS ELABORADOS (IDs 1 al 50)
      { nombre: 'Pupusa Revuelta (Maíz)', categoria_id: 1, precio_venta: 1.1, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Pupusa de Queso con Loroco (Maíz)', categoria_id: 1, precio_venta: 1.25, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Pupusa de Frijol con Queso (Maíz)', categoria_id: 1, precio_venta: 1.0, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Pupusa de Chicharrón con Queso', categoria_id: 1, precio_venta: 1.15, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Pupusa de Ayote con Queso', categoria_id: 1, precio_venta: 1.15, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Pupusa de Pollo con Queso', categoria_id: 1, precio_venta: 1.35, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Pupusa de Camarón con Queso', categoria_id: 1, precio_venta: 2.25, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Pupusa Revuelta de Arroz', categoria_id: 1, precio_venta: 1.25, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Pupusa de Queso con Loroco (Arroz)', categoria_id: 1, precio_venta: 1.35, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Combo 3 Pupusas Típicas + Bebida', categoria_id: 1, precio_venta: 4.25, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Desayuno Típico Salvadoreño', categoria_id: 2, precio_venta: 5.95, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Desayuno Ranchero con Chorizo', categoria_id: 2, precio_venta: 6.5, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Desayuno Guanaco Especial', categoria_id: 2, precio_venta: 6.95, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Plátanos Fritos con Frijol y Crema', categoria_id: 2, precio_venta: 3.75, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Huevos Picados con Loroco y Queso', categoria_id: 2, precio_venta: 4.95, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Omelette de Quesillo y Vegetales', categoria_id: 2, precio_venta: 5.25, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Churrasco Típico Salvadoreño', categoria_id: 3, precio_venta: 12.95, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Puyazo a la Parrilla 10oz', categoria_id: 3, precio_venta: 14.5, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Pechuga de Pollo a la Plancha', categoria_id: 3, precio_venta: 8.75, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Lomo de Cerdo en Salsa Criolla', categoria_id: 3, precio_venta: 9.25, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Parrillada Mixta para Dos', categoria_id: 3, precio_venta: 22.0, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Choripán Artesanal con Chimol', categoria_id: 3, precio_venta: 5.5, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Pinchos de Res y Pollo', categoria_id: 3, precio_venta: 9.5, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Costilla de Res Asada', categoria_id: 3, precio_venta: 11.75, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Pescado Frito Entero del Puerto', categoria_id: 4, precio_venta: 13.5, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Camarones al Ajillo', categoria_id: 4, precio_venta: 14.25, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Filete de Curvina a la Plancha', categoria_id: 4, precio_venta: 11.95, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Ceviche de Camarón Clásico', categoria_id: 4, precio_venta: 9.75, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Coctel de Camarón y Almejas', categoria_id: 4, precio_venta: 10.5, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Mariscada en Crema Especial', categoria_id: 4, precio_venta: 15.95, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Sopa de Res Tradicional', categoria_id: 5, precio_venta: 7.95, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Sopa de Gallina India Asada', categoria_id: 5, precio_venta: 9.95, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Sopa Marinera del Puerto', categoria_id: 5, precio_venta: 13.95, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Sopa de Frijoles con Chicharrón', categoria_id: 5, precio_venta: 6.95, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Caldo de Pollo Casero', categoria_id: 5, precio_venta: 6.5, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Plato Ejecutivo de Pollo Encebollado', categoria_id: 6, precio_venta: 6.75, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Plato Ejecutivo de Carne Guisada', categoria_id: 6, precio_venta: 7.25, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Casamiento con Carne Asada', categoria_id: 6, precio_venta: 7.5, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Arroz con Camarones Salteados', categoria_id: 6, precio_venta: 10.25, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Bistec Encebollado con Arroz', categoria_id: 6, precio_venta: 8.5, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Yuca Frita con Chicharrón', categoria_id: 7, precio_venta: 4.75, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Yuca Sancochada con Chicharrón', categoria_id: 7, precio_venta: 4.5, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Nachos con Queso y Chorizo', categoria_id: 7, precio_venta: 6.25, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Guacamol Fresco con Chips', categoria_id: 7, precio_venta: 4.25, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Horchata de Morro Natural (Vaso)', categoria_id: 8, precio_venta: 2.25, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Fresco de Tamarindo Natural (Vaso)', categoria_id: 8, precio_venta: 2.0, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Limonada Natural con Hierbabuena', categoria_id: 8, precio_venta: 2.25, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Café Americano de Altura', categoria_id: 8, precio_venta: 1.95, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Café con Leche / Crema', categoria_id: 8, precio_venta: 2.5, tipo: 'ELABORADO', item_id: null, activo: 1 },
      { nombre: 'Empanada de Plátano con Leche (2u)', categoria_id: 10, precio_venta: 2.75, tipo: 'ELABORADO', item_id: null, activo: 1 },

      // 10 PRODUCTOS EMPACADOS / DE REVENTA (IDs 51 al 60)
      { nombre: 'Coca-Cola Lata 355ml', categoria_id: 9, precio_venta: 1.5, tipo: 'REVENTA', item_id: 41, activo: 1 },
      { nombre: 'Coca-Cola Zero Lata 355ml', categoria_id: 9, precio_venta: 1.5, tipo: 'REVENTA', item_id: 42, activo: 1 },
      { nombre: 'Kolashampan Vidrio 355ml', categoria_id: 9, precio_venta: 1.35, tipo: 'REVENTA', item_id: 43, activo: 1 },
      { nombre: 'Fanta Naranja Lata 355ml', categoria_id: 9, precio_venta: 1.5, tipo: 'REVENTA', item_id: 44, activo: 1 },
      { nombre: 'Agua Cristal Botella 500ml', categoria_id: 9, precio_venta: 1.0, tipo: 'REVENTA', item_id: 45, activo: 1 },
      { nombre: 'Cerveza Pilsener 355ml', categoria_id: 9, precio_venta: 2.5, tipo: 'REVENTA', item_id: 46, activo: 1 },
      { nombre: 'Cerveza Suprema 355ml', categoria_id: 9, precio_venta: 3.0, tipo: 'REVENTA', item_id: 47, activo: 1 },
      { nombre: 'Cerveza Golden 355ml', categoria_id: 9, precio_venta: 2.5, tipo: 'REVENTA', item_id: 48, activo: 1 },
      { nombre: 'Jugo Del Valle Naranja 413ml', categoria_id: 9, precio_venta: 1.75, tipo: 'REVENTA', item_id: 49, activo: 1 },
      { nombre: 'Té Frío Limón Lata 355ml', categoria_id: 9, precio_venta: 1.6, tipo: 'REVENTA', item_id: 50, activo: 1 }
    ];

    const recetas = productos
      .filter((p) => p.tipo === 'ELABORADO')
      .map((p, idx) => ({
        producto_id: idx + 1,
        descripcion: `Receta estándar para preparación de ${p.nombre}`
      }));

    const recetaDetalle = [
      // 1. Pupusa Revuelta (Maíz): Harina maíz, Chicharrón, Frijol, Quesillo, Repollo, Tomate
      { receta_id: 1, item_id: 29, cantidad: 0.25 },
      { receta_id: 1, item_id: 3, cantidad: 0.08 },
      { receta_id: 1, item_id: 31, cantidad: 0.06 },
      { receta_id: 1, item_id: 12, cantidad: 0.1 },
      { receta_id: 1, item_id: 22, cantidad: 0.05 },
      { receta_id: 1, item_id: 18, cantidad: 0.05 },

      // 2. Pupusa de Queso con Loroco (Maíz)
      { receta_id: 2, item_id: 29, cantidad: 0.25 },
      { receta_id: 2, item_id: 12, cantidad: 0.15 },
      { receta_id: 2, item_id: 21, cantidad: 0.06 },
      { receta_id: 2, item_id: 22, cantidad: 0.05 },
      { receta_id: 2, item_id: 18, cantidad: 0.05 },

      // 3. Pupusa de Frijol con Queso (Maíz)
      { receta_id: 3, item_id: 29, cantidad: 0.25 },
      { receta_id: 3, item_id: 31, cantidad: 0.1 },
      { receta_id: 3, item_id: 12, cantidad: 0.12 },
      { receta_id: 3, item_id: 22, cantidad: 0.05 },
      { receta_id: 3, item_id: 18, cantidad: 0.05 },

      // 4. Pupusa de Chicharrón con Queso
      { receta_id: 4, item_id: 29, cantidad: 0.25 },
      { receta_id: 4, item_id: 3, cantidad: 0.12 },
      { receta_id: 4, item_id: 12, cantidad: 0.12 },
      { receta_id: 4, item_id: 22, cantidad: 0.05 },
      { receta_id: 4, item_id: 18, cantidad: 0.05 },

      // 5. Pupusa de Ayote con Queso
      { receta_id: 5, item_id: 29, cantidad: 0.25 },
      { receta_id: 5, item_id: 27, cantidad: 0.12 },
      { receta_id: 5, item_id: 12, cantidad: 0.12 },
      { receta_id: 5, item_id: 22, cantidad: 0.05 },
      { receta_id: 5, item_id: 18, cantidad: 0.05 },

      // 6. Pupusa de Pollo con Queso
      { receta_id: 6, item_id: 29, cantidad: 0.25 },
      { receta_id: 6, item_id: 2, cantidad: 0.12 },
      { receta_id: 6, item_id: 12, cantidad: 0.12 },
      { receta_id: 6, item_id: 22, cantidad: 0.05 },
      { receta_id: 6, item_id: 18, cantidad: 0.05 },

      // 7. Pupusa de Camarón con Queso
      { receta_id: 7, item_id: 29, cantidad: 0.25 },
      { receta_id: 7, item_id: 9, cantidad: 0.12 },
      { receta_id: 7, item_id: 12, cantidad: 0.12 },
      { receta_id: 7, item_id: 22, cantidad: 0.05 },
      { receta_id: 7, item_id: 18, cantidad: 0.05 },

      // 8. Pupusa Revuelta de Arroz
      { receta_id: 8, item_id: 30, cantidad: 0.25 },
      { receta_id: 8, item_id: 3, cantidad: 0.08 },
      { receta_id: 8, item_id: 31, cantidad: 0.06 },
      { receta_id: 8, item_id: 12, cantidad: 0.1 },
      { receta_id: 8, item_id: 22, cantidad: 0.05 },
      { receta_id: 8, item_id: 18, cantidad: 0.05 },

      // 9. Pupusa de Queso con Loroco (Arroz)
      { receta_id: 9, item_id: 30, cantidad: 0.25 },
      { receta_id: 9, item_id: 12, cantidad: 0.15 },
      { receta_id: 9, item_id: 21, cantidad: 0.06 },
      { receta_id: 9, item_id: 22, cantidad: 0.05 },
      { receta_id: 9, item_id: 18, cantidad: 0.05 },

      // 10. Combo 3 Pupusas Típicas + Bebida (Horchata)
      { receta_id: 10, item_id: 29, cantidad: 0.75 },
      { receta_id: 10, item_id: 3, cantidad: 0.15 },
      { receta_id: 10, item_id: 31, cantidad: 0.15 },
      { receta_id: 10, item_id: 12, cantidad: 0.3 },
      { receta_id: 10, item_id: 22, cantidad: 0.15 },
      { receta_id: 10, item_id: 18, cantidad: 0.15 },
      { receta_id: 10, item_id: 39, cantidad: 0.08 },

      // 11. Desayuno Típico Salvadoreño (Huevo, Frijol, Plátano, Crema, Cuajada, Tortilla)
      { receta_id: 11, item_id: 16, cantidad: 0.167 },
      { receta_id: 11, item_id: 31, cantidad: 0.25 },
      { receta_id: 11, item_id: 24, cantidad: 0.5 },
      { receta_id: 11, item_id: 14, cantidad: 0.08 },
      { receta_id: 11, item_id: 15, cantidad: 0.15 },
      { receta_id: 11, item_id: 29, cantidad: 0.2 },

      // 12. Desayuno Ranchero con Chorizo
      { receta_id: 12, item_id: 16, cantidad: 0.167 },
      { receta_id: 12, item_id: 5, cantidad: 0.25 },
      { receta_id: 12, item_id: 31, cantidad: 0.2 },
      { receta_id: 12, item_id: 18, cantidad: 0.15 },
      { receta_id: 12, item_id: 19, cantidad: 0.08 },
      { receta_id: 12, item_id: 29, cantidad: 0.2 },

      // 13. Desayuno Guanaco Especial (Huevo, Frijol, Plátano, Aguacate, Queso Duro, Crema)
      { receta_id: 13, item_id: 16, cantidad: 0.167 },
      { receta_id: 13, item_id: 31, cantidad: 0.25 },
      { receta_id: 13, item_id: 24, cantidad: 0.5 },
      { receta_id: 13, item_id: 25, cantidad: 0.5 },
      { receta_id: 13, item_id: 13, cantidad: 0.1 },
      { receta_id: 13, item_id: 14, cantidad: 0.08 },

      // 14. Plátanos Fritos con Frijol y Crema
      { receta_id: 14, item_id: 24, cantidad: 1.0 },
      { receta_id: 14, item_id: 31, cantidad: 0.2 },
      { receta_id: 14, item_id: 14, cantidad: 0.1 },
      { receta_id: 14, item_id: 34, cantidad: 0.05 },

      // 15. Huevos Picados con Loroco y Queso
      { receta_id: 15, item_id: 16, cantidad: 0.25 },
      { receta_id: 15, item_id: 21, cantidad: 0.08 },
      { receta_id: 15, item_id: 12, cantidad: 0.12 },
      { receta_id: 15, item_id: 19, cantidad: 0.05 },
      { receta_id: 15, item_id: 29, cantidad: 0.2 },

      // 16. Omelette de Quesillo y Vegetales
      { receta_id: 16, item_id: 16, cantidad: 0.25 },
      { receta_id: 16, item_id: 12, cantidad: 0.15 },
      { receta_id: 16, item_id: 18, cantidad: 0.1 },
      { receta_id: 16, item_id: 19, cantidad: 0.08 },
      { receta_id: 16, item_id: 20, cantidad: 0.08 },
      { receta_id: 16, item_id: 17, cantidad: 0.03 },

      // 17. Churrasco Típico Salvadoreño
      { receta_id: 17, item_id: 1, cantidad: 0.55 },
      { receta_id: 17, item_id: 5, cantidad: 0.2 },
      { receta_id: 17, item_id: 31, cantidad: 0.2 },
      { receta_id: 17, item_id: 32, cantidad: 0.2 },
      { receta_id: 17, item_id: 25, cantidad: 0.5 },
      { receta_id: 17, item_id: 18, cantidad: 0.15 },

      // 18. Puyazo a la Parrilla 10oz
      { receta_id: 18, item_id: 1, cantidad: 0.625 },
      { receta_id: 18, item_id: 32, cantidad: 0.25 },
      { receta_id: 18, item_id: 18, cantidad: 0.15 },
      { receta_id: 18, item_id: 19, cantidad: 0.1 },
      { receta_id: 18, item_id: 36, cantidad: 0.03 },

      // 19. Pechuga de Pollo a la Plancha
      { receta_id: 19, item_id: 2, cantidad: 0.55 },
      { receta_id: 19, item_id: 32, cantidad: 0.25 },
      { receta_id: 19, item_id: 18, cantidad: 0.15 },
      { receta_id: 19, item_id: 19, cantidad: 0.08 },
      { receta_id: 19, item_id: 26, cantidad: 0.1 },

      // 20. Lomo de Cerdo en Salsa Criolla
      { receta_id: 20, item_id: 4, cantidad: 0.55 },
      { receta_id: 20, item_id: 18, cantidad: 0.2 },
      { receta_id: 20, item_id: 19, cantidad: 0.1 },
      { receta_id: 20, item_id: 20, cantidad: 0.1 },
      { receta_id: 20, item_id: 32, cantidad: 0.25 },

      // 21. Parrillada Mixta para Dos
      { receta_id: 21, item_id: 1, cantidad: 0.6 },
      { receta_id: 21, item_id: 2, cantidad: 0.5 },
      { receta_id: 21, item_id: 5, cantidad: 0.35 },
      { receta_id: 21, item_id: 31, cantidad: 0.3 },
      { receta_id: 21, item_id: 32, cantidad: 0.3 },
      { receta_id: 21, item_id: 25, cantidad: 1.0 },

      // 22. Choripán Artesanal con Chimol
      { receta_id: 22, item_id: 5, cantidad: 0.35 },
      { receta_id: 22, item_id: 18, cantidad: 0.15 },
      { receta_id: 22, item_id: 19, cantidad: 0.08 },
      { receta_id: 22, item_id: 26, cantidad: 0.08 },
      { receta_id: 22, item_id: 12, cantidad: 0.1 },

      // 23. Pinchos de Res y Pollo
      { receta_id: 23, item_id: 1, cantidad: 0.3 },
      { receta_id: 23, item_id: 2, cantidad: 0.3 },
      { receta_id: 23, item_id: 20, cantidad: 0.12 },
      { receta_id: 23, item_id: 19, cantidad: 0.12 },
      { receta_id: 23, item_id: 32, cantidad: 0.25 },

      // 24. Costilla de Res Asada
      { receta_id: 24, item_id: 6, cantidad: 0.65 },
      { receta_id: 24, item_id: 31, cantidad: 0.2 },
      { receta_id: 24, item_id: 32, cantidad: 0.2 },
      { receta_id: 24, item_id: 18, cantidad: 0.15 },
      { receta_id: 24, item_id: 36, cantidad: 0.04 },

      // 25. Pescado Frito Entero del Puerto
      { receta_id: 25, item_id: 8, cantidad: 1.0 },
      { receta_id: 25, item_id: 32, cantidad: 0.25 },
      { receta_id: 25, item_id: 26, cantidad: 0.15 },
      { receta_id: 25, item_id: 18, cantidad: 0.15 },
      { receta_id: 25, item_id: 34, cantidad: 0.08 },

      // 26. Camarones al Ajillo
      { receta_id: 26, item_id: 9, cantidad: 0.5 },
      { receta_id: 26, item_id: 17, cantidad: 0.08 },
      { receta_id: 26, item_id: 32, cantidad: 0.25 },
      { receta_id: 26, item_id: 26, cantidad: 0.1 },
      { receta_id: 26, item_id: 18, cantidad: 0.1 },

      // 27. Filete de Curvina a la Plancha
      { receta_id: 27, item_id: 10, cantidad: 0.55 },
      { receta_id: 27, item_id: 32, cantidad: 0.25 },
      { receta_id: 27, item_id: 26, cantidad: 0.12 },
      { receta_id: 27, item_id: 18, cantidad: 0.12 },
      { receta_id: 27, item_id: 17, cantidad: 0.04 },

      // 28. Ceviche de Camarón Clásico
      { receta_id: 28, item_id: 9, cantidad: 0.45 },
      { receta_id: 28, item_id: 26, cantidad: 0.25 },
      { receta_id: 28, item_id: 18, cantidad: 0.2 },
      { receta_id: 28, item_id: 19, cantidad: 0.15 },
      { receta_id: 28, item_id: 25, cantidad: 0.5 },

      // 29. Coctel de Camarón y Almejas
      { receta_id: 29, item_id: 9, cantidad: 0.3 },
      { receta_id: 29, item_id: 11, cantidad: 0.3 },
      { receta_id: 29, item_id: 18, cantidad: 0.25 },
      { receta_id: 29, item_id: 19, cantidad: 0.12 },
      { receta_id: 29, item_id: 26, cantidad: 0.15 },
      { receta_id: 29, item_id: 25, cantidad: 0.5 },

      // 30. Mariscada en Crema Especial
      { receta_id: 30, item_id: 9, cantidad: 0.25 },
      { receta_id: 30, item_id: 10, cantidad: 0.25 },
      { receta_id: 30, item_id: 11, cantidad: 0.25 },
      { receta_id: 30, item_id: 14, cantidad: 0.15 },
      { receta_id: 30, item_id: 32, cantidad: 0.25 },

      // 31. Sopa de Res Tradicional
      { receta_id: 31, item_id: 6, cantidad: 0.6 },
      { receta_id: 31, item_id: 23, cantidad: 0.25 },
      { receta_id: 31, item_id: 27, cantidad: 0.2 },
      { receta_id: 31, item_id: 28, cantidad: 0.25 },
      { receta_id: 31, item_id: 22, cantidad: 0.1 },
      { receta_id: 31, item_id: 32, cantidad: 0.15 },

      // 32. Sopa de Gallina India Asada
      { receta_id: 32, item_id: 7, cantidad: 0.35 },
      { receta_id: 32, item_id: 28, cantidad: 0.25 },
      { receta_id: 32, item_id: 27, cantidad: 0.2 },
      { receta_id: 32, item_id: 32, cantidad: 0.2 },
      { receta_id: 32, item_id: 18, cantidad: 0.15 },

      // 33. Sopa Marinera del Puerto
      { receta_id: 33, item_id: 8, cantidad: 0.35 },
      { receta_id: 33, item_id: 9, cantidad: 0.25 },
      { receta_id: 33, item_id: 11, cantidad: 0.25 },
      { receta_id: 33, item_id: 14, cantidad: 0.1 },
      { receta_id: 33, item_id: 18, cantidad: 0.15 },

      // 34. Sopa de Frijoles con Chicharrón
      { receta_id: 34, item_id: 31, cantidad: 0.35 },
      { receta_id: 34, item_id: 3, cantidad: 0.25 },
      { receta_id: 34, item_id: 16, cantidad: 0.083 },
      { receta_id: 34, item_id: 23, cantidad: 0.2 },
      { receta_id: 34, item_id: 14, cantidad: 0.06 },

      // 35. Caldo de Pollo Casero
      { receta_id: 35, item_id: 2, cantidad: 0.45 },
      { receta_id: 35, item_id: 28, cantidad: 0.25 },
      { receta_id: 35, item_id: 27, cantidad: 0.2 },
      { receta_id: 35, item_id: 32, cantidad: 0.2 },
      { receta_id: 35, item_id: 19, cantidad: 0.08 },

      // 36. Plato Ejecutivo de Pollo Encebollado
      { receta_id: 36, item_id: 2, cantidad: 0.45 },
      { receta_id: 36, item_id: 19, cantidad: 0.2 },
      { receta_id: 36, item_id: 32, cantidad: 0.25 },
      { receta_id: 36, item_id: 31, cantidad: 0.15 },
      { receta_id: 36, item_id: 18, cantidad: 0.1 },

      // 37. Plato Ejecutivo de Carne Guisada
      { receta_id: 37, item_id: 1, cantidad: 0.45 },
      { receta_id: 37, item_id: 18, cantidad: 0.2 },
      { receta_id: 37, item_id: 19, cantidad: 0.1 },
      { receta_id: 37, item_id: 20, cantidad: 0.1 },
      { receta_id: 37, item_id: 32, cantidad: 0.25 },

      // 38. Casamiento con Carne Asada
      { receta_id: 38, item_id: 1, cantidad: 0.45 },
      { receta_id: 38, item_id: 31, cantidad: 0.2 },
      { receta_id: 38, item_id: 32, cantidad: 0.2 },
      { receta_id: 38, item_id: 15, cantidad: 0.15 },
      { receta_id: 38, item_id: 25, cantidad: 0.5 },

      // 39. Arroz con Camarones Salteados
      { receta_id: 39, item_id: 9, cantidad: 0.4 },
      { receta_id: 39, item_id: 32, cantidad: 0.35 },
      { receta_id: 39, item_id: 20, cantidad: 0.1 },
      { receta_id: 39, item_id: 19, cantidad: 0.1 },
      { receta_id: 39, item_id: 18, cantidad: 0.1 },

      // 40. Bistec Encebollado con Arroz
      { receta_id: 40, item_id: 1, cantidad: 0.45 },
      { receta_id: 40, item_id: 19, cantidad: 0.25 },
      { receta_id: 40, item_id: 32, cantidad: 0.25 },
      { receta_id: 40, item_id: 36, cantidad: 0.03 },
      { receta_id: 40, item_id: 18, cantidad: 0.1 },

      // 41. Yuca Frita con Chicharrón
      { receta_id: 41, item_id: 23, cantidad: 0.6 },
      { receta_id: 41, item_id: 3, cantidad: 0.25 },
      { receta_id: 41, item_id: 22, cantidad: 0.1 },
      { receta_id: 41, item_id: 18, cantidad: 0.15 },
      { receta_id: 41, item_id: 34, cantidad: 0.06 },

      // 42. Yuca Sancochada con Chicharrón
      { receta_id: 42, item_id: 23, cantidad: 0.6 },
      { receta_id: 42, item_id: 3, cantidad: 0.25 },
      { receta_id: 42, item_id: 22, cantidad: 0.1 },
      { receta_id: 42, item_id: 18, cantidad: 0.15 },

      // 43. Nachos con Queso y Chorizo
      { receta_id: 43, item_id: 29, cantidad: 0.25 },
      { receta_id: 43, item_id: 12, cantidad: 0.2 },
      { receta_id: 43, item_id: 5, cantidad: 0.2 },
      { receta_id: 43, item_id: 31, cantidad: 0.15 },
      { receta_id: 43, item_id: 18, cantidad: 0.15 },
      { receta_id: 43, item_id: 25, cantidad: 0.5 },

      // 44. Guacamol Fresco con Chips
      { receta_id: 44, item_id: 25, cantidad: 1.5 },
      { receta_id: 44, item_id: 16, cantidad: 0.083 },
      { receta_id: 44, item_id: 19, cantidad: 0.08 },
      { receta_id: 44, item_id: 26, cantidad: 0.1 },
      { receta_id: 44, item_id: 29, cantidad: 0.2 },

      // 45. Horchata de Morro Natural (Vaso)
      { receta_id: 45, item_id: 39, cantidad: 0.1 },
      { receta_id: 45, item_id: 33, cantidad: 0.06 },

      // 46. Fresco de Tamarindo Natural (Vaso)
      { receta_id: 46, item_id: 40, cantidad: 0.12 },
      { receta_id: 46, item_id: 33, cantidad: 0.07 },

      // 47. Limonada Natural con Hierbabuena
      { receta_id: 47, item_id: 26, cantidad: 0.25 },
      { receta_id: 47, item_id: 33, cantidad: 0.06 },

      // 48. Café Americano de Altura
      { receta_id: 48, item_id: 38, cantidad: 0.05 },
      { receta_id: 48, item_id: 33, cantidad: 0.03 },

      // 49. Café con Leche / Crema
      { receta_id: 49, item_id: 38, cantidad: 0.05 },
      { receta_id: 49, item_id: 14, cantidad: 0.06 },
      { receta_id: 49, item_id: 33, cantidad: 0.03 },

      // 50. Empanada de Plátano con Leche (2u)
      { receta_id: 50, item_id: 24, cantidad: 1.0 },
      { receta_id: 50, item_id: 33, cantidad: 0.08 },
      { receta_id: 50, item_id: 34, cantidad: 0.05 }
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