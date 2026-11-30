import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Alert, Badge, Button, ButtonGroup, Card, CardBody, Col, Row, Table } from 'reactstrap';
import Cargando from '../../../components/Cargando';
import MensajeError from '../../../components/MensajeError';
import { useApi } from '../../../hooks/useApi';
import { cambiarEstadoPlanilla, obtenerPlanilla } from '../../../services/rrhh.service';
import { dinero } from '../../../utils/formato';
import BoletaPago from '../components/BoletaPago';
import { COLOR_ESTADO, fechaCorta, nombrePeriodo } from '../rrhh.utils';

export default function PlanillaDetallePage() {
  const { id } = useParams();
  const [vista, setVista] = useState('tabla'); // 'tabla' | 'boletas'
  const [error, setError] = useState(null);
  const { datos: planilla, cargando, error: errorCarga, recargar } = useApi(() => obtenerPlanilla(id), [id]);

  const cambiarEstado = async (estado, pregunta) => {
    if (!window.confirm(pregunta)) return;
    setError(null);
    try {
      await cambiarEstadoPlanilla(id, estado);
      recargar();
    } catch (err) {
      setError(err.message);
    }
  };

  if (cargando) return <Cargando texto="Cargando planilla..." />;
  if (errorCarga) return <MensajeError mensaje={errorCarga} />;

  const editable = planilla.estado === 'GENERADA';
  const tarjetas = [
    { titulo: 'Salarios devengados', valor: planilla.total_devengado, clase: '' },
    { titulo: 'ISSS', valor: planilla.total_isss, clase: 'deduccion' },
    { titulo: 'AFP', valor: planilla.total_afp, clase: 'deduccion' },
    { titulo: 'Renta', valor: planilla.total_renta, clase: 'deduccion' },
    { titulo: 'Neto a pagar', valor: planilla.total_neto, clase: 'neto' },
  ];

  return (
    <>
      <div className="seccion-menta d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
        <div>
          <Link to="/rrhh/planillas" className="small no-imprimir">← Planillas</Link>
          <h4 className="mb-0">Planilla · {nombrePeriodo(planilla)} <Badge color={COLOR_ESTADO[planilla.estado]} className="fs-6 align-middle">{planilla.estado}</Badge></h4>
          <small>{planilla.sucursal?.nombre} · del {fechaCorta(planilla.fecha_inicio)} al {fechaCorta(planilla.fecha_fin)} · {planilla.cantidad_empleados} empleados</small>
        </div>
        <div className="d-flex flex-wrap gap-2 no-imprimir">
          <ButtonGroup>
            <Button color="outline-dorado" active={vista === 'tabla'} onClick={() => setVista('tabla')}>Planilla</Button>
            <Button color="outline-dorado" active={vista === 'boletas'} onClick={() => setVista('boletas')}>Boletas</Button>
          </ButtonGroup>
          <Button color="primary" onClick={() => window.print()}>Imprimir</Button>
          {editable && (
            <>
              <Button color="cta" onClick={() => cambiarEstado('PAGADA', '¿Marcar la planilla como pagada? Ya no podrá anularse.')}>Marcar pagada</Button>
              <Button color="danger" outline onClick={() => cambiarEstado('ANULADA', '¿Anular esta planilla? Podrá generarse de nuevo.')}>Anular</Button>
            </>
          )}
        </div>
      </div>

      <MensajeError mensaje={error} alCerrar={() => setError(null)} />
      {planilla.estado === 'ANULADA' && (
        <Alert transition={{ timeout: 150, unmountOnExit: true }} color="secondary" className="no-imprimir">
          Esta planilla está anulada. Para corregirla, genere de nuevo el mismo período desde <Link to="/rrhh/planillas">Planillas</Link>.
        </Alert>
      )}

      <Row className="g-3 mb-4 no-imprimir">
        {tarjetas.map((t) => (
          <Col key={t.titulo} xs={6} lg>
            <Card className={`tarjeta-dato ${t.clase} h-100`}><CardBody>
              <div className="text-muted small">{t.titulo}</div>
              <div className={`fs-5 fw-bold ${t.clase === 'deduccion' ? 'texto-deduccion' : ''} ${t.clase === 'neto' ? 'texto-neto' : ''}`}>{dinero(t.valor)}</div>
            </CardBody></Card>
          </Col>
        ))}
      </Row>

      {vista === 'tabla' ? (
        <Table responsive bordered className="tabla-og bg-white align-middle">
          <thead>
            <tr><th>Empleado</th><th>Puesto</th><th className="text-end">Devengado</th><th className="text-end">ISSS</th>
              <th className="text-end">AFP</th><th className="text-end">Base renta</th><th className="text-end">Renta</th>
              <th className="text-end">Deducciones</th><th className="text-end">Neto</th></tr>
          </thead>
          <tbody>
            {planilla.detalle.map((l) => (
              <tr key={l.id}>
                <td><div className="fw-semibold">{l.empleado_nombre}</div><div className="small text-muted">{l.empleado_dui}</div></td>
                <td>{l.puesto}</td>
                <td className="text-end">{dinero(l.salario_devengado)}</td>
                <td className="text-end texto-deduccion">{dinero(l.isss)}</td>
                <td className="text-end texto-deduccion">{dinero(l.afp)}</td>
                <td className="text-end">{dinero(l.base_renta)}</td>
                <td className="text-end texto-deduccion">{dinero(l.renta)}</td>
                <td className="text-end texto-deduccion">{dinero(l.total_deducciones)}</td>
                <td className="text-end texto-neto">{dinero(l.neto_pagar)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <th colSpan={2}>Totales</th>
              <td className="text-end">{dinero(planilla.total_devengado)}</td>
              <td className="text-end">{dinero(planilla.total_isss)}</td>
              <td className="text-end">{dinero(planilla.total_afp)}</td>
              <td></td>
              <td className="text-end">{dinero(planilla.total_renta)}</td>
              <td className="text-end">{dinero(planilla.total_deducciones)}</td>
              <td className="text-end">{dinero(planilla.total_neto)}</td>
            </tr>
          </tfoot>
        </Table>
      ) : (
        planilla.detalle.map((l) => <BoletaPago key={l.id} linea={l} planilla={planilla} />)
      )}
    </>
  );
}
