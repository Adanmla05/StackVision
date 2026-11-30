// VALIDACIONES DE PROVEEDORES


export function validarProveedor(v) {

  const nombre = v.nombre.trim();

  if (!nombre || nombre.length > 150) {
    throw new Error(
      'Nombre obligatorio, máximo 150 caracteres.'
    );
  }

  const body = { nombre };

  for (const [k, max] of Object.entries({
    nit: 20,
    nrc: 20,
    telefono: 20,
    correo: 120,
    direccion: 250,
  })) {

    const valor = String(v[k] ?? '').trim();

    if (valor.length > max) {
      throw new Error(
        `${k}: máximo ${max} caracteres.`
      );
    }

    body[k] = valor || null;

  }

  if (
    body.correo &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.correo)
  ) {
    throw new Error('Correo electrónico inválido.');
  }

  const dias = Number(v.dias_credito);

  if (
    v.dias_credito === '' ||
    !Number.isInteger(dias) ||
    dias < 0 ||
    dias > 32767
  ) {
    throw new Error('Días de crédito inválidos.');
  }

  return {
    ...body,
    dias_credito: dias,
  };
}

// ==========================================
// VALIDACIONES DE COMPRAS
// ==========================================

// Identificadores positivos
const idPositivo = v =>
  /^[1-9]\d*$/.test(String(v)) &&
  Number.isSafeInteger(Number(v));

export function validarCompra(v) {

  // Datos obligatorios
  if (
    !idPositivo(v.proveedor_id) ||
    !idPositivo(v.sucursal_id) ||
    !v.numero_factura.trim() ||
    v.numero_factura.trim().length > 60
  ) {
    throw new Error(
      'Completa proveedor, sucursal y número de factura.'
    );
  }

  // Validacion de fecha
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(v.fecha) ||
    !Number.isFinite(Date.parse(v.fecha)) ||
    new Date(v.fecha)
      .toISOString()
      .slice(0, 10) !== v.fecha
  ) {
    throw new Error(
      'Fecha de factura inválida.'
    );
  }

  // Condicion de pago y clasificacion
  if (
    !['CONTADO', 'CREDITO'].includes(v.condicion) ||
    !['COSTO', 'GASTO'].includes(v.tipo)
  ) {
    throw new Error(
      'Condición o clasificación inválida.'
    );
  }

  // Al menos un insumo
  if (!v.items.length) {
    throw new Error(
      'Agrega al menos un insumo.'
    );
  }

  // Validacion de cada linea
  const items = v.items.map((i, j) => {

    const q = Number(i.cantidad);
    const p = Number(i.costo_unitario);

    if (
      !idPositivo(i.item_id) ||
      i.cantidad === '' ||
      i.costo_unitario === '' ||
      !Number.isFinite(q) ||
      q < 0.001 ||
      !Number.isFinite(p) ||
      p < 0
    ) {
      throw new Error(
        `Revisa insumo, cantidad y costo en la fila ${j + 1}.`
      );
    }

    return {
      item_id: Number(i.item_id),
      cantidad: q,
      costo_unitario: p,
    };

  });

  // Datos preparados para la API
  return {
    ...v,
    proveedor_id: Number(v.proveedor_id),
    sucursal_id: Number(v.sucursal_id),
    numero_factura: v.numero_factura.trim(),
    items,
  };

}
