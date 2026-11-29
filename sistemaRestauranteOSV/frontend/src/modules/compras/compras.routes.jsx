
import ComprasDashboardPage from './pages/ComprasDashboardPage';
import MarcoCompras from './components/MarcoCompras';

// Paginas provisionales mientras se desarrolla
// cada funcionalidad del modulo.

const pendiente = (titulo) => (
    <MarcoCompras
        titulo={titulo}
        descripcion="Sección en desarrollo"
    >
        <p>
            Disponible en una próxima entrega.
        </p>
    </MarcoCompras>
);

// Rutas del modulo Compras y Proveedores

export const comprasRoutes = [
    {
        path: '/compras',
        element: <ComprasDashboardPage />,
    },
    {
        path: '/compras/proveedores',
        element: pendiente('Proveedores'),
    },
    {
        path: '/compras/facturas',
        element: pendiente('Facturas'),
    },
    {
        path: '/compras/cuentas-por-pagar',
        element: pendiente('Cuentas por pagar'),
    },
];
