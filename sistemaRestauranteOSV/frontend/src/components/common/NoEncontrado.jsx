import { Link } from 'react-router-dom';

export default function NoEncontrado() {
  return (
    <div className="seccion-menta">
      <h4>Página no encontrada</h4>
      <Link to="/">Volver al inicio</Link>
    </div>
  );
}
