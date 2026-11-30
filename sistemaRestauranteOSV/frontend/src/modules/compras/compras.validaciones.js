export function validarProveedor(v) {
  const nombre = v.nombre.trim();
  if (!nombre || nombre.length > 150) throw new Error('Nombre obligatorio, máximo 150 caracteres.');
  const body = { nombre };
  for (const [k, max] of Object.entries({ nit:20, nrc:20, telefono:20, correo:120, direccion:250 })) {
    const valor = String(v[k] ?? '').trim();
    if (valor.length > max) throw new Error(`${k}: máximo ${max} caracteres.`);
    body[k] = valor || null;
  }
  if (body.correo && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.correo)) throw new Error('Correo electrónico inválido.');
  const dias = Number(v.dias_credito);
  if (v.dias_credito === '' || !Number.isInteger(dias) || dias < 0 || dias > 32767) throw new Error('Días de crédito inválidos.');
  return { ...body, dias_credito: dias };
}
