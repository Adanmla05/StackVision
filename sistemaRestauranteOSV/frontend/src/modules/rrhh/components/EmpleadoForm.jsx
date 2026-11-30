import { useState } from 'react';
import { Button, Col, Form, FormGroup, FormText, Input, Label, Modal, ModalBody, ModalFooter, ModalHeader, Row } from 'reactstrap';
import MensajeError from '../../../components/MensajeError';
import { actualizarEmpleado, crearEmpleado } from '../../../services/rrhh.service';
import { dinero, hoyISO, sumarDiasISO } from '../../../utils/formato';

const CAMPOS_TEXTO = ['nombres', 'apellidos', 'dui', 'nit', 'nup_afp', 'num_isss'];

function formularioInicial(empleado, sucursalPorDefecto) {
  if (!empleado) {
    return { nombres: '', apellidos: '', dui: '', nit: '', nup_afp: '', num_isss: '', puesto_id: '',
      sucursal_id: sucursalPorDefecto ?? '', fecha_ingreso: hoyISO(), salario: '', activo: true };
  }
  const form = { ...empleado, salario: Number(empleado.salario) };
  CAMPOS_TEXTO.forEach((campo) => { form[campo] = empleado[campo] ?? ''; });
  return form;
}

export default function EmpleadoForm({ empleado, catalogos, sucursalPorDefecto, alCerrar, alGuardar }) {
  const [form, setForm] = useState(() => formularioInicial(empleado, sucursalPorDefecto));
  const [error, setError] = useState(null);
  const [guardando, setGuardando] = useState(false);
  const fechaMin = !empleado ? hoyISO() : undefined;
  const fechaMax = !empleado ? sumarDiasISO(fechaMin, 30) : undefined;

  const cambiar = (e) => {
    const { name, type, value, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  };

  // Al elegir puesto en un empleado nuevo, propone el salario base del puesto
  const cambiarPuesto = (e) => {
    const puesto = catalogos.puestos.find((p) => p.id === Number(e.target.value));
    const salario = !empleado && form.salario === '' && puesto ? Number(puesto.salario_base) : form.salario;
    setForm({ ...form, puesto_id: e.target.value, salario });
  };

  const guardar = async (e) => {
    e.preventDefault();
    setError(null);
    const nombres = form.nombres.trim();
    const apellidos = form.apellidos.trim();
    if (!/\p{L}/u.test(nombres) || /\d/.test(nombres)) {
      setError('Los nombres deben contener solo texto sin números.');
      return;
    }
    if (!/\p{L}/u.test(apellidos) || /\d/.test(apellidos)) {
      setError('Los apellidos deben contener solo texto sin números.');
      return;
    }
    if (!empleado && (form.fecha_ingreso < fechaMin || form.fecha_ingreso > fechaMax)) {
      setError(`La fecha de ingreso debe estar entre ${fechaMin} y ${fechaMax}.`);
      return;
    }
    const datos = {
      nombres,
      apellidos,
      dui: form.dui.trim(),
      nit: form.nit.trim() || null,
      nup_afp: form.nup_afp.trim() || null,
      num_isss: form.num_isss.trim() || null,
      puesto_id: Number(form.puesto_id),
      sucursal_id: Number(form.sucursal_id),
      fecha_ingreso: form.fecha_ingreso,
      salario: Number(form.salario),
      activo: form.activo,
    };
    setGuardando(true);
    try {
      if (empleado) await actualizarEmpleado(empleado.id, datos);
      else await crearEmpleado(datos);
      alGuardar();
    } catch (err) {
      setError(err.message);
    } finally {
      setGuardando(false);
    }
  };

  return (
    <Modal isOpen toggle={alCerrar} size="lg">
      <Form onSubmit={guardar}>
        <ModalHeader toggle={alCerrar}>{empleado ? `Editar a ${empleado.nombres} ${empleado.apellidos}` : 'Nuevo empleado'}</ModalHeader>
        <ModalBody>
          <MensajeError mensaje={error} alCerrar={() => setError(null)} />
          <Row className="g-3">
            <Col md={6}>
              <FormGroup className="mb-0">
                <Label for="nombres">Nombres</Label>
                <Input id="nombres" name="nombres" required maxLength={100} value={form.nombres} onChange={cambiar} />
              </FormGroup>
            </Col>
            <Col md={6}>
              <FormGroup className="mb-0">
                <Label for="apellidos">Apellidos</Label>
                <Input id="apellidos" name="apellidos" required maxLength={100} value={form.apellidos} onChange={cambiar} />
              </FormGroup>
            </Col>
            <Col md={3}>
              <FormGroup className="mb-0">
                <Label for="dui">DUI</Label>
                <Input id="dui" name="dui" required placeholder="00000000-0" pattern="\d{8}-\d"
                  title="8 dígitos, guion y 1 dígito" value={form.dui} onChange={cambiar} />
              </FormGroup>
            </Col>
            <Col md={3}>
              <FormGroup className="mb-0">
                <Label for="nit">NIT (opcional)</Label>
                <Input id="nit" name="nit" maxLength={20} value={form.nit} onChange={cambiar} />
              </FormGroup>
            </Col>
            <Col md={3}>
              <FormGroup className="mb-0">
                <Label for="nup_afp">NUP AFP (opcional)</Label>
                <Input id="nup_afp" name="nup_afp" maxLength={30} value={form.nup_afp} onChange={cambiar} />
              </FormGroup>
            </Col>
            <Col md={3}>
              <FormGroup className="mb-0">
                <Label for="num_isss">N.º ISSS (opcional)</Label>
                <Input id="num_isss" name="num_isss" maxLength={30} value={form.num_isss} onChange={cambiar} />
              </FormGroup>
            </Col>
            <Col md={4}>
              <FormGroup className="mb-0">
                <Label for="puesto_id">Puesto</Label>
                <Input id="puesto_id" name="puesto_id" type="select" required value={form.puesto_id} onChange={cambiarPuesto}>
                  <option value="">Seleccione...</option>
                  {catalogos.puestos.map((p) => <option key={p.id} value={p.id}>{p.nombre}</option>)}
                </Input>
              </FormGroup>
            </Col>
            <Col md={4}>
              <FormGroup className="mb-0">
                <Label for="sucursal_id">Sucursal</Label>
                <Input id="sucursal_id" name="sucursal_id" type="select" required value={form.sucursal_id} onChange={cambiar}>
                  <option value="">Seleccione...</option>
                  {catalogos.sucursales.map((s) => <option key={s.id} value={s.id}>{s.nombre}</option>)}
                </Input>
              </FormGroup>
            </Col>
            <Col md={4}>
              <FormGroup className="mb-0">
                <Label for="fecha_ingreso">Fecha de ingreso</Label>
                <Input id="fecha_ingreso" name="fecha_ingreso" type="date" required min={fechaMin} max={fechaMax} value={form.fecha_ingreso} onChange={cambiar} />
              </FormGroup>
            </Col>
            <Col md={4}>
              <FormGroup className="mb-0">
                <Label for="salario">Salario mensual (USD)</Label>
                <Input id="salario" name="salario" type="number" min="0.01" step="0.01" required value={form.salario} onChange={cambiar} />
                {Number(form.salario) > 0 && <FormText>Quincenal: {dinero(Number(form.salario) / 2)}</FormText>}
              </FormGroup>
            </Col>
            {empleado && (
              <Col md={8} className="d-flex align-items-center">
                <FormGroup switch className="mb-0">
                  <Input id="activo" name="activo" type="switch" checked={form.activo} onChange={cambiar} />
                  <Label check for="activo">Activo (los inactivos no entran en planilla)</Label>
                </FormGroup>
              </Col>
            )}
          </Row>
        </ModalBody>
        <ModalFooter>
          <Button outline color="secondary" onClick={alCerrar}>Cancelar</Button>
          <Button color="primary" type="submit" disabled={guardando}>{guardando ? 'Guardando...' : 'Guardar'}</Button>
        </ModalFooter>
      </Form>
    </Modal>
  );
}
