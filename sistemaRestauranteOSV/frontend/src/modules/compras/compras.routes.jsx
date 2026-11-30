
import MarcoCompras
  from './components/MarcoCompras';

import './styles/interfaz.css';

import ComprasDashboardPage
  from './pages/ComprasDashboardPage';

import ProveedoresPage
  from './pages/ProveedoresPage';

import ProveedorNuevoPage
  from './pages/ProveedorNuevoPage';

import ProveedorEditarPage
  from './pages/ProveedorEditarPage';

import ProveedorDetallePage
  from './pages/ProveedorDetallePage';

import ComprasPage
  from './pages/ComprasPage';

import CompraDetallePage
  from './pages/CompraDetallePage';

import CompraNuevaPage
  from './pages/CompraNuevaPage';

// Paginas pendientes

const pendiente = titulo => (

  <MarcoCompras
    titulo={titulo}
    descripcion="Sección en desarrollo"
  >

    <p>
      Disponible en una próxima entrega.
    </p>

  </MarcoCompras>

);

// Rutas del modulo

export const comprasRoutes = [

  // Dashboard

  {
    path: '/compras',
    element: <ComprasDashboardPage />,
  },

  // Proveedores

  {
    path: '/compras/proveedores',
    element: <ProveedoresPage />,
  },

  {
    path: '/compras/proveedores/nuevo',
    element: <ProveedorNuevoPage />,
  },

  {
    path: '/compras/proveedores/:id',
    element: <ProveedorDetallePage />,
  },

  {
    path: '/compras/proveedores/:id/editar',
    element: <ProveedorEditarPage />,
  },

  // Facturas de compra

  {
    path: '/compras/facturas',
    element: <ComprasPage />,
  },

  {
    path: '/compras/facturas/nueva',
    element: <CompraNuevaPage />,
  },

  {
    path: '/compras/facturas/:id',
    element: <CompraDetallePage />,
  },

  // Cuentas por pagar

  {
    path: '/compras/cuentas-por-pagar',
    element: pendiente('Cuentas por pagar'),
  },

];
