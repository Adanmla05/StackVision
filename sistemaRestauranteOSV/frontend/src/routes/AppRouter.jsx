import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from '../components/common/Layout';
import NoEncontrado from '../components/common/NoEncontrado';
import { rrhhRoutes } from '../modules/rrhh/rrhh.routes';
import { comprasRoutes } from '../modules/compras/compras.routes';

const VentasCaja = lazy(() => import('../modules/ventas-caja/VentasCaja.jsx'));
const pantallaVentasCaja = <Suspense fallback={<p>Cargando…</p>}><VentasCaja /></Suspense>;

// Cada módulo exporta su arreglo de rutas; aquí solo se juntan (una línea por módulo)
const rutasModulos = [
  ...rrhhRoutes,
  ...comprasRoutes,
];

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/ventas" element={pantallaVentasCaja} />
      <Route path="/caja" element={pantallaVentasCaja} />
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to="/rrhh/empleados" replace />} />
        {rutasModulos.map((r) => <Route key={r.path} path={r.path} element={r.element} />)}
        <Route path="*" element={<NoEncontrado />} />
      </Route>
    </Routes>
  );
}
