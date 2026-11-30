
import { useState } from 'react';

import {
  Form,
  FormGroup,
  Label,
  Input,
  Row,
  Col,
  Button,
  Alert,
  Card,
  CardBody,
} from 'reactstrap';

import DetalleInsumosForm
  from './DetalleInsumosForm';

import CompraTotales
  from './CompraTotales';

import {
  hoy,
  sumarDias,
  totales,
  mensajeError,
} from '../compras.utils';

import {
  validarCompra,
} from '../compras.validaciones';

export default function CompraForm({
  catalogos,
  guardar,
  bloqueado = false,
}) {

  // Estado general de la factura

  const fechaActual = hoy();
  const fechaMin = sumarDias(fechaActual, -15);
  const fechaMax = sumarDias(fechaActual, 15);

  const [v, setV] = useState({
    proveedor_id: '',
    sucursal_id: '',
    numero_factura: '',
    fecha: fechaActual,
    condicion: 'CONTADO',
    tipo: 'COSTO',
    aplica_iva: true,
    items: [],
  });

  // Estados de procesamiento

  const [error, setError] = useState('');

  const [busy, setBusy] = useState(false);

  // Actualizar un campo

  const set = (k, x) =>
    setV(p => ({
      ...p,
      [k]: x,
    }));

  // Calculo de totales

  const t = totales(
    v.items,
    v.aplica_iva
  );

  // Enviar la factura

  async function enviar(e) {

    e.preventDefault();

    if (busy || bloqueado) {
      return;
    }

    setError('');
    setBusy(true);

    try {

      const body = validarCompra(v);

      if (
        body.condicion === 'CREDITO' &&
        t.total <= 0
      ) {
        throw new Error(
          'Una factura a crédito debe tener un total positivo.'
        );
      }

      if (!window.confirm(
        '¿Registrar esta factura? Se actualizará el inventario y, si es a crédito, la cuenta por pagar.'
      )) {
        return;
      }

      await guardar(body);

    } catch (e) {

      setError(
        mensajeError(e)
      );

    } finally {

      setBusy(false);

    }

  }

  // Configuracion de los selectores

  const grupos = [

    [
      'proveedor_id',
      'Proveedor',
      catalogos.proveedores,
      true,
    ],

    [
      'sucursal_id',
      'Sucursal',
      catalogos.sucursales,
      true,
    ],

    [
      'condicion',
      'Condición',
      [
        {
          id: 'CONTADO',
          nombre: 'Contado',
        },
        {
          id: 'CREDITO',
          nombre: 'Crédito',
        },
      ],
      false,
    ],

    [
      'tipo',
      'Clasificación',
      [
        {
          id: 'COSTO',
          nombre: 'Costo',
        },
        {
          id: 'GASTO',
          nombre: 'Gasto',
        },
      ],
      false,
    ],

  ];

  return (

    <Form onSubmit={enviar}>

      {error && (
        <Alert transition={{ timeout: 150, unmountOnExit: true }} color="danger">
          {error}
        </Alert>
      )}

      <fieldset disabled={busy}>

        {/* Informacion de factura */}

        <Card className="mb-3">

          <CardBody>

            <h2 className="h4">
              Información de factura
            </h2>

            {bloqueado && (

              <p className="compras-nota">

                Puedes revisar los campos y probar
                el cálculo con valores que ingreses.
                Los selectores de registros y el
                guardado requieren catálogos reales.

              </p>

            )}

            <Row>

              {/* Selectores */}

              {grupos.map(
                ([k, l, opts, esCatalogo]) => (

                  <Col md={6} key={k}>

                    <FormGroup>

                      <Label for={`comp-${k}`}>
                        {l} *
                      </Label>

                      <Input
                        id={`comp-${k}`}
                        type="select"
                        required
                        disabled={
                          esCatalogo && bloqueado
                        }
                        value={v[k]}
                        onChange={e =>
                          set(k, e.target.value)
                        }
                      >

                        <option value="">

                          {esCatalogo && bloqueado
                            ? 'Catálogo no disponible'
                            : 'Seleccione'}

                        </option>

                        {opts.map(x => (

                          <option
                            key={x.id}
                            value={x.id}
                          >
                            {x.nombre}
                          </option>

                        ))}

                      </Input>

                    </FormGroup>

                  </Col>

                )
              )}

              {/* Numero de factura */}

              <Col md={6}>

                <FormGroup>

                  <Label for="comp-numero">
                    Número de factura *
                  </Label>

                  <Input
                    id="comp-numero"
                    required
                    maxLength={60}
                    value={v.numero_factura}
                    onChange={e =>
                      set(
                        'numero_factura',
                        e.target.value
                      )
                    }
                  />

                </FormGroup>

              </Col>

              {/* Fecha de factura */}

              <Col md={6}>

                <FormGroup>

                  <Label for="comp-fecha">
                    Fecha *
                  </Label>

                  <Input
                    id="comp-fecha"
                    type="date"
                    required
                    min={fechaMin}
                    max={fechaMax}
                    value={v.fecha}
                    onChange={e =>
                      set(
                        'fecha',
                        e.target.value
                      )
                    }
                  />

                </FormGroup>

              </Col>

            </Row>

            {/* Aplicacion del IVA */}

            <FormGroup check>

              <Input
                id="comp-iva"
                type="checkbox"
                checked={v.aplica_iva}
                onChange={e =>
                  set(
                    'aplica_iva',
                    e.target.checked
                  )
                }
              />

              <Label check for="comp-iva">
                Aplicar IVA (13 % sobre subtotal)
              </Label>

            </FormGroup>

            {/* Informacion de compra al credito */}

            {v.condicion === 'CREDITO' && (

              <p className="mt-2 mb-0">

                El servidor generará la deuda
                según los días de crédito
                del proveedor.

              </p>

            )}

          </CardBody>

        </Card>

        {/* Detalle y resumen de compra */}

        <Row className="g-3">

          <Col xl={8}>

            <Card>

              <CardBody>

                <DetalleInsumosForm
                  items={v.items}
                  catalogo={catalogos.items}
                  onChange={x =>
                    set('items', x)
                  }
                  bloqueado={bloqueado}
                />

              </CardBody>

            </Card>

          </Col>

          <Col xl={4}>

            <CompraTotales
              {...t}
              estimado
            />

          </Col>

        </Row>

        {/* Boton de registro */}

        <Button
          type="submit"
          className="btn-accion mt-3"
          disabled={busy || bloqueado}
        >

          {busy
            ? 'Registrando…'
            : 'Registrar factura'}

        </Button>

      </fieldset>

    </Form>

  );

}
