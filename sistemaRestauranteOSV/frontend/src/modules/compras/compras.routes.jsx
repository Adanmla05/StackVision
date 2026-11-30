import './styles/interfaz.css';
import ComprasDashboardPage from './pages/ComprasDashboardPage';
import ProveedoresPage from './pages/ProveedoresPage';
import ProveedorNuevoPage from './pages/ProveedorNuevoPage';
import ProveedorEditarPage from './pages/ProveedorEditarPage';
import ProveedorDetallePage from './pages/ProveedorDetallePage';
import ComprasPage from './pages/ComprasPage';
import CompraDetallePage from './pages/CompraDetallePage';
import CompraNuevaPage from './pages/CompraNuevaPage';
import CuentasPorPagarPage from './pages/CuentasPorPagarPage';
import CuentaPagarDetallePage from './pages/CuentaPagarDetallePage';

export const comprasRoutes = [
  { path: '/compras', element: <ComprasDashboardPage /> },
  { path: '/compras/proveedores', element: <ProveedoresPage /> },
  { path: '/compras/proveedores/nuevo', element: <ProveedorNuevoPage /> },
  { path: '/compras/proveedores/:id', element: <ProveedorDetallePage /> },
  { path: '/compras/proveedores/:id/editar', element: <ProveedorEditarPage /> },
  { path: '/compras/facturas', element: <ComprasPage /> },
  { path: '/compras/cuentas-por-pagar', element: <CuentasPorPagarPage /> },
  { path: '/compras/facturas/:id', element: <CompraDetallePage /> },
  { path: '/compras/facturas/nueva', element: <CompraNuevaPage /> },
  { path: '/compras/cuentas-por-pagar/:id', element: <CuentaPagarDetallePage /> },
];
