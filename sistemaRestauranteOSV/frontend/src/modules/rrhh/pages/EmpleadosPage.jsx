import { useMemo, useState } from 'react';
import { Badge, Button, Card, CardBody, Col, Input, Row, Table } from 'reactstrap';
import Cargando from '../../../components/Cargando';
import MensajeError from '../../../components/MensajeError';
import { useApi } from '../../../hooks/useApi';
import { actualizarEmpleado, eliminarEmpleado, listarCatalogos, listarEmpleados } from '../../../services/rrhh.service';
import { dinero, sumarDinero } from '../../../utils/formato';
import EmpleadoForm from '../components/EmpleadoForm';
import { colorPuesto, fechaCorta, nombreCompleto } from '../rrhh.utils';

export default function EmpleadosPage() {
  const [sucursalId, setSucursalId] = useState('');
  const [puestoId, setPuestoId] = useState('');
  const [verInactivos, setVerInactivos] = useState(false);
  const [busqueda, setBusqueda] = useState('');
  const [editando, setEditando] = useState(undefined); // undefined = cerrado, null = nuevo, objeto = editar
  const [eliminandoId, setEliminandoId] = useState(null);
  const [error, setError] = useState(null);

  const catalogos = useApi(() => listarCatalogos(), []);
  const lista = useApi(
    () => listarEmpleados({ sucursal_id: sucursalId, puesto_id: puestoId, activo: verInactivos ? '' : 'true' }),
    [sucursalId, puestoId, verInactivos]
  );

  const puestos = catalogos.datos?.puestos ?? [];
  const sucursales = catalogos.datos?.sucursales ?? [];
  const empleados = lista.datos ?? [];
  const texto = busqueda.trim().toLowerCase();
  const visibles = empleados.filter((e) => nombreCompleto(e).toLowerCase().includes(texto) || e.dui.includes(texto));

  const resumen = useMemo(() => {
    const activos = empleados.filter((e) => e.activo);
    return {
      cantidad: activos.length,
      porPuesto: puestos
        .map((p) => ({ nombre: p.nombre, cantidad: activos.filter((e) => e.puesto_id === p.id).length }))
        .filter((p) => p.cantidad > 0),
      costoQuincenal: sumarDinero(activos.map((e) => Number(e.salario) / 2)),
    };
  }, [empleados, puestos]);

  const cambiarEstado = async (empleado) => {
    const accion = empleado.activo ? 'desactivar' : 'reactivar';
    if (!window.confirm(`¿Seguro que desea ${accion} a ${nombreCompleto(empleado)}?`)) return;
    setError(null);
    try {
      await actualizarEmpleado(empleado.id, { activo: !empleado.activo });
      lista.recargar();
    } catch (err) {
      setError(err.message);
    }
  };

  const eliminar = async (empleado) => {
    if (!window.confirm(`¿Eliminar permanentemente a ${nombreCompleto(empleado)}? Esta acción no se puede deshacer.`)) return;
    setError(null);
    setEliminandoId(empleado.id);
    try {
      await eliminarEmpleado(empleado.id);
      lista.recargar();
    } catch (err) {
      setError(err.message);
    } finally {
      setEliminandoId(null);
    }
  };

  if (catalogos.cargando) return <Cargando texto="Cargando catálogos..." />;

  return (
    <>
      <div className="seccion-menta d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
        <div>
          <h4 className="mb-0">Empleados</h4>
          <small>Personal de todas las sucursales</small>
        </div>
        <Button color="cta" onClick={() => setEditando(null)} disabled={puestos.length === 0}>+ Nuevo empleado</Button>
      </div>

      <MensajeError mensaje={catalogos.error} />
      {puestos.length === 0 && !catalogos.error && (
        <MensajeError mensaje="No hay puestos registrados: ejecute los seeders de RRHH (npm run db:seed)." />
      )}

      <Row className="g-3 mb-4">
        <Col sm={6} lg={3}>
          <Card className="tarjeta-dato h-100"><CardBody>
            <div className="text-muted small">Empleados activos</div>
            <div className="fs-3 fw-bold">{resumen.cantidad}</div>
          </CardBody></Card>
        </Col>
        <Col sm={6} lg={6}>
          <Card className="tarjeta-dato h-100"><CardBody>
            <div className="text-muted small mb-1">Por puesto</div>
            {resumen.porPuesto.map((r) => (
              <Badge key={r.nombre} color={colorPuesto(r.nombre)} pill className="me-2 mb-1 fw-semibold">{r.nombre}: {r.cantidad}</Badge>
            ))}
          </CardBody></Card>
        </Col>
        <Col sm={12} lg={3}>
          <Card className="tarjeta-dato neto h-100"><CardBody>
            <div className="text-muted small">Salarios por quincena (bruto)</div>
            <div className="fs-3 fw-bold texto-neto">{dinero(resumen.costoQuincenal)}</div>
          </CardBody></Card>
        </Col>
      </Row>

      <div className="d-flex flex-wrap gap-2 align-items-center mb-3">
        <Input type="select" aria-label="Sucursal" style={{ maxWidth: 220 }} value={sucursalId} onChange={(e) => setSucursalId(e.target.value)}>
          <option value="">Todas las sucursales</option>
          {sucursales.map((s) => <option key={s.id} value={s.id}>{s.nombre}</option>)}
        </Input>
        <Input type="select" aria-label="Puesto" style={{ maxWidth: 220 }} value={puestoId} onChange={(e) => setPuestoId(e.target.value)}>
          <option value="">Todos los puestos</option>
          {puestos.map((p) => <option key={p.id} value={p.id}>{p.nombre}</option>)}
        </Input>
        <Input type="search" placeholder="Buscar por nombre o DUI" style={{ maxWidth: 240 }} value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
        <div className="form-check form-switch ms-auto">
          <Input id="ver-inactivos" type="switch" className="form-check-input" checked={verInactivos} onChange={(e) => setVerInactivos(e.target.checked)} />
          <label className="form-check-label" htmlFor="ver-inactivos">Mostrar inactivos</label>
        </div>
      </div>

      <MensajeError mensaje={error ?? lista.error} alCerrar={() => setError(null)} />
      {lista.cargando ? <Cargando texto="Cargando empleados..." /> : (
        <Table responsive hover className="tabla-og bg-white align-middle">
          <thead>
            <tr><th>Nombre</th><th>DUI</th><th>Puesto</th><th>Sucursal</th><th className="text-end">Salario mensual</th>
              <th className="text-end">Quincenal</th><th>Ingreso</th><th>Estado</th><th></th></tr>
          </thead>
          <tbody>
            {visibles.length === 0 && <tr><td colSpan={9} className="text-center text-muted py-4">No hay empleados con esos filtros.</td></tr>}
            {visibles.map((e) => (
              <tr key={e.id} className={e.activo ? '' : 'fila-inactiva'}>
                <td className="fw-semibold">{nombreCompleto(e)}</td>
                <td className="text-nowrap">{e.dui}</td>
                <td><Badge color={colorPuesto(e.puesto?.nombre)}>{e.puesto?.nombre}</Badge></td>
                <td>{e.sucursal?.nombre}</td>
                <td className="text-end">{dinero(e.salario)}</td>
                <td className="text-end">{dinero(Number(e.salario) / 2)}</td>
                <td>{fechaCorta(e.fecha_ingreso)}</td>
                <td>{e.activo ? <Badge color="menta">Activo</Badge> : <Badge color="secondary">Inactivo</Badge>}</td>
                <td className="text-end text-nowrap">
                  <Button size="sm" color="outline-dorado" className="me-2" onClick={() => setEditando(e)}>Editar</Button>
                  <Button size="sm" color={e.activo ? 'secondary' : 'primary'} outline={e.activo} className="me-2" onClick={() => cambiarEstado(e)}>
                    {e.activo ? 'Desactivar' : 'Reactivar'}
                  </Button>
                  <Button size="sm" color="danger" outline disabled={eliminandoId === e.id} onClick={() => eliminar(e)}>
                    {eliminandoId === e.id ? 'Eliminando...' : 'Eliminar'}
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}

      {editando !== undefined && (
        <EmpleadoForm empleado={editando} catalogos={{ puestos, sucursales }}
          sucursalPorDefecto={sucursalId || sucursales[0]?.id}
          alCerrar={() => setEditando(undefined)}
          alGuardar={() => { setEditando(undefined); lista.recargar(); }} />
      )}
    </>
  );
}
