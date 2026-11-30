import { Link, useNavigate } from 'react-router-dom';
import { Card, CardBody } from 'reactstrap';
import MarcoCompras from '../components/MarcoCompras';
import ProveedorForm from '../components/ProveedorForm';
import { crearProveedor } from '../services/proveedores.service';

export default function ProveedorNuevoPage() {
  const navegar = useNavigate();
  return <MarcoCompras titulo="Nuevo proveedor" descripcion="Registrar información comercial.">
    <Card><CardBody><h2 className="h4">Datos del proveedor</h2><p className="compras-nota">Los campos con * son obligatorios. El registro solo se confirma si la API acepta la solicitud.</p>
      <ProveedorForm guardar={async datos => { const p = await crearProveedor(datos); if (p?.id == null) throw new Error('Respuesta inesperada. Consulta el listado antes de repetir el registro.'); navegar(`/compras/proveedores/${p.id}`); }} />
      <Link className="d-inline-block mt-3" to="/compras/proveedores">Cancelar y volver</Link>
    </CardBody></Card>
  </MarcoCompras>;
}
