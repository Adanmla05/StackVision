
'use strict';

module.exports = (models) => {

    require('./rrhh.associations')(models);
    require('./inventario.associations')(models);
    require('./compras.associations')(models);
    require('./ventas.associations')(models);
};
