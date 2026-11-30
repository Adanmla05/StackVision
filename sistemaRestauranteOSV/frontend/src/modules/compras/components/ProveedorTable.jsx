import { Button } from 'reactstrap';
import { Link } from 'react-router-dom';
import TablaConsulta from './TablaConsulta';

export default function ProveedorTable({ consulta, onEliminar, eliminandoId }) {
  return <TablaConsulta columnas={['Nombre','NIT','NRC','Teléfono','Correo','Crédito (días)','Acciones']} consulta={consulta} vacio="No hay proveedores que coincidan con la búsqueda." renderFila={p => <tr key={p.id}>
    <td>{p.nombre}</td><td>{p.nit || '—'}</td><td>{p.nrc || '—'}</td><td>{p.telefono || '—'}</td><td>{p.correo || '—'}</td><td>{p.dias_credito ?? '—'}</td>
    <td><div className="compras-acciones"><Button tag={Link} to={`/compras/proveedores/${p.id}`} size="sm" outline color="secondary">Ver</Button><Button tag={Link} to={`/compras/proveedores/${p.id}/editar`} size="sm" color="primary">Editar</Button>{onEliminar && <Button size="sm" outline color="danger" disabled={eliminandoId === p.id} onClick={() => onEliminar(p)}>{eliminandoId === p.id ? 'Eliminando…' : 'Eliminar'}</Button>}</div></td>
  </tr>} />;
}
