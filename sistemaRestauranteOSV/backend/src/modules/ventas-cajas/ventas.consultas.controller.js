'use strict';

const service = require('./ventas.consultas.service');
const { enteroPositivo, paginacion, textoOpcional, fechaOpcional, sucursalConsulta } = require('./consultas.validator');

const listarVentas = async (req, res, next) => {
  try {
    const fecha_desde = fechaOpcional(req.query.fecha_desde, 'fecha_desde');
    const fecha_hasta = fechaOpcional(req.query.fecha_hasta, 'fecha_hasta');
    if (fecha_desde && fecha_hasta && fecha_desde > fecha_hasta) {
      return res.status(400).json({ error: 'fecha_desde no puede ser posterior a fecha_hasta.' });
    }
    const estado = textoOpcional(req.query.estado, 'estado', 20)?.toUpperCase();
    if (estado && !['CONFIRMADA', 'ANULADA'].includes(estado)) {
      return res.status(400).json({ error: 'estado debe ser CONFIRMADA o ANULADA.' });
    }
    const resultado = await service.listarVentas({
      ...paginacion(req.query, 30),
      filtros: {
        fecha_desde, fecha_hasta, estado,
        sucursal_id: sucursalConsulta(req.usuario, req.query.sucursal_id),
        tipo_documento_id: req.query.tipo_documento_id === undefined ? undefined : enteroPositivo(req.query.tipo_documento_id, 'tipo_documento_id'),
        numero_documento: textoOpcional(req.query.numero_documento, 'numero_documento', 60)
      }
    });
    return res.status(200).json(resultado);
  } catch (error) { return next(error); }
};

const obtenerVenta = async (req, res, next) => {
  try {
    const id = enteroPositivo(req.params.id, 'id', 9223372036854775807n);
    const sucursalId = sucursalConsulta(req.usuario);
    const venta = await service.obtenerVentaPorId(id, sucursalId);
    if (!venta) return res.status(404).json({ error: 'No se encontro la venta solicitada en la sucursal autorizada.' });
    return res.status(200).json({ venta });
  } catch (error) { return next(error); }
};

module.exports = { listarVentas, obtenerVenta };
