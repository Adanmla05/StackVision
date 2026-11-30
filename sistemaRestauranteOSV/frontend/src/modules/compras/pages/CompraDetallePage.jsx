import { useParams, Link } from 'react-router-dom';
import { Card, CardBody, Table, Button } from 'reactstrap';
import MarcoCompras from '../components/MarcoCompras';
import EstadoConsulta from '../components/EstadoConsulta';
import CampoDato from '../components/CampoDato';
import CompraTotales from '../components/CompraTotales';
import useConsulta from '../useConsulta';
import { fecha, moneda, registro, lista } from '../compras.utils';
import { obtenerCompra } from '../services/compras.service';
export default function CompraDetallePage(){
  const {id}=useParams(); const q=useConsulta(async s=>{const c=registro(await obtenerCompra(id,s));lista(c.detalle);return c;},[id]); const c=q.data??{};
  return <MarcoCompras titulo="Detalle de factura" descripcion="Información de la compra e insumos registrados.">
    <EstadoConsulta {...q}/><Card className="mb-3"><CardBody><h2 className="h4">{c.numero_factura || 'Datos de la factura'}</h2><dl className="row compras-datos">{[['Proveedor',c.proveedor_nombre],['Sucursal',c.sucursal_nombre],['Fecha',fecha(c.fecha)],['Condición',c.condicion],['Clasificación',c.tipo]].map(([titulo,valor])=><CampoDato key={titulo} titulo={titulo} valor={valor}/>)}</dl></CardBody></Card>
    <Card className="mb-3"><CardBody><h2 className="h5">Insumos de la factura</h2><Table responsive><thead><tr><th>Insumo</th><th>Cantidad</th><th>Costo unitario</th><th>Subtotal</th></tr></thead><tbody>{(c.detalle??[]).map(i=><tr key={i.id}><td>{i.item_nombre}</td><td>{i.cantidad} {i.unidad_medida}</td><td>{i.costo_unitario == null ? '—' : Number(i.costo_unitario).toFixed(4)}</td><td>{moneda(i.subtotal)}</td></tr>)}{!c.detalle?.length&&<tr><td colSpan="4" className="compras-tabla-vacia">{q.data?'Sin líneas de detalle.':'Detalle no disponible.'}</td></tr>}</tbody></Table>{c.cuenta_por_pagar&&<p>Cuenta por pagar: {moneda(c.cuenta_por_pagar.saldo)} · {c.cuenta_por_pagar.estado}</p>}</CardBody></Card>
    <CompraTotales {...c}/><Button className="mt-3" tag={Link} to="/compras/facturas" outline color="secondary">Volver</Button>
  </MarcoCompras>;
}
