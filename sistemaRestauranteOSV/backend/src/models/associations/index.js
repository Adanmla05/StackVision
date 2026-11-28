
'use strict';

module.exports = (models) => {

    require('./rrhh')(models);
    require('./inventario')(models);
    require('./compras')(models);
    require('./ventas')(models);

};
