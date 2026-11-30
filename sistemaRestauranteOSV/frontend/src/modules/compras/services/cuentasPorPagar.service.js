import { consultarApi, idRuta } from './clienteCompras';
export const listarCuentasPorPagar = (filtros = {}, signal) => consultarApi('/cuentas-por-pagar',{params:filtros,signal});
export const obtenerCuentaPorPagar = (id,signal) => consultarApi(`/cuentas-por-pagar/${idRuta(id)}`,{signal});
export const registrarPagoProveedor = (id,body) => consultarApi(`/cuentas-por-pagar/${idRuta(id)}/pagos`,{method:'POST',body});
export const listarMetodosPago = signal => consultarApi('/catalogos/metodos-pago',{signal});
export const cuentasService={listar:listarCuentasPorPagar,obtener:obtenerCuentaPorPagar,pagar:registrarPagoProveedor,metodos:listarMetodosPago};
