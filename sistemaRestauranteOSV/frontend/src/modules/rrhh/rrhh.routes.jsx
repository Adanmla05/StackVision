import EmpleadosPage from './pages/EmpleadosPage';
import PlanillasPage from './pages/PlanillasPage';
import PlanillaDetallePage from './pages/PlanillaDetallePage';

// Rutas del módulo; AppRouter las junta con las de los demás módulos
export const rrhhRoutes = [
  { path: '/rrhh/empleados', element: <EmpleadosPage /> },
  { path: '/rrhh/planillas', element: <PlanillasPage /> },
  { path: '/rrhh/planillas/:id', element: <PlanillaDetallePage /> },
];
