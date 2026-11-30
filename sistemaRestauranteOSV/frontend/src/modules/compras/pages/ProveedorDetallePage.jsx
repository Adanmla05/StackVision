import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Alert, Card, CardBody, Button } from 'reactstrap';
import MarcoCompras from '../components/MarcoCompras';
import EstadoConsulta from '../components/EstadoConsulta';
import CampoDato from '../components/CampoDato';
import useConsulta from '../useConsulta';
import { mensajeError, moneda, registro } from '../compras.utils';
import { eliminarProveedor, obtenerProveedor } from '../services/proveedores.service';

export default function ProveedorDetallePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [eliminando, setEliminando] = useState(false);
  const [errorAccion, setErrorAccion] = useState('');
  const consulta = useConsulta(s => obtenerProveedor(id,s).then(registro),[id]);
  const p = consulta.data ?? {};

  async function manejarEliminar() {
    if (!window.confirm(`¿Eliminar al proveedor "${p.nombre}"? Esta acción no se puede deshacer.`)) {
      return;
    }
    setErrorAccion('');
    setEliminando(true);
    try {
      await eliminarProveedor(id);
      navigate('/compras/proveedores', { replace: true });
    } catch (err) {
      setErrorAccion(mensajeError(err));
    } finally {
      setEliminando(false);
    }
  }

  return <MarcoCompras titulo="Detalle de proveedor" descripcion="Información y obligaciones comerciales.">
    <EstadoConsulta {...consulta} />
    {errorAccion && <Alert transition={{ timeout: 150, unmountOnExit: true }} color="danger" toggle={() => setErrorAccion('')}>{errorAccion}</Alert>}
    <Card><CardBody><h2 className="h4">{p.nombre || 'Datos del proveedor'}</h2>
      <dl className="row compras-datos">{[['NIT',p.nit],['NRC',p.nrc],['Teléfono',p.telefono],['Correo',p.correo],['Dirección',p.direccion],['Días de crédito',p.dias_credito],['Compras registradas',p.total_compras],['Saldo pendiente',moneda(p.saldo_pendiente)]].map(([titulo,valor]) => <CampoDato key={titulo} titulo={titulo} valor={valor} />)}</dl>
      <div className="compras-acciones">{consulta.data && <Button color="primary" tag={Link} to={`/compras/proveedores/${id}/editar`}>Editar</Button>}{consulta.data && <Button outline color="danger" disabled={eliminando} onClick={manejarEliminar}>{eliminando ? 'Eliminando…' : 'Eliminar'}</Button>}<Button outline color="secondary" tag={Link} to="/compras/proveedores">Volver</Button></div>
    </CardBody></Card>
  </MarcoCompras>;
}
