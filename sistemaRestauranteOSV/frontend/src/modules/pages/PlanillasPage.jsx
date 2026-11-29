import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Badge, Button, Card, CardBody, CardHeader, Col, Form, FormGroup, Input, Label, Row, Table } from 'reactstrap';
import Cargando from '../../../components/common/Cargando';
import MensajeError from '../../../components/common/MensajeError';
import { useApi } from '../../../hooks/useApi';
import { generarPlanilla, listarCatalogos, listarParametros, listarPlanillas } from '../../../services/rrhh.service';
import { dinero } from '../../../utils/formato';
import { COLOR_ESTADO, MESES, fechaCorta, nombrePeriodo } from '../rrhh.utils';

const hoy = new Date();
const formularioInicial = () => ({
  sucursal_id: '',
  anio: hoy.getFullYear(),
  mes: hoy.getMonth() + 1,
  quincena: hoy.getDate() <= 15 ? 1 : 2,
});
const tope = (valor) => (valor === null ? 'sin tope' : `tope ${dinero(valor)} mensual`);
const porcentaje = (fraccion) => `${(Number(fraccion) * 100).toFixed(2).replace(/\.?0+$/, '')} %`;

export default function PlanillasPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState(formularioInicial);
  const [filtroSucursal, setFiltroSucursal] = useState('');
  const [filtroAnio, setFiltroAnio] = useState(hoy.getFullYear());
  const [parametros, setParametros] = useState(null);
  const [error, setError] = useState(null);
  const [generando, setGenerando] = useState(false);

  const catalogos = useApi(() => listarCatalogos(), []);
  const planillas = useApi(
    () => listarPlanillas({ sucursal_id: filtroSucursal, anio: filtroAnio }),
    [filtroSucursal, filtroAnio]
  );
  const sucursales = catalogos.datos?.sucursales ?? [];

  // Parámetros legales vigentes (forma .then/.catch de manejar una promesa)
  useEffect(() => {
    listarParametros()
      .then(setParametros)
      .catch((e) => setError(e.message));
  }, []);

  // Cuando llegan las sucursales, propone la primera para generar
  useEffect(() => {
    if (sucursales.length > 0 && form.sucursal_id === '') {
      setForm((actual) => ({ ...actual, sucursal_id: sucursales[0].id }));
    }
  }, [sucursales, form.sucursal_id]);

  const cambiar = (e) => setForm({ ...form, [e.target.name]: Number(e.target.value) });

  const generar = async (e) => {
    e.preventDefault();
    const sucursal = sucursales.find((s) => s.id === form.sucursal_id);
    const periodo = `${form.quincena === 1 ? '1.ª' : '2.ª'} quincena de ${MESES[form.mes - 1].toLowerCase()} ${form.anio}`;
    if (!window.confirm(`¿Generar la planilla (${periodo}) para ${sucursal?.nombre}?`)) return;
    setError(null);
    setGenerando(true);
    try {
      const planilla = await generarPlanilla(form);
      navigate(`/rrhh/planillas/${planilla.id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setGenerando(false);
    }
  };

  if (catalogos.cargando) return <Cargando texto="Cargando catálogos..." />;

  return (
    <>
      <div className="seccion-menta mb-4">
        <h4 className="mb-0">Planilla quincenal</h4>
        <small>ISSS, AFP y retención de renta con los parámetros vigentes guardados en la base de datos</small>
      </div>

      <Row className="g-4 mb-4">
        <Col lg={7}>
          <Card className="h-100">
            <CardHeader className="fw-semibold">Generar planilla</CardHeader>
            <CardBody>
              <MensajeError mensaje={error ?? catalogos.error} alCerrar={() => setError(null)} />
              <Form onSubmit={generar}>
                <Row className="g-3 align-items-end">
                  <Col sm={12}>
                    <FormGroup className="mb-0">
                      <Label for="sucursal_id">Sucursal</Label>
                      <Input id="sucursal_id" name="sucursal_id" type="select" required value={form.sucursal_id} onChange={cambiar}>
                        {sucursales.map((s) => <option key={s.id} value={s.id}>{s.nombre}</option>)}
                      </Input>
                    </FormGroup>
                  </Col>
                  <Col sm={3}>
                    <FormGroup className="mb-0">
                      <Label for="anio">Año</Label>
                      <Input id="anio" name="anio" type="number" min="2020" max="2100" required value={form.anio} onChange={cambiar} />
                    </FormGroup>
                  </Col>
                  <Col sm={4}>
                    <FormGroup className="mb-0">
                      <Label for="mes">Mes</Label>
                      <Input id="mes" name="mes" type="select" value={form.mes} onChange={cambiar}>
                        {MESES.map((nombre, i) => <option key={nombre} value={i + 1}>{nombre}</option>)}
                      </Input>
                    </FormGroup>
                  </Col>
                  <Col sm={5}>
                    <FormGroup className="mb-0">
                      <Label for="quincena">Quincena</Label>
                      <Input id="quincena" name="quincena" type="select" value={form.quincena} onChange={cambiar}>
                        <option value={1}>1.ª (del 1 al 15)</option>
                        <option value={2}>2.ª (del 16 a fin de mes)</option>
                      </Input>
                    </FormGroup>
                  </Col>
                </Row>
                <Button color="cta" size="lg" type="submit" className="mt-4" disabled={generando || sucursales.length === 0}>
                  {generando ? 'Calculando...' : 'Generar planilla'}
                </Button>
              </Form>
            </CardBody>
          </Card>
        </Col>
        <Col lg={5}>
          <Card className="h-100">
            <CardHeader className="fw-semibold">Parámetros legales vigentes</CardHeader>
            <CardBody className="p-0">
              {!parametros ? <div className="p-3"><Cargando /></div> : (
                <>
                  <div className="p-3 small">
                    ISSS {porcentaje(parametros.isss.valor)} ({tope(parametros.isss.tope)}) ·
                    AFP {porcentaje(parametros.afp.valor)} ({tope(parametros.afp.tope)})
                  </div>
                  <Table size="sm" className="tabla-og mb-0">
                    <thead><tr><th>Desde</th><th>Hasta</th><th>%</th><th>Exceso de</th><th>Cuota</th></tr></thead>
                    <tbody>
                      {parametros.tramos.map((t) => (
                        <tr key={t.id}>
                          <td>{dinero(t.desde)}</td><td>{t.hasta === null ? 'En adelante' : dinero(t.hasta)}</td>
                          <td>{porcentaje(t.porcentaje)}</td><td>{dinero(t.exceso_sobre)}</td><td>{dinero(t.cuota_fija)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </>
              )}
            </CardBody>
          </Card>
        </Col>
      </Row>

      <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
        <h5 className="mb-0 me-auto">Planillas generadas</h5>
        <Input type="select" aria-label="Filtrar por sucursal" style={{ width: 220 }} value={filtroSucursal} onChange={(e) => setFiltroSucursal(e.target.value)}>
          <option value="">Todas las sucursales</option>
          {sucursales.map((s) => <option key={s.id} value={s.id}>{s.nombre}</option>)}
        </Input>
        <Label for="filtro-anio" className="mb-0">Año</Label>
        <Input id="filtro-anio" type="number" style={{ width: 110 }} value={filtroAnio} onChange={(e) => setFiltroAnio(Number(e.target.value))} />
      </div>
      <MensajeError mensaje={planillas.error} />
      {planillas.cargando ? <Cargando /> : (
        <Table responsive hover className="tabla-og bg-white align-middle">
          <thead>
            <tr><th>Período</th><th>Sucursal</th><th>Estado</th><th className="text-end">Empleados</th>
              <th className="text-end">Devengado</th><th className="text-end">Deducciones</th><th className="text-end">Neto a pagar</th><th></th></tr>
          </thead>
          <tbody>
            {(planillas.datos ?? []).length === 0 && (
              <tr><td colSpan={8} className="text-center text-muted py-4">Aún no hay planillas con esos filtros.</td></tr>
            )}
            {(planillas.datos ?? []).map((p) => (
              <tr key={p.id} className={p.estado === 'ANULADA' ? 'fila-inactiva' : ''}>
                <td><div className="fw-semibold">{nombrePeriodo(p)}</div><div className="small text-muted">{fechaCorta(p.fecha_inicio)} – {fechaCorta(p.fecha_fin)}</div></td>
                <td>{p.sucursal?.nombre}</td>
                <td><Badge color={COLOR_ESTADO[p.estado]}>{p.estado}</Badge></td>
                <td className="text-end">{p.cantidad_empleados}</td>
                <td className="text-end">{dinero(p.total_devengado)}</td>
                <td className="text-end texto-deduccion">−{dinero(p.total_deducciones)}</td>
                <td className="text-end texto-neto">{dinero(p.total_neto)}</td>
                <td className="text-end"><Button size="sm" color="outline-dorado" tag={Link} to={`/rrhh/planillas/${p.id}`}>Ver detalle</Button></td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </>
  );
}
