
'use strict';

const router = require('express').Router();
const controller = require('./inventario.controller');

const {
    verifyToken,
    requireRol
} = require('../../middlewares/auth.middleware');

const gestionar = requireRol(
    'ADMIN',
    'GERENTE',
    'BODEGUERO'
);

const operarRecetas = requireRol(
    'ADMIN',
    'GERENTE',
    'BODEGUERO',
    'COCINERO'
);

router.use(verifyToken);

const mismaSucursal = (req, res, next) => {
    if (
        req.usuario.rol === 'ADMIN' ||
        Number(req.usuario.sucursal_id) ===
        Number(req.params.sucursalId)
    ) {
        return next();
    }

    return res.status(403).json({
        error: 'Sucursal no autorizada.'
    });
};

router.get('/catalogos', controller.listarCatalogos);

router.get('/items', controller.listarItems);

router.post(
    '/items',
    gestionar,
    controller.crearItem
);

router.get('/productos', controller.listarProductos);

router.post(
    '/productos',
    operarRecetas,
    controller.guardarProducto
);

router.put(
    '/productos/:productoId',
    gestionar,
    controller.actualizarProducto
);

router.put(
    '/productos/:productoId/receta',
    operarRecetas,
    controller.reemplazarReceta
);

router.get(
    '/productos/:productoId/disponibilidad/:sucursalId',
    mismaSucursal,
    controller.consultarDisponibilidad
);

router.get(
    '/sucursales/:sucursalId/menu',
    mismaSucursal,
    controller.menuSucursal
);

router.get(
    '/sucursales/:sucursalId/stock',
    mismaSucursal,
    controller.listarInventario
);

router.get(
    '/sucursales/:sucursalId/alertas',
    mismaSucursal,
    controller.listarAlertas
);

router.get(
    '/sucursales/:sucursalId/movimientos',
    mismaSucursal,
    controller.listarMovimientos
);

router.patch(
    '/sucursales/:sucursalId/items/:itemId/minimo',
    gestionar,
    mismaSucursal,
    controller.fijarMinimo
);

router.post(
    '/sucursales/:sucursalId/items/:itemId/movimientos',
    gestionar,
    mismaSucursal,
    controller.ajustarInventario
);

module.exports = router;
