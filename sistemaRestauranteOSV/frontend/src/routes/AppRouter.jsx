import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from '../components/common/Layout';
import NoEncontrado from '../components/NoEncontrado';

// Rutas del modulo Compras y Proveedores
import { comprasRoutes } from '../modules/compras/compras.routes';

// Cada módulo exporta su arreglo de rutas; aquí solo se juntan (una línea por módulo)
const rutasModulos = [
  ...comprasRoutes
];

export default function AppRouter() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to="/rrhh/empleados" replace />} />
        {rutasModulos.map((r) => <Route key={r.path} path={r.path} element={r.element} />)}
        <Route path="*" element={<NoEncontrado />} />
      </Route>
    </Routes>
  );
}
