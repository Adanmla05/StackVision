import { useState } from 'react';
import { Alert, Button, Card, CardBody, Form, Input, Label } from 'reactstrap';
import { Link } from 'react-router-dom';
import MarcoCompras from '../components/MarcoCompras';
import EstadoConsulta from '../components/EstadoConsulta';
import ProveedorTable from '../components/ProveedorTable';
import useConsulta from '../useConsulta';
import { lista, mensajeError } from '../compras.utils';
import { eliminarProveedor, listarProveedores } from '../services/proveedores.service';

export default function ProveedoresPage() {
  const [texto, setTexto] = useState('');
  const [search, setSearch] = useState('');
  const [eliminandoId, setEliminandoId] = useState(null);
  const [errorAccion, setErrorAccion] = useState('');
  const [mensaje, setMensaje] = useState('');
  const consulta = useConsulta(signal => listarProveedores({ search }, signal).then(lista), [search]);

  async function manejarEliminar(proveedor) {
    if (!window.confirm(`¿Eliminar al proveedor "${proveedor.nombre}"? Esta acción no se puede deshacer.`)) {
      return;
    }
    setErrorAccion('');
    setMensaje('');
    setEliminandoId(proveedor.id);
    try {
      const res = await eliminarProveedor(proveedor.id);
      setMensaje(res?.mensaje || `Proveedor "${proveedor.nombre}" eliminado correctamente.`);
      consulta.reintentar();
    } catch (err) {
      setErrorAccion(mensajeError(err));
    } finally {
      setEliminandoId(null);
    }
  }

  return <MarcoCompras titulo="Proveedores" descripcion="Directorio y condiciones comerciales.">
    <Card><CardBody>
      <div className="d-flex justify-content-between flex-wrap gap-2 align-items-center mb-3"><h2 className="h4 mb-0">Directorio de proveedores</h2><Button color="primary" tag={Link} to="/compras/proveedores/nuevo">+ Nuevo proveedor</Button></div>
      <Form className="compras-filtros" onSubmit={e => { e.preventDefault(); setSearch(texto.trim()); }}>
        <Label for="buscar-proveedor">Buscar proveedor</Label><div className="compras-acciones"><Input id="buscar-proveedor" className="flex-grow-1 w-auto" placeholder="Nombre, NIT o NRC" value={texto} onChange={e => setTexto(e.target.value)} /><Button type="submit" color="primary">Buscar</Button><Button type="button" outline color="secondary" onClick={() => {setTexto('');setSearch('');}}>Limpiar</Button></div>
      </Form>
      {errorAccion && <Alert transition={{ timeout: 150, unmountOnExit: true }} color="danger" toggle={() => setErrorAccion('')}>{errorAccion}</Alert>}
      {mensaje && <Alert transition={{ timeout: 150, unmountOnExit: true }} color="success" toggle={() => setMensaje('')}>{mensaje}</Alert>}
      <EstadoConsulta {...consulta} />
      <ProveedorTable consulta={consulta} onEliminar={manejarEliminar} eliminandoId={eliminandoId} />
      <p className="compras-nota mt-3 mb-0">{consulta.data ? `${consulta.data.length} registro(s) consultados` : 'Cantidad de registros no disponible'}</p>
    </CardBody></Card>
  </MarcoCompras>;
}
