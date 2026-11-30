import { useState } from 'react';
import { Alert, Button, Col, Form, FormGroup, Input, Label, Row } from 'reactstrap';
import { validarProveedor } from '../compras.validaciones';
import { mensajeError } from '../compras.utils';

const campos = [['nombre','Nombre',150], ['nit','NIT',20], ['nrc','NRC',20], ['telefono','Teléfono',20], ['correo','Correo electrónico',120], ['direccion','Dirección',250]];

export default function ProveedorForm({ inicial = {}, guardar, bloqueado = false, textoBoton = 'Guardar proveedor' }) {
  const [v, setV] = useState(() => Object.fromEntries([...campos.map(([k]) => [k, inicial[k] ?? '']), ['dias_credito', inicial.dias_credito ?? 0]]));
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const cambiar = (k, valor) => setV(p => ({ ...p, [k]: valor }));
  async function enviar(e) {
    e.preventDefault();
    if (busy || bloqueado) return;
    setBusy(true); setError('');
    try { await guardar(validarProveedor(v)); }
    catch (e) { setError(mensajeError(e)); }
    finally { setBusy(false); }
  }
  return <Form onSubmit={enviar}>
    {error && <Alert transition={{ timeout: 150, unmountOnExit: true }} color="danger">{error}</Alert>}
    <fieldset disabled={busy || bloqueado}>
      <Row>{campos.map(([k, etiqueta, max]) => <Col md={6} key={k}>
        <FormGroup><Label for={`prov-${k}`}>{etiqueta}{k === 'nombre' ? ' *' : ''}</Label>
          <Input id={`prov-${k}`} type={k === 'correo' ? 'email' : k === 'telefono' ? 'tel' : 'text'} required={k === 'nombre'} maxLength={max} value={v[k]} onChange={e => cambiar(k,e.target.value)} />
        </FormGroup></Col>)}
        <Col md={6}><FormGroup><Label for="prov-dias">Días de crédito *</Label><Input id="prov-dias" type="number" min="0" max="32767" step="1" required value={v.dias_credito} onChange={e => cambiar('dias_credito',e.target.value)} /><small className="compras-nota">0 días para condiciones sin plazo de crédito.</small></FormGroup></Col>
      </Row>
      <Button type="submit" color="primary" disabled={busy || bloqueado}>{busy ? 'Guardando…' : textoBoton}</Button>
    </fieldset>
  </Form>;
}
