import { Card, CardBody } from 'reactstrap';
import { moneda } from '../compras.utils';
export default function CompraTotales({ subtotal, iva, total, estimado = false }) {
  return <Card><CardBody><h2 className="h5">{estimado ? 'Total estimado' : 'Resumen de compra'}</h2>
    {[["Subtotal",subtotal],["IVA",iva],["Total",total]].map(([k,v]) => <div key={k} className={`d-flex justify-content-between mb-2 ${k==='Total'?'fw-bold fs-5 border-top pt-2':''}`}><span>{k}</span><span>{moneda(v)}</span></div>)}
    {estimado && <small className="compras-nota">El servidor calcula y valida el importe definitivo.</small>}
  </CardBody></Card>;
}
