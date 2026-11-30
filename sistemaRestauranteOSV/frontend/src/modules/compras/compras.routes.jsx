import MarcoCompras from './components/MarcoCompras';
import './styles/interfaz.css';
import ComprasDashboardPage from './pages/ComprasDashboardPage';
import ProveedoresPage from './pages/ProveedoresPage';
import ProveedorNuevoPage from './pages/ProveedorNuevoPage';
import ProveedorEditarPage from './pages/ProveedorEditarPage';
import ProveedorDetallePage from './pages/ProveedorDetallePage';

const pendiente = titulo => <MarcoCompras titulo={titulo} descripcion="Sección en desarrollo"><p>Disponible en una próxima entrega.</p></MarcoCompras>;

export const comprasRoutes = [
  { path: '/compras', element: <ComprasDashboardPage /> },
  { path: '/compras/proveedores', element: <ProveedoresPage /> },
  { path: '/compras/proveedores/nuevo', element: <ProveedorNuevoPage /> },
  { path: '/compras/proveedores/:id', element: <ProveedorDetallePage /> },
  { path: '/compras/proveedores/:id/editar', element: <ProveedorEditarPage /> },
  { path: '/compras/facturas', element: pendiente('Facturas') },
  { path: '/compras/cuentas-por-pagar', element: pendiente('Cuentas por pagar') },
];
