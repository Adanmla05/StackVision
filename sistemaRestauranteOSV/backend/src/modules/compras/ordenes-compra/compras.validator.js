'use strict';

function hoyLocal() {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/El_Salvador' }).format(new Date());
}

function sumarDiasISO(fechaISO, dias) {
  const [anio, mes, dia] = fechaISO.split('-').map(Number);
  return new Date(Date.UTC(anio, mes - 1, dia + dias)).toISOString().slice(0, 10);
}

const validarCompra = (req, res, next) => {
  const {
    proveedor_id,
    sucursal_id,
    numero_factura,
    fecha,
    condicion,
    tipo,
    items
  } = req.body;

  if (!proveedor_id || !Number.isInteger(Number(proveedor_id))) {
    return res.status(400).json({ error: 'El proveedor_id es obligatorio y debe ser un número entero.' });
  }

  if (!sucursal_id || !Number.isInteger(Number(sucursal_id))) {
    return res.status(400).json({ error: 'El sucursal_id es obligatorio y debe ser un número entero.' });
  }

  if (!numero_factura || typeof numero_factura !== 'string' || numero_factura.trim() === '') {
    return res.status(400).json({ error: 'El número de factura es obligatorio.' });
  }

  if (numero_factura.trim().length > 60) {
    return res.status(400).json({ error: 'El número de factura no puede exceder 60 caracteres.' });
  }

  const fechaLimpia = typeof fecha === 'string' ? fecha.trim() : '';
  if (!fechaLimpia || !/^\d{4}-\d{2}-\d{2}$/.test(fechaLimpia)) {
    return res.status(400).json({ error: 'La fecha es obligatoria y debe tener formato YYYY-MM-DD.' });
  }

  const fechaObj = new Date(`${fechaLimpia}T00:00:00Z`);
  if (!Number.isFinite(fechaObj.getTime()) || fechaObj.toISOString().slice(0, 10) !== fechaLimpia) {
    return res.status(400).json({ error: 'La fecha de la factura no es válida.' });
  }

  const hoy = hoyLocal();
  const fechaMin = sumarDiasISO(hoy, -15);
  const fechaMax = sumarDiasISO(hoy, 15);
  if (fechaLimpia < fechaMin || fechaLimpia > fechaMax) {
    return res.status(400).json({
      error: `La fecha de la factura debe estar entre ${fechaMin} y ${fechaMax}.`
    });
  }

  const condicionNorm = String(condicion || '').toUpperCase().trim();
  if (!['CONTADO', 'CREDITO'].includes(condicionNorm)) {
    return res.status(400).json({ error: "La condición debe ser 'CONTADO' o 'CREDITO'." });
  }

  const tipoNorm = String(tipo || '').toUpperCase().trim();
  if (!['COSTO', 'GASTO'].includes(tipoNorm)) {
    return res.status(400).json({ error: "El tipo debe ser 'COSTO' o 'GASTO'." });
  }

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Debe incluir al menos un ítem en el detalle de la compra.' });
  }

  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    if (!item.item_id || !Number.isInteger(Number(item.item_id))) {
      return res.status(400).json({ error: `El item_id en la fila ${i + 1} es inválido.` });
    }
    const cantidad = Number(item.cantidad);
    if (Number.isNaN(cantidad) || cantidad <= 0) {
      return res.status(400).json({ error: `La cantidad en la fila ${i + 1} debe ser mayor a 0.` });
    }
    const costo = Number(item.costo_unitario);
    if (Number.isNaN(costo) || costo < 0) {
      return res.status(400).json({ error: `El costo_unitario en la fila ${i + 1} debe ser mayor o igual a 0.` });
    }
  }

  return next();
};

module.exports = { validarCompra };