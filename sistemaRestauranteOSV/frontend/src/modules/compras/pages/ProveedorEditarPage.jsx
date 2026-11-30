import { Link, useNavigate, useParams } from 'react-router-dom';
import { Card, CardBody } from 'reactstrap';
import MarcoCompras from '../components/MarcoCompras';
import ProveedorForm from '../components/ProveedorForm';
import EstadoConsulta from '../components/EstadoConsulta';
import useConsulta from '../useConsulta';
import { registro } from '../compras.utils';
import { obtenerProveedor, actualizarProveedor } from '../services/proveedores.service';

export default function ProveedorEditarPage() {
  const { id } = useParams(); const navegar = useNavigate();
  const consulta = useConsulta(s => obtenerProveedor(id,s).then(registro), [id]);
  return <MarcoCompras titulo="Editar proveedor" descripcion="Actualizar información comercial.">
    <Card><CardBody><h2 className="h4">Datos del proveedor</h2><EstadoConsulta {...consulta} />
      <ProveedorForm key={`${id}-${consulta.data ? 'cargado' : 'pendiente'}`} inicial={consulta.data ?? { dias_credito: '' }} bloqueado={!consulta.data || consulta.cargando || Boolean(consulta.error)} textoBoton="Guardar cambios" guardar={async datos => { await actualizarProveedor(id,datos); navegar(`/compras/proveedores/${id}`); }} />
      <Link className="d-inline-block mt-3" to="/compras/proveedores">Cancelar y volver</Link>
    </CardBody></Card>
  </MarcoCompras>;
}
