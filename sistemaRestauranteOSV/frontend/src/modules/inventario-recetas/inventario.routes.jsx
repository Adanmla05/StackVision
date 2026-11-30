import { useSesion } from '../../hooks/useSesion';
import InventarioModulo from './InventarioModulo';

// InventarioModulo recibe token y usuario por props: se los pasa la sesión compartida
function InventarioConSesion() {
  const { token, usuario } = useSesion();
  return <InventarioModulo token={token} usuario={usuario} />;
}

export const inventarioRoutes = [
  { path: '/inventario/*', element: <InventarioConSesion />, roles: ['ADMIN', 'GERENTE', 'BODEGUERO', 'COCINERO'] },
];
