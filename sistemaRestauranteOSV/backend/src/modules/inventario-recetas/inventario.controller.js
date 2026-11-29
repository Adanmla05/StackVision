'use strict';

const service = require('./inventario.service');

const handler = fn => async (req, res, next) => {
    try {
        const result = await fn(req);
        res.status(req.method === 'POST' ? 201 : 200).json(result);
    } catch (e) {
        if (e.estado) {
            return res.status(e.estado).json({
                error: e.message
            });
        }
        next(e);
    }
};

const listarCatalogos = handler(() => 
    service.listarCatalogos()
);

const listarItems = handler(() => 
    service.listarItems()
);

const crearItem = handler(req => 
    service.crearItem(req.body)
);

const listarProductos = handler(() => 
    service.listarProductos()
);

const guardarProducto = handler(req => 
    service.guardarProducto(req.body)
);

// NUEVO: Actualizar producto
const actualizarProducto = handler(req =>
    service.actualizarProducto(
        req.params.productoId,
        req.body
    )
);

// NUEVO: Consultar menú por sucursal
const menuSucursal = handler(req =>
    service.menuSucursal(req.params.sucursalId)
);

const reemplazarReceta = handler(req => 
    service.reemplazarReceta(
        req.params.productoId,
        req.body
    )
);

const consultarDisponibilidad = handler(req => 
    service.disponibilidad(
        req.params.productoId,
        req.params.sucursalId
    )
);

const listarInventario = handler(req => 
    service.listarInventario(req.params.sucursalId)
);

const listarAlertas = handler(req => 
    service.listarAlertas(req.params.sucursalId)
);

const listarMovimientos = handler(req => 
    service.movimientos(
        req.params.sucursalId,
        req.query.item_id
    )
);

const fijarMinimo = handler(req => 
    service.fijarMinimo(
        req.params.sucursalId,
        req.params.itemId,
        req.body.stock_minimo
    )
);

const ajustarInventario = handler(req => 
    service.ajustarInventario(
        req.params.sucursalId,
        req.params.itemId,
        req.body,
        req.usuario.id
    )
);

module.exports = {
    listarCatalogos,
    listarItems,
    crearItem,
    listarProductos,
    guardarProducto,
    actualizarProducto,
    menuSucursal,
    reemplazarReceta,
    consultarDisponibilidad,
    listarInventario,
    listarAlertas,
    listarMovimientos,
    fijarMinimo,
    ajustarInventario
};
