import React, { useState, useEffect } from 'react';
import {
    Card, CardBody, Row, Col, Table, Badge, Input,
    Label, FormGroup, Alert, Spinner, Button
} from 'reactstrap';
import { crearServicioInventario } from './inventario.service.js';

export default function Disponibilidad({
    token, usuario, crearServicio = crearServicioInventario
}) {
    const [catalogos, setCatalogos] = useState(null);
    const [productoId, setProductoId] = useState('');
    const [sucursalId, setSucursalId] = useState('');
    const [consulta, setConsulta] = useState(null);
    const [errorCarga, setErrorCarga] = useState('');
    const [reintento, setReintento] = useState(0);
    const [reintentoConsulta, setReintentoConsulta] = useState(0);
    const rol = usuario?.rol;
    const sucursalUsuario = usuario?.sucursal_id;

    useEffect(() => {
        setCatalogos(null);
        setErrorCarga('');
        setProductoId('');
        setSucursalId('');
        setConsulta(null);
        if (!token || !rol) return;
        let vigente = true;

        async function cargarDatos() {
            try {
                const servicio = crearServicio(token);
                const [datos, productos, insumos] = await Promise.all([
                    servicio.obtenerCatalogos(),
                    servicio.obtenerProductos(),
                    servicio.obtenerInsumos()
                ]);
                const sucursales = datos.sucursales.filter(s =>
                    rol === 'ADMIN' || Number(s.id) === Number(sucursalUsuario)
                );
                if (!sucursales.length) throw new Error('No hay sucursales autorizadas.');
                if (vigente) {
                    setCatalogos({ productos: productos.filter(p => p.activo),
                        insumos, unidades: datos.unidades, sucursales });
                    setSucursalId(String(sucursales[0].id));
                }
            } catch (e) {
                if (vigente) setErrorCarga(e.message);
            }
        }
        cargarDatos();
        return () => { vigente = false; };
    }, [token, rol, sucursalUsuario, crearServicio, reintento]);

    const clave = `${productoId}:${sucursalId}:${reintentoConsulta}`;

    useEffect(() => {
        if (!token || !rol || !catalogos || !productoId || !sucursalId) return;
        let vigente = true;
        setConsulta(null);
        async function consultar() {
            try {
                const resultado = await crearServicio(token)
                    .obtenerDisponibilidad(productoId, sucursalId);
                if (vigente) setConsulta({ clave, resultado });
            } catch (e) {
                if (vigente) setConsulta({ clave, error: e.message });
            }
        }
        consultar();
        return () => { vigente = false; };
    }, [token, rol, catalogos, productoId, sucursalId, crearServicio, clave]);

    if (!token || !rol) return <Alert transition={{ timeout: 150, unmountOnExit: true }} color="warning" className="m-4">Iniciá sesión para consultar la disponibilidad.</Alert>;
    if (errorCarga) return <Alert transition={{ timeout: 150, unmountOnExit: true }} color="danger" className="m-4">
        <p>{errorCarga}</p>
        <Button color="primary" onClick={() => setReintento(n => n + 1)}>Reintentar</Button>
    </Alert>;
    if (!catalogos) return <div className="text-center py-5"><Spinner color="success" /><p>Cargando productos...</p></div>;

    const producto = catalogos.productos.find(p => String(p.id) === productoId);
    const actual = consulta?.clave === clave ? consulta : null;
    const resultado = actual?.resultado;

    function obtenerNombre(id) {
        return catalogos.insumos.find(i => Number(i.id) === Number(id))?.nombre || `Insumo ${id}`;
    }
    function obtenerUnidad(id) {
        const insumo = catalogos.insumos.find(i => Number(i.id) === Number(id));
        return catalogos.unidades.find(u => Number(u.id) === Number(insumo?.unidad_id))?.abreviatura || '-';
    }

    return (
        <div className="container-fluid py-4">
            <div className="seccion-menta mb-4">
                <h2>Disponibilidad de productos</h2>
                <p className="mb-0">Consulta de capacidad de elaboración y venta por sucursal.</p>
            </div>
            <Card className="mb-4"><CardBody>
                <Row>
                    <Col md="6"><FormGroup>
                        <Label for="producto">Producto</Label>
                        <Input id="producto" type="select" value={productoId}
                            onChange={e => { setConsulta(null); setProductoId(e.target.value); }}>
                            <option value="">Seleccionar producto</option>
                            {catalogos.productos.map(p => <option key={p.id} value={p.id}>{p.nombre}</option>)}
                        </Input>
                    </FormGroup></Col>
                    <Col md="6"><FormGroup>
                        <Label for="sucursal">Sucursal</Label>
                        <Input id="sucursal" type="select" value={sucursalId}
                            onChange={e => { setConsulta(null); setSucursalId(e.target.value); }}>
                            {catalogos.sucursales.map(s => <option key={s.id} value={s.id}>{s.nombre}</option>)}
                        </Input>
                    </FormGroup></Col>
                </Row>
            </CardBody></Card>
            {!producto && <Alert transition={{ timeout: 150, unmountOnExit: true }} color="light">Seleccioná un producto para consultar su disponibilidad.</Alert>}
            {producto && !actual && <div className="text-center py-4"><Spinner color="success" /><p>Consultando disponibilidad...</p></div>}
            {producto && actual?.error && <Alert transition={{ timeout: 150, unmountOnExit: true }} color="danger">
                <p>{actual.error}</p>
                <Button color="primary" onClick={() => setReintentoConsulta(n => n + 1)}>Reintentar</Button>
            </Alert>}
            {producto && resultado && <>
                <Row className="g-3 mb-4">
                    <Col md="4"><Card className="tarjeta-dato h-100"><CardBody>
                        <h6>Producto seleccionado</h6><h4>{producto.nombre}</h4>
                    </CardBody></Card></Col>
                    <Col md="4"><Card className="tarjeta-dato h-100"><CardBody>
                        <h6>Tipo de producto</h6><Badge color="menta">{producto.tipo}</Badge>
                    </CardBody></Card></Col>
                    <Col md="4"><Card className={`tarjeta-dato h-100 ${resultado.unidades_posibles > 0 ? 'neto' : 'deduccion'}`}><CardBody>
                        <h6>Unidades disponibles</h6>
                        <h2 className={resultado.unidades_posibles > 0 ? 'texto-neto' : 'texto-deduccion'}>{resultado.unidades_posibles}</h2>
                    </CardBody></Card></Col>
                </Row>
                {Number(resultado.unidades_posibles) === 0 && <Alert transition={{ timeout: 150, unmountOnExit: true }} color="danger">No hay existencias suficientes.</Alert>}
                <Card><CardBody>
                    <h5>Detalle de disponibilidad</h5>
                    <p className="text-muted">Existencias necesarias para elaborar o vender una unidad del producto.</p>
                    <Table responsive hover className="tabla-og">
                        <thead><tr><th>Insumo</th><th>Unidad</th><th>Disponible</th><th>Requerido</th><th>Unidades posibles</th><th>Estado</th></tr></thead>
                        <tbody>{resultado.ingredientes.map(i => {
                            const capacidad = Number(i.unidades_posibles);
                            const estado = capacidad === 0 ? 'Insuficiente' : capacidad === Number(resultado.unidades_posibles) ? 'Limitante' : 'Disponible';
                            return <tr key={i.item_id}>
                                <td>{obtenerNombre(i.item_id)}</td><td>{obtenerUnidad(i.item_id)}</td>
                                <td>{i.disponible}</td><td>{i.requerido}</td><td>{capacidad}</td>
                                <td><Badge color={estado === 'Insuficiente' ? 'danger' : estado === 'Limitante' ? 'mostaza' : 'menta'}>{estado}</Badge></td>
                            </tr>;
                        })}</tbody>
                    </Table>
                </CardBody></Card>
            </>}
        </div>
    );
}
