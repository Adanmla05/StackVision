import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from '../components/Layout.jsx';
import NoEncontrado from '../components/NoEncontrado.jsx';

// Cada módulo exporta su arreglo de rutas; aquí solo se juntan (una línea por módulo)
const VentasCaja = lazy(() => import('../modules/ventas-caja/VentasCaja.jsx'));
const pantallaVentasCaja = <Suspense fallback={<p>Cargando…</p>}><VentasCaja /></Suspense>;
const rutasModulos = [];

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/ventas" element={pantallaVentasCaja} />
      <Route path="/caja" element={pantallaVentasCaja} />
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to="/ventas" replace />} />
        {rutasModulos.map((r) => <Route key={r.path} path={r.path} element={r.element} />)}
        <Route path="*" element={<NoEncontrado />} />
      </Route>
    </Routes>
  );
}
