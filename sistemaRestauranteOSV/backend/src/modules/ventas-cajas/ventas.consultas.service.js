'use strict';

const { Op } = require('sequelize');
const {
  Venta,
  Cliente,
  TipoDocumento,
  Correlativo,
  VentaDetalle,
  VentaPago,
  Producto,
  MetodoPago,
  Usuario
} = require('../../models');

const construirFiltros = (filtros = {}) => {
  const where = {};

  if (filtros.sucursal_id) where.sucursal_id = Number(filtros.sucursal_id);
  if (filtros.tipo_documento_id) where.tipo_documento_id = Number(filtros.tipo_documento_id);
  if (filtros.estado) where.estado = String(filtros.estado).trim().toUpperCase();

  if (filtros.fecha_desde || filtros.fecha_hasta) {
    where.fecha = {};
    if (filtros.fecha_desde) where.fecha[Op.gte] = new Date(`${filtros.fecha_desde}T00:00:00.000Z`);
    if (filtros.fecha_hasta) where.fecha[Op.lte] = new Date(`${filtros.fecha_hasta}T23:59:59.000Z`);
  }

  if (filtros.numero_documento) {
    where.numero_documento = { [Op.like]: `%${String(filtros.numero_documento).trim()}%` };
  }

  return where;
};

const incluirResumen = [
  { model: Cliente, attributes: ['id', 'nombre', 'nit', 'nrc'], required: false },
  { model: TipoDocumento, attributes: ['id', 'nombre', 'codigo', 'aplica_iva'], required: true },
  { model: Usuario, attributes: ['id'], required: false }
];

const listarVentas = async ({ filtros = {}, limite = 30, pagina = 1 } = {}) => {
  const resultado = await Venta.findAndCountAll({
    where: construirFiltros(filtros),
    attributes: [
      'id', 'fecha', 'numero_documento', 'sucursal_id', 'turno_id',
      'cliente_id', 'tipo_documento_id', 'subtotal', 'iva', 'total',
      'estado', 'usuario_id'
    ],
    include: incluirResumen,
    order: [['fecha', 'DESC'], ['id', 'DESC']],
    limit: limite,
    offset: (pagina - 1) * limite,
    distinct: true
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

const obtenerVentaPorId = async (id, sucursalId) => Venta.findOne({
  where: { id, ...(sucursalId === undefined ? {} : { sucursal_id: sucursalId }) },
  attributes: [
    'id', 'fecha', 'numero_documento', 'sucursal_id', 'turno_id',
    'cliente_id', 'tipo_documento_id', 'correlativo_id', 'subtotal',
    'iva', 'total', 'estado', 'usuario_id'
  ],
  include: [
    { model: Cliente, attributes: ['id', 'nombre', 'nit', 'nrc', 'giro', 'direccion', 'telefono', 'correo'], required: false },
    { model: TipoDocumento, attributes: ['id', 'nombre', 'codigo', 'aplica_iva'], required: true },
    { model: Correlativo, attributes: ['id', 'serie'], required: true },
    {
      model: VentaDetalle,
      separate: true,
      order: [['id', 'ASC']],
      attributes: ['id', 'producto_id', 'cantidad', 'precio_unitario', 'subtotal'],
      include: [{ model: Producto, attributes: ['id', 'nombre', 'tipo'], required: true }]
    },
    {
      model: VentaPago,
      separate: true,
      order: [['id', 'ASC']],
      attributes: ['id', 'metodo_pago_id', 'monto', 'referencia'],
      include: [{ model: MetodoPago, attributes: ['id', 'nombre', 'requiere_referencia'], required: true }]
    },
    { model: Usuario, attributes: ['id'], required: false }
  ]
});

module.exports = { listarVentas, obtenerVentaPorId };
