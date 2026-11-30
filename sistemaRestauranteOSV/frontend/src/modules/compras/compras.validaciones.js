import { hoy, sumarDias } from './compras.utils';

export function validarProveedor(v) {
  const nombre = v.nombre.trim();
  if (!nombre || nombre.length > 150) throw new Error('Nombre obligatorio, máximo 150 caracteres.');
  if (!/\p{L}/u.test(nombre) || /\d/.test(nombre)) throw new Error('El nombre del proveedor debe contener solo texto y no puede incluir números.');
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

const idPositivo = v => /^[1-9]\d*$/.test(String(v)) && Number.isSafeInteger(Number(v));
export function validarCompra(v) {
  if (!idPositivo(v.proveedor_id) || !idPositivo(v.sucursal_id) || !v.numero_factura.trim() || v.numero_factura.trim().length>60) throw new Error('Completa proveedor, sucursal y número de factura.');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v.fecha) || !Number.isFinite(Date.parse(v.fecha)) || new Date(v.fecha).toISOString().slice(0,10)!==v.fecha) throw new Error('Fecha de factura inválida.');
  const fechaActual = hoy();
  const fechaMin = sumarDias(fechaActual, -15);
  const fechaMax = sumarDias(fechaActual, 15);
  if (v.fecha < fechaMin || v.fecha > fechaMax) throw new Error(`La fecha de la factura debe estar entre ${fechaMin} y ${fechaMax}.`);
  if (!['CONTADO','CREDITO'].includes(v.condicion) || !['COSTO','GASTO'].includes(v.tipo)) throw new Error('Condición o clasificación inválida.');
  if (!v.items.length) throw new Error('Agrega al menos un insumo.');
  const items=v.items.map((i,j)=>{
    const q=Number(i.cantidad), p=Number(i.costo_unitario);
    if(!idPositivo(i.item_id)||i.cantidad===''||i.costo_unitario===''||!Number.isFinite(q)||q<.001||!Number.isFinite(p)||p<0) throw new Error(`Revisa insumo, cantidad y costo en la fila ${j+1}.`);
    return {item_id:Number(i.item_id),cantidad:q,costo_unitario:p};
  });
  return {...v,proveedor_id:Number(v.proveedor_id),sucursal_id:Number(v.sucursal_id),numero_factura:v.numero_factura.trim(),items};
}

// Los pagos conservan el monto decimal en texto como pide el backend.
export function validarPago(v,saldo,metodo) {
  const centavos = x => {const texto=String(x);if(!/^\d{1,10}(\.\d{1,2})?$/.test(texto))throw new Error('Monto inválido.');const [a,b='']=texto.split('.');return BigInt(a)*100n+BigInt(b.padEnd(2,'0'));};
  const monto=centavos(v.monto);
  if (monto<=0n||monto>centavos(saldo)) throw new Error('El monto debe ser positivo y no superar el saldo.');
  if (!metodo || String(metodo.id)!==String(v.metodo_pago_id)) throw new Error('Selecciona un método de pago válido.');
  const referencia=String(v.referencia??'').trim();
  if (referencia.length>100) throw new Error('La referencia admite hasta 100 caracteres.');
  if (metodo.requiere_referencia&&!referencia) throw new Error('Este método requiere referencia.');
  return {monto:`${monto/100n}.${String(monto%100n).padStart(2,'0')}`,metodo_pago_id:String(v.metodo_pago_id),referencia:referencia||null};
}
