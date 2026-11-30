import { Navigate, useLocation } from 'react-router-dom';
import { Alert } from 'reactstrap';
import { useSesion } from '../hooks/useSesion';

// Exige sesión y, si se indican, uno de los roles permitidos
export default function RutaPrivada({ roles, children }) {
  const sesion = useSesion();
  const location = useLocation();
  if (!sesion) return <Navigate to="/login" replace state={{ desde: location.pathname }} />;
  if (roles && !roles.includes(sesion.usuario.rol)) {
    return <Alert transition={{ timeout: 150, unmountOnExit: true }} color="warning">Su rol ({sesion.usuario.rol}) no tiene acceso a esta sección.</Alert>;
  }
  return children;
}
