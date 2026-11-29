'use strict';

const { Cliente } = require('../../models');
const { Op } = require('sequelize');

const listarClientes = async ({ busqueda, limite = 50, pagina = 1 } = {}) => {
  const where = {};

  if (busqueda) {
    const termino = String(busqueda).trim();
    if (termino) {
      where[Op.or] = [
        { nombre: { [Op.like]: `%${termino}%` } },
        { nit: { [Op.like]: `%${termino}%` } },
        { nrc: { [Op.like]: `%${termino}%` } }
      ];
    }
  }

  const resultado = await Cliente.findAndCountAll({
    where,
    attributes: ['id', 'nombre', 'nit', 'nrc', 'giro', 'direccion', 'telefono', 'correo'],
    order: [['nombre', 'ASC'], ['id', 'ASC']],
    limit: limite,
    offset: (pagina - 1) * limite
  });

  return {
    datos: resultado.rows,
    paginacion: {
      pagina,
      limite,
      total: resultado.count,
      total_paginas: Math.ceil(resultado.count / limite)
    }
  };
};

const crearCliente = async (datos) => Cliente.create(datos);

module.exports = { listarClientes, crearCliente };
