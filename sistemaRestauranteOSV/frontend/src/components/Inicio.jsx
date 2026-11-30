import { Link } from 'react-router-dom';
import { Card, CardBody, Col, Row } from 'reactstrap';
import { useSesion } from '../hooks/useSesion';
import { menus } from './Layout';

// Página de inicio: muestra solo los módulos que el rol del usuario puede usar
export default function Inicio() {
  const { usuario } = useSesion();
  const visibles = menus.filter((m) => !m.roles || m.roles.includes(usuario.rol));
  return (
    <>
      <div className="seccion-menta mb-4">
        <h4 className="mb-0">Bienvenido, {usuario.nombres}</h4>
        <small>Rol {usuario.rol} · Sucursal {usuario.sucursal_id}</small>
      </div>
      <Row className="g-3">
        {visibles.map((m) => (
          <Col key={m.titulo} md={4}>
            <Card className="tarjeta-dato h-100"><CardBody>
              <h5>{m.titulo}</h5>
              {m.enlaces.map(([texto, ruta]) => <div key={ruta}><Link to={ruta}>{texto}</Link></div>)}
            </CardBody></Card>
          </Col>
        ))}
      </Row>
    </>
  );
}
