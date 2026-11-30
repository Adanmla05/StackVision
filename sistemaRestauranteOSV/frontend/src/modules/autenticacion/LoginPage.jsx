import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Button, Card, CardBody, Form, FormGroup, Input, Label } from 'reactstrap';
import MensajeError from '../../components/MensajeError';
import { useSesion } from '../../hooks/useSesion';
import { request } from '../../services/apiClient';
import { cerrarSesion, guardarSesion } from '../../services/sesion';

export default function LoginPage() {
  const sesion = useSesion();
  const navigate = useNavigate();
  const destino = useLocation().state?.desde ?? '/';
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState(null);
  const [enviando, setEnviando] = useState(false);

  if (sesion) return <Navigate to={destino} replace />;

  const cambiar = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const entrar = async (e) => {
    e.preventDefault();
    setError(null);
    setEnviando(true);
    try {
      cerrarSesion();
      const { token, usuario } = await request('/auth/login', { method: 'POST', body: form });
      guardarSesion({ token, usuario });
      navigate(destino, { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
      <Card style={{ width: 380 }} className="tarjeta-dato">
        <CardBody>
          <h4 className="mb-1">Orígenes SV</h4>
          <p className="text-muted small mb-4">Inicie sesión con su usuario del sistema</p>
          <MensajeError mensaje={error} alCerrar={() => setError(null)} />
          <Form onSubmit={entrar}>
            <FormGroup>
              <Label for="username">Usuario</Label>
              <Input id="username" name="username" autoComplete="username" required autoFocus value={form.username} onChange={cambiar} />
            </FormGroup>
            <FormGroup>
              <Label for="password">Contraseña</Label>
              <Input id="password" name="password" type="password" autoComplete="current-password" required value={form.password} onChange={cambiar} />
            </FormGroup>
            <Button color="primary" type="submit" className="w-100" disabled={enviando}>
              {enviando ? 'Verificando...' : 'Iniciar sesión'}
            </Button>
          </Form>
        </CardBody>
      </Card>
    </div>
  );
}
