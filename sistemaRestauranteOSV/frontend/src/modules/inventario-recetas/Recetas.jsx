import React, { useState, useEffect } from 'react';
import {
    Card, CardBody, Row, Col, Table, Button,
    Form, FormGroup, Label, Input, Alert, Spinner
} from 'reactstrap';
import { crearServicioInventario } from './inventario.service.js';

export default function Recetas({
    token,
    usuario,
    crearServicio = crearServicioInventario
}) {
    const [productos, setProductos] = useState([]);
    const [insumos, setInsumos] = useState([]);
    const [unidades, setUnidades] = useState([]);
    const [productoId, setProductoId] = useState('');
    const [descripcion, setDescripcion] = useState('');
    const [ingredientes, setIngredientes] = useState([]);
    const [error, setError] = useState('');
    const [mensaje, setMensaje] = useState('');
    const [errorCarga, setErrorCarga] = useState('');
    const [cargando, setCargando] = useState(true);
    const [guardando, setGuardando] = useState(false);
    const [reintento, setReintento] = useState(0);

    const puedeEditar = ['ADMIN', 'GERENTE', 'BODEGUERO', 'COCINERO']
        .includes(usuario?.rol);

    useEffect(() => {
        if (!token) return;
        let vigente = true;

        async function cargarDatos() {
            setCargando(true);
            setErrorCarga('');
            setProductoId('');
            setDescripcion('');
            setIngredientes([]);
            setError('');
            setMensaje('');

            try {
                const servicio = crearServicio(token);
                const [catalogos, registros, items] = await Promise.all([
                    servicio.obtenerCatalogos(),
                    servicio.obtenerProductos(),
                    servicio.obtenerInsumos()
                ]);
                if (vigente) {
                    setProductos(registros);
                    setInsumos(items);
                    setUnidades(catalogos.unidades);
                }
            } catch (e) {
                if (vigente) setErrorCarga(e.message);
            } finally {
                if (vigente) setCargando(false);
            }
        }
        cargarDatos();
        return () => { vigente = false; };
    }, [token, crearServicio, reintento]);

    const elaborados = productos.filter(p => p.tipo === 'ELABORADO');

    function cargarReceta(receta) {
        setDescripcion(receta?.descripcion || '');
        setIngredientes((receta?.RecetaDetalles || []).map(i => ({
            item_id: String(i.item_id),
            cantidad: String(i.cantidad)
        })));
    }

    function seleccionarProducto(e) {
        const id = e.target.value;
        setProductoId(id);
        setError('');
        setMensaje('');
        const producto = elaborados.find(p => String(p.id) === id);
        cargarReceta(producto?.Receta ?? producto?.Recetum);
    }

    function agregarIngrediente() {
        setMensaje('');
        setIngredientes(anterior => [
            ...anterior, { item_id: '', cantidad: '' }
        ]);
    }

    function actualizarIngrediente(indice, campo, valor) {
        setMensaje('');
        setIngredientes(anterior => anterior.map((item, i) =>
            i === indice ? { ...item, [campo]: valor } : item
        ));
    }

    function quitarIngrediente(indice) {
        setMensaje('');
        setIngredientes(anterior => anterior.filter((_, i) => i !== indice));
    }

    function obtenerUnidad(itemId) {
        const insumo = insumos.find(i => String(i.id) === String(itemId));
        return unidades.find(u => Number(u.id) === Number(insumo?.unidad_id))
            ?.abreviatura || '-';
    }

    async function guardarReceta(e) {
        e.preventDefault();
        if (!token || !puedeEditar || guardando) return;
        setError('');
        setMensaje('');

        if (!productoId || ingredientes.length === 0) {
            setError('Seleccioná un producto y agregá al menos un ingrediente.');
            return;
        }

        const invalido = ingredientes.some(i =>
            !insumos.some(item => String(item.id) === String(i.item_id) && item.activo) ||
            !/^\d+(\.\d{1,3})?$/.test(i.cantidad) ||
            Number(i.cantidad) <= 0 || Number(i.cantidad) > 999999999.999
        );
        if (invalido) {
            setError('Revisá los ingredientes y sus cantidades.');
            return;
        }
        const ids = ingredientes.map(i => Number(i.item_id));
        if (new Set(ids).size !== ids.length) {
            setError('No se permiten ingredientes repetidos.');
            return;
        }

        const datos = {
            descripcion: descripcion.trim(),
            ingredientes: ingredientes.map(i => ({
                item_id: Number(i.item_id),
                cantidad: i.cantidad
            }))
        };
        setGuardando(true);
        try {
            const servicio = crearServicio(token);
            const receta = await servicio.actualizarReceta(productoId, datos);
            setProductos(anterior => anterior.map(p =>
                String(p.id) === productoId ? { ...p, Receta: receta } : p
            ));
            cargarReceta(receta);
            setMensaje('Receta actualizada correctamente.');
        } catch (e) {
            setError(e.message);
        } finally {
            setGuardando(false);
        }
    }

    if (!token) return (
        <Alert transition={{ timeout: 150, unmountOnExit: true }} color="warning" className="m-4">
            Iniciá sesión para consultar las recetas.
        </Alert>
    );
    if (cargando) return (
        <div className="text-center py-5">
            <Spinner color="success" />
            <p>Cargando recetas...</p>
        </div>
    );
    if (errorCarga) return (
        <Alert transition={{ timeout: 150, unmountOnExit: true }} color="danger" className="m-4">
            <p>{errorCarga}</p>
            <Button color="primary" onClick={() => setReintento(n => n + 1)}>
                Reintentar
            </Button>
        </Alert>
    );

    return (
        <div className="container-fluid py-4">
            <div className="seccion-menta mb-4">
                <h2>Gestión de recetas</h2>
                <p className="mb-0">Configuración de ingredientes por producto elaborado.</p>
            </div>

            <Card className="mb-4">
                <CardBody>
                    <FormGroup className="mb-0">
                        <Label for="productoReceta">Seleccionar producto elaborado</Label>
                        <Input id="productoReceta" type="select" value={productoId}
                            onChange={seleccionarProducto} disabled={guardando}>
                            <option value="">Seleccionar producto</option>
                            {elaborados.map(p => (
                                <option key={p.id} value={p.id}>{p.nombre}</option>
                            ))}
                        </Input>
                    </FormGroup>
                </CardBody>
            </Card>

            {!productoId && <Alert transition={{ timeout: 150, unmountOnExit: true }} color="light">Seleccioná un producto para consultar su receta.</Alert>}

            {productoId && (
                <Card>
                    <CardBody>
                        {error && <Alert transition={{ timeout: 150, unmountOnExit: true }} color="danger">{error}</Alert>}
                        {mensaje && <Alert transition={{ timeout: 150, unmountOnExit: true }} color="success">{mensaje}</Alert>}
                        {!puedeEditar && <Alert transition={{ timeout: 150, unmountOnExit: true }} color="info">Tu rol solo permite consultar recetas.</Alert>}
                        <Form onSubmit={guardarReceta}>
                            <FormGroup>
                                <Label for="descripcionReceta">Descripción de la receta</Label>
                                <Input id="descripcionReceta" type="textarea" rows={3}
                                    maxLength={250} value={descripcion}
                                    disabled={!puedeEditar || guardando}
                                    onChange={e => { setDescripcion(e.target.value); setMensaje(''); }} />
                            </FormGroup>
                            <Row className="align-items-center mb-3">
                                <Col>
                                    <h5>Ingredientes</h5>
                                    <p className="text-muted mb-0">Cantidades por unidad de producto.</p>
                                </Col>
                                {puedeEditar && <Col xs="auto">
                                    <Button type="button" color="cta" disabled={guardando}
                                        onClick={agregarIngrediente}>+ Agregar ingrediente</Button>
                                </Col>}
                            </Row>
                            <Table responsive className="tabla-og">
                                <thead><tr>
                                    <th>Ingrediente</th><th>Cantidad</th><th>Unidad</th>
                                    {puedeEditar && <th>Acciones</th>}
                                </tr></thead>
                                <tbody>
                                    {ingredientes.map((item, indice) => (
                                        <tr key={indice}>
                                            <td>
                                                <Input type="select" aria-label={`Ingrediente ${indice + 1}`}
                                                    value={item.item_id} required disabled={!puedeEditar || guardando}
                                                    onChange={e => actualizarIngrediente(indice, 'item_id', e.target.value)}>
                                                    <option value="">Seleccionar</option>
                                                    {insumos.filter(i => i.activo || String(i.id) === item.item_id).map(i => (
                                                        <option key={i.id} value={i.id}>
                                                            {i.nombre}{!i.activo ? ' (inactivo)' : ''}
                                                        </option>
                                                    ))}
                                                </Input>
                                            </td>
                                            <td>
                                                <Input type="number" aria-label={`Cantidad ${indice + 1}`}
                                                    min="0.001" step="0.001" required value={item.cantidad}
                                                    disabled={!puedeEditar || guardando}
                                                    onChange={e => actualizarIngrediente(indice, 'cantidad', e.target.value)} />
                                            </td>
                                            <td className="align-middle">{obtenerUnidad(item.item_id)}</td>
                                            {puedeEditar && <td>
                                                <Button type="button" color="danger" outline size="sm"
                                                    disabled={guardando} onClick={() => quitarIngrediente(indice)}>
                                                    Eliminar
                                                </Button>
                                            </td>}
                                        </tr>
                                    ))}
                                    {ingredientes.length === 0 && <tr>
                                        <td colSpan={puedeEditar ? 4 : 3} className="text-center">
                                            No hay ingredientes registrados.
                                        </td>
                                    </tr>}
                                </tbody>
                            </Table>
                            {puedeEditar && <div className="d-flex justify-content-end">
                                <Button type="submit" color="primary" disabled={guardando}>
                                    {guardando ? 'Guardando...' : 'Guardar receta'}
                                </Button>
                            </div>}
                        </Form>
                    </CardBody>
                </Card>
            )}
        </div>
    );
}
