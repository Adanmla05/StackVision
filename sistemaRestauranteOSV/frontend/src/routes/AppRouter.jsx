import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from '../components/common/Layout';
import NoEncontrado from '../components/common/NoEncontrado';
import { rrhhRoutes } from '../modules/rrhh/rrhh.routes';

const rutasModulos = [...rrhhRoutes];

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
