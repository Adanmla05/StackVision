import { Alert } from 'reactstrap';

export default function MensajeError({ mensaje, alCerrar }) {
  if (!mensaje) return null;
  return (
    <Alert color="danger" isOpen fade={false} toggle={alCerrar}>
      {mensaje}
    </Alert>
  );
}
