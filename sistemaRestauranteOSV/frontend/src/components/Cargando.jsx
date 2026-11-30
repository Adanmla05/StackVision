import { Spinner } from 'reactstrap';

export default function Cargando({ texto = 'Cargando...' }) {
  return (
    <div className="d-flex align-items-center gap-2 my-4">
      <Spinner size="sm" /> <span>{texto}</span>
    </div>
  );
}
