'use strict';

const validarProveedor = (req, res, next) => {
  const { nombre, nit, nrc, telefono, correo, direccion, dias_credito } = req.body;

  if (!nombre || typeof nombre !== 'string' || nombre.trim() === '') {
    return res.status(400).json({ error: 'El nombre del proveedor es obligatorio.' });
  }

  if (nombre.trim().length > 150) {
    return res.status(400).json({ error: 'El nombre no puede exceder 150 caracteres.' });
  }

  if (!/\p{L}/u.test(nombre.trim()) || /\d/.test(nombre.trim())) {
    return res.status(400).json({ error: 'El nombre del proveedor debe contener solo texto y no puede incluir números.' });
  }

  if (nit && String(nit).trim().length > 20) {
    return res.status(400).json({ error: 'El NIT no puede exceder 20 caracteres.' });
  }

  if (nrc && String(nrc).trim().length > 20) {
    return res.status(400).json({ error: 'El NRC no puede exceder 20 caracteres.' });
  }

  if (telefono && String(telefono).trim().length > 20) {
    return res.status(400).json({ error: 'El teléfono no puede exceder 20 caracteres.' });
  }

  if (correo && String(correo).trim().length > 120) {
    return res.status(400).json({ error: 'El correo no puede exceder 120 caracteres.' });
  }

  if (direccion && String(direccion).trim().length > 250) {
    return res.status(400).json({ error: 'La dirección no puede exceder 250 caracteres.' });
  }

  if (dias_credito !== undefined && dias_credito !== null) {
    const dias = Number(dias_credito);
    if (!Number.isInteger(dias) || dias < 0 || dias > 32767) {
      return res.status(400).json({ error: 'Los días de crédito deben ser un número entero mayor o igual a 0.' });
    }
  }

  return next();
};

module.exports = { validarProveedor };