'use strict';

// Comprueba identificadores enteros positivos y seguros para JavaScript.
const esEnteroPositivo = (valor) => {
  return (
    (typeof valor === 'number' || typeof valor === 'string') &&
    /^\d+$/.test(String(valor)) &&
    Number.isSafeInteger(Number(valor)) &&
    Number(valor) > 0
  );
};

// Valida decimales positivos sin aceptar notación científica ni infinitos.
const esDecimalPositivo = (valor, maxDecimales) => {
  if (typeof valor !== 'number' && typeof valor !== 'string') return false;
  const texto = String(valor);
  if (!/^\d+(\.\d+)?$/.test(texto)) return false;
  const decimales = texto.split('.')[1]?.length || 0;
  const numero = Number(texto);
  return Number.isFinite(numero) && numero > 0 && decimales <= maxDecimales;
};

// Rechaza propiedades que no forman parte del contrato público del POS.
const validarPropiedades = (objeto, permitidas, etiqueta, errores) => {
  for (const propiedad of Object.keys(objeto)) {
    if (!permitidas.includes(propiedad)) {
      errores.push(`${etiqueta}: la propiedad '${propiedad}' no está permitida.`);
    }
  }
};

const validarVenta = (req, res, next) => {
  const errores = [];
  const datos = req.body;

  if (!datos || typeof datos !== 'object' || Array.isArray(datos)) {
    return res.status(400).json({ error: 'Los datos de la venta deben enviarse como un objeto.' });
  }

  // El cliente solo envía turno, cliente, tipo de documento, cantidades y pagos.
  const formatoPOS = 'items' in datos || 'tipo_documento' in datos;
  const camposVenta = formatoPOS
    ? ['sucursal_id', 'turno_id', 'cliente_id', 'tipo_documento', 'items', 'pagos']
    : ['turno_id', 'cliente_id', 'tipo_documento_id', 'detalles', 'pagos'];
  validarPropiedades(datos, camposVenta, 'Venta', errores);
  const detalles = formatoPOS ? datos.items : datos.detalles;

  if (!esEnteroPositivo(datos.turno_id)) errores.push('turno_id debe ser un entero positivo.');
  if (datos.cliente_id !== undefined && datos.cliente_id !== null && !esEnteroPositivo(datos.cliente_id)) {
    errores.push('cliente_id debe ser un entero positivo o null.');
  }
  if (formatoPOS) {
    if (!esEnteroPositivo(datos.sucursal_id)) errores.push('sucursal_id debe ser un entero positivo.');
    if (!['FACTURA', 'CCF'].includes(datos.tipo_documento)) errores.push('tipo_documento debe ser FACTURA o CCF.');
  } else if (!esEnteroPositivo(datos.tipo_documento_id)) {
    errores.push('tipo_documento_id debe ser un entero positivo.');
  }

  if (!Array.isArray(detalles) || detalles.length === 0) {
    errores.push('La venta debe contener al menos un detalle.');
  } else {
    if (detalles.length > 100) errores.push('La venta no puede contener más de 100 detalles.');
    detalles.forEach((detalle, indice) => {
      const etiqueta = `Detalle ${indice + 1}`;
      if (!detalle || typeof detalle !== 'object' || Array.isArray(detalle)) {
        errores.push(`${etiqueta}: formato inválido.`);
        return;
      }
      validarPropiedades(detalle, ['producto_id', 'cantidad'], etiqueta, errores);
      if (!esEnteroPositivo(detalle.producto_id)) errores.push(`${etiqueta}: producto_id debe ser un entero positivo.`);
      if (!esDecimalPositivo(detalle.cantidad, 3)) errores.push(`${etiqueta}: cantidad debe ser positiva y tener máximo 3 decimales.`);
    });
  }

  if (!Array.isArray(datos.pagos) || datos.pagos.length === 0) {
    errores.push('La venta debe contener al menos un pago.');
  } else {
    if (datos.pagos.length > 20) errores.push('La venta no puede contener más de 20 pagos.');
    datos.pagos.forEach((pago, indice) => {
      const etiqueta = `Pago ${indice + 1}`;
      if (!pago || typeof pago !== 'object' || Array.isArray(pago)) {
        errores.push(`${etiqueta}: formato inválido.`);
        return;
      }
      validarPropiedades(pago, [formatoPOS ? 'metodo' : 'metodo_pago_id', 'monto', 'referencia'], etiqueta, errores);
      if (formatoPOS && !['EFECTIVO', 'TARJETA', 'BITCOIN', 'CHIVO'].includes(pago.metodo)) {
        errores.push(etiqueta + ': método de pago inválido.');
      }
      if (!formatoPOS && !esEnteroPositivo(pago.metodo_pago_id)) errores.push(`${etiqueta}: metodo_pago_id debe ser un entero positivo.`);
      if (!esDecimalPositivo(pago.monto, 2)) errores.push(`${etiqueta}: monto debe ser positivo y tener máximo 2 decimales.`);
      if (pago.referencia !== undefined && pago.referencia !== null &&
          (typeof pago.referencia !== 'string' || pago.referencia.length > 100)) {
        errores.push(`${etiqueta}: referencia debe ser texto de máximo 100 caracteres.`);
      }
    });
  }

  if (errores.length) {
    return res.status(400).json({ error: 'Los datos de la venta contienen errores.', errores });
  }
  return next();
};

module.exports = { validarVenta };
