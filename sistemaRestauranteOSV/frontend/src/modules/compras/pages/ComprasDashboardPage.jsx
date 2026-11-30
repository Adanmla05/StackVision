
import {
  Card,
  CardBody,
  Row,
  Col,
  Button,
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

// Servicios del modulo

import {
  comprasService,
} from '../services/compras.service';

import {
  proveedoresService,
} from '../services/proveedores.service';

import {
  cuentasService,
} from '../services/cuentasPorPagar.service';

// Funciones auxiliares

import {
  lista,
  moneda,
  hoy,
} from '../compras.utils';


// ==========================================
// CONSULTAR TODAS LAS CUENTAS POR PAGAR
// ==========================================

async function todasLasCuentas(signal) {

  const cuentas = [];

  const ids = new Set();

  const limite = 100;

  // Consultar las paginas disponibles

  for (
    let pagina = 1;
    pagina <= 100;
    pagina++
  ) {

    // Verificar cancelacion

    if (signal?.aborted) {

      throw new DOMException(
        'Consulta cancelada',
        'AbortError'
      );

    }

    // Obtener una pagina de cuentas

    const parte = lista(

      await cuentasService.listar(
        {
          pagina,
          limite,
        },
        signal
      )

    );

    // Evitar registros duplicados

    for (const cuenta of parte) {

      const id = String(cuenta.id);

      if (
        cuenta.id == null ||
        ids.has(id)
      ) {

        throw new Error(
          'No se pudo verificar la paginación de cuentas.'
        );

      }

      ids.add(id);

      cuentas.push(cuenta);

    }

    // Comprobar si llegamos a la ultima pagina

    if (parte.length < limite) {

      return cuentas;

    }

  }

  // No mostrar un total incompleto

  throw new Error(
    'No se pudo obtener el total de cuentas dentro del límite de consulta.'
  );

}


// ==========================================
// SUMAR IMPORTES MONETARIOS
// ==========================================

function sumarImportes(registros, campo) {

  const totalCentavos = registros.reduce(

    (acumulado, registro) => {

      const valor = registro[campo];

      if (
        valor == null ||
        valor === '' ||
        !Number.isFinite(Number(valor)) ||
        Number(valor) < 0
      ) {

        throw new Error(
          'Importe no disponible.'
        );

      }

      const centavos = Math.round(
        Number(valor) * 100
      );

      const siguiente =
        acumulado + centavos;

      if (!Number.isSafeInteger(siguiente)) {

        throw new Error(
          'El importe supera el límite de cálculo.'
        );

      }

      return siguiente;

    },

    0

  );

  return totalCentavos / 100;

}


// ==========================================
// OBTENER VALOR DE UN INDICADOR
// ==========================================

function valorIndicador(
  consulta,
  calcular
) {

  if (
    !consulta.data ||
    consulta.cargando ||
    consulta.error
  ) {

    return '—';

  }

  try {

    return calcular(
      consulta.data
    );

  } catch {

    return '—';

  }

}


// ==========================================
// TARJETA DE INDICADOR
// ==========================================

function Indicador({

  titulo,

  valor,

  consulta,

  color,

}) {

  return (

    <Card

      className="indicador h-100"

      style={{
        borderTopColor: color,
      }}

    >

      <CardBody>

        <small className="text-muted">

          {titulo}

        </small>

        <div className="fs-3 fw-bold my-2">

          {valor}

        </div>

        <p className="compras-nota mb-0">

          {consulta.cargando

            ? 'Consultando…'

            : consulta.error || valor === '—'

              ? 'No disponible'

              : 'Datos de la API'}

        </p>

      </CardBody>

    </Card>

  );

}


// ==========================================
// PAGINA PRINCIPAL DE COMPRAS
// ==========================================

export default function ComprasDashboardPage() {

  // Consultar las facturas de compra

  const compras = useConsulta(

    signal =>

      comprasService
        .listar({}, signal)
        .then(lista)

  );


  // Consultar los proveedores

  const proveedores = useConsulta(

    signal =>

      proveedoresService
        .listar({}, signal)
        .then(lista)

  );


  // Consultar las cuentas por pagar

  const cuentas = useConsulta(

    todasLasCuentas

  );


  // Obtener el mes actual

  const mesActual = hoy().slice(0, 7);


  // ========================================
  // CALCULAR LOS INDICADORES
  // ========================================

  const comprasMes = valorIndicador(

    compras,

    registros => {

      // Comprobar las fechas recibidas

      if (registros.some(c =>
        !/^\d{4}-\d{2}-\d{2}/.test(
          String(c.fecha ?? '')
        )
      )) {

        throw new Error(
          'Fecha de compra no disponible.'
        );

      }

      // Filtrar las compras del mes actual

      const filtradas = registros.filter(

        compra =>

          String(compra.fecha)
            .startsWith(mesActual)

      );

      return moneda(

        sumarImportes(
          filtradas,
          'total'
        )

      );

    }

  );


  const cantidadProveedores = valorIndicador(

    proveedores,

    registros => registros.length

  );


  const saldoPendiente = valorIndicador(

    cuentas,

    registros => moneda(

      sumarImportes(
        registros,
        'saldo'
      )

    )

  );


  const cuentasVencidas = valorIndicador(

    cuentas,

    registros => {

      if (registros.some(c =>
        ![
          'PENDIENTE',
          'VENCIDA',
          'PAGADA',
        ].includes(c.estado)
      )) {

        throw new Error(
          'Estado de cuenta no disponible.'
        );

      }

      return registros.filter(

        cuenta =>

          cuenta.estado === 'VENCIDA'

      ).length;

    }

  );


  // Configuracion de las tarjetas

  const indicadores = [

    {
      titulo: 'Compras del mes',
      valor: comprasMes,
      consulta: compras,
      color: '#E89305',
    },

    {
      titulo: 'Proveedores',
      valor: cantidadProveedores,
      consulta: proveedores,
      color: '#A3CEBA',
    },

    {
      titulo: 'Saldo pendiente',
      valor: saldoPendiente,
      consulta: cuentas,
      color: '#E8AA07',
    },

    {
      titulo: 'Cuentas vencidas',
      valor: cuentasVencidas,
      consulta: cuentas,
      color: '#E63726',
    },

  ];


  // ========================================
  // COMPRAS RECIENTES
  // ========================================

  const recientes = {

    ...compras,

    data:

      compras.data && !compras.error

        ? [...compras.data]

          .sort((a, b) => {

            const porFecha = String(
              b.fecha ?? ''
            ).localeCompare(
              String(a.fecha ?? '')
            );

            return porFecha ||
              Number(b.id) - Number(a.id);

          })

          .slice(0, 5)

        : null,

  };


  // ========================================
  // ACTUALIZAR LAS CONSULTAS
  // ========================================

  const consultando =

    compras.cargando ||

    proveedores.cargando ||

    cuentas.cargando;


  function actualizarResumen() {

    compras.reintentar();

    proveedores.reintentar();

    cuentas.reintentar();

  }


  // ========================================
  // INTERFAZ DEL DASHBOARD
  // ========================================

  return (

    <MarcoCompras

      titulo="Compras y proveedores"

      descripcion="Control de adquisiciones, costos y obligaciones del restaurante."

    >

      {/* ACCESOS RAPIDOS */}

      <div className="d-flex flex-wrap gap-2 justify-content-between align-items-center mb-4">

        <div className="compras-acciones">

          <Button
            color="primary"
            tag={Link}
            to="/compras/facturas/nueva"
          >

            + Nueva compra

          </Button>

          <Button
            outline
            color="secondary"
            tag={Link}
            to="/compras/proveedores/nuevo"
          >

            + Nuevo proveedor

          </Button>

          <Button
            outline
            color="secondary"
            tag={Link}
            to="/compras/cuentas-por-pagar"
          >

            Consultar cuentas

          </Button>

        </div>


        {/* ACTUALIZAR INFORMACION */}

        <Button
          type="button"
          outline
          color="secondary"
          disabled={consultando}
          onClick={actualizarResumen}
        >

          {consultando

            ? 'Consultando…'

            : 'Actualizar resumen'}

        </Button>

      </div>


      {/* INDICADORES FINANCIEROS */}

      <Row className="g-3 mb-4">

        {indicadores.map(indicador => (

          <Col
            sm={6}
            xl={3}
            key={indicador.titulo}
          >

            <Indicador

              {...indicador}

            />

          </Col>

        ))}

      </Row>


      {/* COMPRAS RECIENTES */}

      <Card className="mb-3">

        <CardBody>

          <div className="d-flex flex-wrap gap-2 justify-content-between align-items-center mb-3">

            <h2 className="h4 mb-0">

              Compras recientes

            </h2>

            <Button
              size="sm"
              outline
              color="secondary"
              tag={Link}
              to="/compras/facturas"
            >

              Ver todas las facturas

            </Button>

          </div>

          <EstadoConsulta

            {...compras}

          />

          <CompraTable

            consulta={recientes}

          />

        </CardBody>

      </Card>


      {/* ERRORES DE OTRAS CONSULTAS */}

      {(proveedores.error ||
        cuentas.error) && (

          <Card>

            <CardBody>

              <h2 className="h5">

                Estado de otras consultas

              </h2>

              {proveedores.error && (

                <>

                  <h3 className="h6 mt-3">

                    Proveedores

                  </h3>

                  <EstadoConsulta

                    {...proveedores}

                  />

                </>

              )}

              {cuentas.error && (

                <>

                  <h3 className="h6 mt-3">

                    Cuentas por pagar

                  </h3>

                  <EstadoConsulta

                    {...cuentas}

                  />

                </>

              )}

            </CardBody>

          </Card>

        )}

    </MarcoCompras>

  );

}
