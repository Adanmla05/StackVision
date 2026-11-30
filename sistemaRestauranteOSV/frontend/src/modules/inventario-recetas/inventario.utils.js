export function tieneStockBajo(item) {
    return Number(item.stock_actual) <= Number(item.stock_minimo);
}

export function obtenerAlertas(inventario) {
    return inventario.filter(item => tieneStockBajo(item));
}

export function calcularDisponibilidad(producto, inventario, sucursalId) {

    const ingredientes = producto.tipo === 'REVENTA'
        ? [{ item_id: producto.item_id, cantidad: 1 }]
        : producto.ingredientes || [];

    const detalles = ingredientes.map(ingrediente => {

        const existencia = inventario.find(item =>
            Number(item.item_id) === Number(ingrediente.item_id) &&
            Number(item.sucursal_id) === Number(sucursalId)
        );

        const disponible = Number(existencia?.stock_actual || 0);
        const requerido = Number(ingrediente.cantidad);

        const unidadesPosibles = requerido > 0
            ? Math.floor(
                Math.round(disponible * 1000) /
                Math.round(requerido * 1000)
            )
            : 0;

        return {
            item_id: ingrediente.item_id,
            requerido: requerido,
            disponible: disponible,
            unidades_posibles: unidadesPosibles
        };
    });

    return {
        producto_id: producto.id,
        sucursal_id: Number(sucursalId),
        unidades_posibles: detalles.length > 0
            ? Math.min(...detalles.map(i => i.unidades_posibles))
            : 0,
        ingredientes: detalles
    };
}