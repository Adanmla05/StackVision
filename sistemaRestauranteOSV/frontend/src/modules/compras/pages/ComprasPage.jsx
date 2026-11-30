
import { useState } from 'react';

import {
  Card,
  CardBody,
  Input,
  Label,
  Row,
  Col,
  Button,
  Form,
  Alert,
} from 'reactstrap';

import { Link } from 'react-router-dom';

import MarcoCompras
  from '../components/MarcoCompras';

import EstadoConsulta
  from '../components/EstadoConsulta';

import CompraTable
  from '../components/CompraTable';

import useConsulta
  from '../useConsulta';

import { lista }
  from '../compras.utils';

import { listarCompras }
  from '../services/compras.service';

// Valores iniciales de filtros

const inicial = {
  condicion: '',
  tipo: '',
  desde: '',
  hasta: '',
};

export default function ComprasPage() {

  const [f, setF] = useState(inicial);

  const [aplicados, setAplicados] =
    useState(inicial);

  const [error, setError] =
    useState('');

  // Consulta al backend

  const consulta = useConsulta(
    s =>
      listarCompras(aplicados, s)
        .then(lista),
    [aplicados]
  );

  // Actualizar filtros

  const cambiar = e =>
    setF(p => ({
      ...p,
      [e.target.name]: e.target.value,
    }));

  // Aplicar filtros

  function buscar(e) {

    e.preventDefault();

    if (
      f.desde &&
      f.hasta &&
      f.desde > f.hasta
    ) {

      setError(
        'La fecha inicial no puede superar la final.'
      );

      return;

    }

    setError('');

    setAplicados({ ...f });

  }

  return (

    <MarcoCompras

      titulo="Facturas de compra"

      descripcion="Historial de adquisiciones, costos y gastos."

    >

      <Card>

        <CardBody>

          {/* Encabezado */}

          <div className="d-flex flex-wrap gap-2 justify-content-between align-items-center mb-3">

            <h2 className="h4 mb-0">
              Facturas registradas
            </h2>

            <Button
              color="primary"
              tag={Link}
              to="/compras/facturas/nueva"
            >
              + Nueva compra
            </Button>

          </div>

          {/* Filtros */}

          <Form
            onSubmit={buscar}
            className="compras-filtros"
          >

            <Row className="g-3">

              {[
                [
                  'condicion',
                  'Condición',
                  ['CONTADO', 'CREDITO'],
                ],
                [
                  'tipo',
                  'Clasificación',
                  ['COSTO', 'GASTO'],
                ],
              ].map(([k, l, opts]) => (

                <Col md={3} key={k}>

                  <Label for={`fil-${k}`}>
                    {l}
                  </Label>

                  <Input
                    id={`fil-${k}`}
                    type="select"
                    name={k}
                    value={f[k]}
                    onChange={cambiar}
                  >

                    <option value="">
                      Todos
                    </option>

                    {opts.map(v => (

                      <option key={v}>
                        {v}
                      </option>

                    ))}

                  </Input>

                </Col>

              ))}

              {[
                ['desde', 'Desde'],
                ['hasta', 'Hasta'],
              ].map(([k, l]) => (

                <Col md={3} key={k}>

                  <Label for={`fil-${k}`}>
                    {l}
                  </Label>

                  <Input
                    id={`fil-${k}`}
                    type="date"
                    name={k}
                    value={f[k]}
                    onChange={cambiar}
                  />

                </Col>

              ))}

            </Row>

            {error && (

              <Alert transition={{ timeout: 150, unmountOnExit: true }}
                color="warning"
                className="mt-2"
              >
                {error}
              </Alert>

            )}

            <div className="compras-acciones mt-3">

              <Button
                type="submit"
                color="primary"
              >
                Aplicar filtros
              </Button>

              <Button
                type="button"
                outline
                color="secondary"
                onClick={() => {

                  setF(inicial);

                  setAplicados({
                    ...inicial,
                  });

                  setError('');

                }}
              >
                Limpiar
              </Button>

            </div>

          </Form>

          {/* Estado y tabla */}

          <EstadoConsulta {...consulta} />

          <CompraTable consulta={consulta} />

        </CardBody>

      </Card>

    </MarcoCompras>

  );

}
