import { Alert, Button, Spinner } from 'reactstrap';

export default function EstadoConsulta({ cargando, error, status, reintentar, children }) {
  if (cargando) return <div className="compras-cargando" role="status"><Spinner size="sm" /> Cargando información…</div>;
  if (error) return <Alert transition={{ timeout: 150, unmountOnExit: true }} color={status === 401 || status === 403 ? 'warning' : 'danger'} className="compras-error">
    <strong>{status === 401 ? 'Autenticación pendiente o sesión expirada' : status === 403 ? 'Acceso no autorizado' : 'Información no disponible'}</strong>
    <p className="mb-2">{error}</p>
    {reintentar && <Button type="button" outline color="secondary" size="sm" onClick={reintentar}>Reintentar</Button>}
  </Alert>;
  return children ?? null;
}
