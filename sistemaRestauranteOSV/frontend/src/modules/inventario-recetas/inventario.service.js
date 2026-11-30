
const BASE_URL = import.meta.env?.VITE_API_URL ?? '/api';

export function crearServicioInventario(token) {

    async function solicitar(ruta, metodo = 'GET', datos) {

        if (!token) {
            throw new Error('No hay una sesión iniciada.');
        }

        const opciones = {
            method: metodo,
            headers: {
                Authorization: `Bearer ${token}`
            }
        };

        if (datos !== undefined) {
            opciones.headers['Content-Type'] = 'application/json';
            opciones.body = JSON.stringify(datos);
        }

        let respuesta;

        try {
            respuesta = await fetch(
                `${BASE_URL}/inventario${ruta}`,
                opciones
            );
        } catch {
            throw new Error('No se pudo conectar con el servidor.');
        }

        const resultado = await respuesta.json().catch(() => null);

        if (!respuesta.ok) {
            throw new Error(
                resultado?.error ||
                resultado?.mensaje ||
                `Error HTTP ${respuesta.status}`
            );
        }

        if (resultado === null) {
            throw new Error('El servidor no devolvió datos JSON válidos.');
        }

        return resultado;
    }

    // Catálogos: categorías, unidades y sucursales.

    function obtenerCatalogos() {
        return solicitar('/catalogos');
    }

    // Insumos.

    function obtenerInsumos() {
        return solicitar('/items');
    }

    function crearInsumo(datos) {
        return solicitar('/items', 'POST', datos);
    }

    // Productos.

    function obtenerProductos() {
        return solicitar('/productos');
    }

    function crearProducto(datos) {
        return solicitar('/productos', 'POST', datos);
    }

    // Recetas.

    function actualizarReceta(productoId, datos) {
        return solicitar(
            `/productos/${productoId}/receta`,
            'PUT',
            datos
        );
    }

    // Existencias y alertas.

    function obtenerInventario(sucursalId) {
        return solicitar(`/sucursales/${sucursalId}/stock`);
    }

    function obtenerAlertas(sucursalId) {
        return solicitar(`/sucursales/${sucursalId}/alertas`);
    }

    // Disponibilidad.

    function obtenerDisponibilidad(productoId, sucursalId) {
        return solicitar(
            `/productos/${productoId}/disponibilidad/${sucursalId}`
        );
    }

    // Kardex y movimientos.

    function obtenerMovimientos(sucursalId, itemId = '') {

        const filtro = itemId
            ? `?item_id=${encodeURIComponent(itemId)}`
            : '';

        return solicitar(
            `/sucursales/${sucursalId}/movimientos${filtro}`
        );
    }

    function registrarMovimiento(sucursalId, itemId, datos) {
        return solicitar(
            `/sucursales/${sucursalId}/items/${itemId}/movimientos`,
            'POST',
            datos
        );
    }

    function actualizarMinimo(sucursalId, itemId, stockMinimo) {
        return solicitar(
            `/sucursales/${sucursalId}/items/${itemId}/minimo`,
            'PATCH',
            { stock_minimo: stockMinimo }
        );
    }

    return {
        obtenerCatalogos,
        obtenerInsumos,
        crearInsumo,
        obtenerProductos,
        crearProducto,
        actualizarReceta,
        obtenerInventario,
        obtenerAlertas,
        obtenerDisponibilidad,
        obtenerMovimientos,
        registrarMovimiento,
        actualizarMinimo
    };
}
