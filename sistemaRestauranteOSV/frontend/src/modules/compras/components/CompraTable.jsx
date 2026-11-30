import { Button } from 'reactstrap';
import { Link } from 'react-router-dom';
import TablaConsulta from './TablaConsulta';
import { moneda, fecha } from '../compras.utils';

export default function CompraTable({ consulta }) {
  return <TablaConsulta columnas={['Factura','Fecha','Proveedor','Sucursal','Tipo','Condición','Total','Acción']} consulta={consulta} vacio="No hay compras que coincidan con los filtros." renderFila={c => <tr key={c.id}><td>{c.numero_factura}</td><td>{fecha(c.fecha)}</td><td>{c.proveedor_nombre}</td><td>{c.sucursal_nombre}</td><td>{c.tipo}</td><td>{c.condicion}</td><td>{moneda(c.total)}</td><td><Button tag={Link} to={`/compras/facturas/${c.id}`} size="sm" outline color="secondary">Ver detalle</Button></td></tr>} />;
}
