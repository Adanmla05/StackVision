export function tieneStockBajo(item) {
    return item.stock_actual <= item.stock_minimo;
}

export function obtenerAlertas(inventario) {
    return inventario.filter(item => tieneStockBajo(item));
}