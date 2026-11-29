export function tieneStockBajo(item) {
    return Number(item.stock_actual) <= Number(item.stock_minimo);
}

export function obtenerAlertas(inventario) {
    return inventario.filter(item => tieneStockBajo(item));
}