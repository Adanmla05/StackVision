'use strict';

const { MetodoPago, TipoDocumento } = require('../../models');

const listarMetodosPago = () => MetodoPago.findAll({
  attributes: ['id', 'nombre', 'requiere_referencia', 'activo'],
  where: { activo: true },
  order: [['id', 'ASC']]
});

const listarTiposDocumento = () => TipoDocumento.findAll({
  attributes: ['id', 'nombre', 'codigo', 'aplica_iva'],
  order: [['id', 'ASC']]
});

module.exports = { listarMetodosPago, listarTiposDocumento };
