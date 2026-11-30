import {
    consultarApi,
    idRuta,
} from './clienteCompras';

export const listarCompras = (
    filtros = {},
    signal
) =>
    consultarApi('/compras', {
        params: filtros,
        signal,
    });

export const obtenerCompra = (id, signal) =>
    consultarApi(`/compras/${idRuta(id)}`, {
        signal,
    });

export const listarCatalogosCompras = signal =>
    consultarApi('/compras/catalogos', {
        signal,
    });

export const crearCompra = body =>
    consultarApi('/compras', {
        method: 'POST',
        body,
    });

export const comprasService = {
    listar: listarCompras,
    obtener: obtenerCompra,
    catalogos: listarCatalogosCompras,
    crear: crearCompra,
};