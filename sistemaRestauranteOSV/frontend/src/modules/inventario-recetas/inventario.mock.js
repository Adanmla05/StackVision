export const existenciasPrueba = [
    {
        sucursal_id: 1,
        item_id: 1,
        nombre: "Café de especialidad",
        unidad: "g",
        stock_actual: 2500,
        stock_minimo: 500
    },
    {
        sucursal_id: 1,
        item_id: 2,
        nombre: "Leche entera",
        unidad: "ml",
        stock_actual: 800,
        stock_minimo: 1000
    },
    {
        sucursal_id: 1,
        item_id: 3,
        nombre: "Vasos 16 oz",
        unidad: "und",
        stock_actual: 150,
        stock_minimo: 50
    },
    {
        sucursal_id: 1,
        item_id: 4,
        nombre: "Tapaderas",
        unidad: "und",
        stock_actual: 20,
        stock_minimo: 50
    }
];


export const sucursalesPrueba = [
    { id: 1, nombre: "Sucursal central" },
    { id: 2, nombre: "Sucursal secundaria" }
];

existenciasPrueba.push(
    {
        sucursal_id: 2,
        item_id: 1,
        nombre: "Café de especialidad",
        unidad: "g",
        stock_actual: 400,
        stock_minimo: 500
    },
    {
        sucursal_id: 2,
        item_id: 2,
        nombre: "Leche entera",
        unidad: "ml",
        stock_actual: 3000,
        stock_minimo: 1000
    }
);

export const categoriasPrueba = [
    { id: 1, nombre: 'Insumos', tipo: 'INSUMO' },
    { id: 2, nombre: 'Empaques', tipo: 'INSUMO' }
];

export const unidadesPrueba = [
    { id: 1, nombre: 'Gramos', abreviatura: 'g' },
    { id: 2, nombre: 'Mililitros', abreviatura: 'ml' },
    { id: 3, nombre: 'Unidades', abreviatura: 'und' }
];

export const insumosPrueba = [
    {
        id: 1,
        nombre: 'Café de especialidad',
        categoria_id: 1,
        unidad_id: 1,
        costo_promedio: 0.025,
        activo: true
    },
    {
        id: 2,
        nombre: 'Leche entera',
        categoria_id: 1,
        unidad_id: 2,
        costo_promedio: 0.002,
        activo: true
    },
    {
        id: 3,
        nombre: 'Vasos 16 oz',
        categoria_id: 2,
        unidad_id: 3,
        costo_promedio: 0.15,
        activo: true
    },
    {
        id: 4,
        nombre: 'Tapaderas',
        categoria_id: 2,
        unidad_id: 3,
        costo_promedio: 0.08,
        activo: true
    }
];

export const categoriasProductosPrueba = [
    { id: 3, nombre: 'Bebidas', tipo: 'PRODUCTO' },
    { id: 4, nombre: 'Productos empacados', tipo: 'PRODUCTO' }
];

insumosPrueba.push({
    id: 5,
    nombre: 'Agua embotellada',
    categoria_id: 1,
    unidad_id: 3,
    costo_promedio: 0.35,
    activo: true
});

export const productosPrueba = [
    {
        id: 1,
        nombre: 'Latte Grande',
        categoria_id: 3,
        precio_venta: 3.50,
        tipo: 'ELABORADO',
        item_id: null,
        activo: true,
        ingredientes: [
            { item_id: 1, cantidad: 18 },
            { item_id: 2, cantidad: 250 },
            { item_id: 3, cantidad: 1 },
            { item_id: 4, cantidad: 1 }
        ]
    },
    {
        id: 2,
        nombre: 'Agua embotellada',
        categoria_id: 4,
        precio_venta: 1.00,
        tipo: 'REVENTA',
        item_id: 5,
        activo: true,
        ingredientes: []
    }
];