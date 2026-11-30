'use strict';

const CAMPOS_PERMITIDOS = [
  'nombre', 'nit', 'nrc', 'giro', 'direccion', 'telefono', 'correo'
];

const validarCliente = (req, res, next) => {
  const datos = req.body;

  if (!datos || typeof datos !== 'object' || Array.isArray(datos)) {
    return res.status(400).json({ error: 'Los datos del cliente deben enviarse como un objeto.' });
  }

  const errores = [];
  for (const campo of Object.keys(datos)) {
    if (!CAMPOS_PERMITIDOS.includes(campo)) {
      errores.push(`La propiedad '${campo}' no está permitida.`);
    }
  }

  if (typeof datos.nombre !== 'string' || !datos.nombre.trim()) {
    errores.push('nombre es obligatorio y debe ser texto.');
  } else if (datos.nombre.trim().length > 150) {
    errores.push('nombre no puede superar 150 caracteres.');
  } else if (!/\p{L}/u.test(datos.nombre.trim()) || /\d/.test(datos.nombre.trim())) {
    errores.push('nombre debe contener solo texto y no puede incluir números.');
  }

  const limites = {
    nit: 20,
    nrc: 20,
    giro: 150,
    direccion: 250,
    telefono: 20,
    correo: 120
  };

  for (const [campo, maximo] of Object.entries(limites)) {
    const valor = datos[campo];
    if (valor !== undefined && valor !== null && typeof valor !== 'string') {
      errores.push(`${campo} debe ser texto o null.`);
    } else if (typeof valor === 'string' && valor.trim().length > maximo) {
      errores.push(`${campo} no puede superar ${maximo} caracteres.`);
    }
  }

  if (typeof datos.correo === 'string' && datos.correo.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.correo.trim())) {
    errores.push('correo no tiene un formato válido.');
  }

  if (errores.length) {
    return res.status(400).json({ error: 'Los datos del cliente contienen errores.', errores });
  }

  req.clienteValidado = {
    nombre: datos.nombre.trim(),
    nit: datos.nit?.trim() || null,
    nrc: datos.nrc?.trim() || null,
    giro: datos.giro?.trim() || null,
    direccion: datos.direccion?.trim() || null,
    telefono: datos.telefono?.trim() || null,
    correo: datos.correo?.trim() || null
  };

  return next();
};

module.exports = { validarCliente };
