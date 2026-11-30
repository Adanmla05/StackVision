import { useState } from 'react';
import {
  Alert, Badge, Button, Card, CardBody, Form, FormGroup,
  Input, Label, Modal, ModalBody, ModalFooter, ModalHeader, Table
} from 'reactstrap';
import Cargando from '../../components/Cargando';
import MensajeError from '../../components/MensajeError';
import { useApi } from '../../hooks/useApi';
import { crearUsuario, listarUsuarios } from '../../services/usuarios.service';

const FORM_INICIAL = {
  empleado_id: '',
  rol_id: '',
  username: '',
  password: '',
  confirmar: '',
};

export default function UsuariosPage() {
  const consulta = useApi(() => listarUsuarios(), []);
  const [modalAbierto, setModalAbierto] = useState(false);
  const [form, setForm] = useState(FORM_INICIAL);
  const [errorForm, setErrorForm] = useState(null);
  const [guardando, setGuardando] = useState(false);
  const [mensaje, setMensaje] = useState('');

  const usuarios = consulta.datos?.usuarios ?? [];
  const roles = consulta.datos?.roles ?? [];
  const empleadosDisponibles = consulta.datos?.empleados_disponibles ?? [];

  const abrirModal = () => {
    setForm(FORM_INICIAL);
    setErrorForm(null);
    setMensaje('');
    setModalAbierto(true);
  };

  const cerrarModal = () => {
    if (!guardando) setModalAbierto(false);
  };

  const cambiar = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const guardar = async (e) => {
    e.preventDefault();
    setErrorForm(null);

    const username = form.username.trim();
    if (!form.empleado_id || !form.rol_id) {
      setErrorForm('Seleccione un empleado y un rol.');
      return;
    }
    if (username.length < 3 || /\s/.test(username)) {
      setErrorForm('El nombre de usuario debe tener al menos 3 caracteres y no contener espacios.');
      return;
    }
    if (form.password.length < 6) {
      setErrorForm('La contraseña debe tener al menos 6 caracteres.');
      return;
    }
    if (form.password !== form.confirmar) {
      setErrorForm('Las contraseñas no coinciden.');
      return;
    }

    setGuardando(true);
    try {
      await crearUsuario({
        empleado_id: Number(form.empleado_id),
        rol_id: Number(form.rol_id),
        username,
        password: form.password,
      });
      setModalAbierto(false);
      setMensaje(`Usuario "${username}" registrado correctamente.`);
      consulta.recargar();
    } catch (err) {
      setErrorForm(err.message);
    } finally {
      setGuardando(false);
    }
  };

  return (
    <>
      <div className="seccion-menta d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
        <div>
          <h4 className="mb-0">Usuarios del sistema</h4>
          <small>Registro y control de accesos por rol (solo administrador)</small>
        </div>
        <Button color="cta" onClick={abrirModal} disabled={empleadosDisponibles.length === 0}>
          + Nuevo usuario
        </Button>
      </div>

      <MensajeError mensaje={consulta.error} />
      {mensaje && (
        <Alert transition={{ timeout: 150, unmountOnExit: true }} color="success" toggle={() => setMensaje('')}>
          {mensaje}
        </Alert>
      )}
      {!consulta.cargando && !consulta.error && empleadosDisponibles.length === 0 && (
        <Alert transition={{ timeout: 150, unmountOnExit: true }} color="info">
          Todos los empleados activos ya cuentan con un usuario asignado. Crea un nuevo empleado en RRHH para asignarle acceso.
        </Alert>
      )}

      <Card>
        <CardBody>
          {consulta.cargando ? (
            <Cargando texto="Cargando usuarios..." />
          ) : (
            <Table responsive hover className="tabla-og bg-white align-middle mb-0">
              <thead>
                <tr>
                  <th>Usuario</th>
                  <th>Empleado</th>
                  <th>Sucursal</th>
                  <th>Rol</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {usuarios.length === 0 && (
                  <tr>
                    <td colSpan={5} className="text-center text-muted py-4">
                      No hay usuarios registrados.
                    </td>
                  </tr>
                )}
                {usuarios.map((u) => (
                  <tr key={u.id}>
                    <td className="fw-semibold">{u.username}</td>
                    <td>
                      {u.Empleado ? `${u.Empleado.nombres} ${u.Empleado.apellidos}` : '—'}
                    </td>
                    <td>{u.Empleado?.Sucursal?.nombre ?? '—'}</td>
                    <td>
                      <Badge color="dorado">{u.Rol?.nombre ?? '—'}</Badge>
                    </td>
                    <td>
                      {u.activo ? (
                        <Badge color="menta">Activo</Badge>
                      ) : (
                        <Badge color="secondary">Inactivo</Badge>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </CardBody>
      </Card>

      <Modal isOpen={modalAbierto} toggle={cerrarModal}>
        <Form onSubmit={guardar}>
          <ModalHeader toggle={cerrarModal}>Registrar nuevo usuario</ModalHeader>
          <ModalBody>
            <MensajeError mensaje={errorForm} alCerrar={() => setErrorForm(null)} />
            <FormGroup>
              <Label for="empleado_id">Empleado</Label>
              <Input
                id="empleado_id"
                name="empleado_id"
                type="select"
                required
                disabled={guardando}
                value={form.empleado_id}
                onChange={cambiar}
              >
                <option value="">Seleccione un empleado...</option>
                {empleadosDisponibles.map((e) => (
                  <option key={e.id} value={e.id}>
                    {e.nombres} {e.apellidos} {e.Sucursal ? `(${e.Sucursal.nombre})` : ''}
                  </option>
                ))}
              </Input>
            </FormGroup>
            <FormGroup>
              <Label for="rol_id">Rol</Label>
              <Input
                id="rol_id"
                name="rol_id"
                type="select"
                required
                disabled={guardando}
                value={form.rol_id}
                onChange={cambiar}
              >
                <option value="">Seleccione un rol...</option>
                {roles.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.nombre}
                  </option>
                ))}
              </Input>
            </FormGroup>
            <FormGroup>
              <Label for="username">Nombre de usuario</Label>
              <Input
                id="username"
                name="username"
                required
                minLength={3}
                maxLength={60}
                autoComplete="off"
                disabled={guardando}
                value={form.username}
                onChange={cambiar}
                placeholder="Ej. jperez"
              />
            </FormGroup>
            <FormGroup>
              <Label for="password">Contraseña</Label>
              <Input
                id="password"
                name="password"
                type="password"
                required
                minLength={6}
                maxLength={100}
                autoComplete="new-password"
                disabled={guardando}
                value={form.password}
                onChange={cambiar}
                placeholder="Mínimo 6 caracteres"
              />
            </FormGroup>
            <FormGroup className="mb-0">
              <Label for="confirmar">Confirmar contraseña</Label>
              <Input
                id="confirmar"
                name="confirmar"
                type="password"
                required
                minLength={6}
                maxLength={100}
                autoComplete="new-password"
                disabled={guardando}
                value={form.confirmar}
                onChange={cambiar}
              />
            </FormGroup>
          </ModalBody>
          <ModalFooter>
            <Button outline color="secondary" type="button" onClick={cerrarModal} disabled={guardando}>
              Cancelar
            </Button>
            <Button color="primary" type="submit" disabled={guardando}>
              {guardando ? 'Registrando...' : 'Registrar usuario'}
            </Button>
          </ModalFooter>
        </Form>
      </Modal>
    </>
  );
}
