
import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';

import Inicio from '../components/Inicio';
import Layout from '../components/Layout';
import NoEncontrado from '../components/NoEncontrado';
import RutaPrivada from '../components/RutaPrivada';
import LoginPage from '../modules/autenticacion/LoginPage';
import UsuariosPage from '../modules/autenticacion/UsuariosPage';

import { inventarioRoutes } from '../modules/inventario-recetas/inventario.routes';
import { rrhhRoutes } from '../modules/rrhh/rrhh.routes';
import { comprasRoutes } from '../modules/compras/compras.routes';

const VentasCaja = lazy(() =>
  import('../modules/ventas-caja/VentasCaja.jsx')
);

const pantallaVentasCaja = (
  <RutaPrivada roles={['ADMIN', 'GERENTE', 'CAJERO']}>
    <Suspense fallback={<p>Cargando…</p>}>
      <VentasCaja />
    </Suspense>
  </RutaPrivada>
);

const rutasModulos = [
  ...inventarioRoutes,
  ...rrhhRoutes,
  ...comprasRoutes.map(r => ({
    ...r,
    roles: ['ADMIN', 'GERENTE', 'BODEGUERO']
  })),
  { path: '/usuarios', element: <UsuariosPage />, roles: ['ADMIN'] }
];

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/ventas" element={pantallaVentasCaja} />
      <Route path="/caja" element={pantallaVentasCaja} />

      <Route element={<RutaPrivada><Layout /></RutaPrivada>}>
        <Route path="/" element={<Inicio />} />

        {rutasModulos.map(r => (
          <Route
            key={r.path}
            path={r.path}
            element={
              <RutaPrivada roles={r.roles}>
                {r.element}
              </RutaPrivada>
            }
          />
        ))}

        <Route path="*" element={<NoEncontrado />} />
      </Route>
    </Routes>
  );
}
