import { Link, useParams } from 'react-router-dom';
import { Card, CardBody, Button } from 'reactstrap';
import MarcoCompras from '../components/MarcoCompras';
import EstadoConsulta from '../components/EstadoConsulta';
import CampoDato from '../components/CampoDato';
import useConsulta from '../useConsulta';
import { moneda, registro } from '../compras.utils';
import { obtenerProveedor } from '../services/proveedores.service';

export default function ProveedorDetallePage() {
  const { id } = useParams(); const consulta = useConsulta(s => obtenerProveedor(id,s).then(registro),[id]);
  const p = consulta.data ?? {};
  return <MarcoCompras titulo="Detalle de proveedor" descripcion="Información y obligaciones comerciales.">
    <EstadoConsulta {...consulta} />
    <Card><CardBody><h2 className="h4">{p.nombre || 'Datos del proveedor'}</h2>
      <dl className="row compras-datos">{[['NIT',p.nit],['NRC',p.nrc],['Teléfono',p.telefono],['Correo',p.correo],['Dirección',p.direccion],['Días de crédito',p.dias_credito],['Compras registradas',p.total_compras],['Saldo pendiente',moneda(p.saldo_pendiente)]].map(([titulo,valor]) => <CampoDato key={titulo} titulo={titulo} valor={valor} />)}</dl>
      <div className="compras-acciones">{consulta.data && <Button color="primary" tag={Link} to={`/compras/proveedores/${id}/editar`}>Editar</Button>}<Button outline color="secondary" tag={Link} to="/compras/proveedores">Volver</Button></div>
    </CardBody></Card>
  </MarcoCompras>;
}
