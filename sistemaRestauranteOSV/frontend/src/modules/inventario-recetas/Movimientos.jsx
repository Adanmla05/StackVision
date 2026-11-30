import React, { useState, useEffect } from 'react';
import {
    Card, CardBody, Row, Col, Table, Badge, Button, Form,
    FormGroup, Label, Input, Alert, Spinner
} from 'reactstrap';
import { crearServicioInventario } from './inventario.service.js';

export default function Movimientos({
    token, usuario, crearServicio = crearServicioInventario
}) {
    const [catalogos, setCatalogos] = useState(null);
    const [sucursalId, setSucursalId] = useState('');
    const [itemId, setItemId] = useState('');
    const [tipo, setTipo] = useState('ENTRADA');
    const [cantidad, setCantidad] = useState('');
    const [referencia, setReferencia] = useState('');
    const [filtroItem, setFiltroItem] = useState('');
    const [consulta, setConsulta] = useState(null);
    const [errorCarga, setErrorCarga] = useState('');
    const [error, setError] = useState('');
    const [mensaje, setMensaje] = useState('');
    const [guardando, setGuardando] = useState(false);
    const [reintento, setReintento] = useState(0);
    const [revision, setRevision] = useState(0);
    const rol = usuario?.rol;
    const sucursalUsuario = usuario?.sucursal_id;
    const puedeGestionar = ['ADMIN', 'GERENTE', 'BODEGUERO'].includes(rol);

    useEffect(() => {
        setCatalogos(null);
        setConsulta(null);
        setSucursalId('');
        setItemId('');
        setFiltroItem('');
        setErrorCarga('');
        setError('');
        setMensaje('');
        if (!token || !rol) return;
        let vigente = true;
        async function cargarCatalogos() {
            try {
                const servicio = crearServicio(token);
                const [datos, insumos] = await Promise.all([
                    servicio.obtenerCatalogos(), servicio.obtenerInsumos()
                ]);
                const sucursales = datos.sucursales.filter(s =>
                    rol === 'ADMIN' || Number(s.id) === Number(sucursalUsuario));
                if (!sucursales.length) throw new Error('No hay sucursales autorizadas.');
                if (vigente) {
                    setCatalogos({ sucursales, insumos, unidades: datos.unidades });
                    setSucursalId(String(sucursales[0].id));
                }
            } catch (e) {
                if (vigente) setErrorCarga(e.message);
            }
        }
        cargarCatalogos();
        return () => { vigente = false; };
    }, [token, rol, sucursalUsuario, crearServicio, reintento]);

    const clave = `${sucursalId}:${filtroItem}:${revision}`;
    useEffect(() => {
        if (!token || !rol || !catalogos || !sucursalId) return;
        let vigente = true;
        setConsulta(null);
        async function cargarMovimientos() {
            try {
                const servicio = crearServicio(token);
                const [inventario, historial] = await Promise.all([
                    servicio.obtenerInventario(sucursalId),
                    servicio.obtenerMovimientos(sucursalId, filtroItem)
                ]);
                if (vigente) setConsulta({ clave, inventario, historial });
            } catch (e) {
                if (vigente) setConsulta({ clave, error: e.message });
            }
        }
        cargarMovimientos();
        return () => { vigente = false; };
    }, [token, rol, catalogos, sucursalId, filtroItem, crearServicio, clave]);

    const actual = consulta?.clave === clave ? consulta : null;
    const existencia = actual?.inventario?.find(i => Number(i.item_id) === Number(itemId));
    const stockActual = Number(existencia?.stock_actual || 0);
    const stockMinimo = Number(existencia?.stock_minimo || 0);
    const listo = !!actual && !actual.error;

    function obtenerNombre(id) {
        return catalogos?.insumos.find(i => Number(i.id) === Number(id))?.nombre || `Insumo ${id}`;
    }
    function obtenerUnidad(id) {
        const item = catalogos?.insumos.find(i => Number(i.id) === Number(id));
        return catalogos?.unidades.find(u => Number(u.id) === Number(item?.unidad_id))?.abreviatura || '-';
    }
    function limpiarMensajes() {
        setError('');
        setMensaje('');
    }
    async function registrarMovimiento(e) {
        e.preventDefault();
        if (!puedeGestionar || guardando || !listo) return;
        limpiarMensajes();
        const insumo = catalogos.insumos.find(i => String(i.id) === itemId && i.activo);
        if (!insumo) { setError('Seleccioná un insumo activo.'); return; }
        const valor = Number(cantidad);
        if (!/^\d+(\.\d{1,3})?$/.test(cantidad) || !Number.isFinite(valor) ||
            valor < 0 || valor > 99999999999.999 || (tipo !== 'MINIMO' && valor === 0)) {
            setError('Ingresá una cantidad válida de hasta tres decimales.'); return;
        }
        if (tipo === 'MINIMO' && !existencia) {
            setError('El insumo aún no tiene inventario en esta sucursal.'); return;
        }
        if (tipo !== 'MINIMO' && referencia.trim().length > 80) {
            setError('La referencia admite hasta 80 caracteres.'); return;
        }
        setGuardando(true);
        try {
            const servicio = crearServicio(token);
            if (tipo === 'MINIMO') {
                await servicio.actualizarMinimo(sucursalId, itemId, cantidad);
            } else {
                await servicio.registrarMovimiento(sucursalId, itemId, {
                    tipo, cantidad, referencia: referencia.trim() || 'AJUSTE MANUAL'
                });
            }
            setMensaje(tipo === 'MINIMO' ? 'Stock mínimo actualizado correctamente.' : 'Movimiento procesado correctamente.');
            setCantidad('');
            setReferencia('');
            setRevision(n => n + 1);
        } catch (e) {
            setError(`${e.message} Verificá las existencias y el historial antes de intentar otro registro.`);
            setRevision(n => n + 1);
        } finally {
            setGuardando(false);
        }
    }

    if (!token || !rol) return <Alert transition={{ timeout: 150, unmountOnExit: true }} color="warning" className="m-4">Iniciá sesión para consultar los movimientos.</Alert>;
    if (errorCarga) return <Alert transition={{ timeout: 150, unmountOnExit: true }} color="danger" className="m-4">
        <p>{errorCarga}</p><Button color="primary" onClick={() => setReintento(n => n + 1)}>Reintentar</Button>
    </Alert>;
    if (!catalogos) return <div className="text-center py-5"><Spinner color="success" /><p>Cargando catálogos...</p></div>;

    return (
        <div className="container-fluid py-4">
            <div className="seccion-menta mb-4">
                <h2>Kardex y movimientos</h2>
                <p className="mb-0">Control de entradas, salidas y ajustes de inventario.</p>
            </div>
            <Card className="mb-4"><CardBody>
                <FormGroup className="mb-0">
                    <Label for="sucursalMovimiento">Sucursal</Label>
                    <Input id="sucursalMovimiento" type="select" value={sucursalId} disabled={guardando}
                        onChange={e => { setSucursalId(e.target.value); limpiarMensajes(); }}>
                        {catalogos.sucursales.map(s => <option key={s.id} value={s.id}>{s.nombre}</option>)}
                    </Input>
                </FormGroup>
            </CardBody></Card>
            {actual?.error && <Alert transition={{ timeout: 150, unmountOnExit: true }} color="danger">
                <p>{actual.error}</p><Button color="primary" disabled={guardando} onClick={() => setRevision(n => n + 1)}>Volver a consultar</Button>
            </Alert>}
            {!actual && <div className="text-center mb-3"><Spinner size="sm" /> Cargando existencias y movimientos...</div>}
            {puedeGestionar ? <Card className="mb-4"><CardBody>
                <h5>Registrar movimiento</h5>
                {error && <Alert transition={{ timeout: 150, unmountOnExit: true }} color="danger">{error}</Alert>}
                {mensaje && <Alert transition={{ timeout: 150, unmountOnExit: true }} color="success">{mensaje}</Alert>}
                <Form onSubmit={registrarMovimiento}>
                    <fieldset disabled={guardando}>
                        <Row>
                            <Col md="6"><FormGroup>
                                <Label for="insumoMovimiento">Insumo</Label>
                                <Input id="insumoMovimiento" type="select" value={itemId} required
                                    onChange={e => { setItemId(e.target.value); limpiarMensajes(); }}>
                                    <option value="">Seleccionar insumo</option>
                                    {catalogos.insumos.filter(i => i.activo).map(i => <option key={i.id} value={i.id}>{i.nombre}</option>)}
                                </Input>
                            </FormGroup></Col>
                            <Col md="6"><FormGroup>
                                <Label for="tipoMovimiento">Tipo de operación</Label>
                                <Input id="tipoMovimiento" type="select" value={tipo}
                                    onChange={e => { setTipo(e.target.value); setCantidad(''); limpiarMensajes(); }}>
                                    <option value="ENTRADA">Entrada</option><option value="SALIDA">Salida</option>
                                    <option value="MERMA">Merma</option><option value="DEVOLUCION">Devolución</option>
                                    <option value="AJUSTE">Ajuste de stock</option><option value="MINIMO">Modificar stock mínimo</option>
                                </Input>
                            </FormGroup></Col>
                        </Row>
                        {itemId && listo && <Alert transition={{ timeout: 150, unmountOnExit: true }} color="light">
                            <strong>Stock actual:</strong> {stockActual} {obtenerUnidad(itemId)} {' | '}
                            <strong>Stock mínimo:</strong> {stockMinimo} {obtenerUnidad(itemId)}
                        </Alert>}
                        <Row>
                            <Col md="6"><FormGroup>
                                <Label for="cantidadMovimiento">{tipo === 'MINIMO' ? 'Nuevo stock mínimo' : tipo === 'AJUSTE' ? 'Nueva existencia total' : 'Cantidad del movimiento'}</Label>
                                <Input id="cantidadMovimiento" type="number" min={tipo === 'MINIMO' ? '0' : '0.001'} step="0.001"
                                    value={cantidad} onChange={e => setCantidad(e.target.value)} required />
                            </FormGroup></Col>
                            {tipo !== 'MINIMO' && <Col md="6"><FormGroup>
                                <Label for="referenciaMovimiento">Referencia</Label>
                                <Input id="referenciaMovimiento" value={referencia} maxLength={80} placeholder="Ej. Reposición de insumos"
                                    onChange={e => setReferencia(e.target.value)} />
                            </FormGroup></Col>}
                        </Row>
                        <div className="d-flex justify-content-end">
                            <Button type="submit" color="primary" disabled={!listo || guardando}>
                                {guardando ? 'Guardando...' : tipo === 'MINIMO' ? 'Actualizar mínimo' : 'Registrar movimiento'}
                            </Button>
                        </div>
                    </fieldset>
                </Form>
            </CardBody></Card> : <Alert transition={{ timeout: 150, unmountOnExit: true }} color="light">Tu rol permite consultar los movimientos, pero no registrarlos.</Alert>}
            <Card><CardBody>
                <h5>Historial de movimientos</h5>
                <Row className="mb-3"><Col md="6">
                    <Label for="filtroHistorial">Filtrar por insumo</Label>
                    <Input id="filtroHistorial" type="select" value={filtroItem} disabled={guardando}
                        onChange={e => setFiltroItem(e.target.value)}>
                        <option value="">Todos los insumos</option>
                        {catalogos.insumos.map(i => <option key={i.id} value={i.id}>{i.nombre}</option>)}
                    </Input>
                </Col></Row>
                {listo && <>
                    <p className="text-muted">Movimientos registrados: {actual.historial.length} (últimos 200 como máximo)</p>
                    <Table responsive hover className="tabla-og">
                        <thead><tr><th>Fecha</th><th>Insumo</th><th>Tipo</th><th>Cantidad</th><th>Costo unitario</th><th>Referencia</th></tr></thead>
                        <tbody>
                            {actual.historial.map(m => <tr key={m.id}>
                                <td>{new Date(m.fecha).toLocaleString('es-SV')}</td><td>{obtenerNombre(m.item_id)}</td>
                                <td><Badge color={m.tipo === 'MERMA' ? 'danger' : m.tipo === 'DEVOLUCION' ? 'menta' : 'mostaza'}>{m.tipo}</Badge></td>
                                <td>{Number(m.cantidad)} {obtenerUnidad(m.item_id)}</td>
                                <td>${Number(m.costo_unitario).toFixed(4)}</td><td>{m.referencia}</td>
                            </tr>)}
                            {!actual.historial.length && <tr><td colSpan="6" className="text-center py-4">No hay movimientos registrados.</td></tr>}
                        </tbody>
                    </Table>
                </>}
            </CardBody></Card>
        </div>
    );
}
