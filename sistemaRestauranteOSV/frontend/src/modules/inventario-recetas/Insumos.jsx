
import React, { useState, useEffect } from 'react';

import {
    Card, CardBody, Table, Badge, Button,
    Modal, ModalHeader, ModalBody, ModalFooter,
    Form, FormGroup, Label, Input, Alert, Spinner
} from 'reactstrap';

import { crearServicioInventario } from './inventario.service.js';

const formularioInicial = {
    nombre: '',
    categoria_id: '',
    unidad_id: '',
    costo_promedio: '0'
};

export default function Insumos({
    token,
    usuario,
    crearServicio = crearServicioInventario
}) {

    const [insumos, setInsumos] = useState([]);
    const [categorias, setCategorias] = useState([]);
    const [unidades, setUnidades] = useState([]);

    const [modal, setModal] = useState(false);
    const [formulario, setFormulario] = useState(formularioInicial);
    const [error, setError] = useState('');
    const [errorCarga, setErrorCarga] = useState('');
    const [cargando, setCargando] = useState(true);
    const [guardando, setGuardando] = useState(false);
    const [mensaje, setMensaje] = useState('');
    const [reintento, setReintento] = useState(0);

    const puedeCrear = ['ADMIN', 'GERENTE', 'BODEGUERO']
        .includes(usuario?.rol);

    useEffect(() => {

        if (!token) return;

        let vigente = true;

        async function cargarDatos() {

            setCargando(true);
            setErrorCarga('');

            try {

                const servicio = crearServicio(token);

                const [catalogos, registros] = await Promise.all([
                    servicio.obtenerCatalogos(),
                    servicio.obtenerInsumos()
                ]);

                if (vigente) {

                    setCategorias(
                        catalogos.categorias.filter(
                            c => c.tipo === 'INSUMO'
                        )
                    );

                    setUnidades(catalogos.unidades);
                    setInsumos(registros);
                }

            } catch (e) {

                if (vigente) {
                    setErrorCarga(e.message);
                }

            } finally {

                if (vigente) {
                    setCargando(false);
                }
            }
        }

        cargarDatos();

        return () => {
            vigente = false;
        };

    }, [token, crearServicio, reintento]);

    function abrirModal() {
        setFormulario(formularioInicial);
        setError('');
        setMensaje('');
        setModal(true);
    }

    function cerrarModal() {
        if (!guardando) {
            setModal(false);
        }
    }

    function actualizarCampo(e) {

        const { name, value } = e.target;

        setFormulario(anterior => ({
            ...anterior,
            [name]: value
        }));
    }

    async function guardarInsumo(e) {

        e.preventDefault();

        if (!puedeCrear || guardando) return;

        setError('');

        const nombre = formulario.nombre.trim();
        const costo = Number(formulario.costo_promedio);

        if (!nombre || nombre.length > 120) {
            setError('Ingresá un nombre válido.');
            return;
        }

        if (!/\p{L}/u.test(nombre)) {
            setError('El nombre del insumo debe contener al menos una letra.');
            return;
        }

        if (!formulario.categoria_id || !formulario.unidad_id) {
            setError('Seleccioná una categoría y una unidad.');
            return;
        }

        if (
            !/^\d+(\.\d{1,4})?$/.test(formulario.costo_promedio) ||
            !Number.isFinite(costo) ||
            costo < 0 ||
            costo > 99999999.9999
        ) {
            setError('Ingresá un costo válido de hasta cuatro decimales.');
            return;
        }

        const datos = {
            nombre: nombre,
            categoria_id: Number(formulario.categoria_id),
            unidad_id: Number(formulario.unidad_id),
            costo_promedio: formulario.costo_promedio
        };

        setGuardando(true);

        try {

            const servicio = crearServicio(token);

            const nuevoInsumo = await servicio.crearInsumo(datos);

            setInsumos(anterior => [
                ...anterior,
                nuevoInsumo
            ]);

            setModal(false);
            setMensaje('Insumo registrado correctamente.');

        } catch (e) {

            setError(e.message);

        } finally {

            setGuardando(false);
        }
    }

    function obtenerCategoria(id) {
        return categorias.find(
            c => Number(c.id) === Number(id)
        )?.nombre || '-';
    }

    function obtenerUnidad(id) {
        return unidades.find(
            u => Number(u.id) === Number(id)
        )?.abreviatura || '-';
    }

    if (!token) {
        return (
            <Alert transition={{ timeout: 150, unmountOnExit: true }} color="warning" className="m-4">
                Iniciá sesión para consultar los insumos.
            </Alert>
        );
    }

    if (cargando) {
        return (
            <div className="text-center py-5">
                <Spinner color="success" />
                <p>Cargando insumos...</p>
            </div>
        );
    }

    if (errorCarga) {
        return (
            <Alert transition={{ timeout: 150, unmountOnExit: true }} color="danger" className="m-4">
                <p>{errorCarga}</p>

                <Button
                    color="primary"
                    onClick={() => setReintento(n => n + 1)}
                >
                    Reintentar
                </Button>
            </Alert>
        );
    }

    return (
        <div className="container-fluid py-4">

            <div className="seccion-menta mb-4">
                <h2>Gestión de insumos</h2>
                <p className="mb-0">
                    Administración de materias primas y empaques.
                </p>
            </div>

            {mensaje && (
                <Alert transition={{ timeout: 150, unmountOnExit: true }} color="success">{mensaje}</Alert>
            )}

            <Card>
                <CardBody>

                    <div className="d-flex flex-wrap justify-content-between align-items-center mb-3">

                        <div>
                            <h5>Listado de insumos</h5>

                            <p className="text-muted mb-0">
                                Total registrados: {insumos.length}
                            </p>
                        </div>

                        {puedeCrear && (
                            <Button color="cta" onClick={abrirModal}>
                                + Nuevo insumo
                            </Button>
                        )}

                    </div>

                    <Table responsive hover className="tabla-og">

                        <thead>
                            <tr>
                                <th>Nombre</th>
                                <th>Categoría</th>
                                <th>Unidad</th>
                                <th>Costo promedio</th>
                                <th>Estado</th>
                            </tr>
                        </thead>

                        <tbody>

                            {insumos.map(item => (
                                <tr key={item.id}>

                                    <td>{item.nombre}</td>

                                    <td>
                                        {obtenerCategoria(item.categoria_id)}
                                    </td>

                                    <td>
                                        {obtenerUnidad(item.unidad_id)}
                                    </td>

                                    <td>
                                        ${Number(item.costo_promedio).toFixed(4)}
                                    </td>

                                    <td>
                                        <Badge color={
                                            item.activo ? 'menta' : 'secondary'
                                        }>
                                            {item.activo ? 'Activo' : 'Inactivo'}
                                        </Badge>
                                    </td>

                                </tr>
                            ))}

                            {insumos.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="text-center">
                                        No hay insumos registrados.
                                    </td>
                                </tr>
                            )}

                        </tbody>
                    </Table>

                </CardBody>
            </Card>

            <Modal isOpen={modal} toggle={cerrarModal}>

                <ModalHeader toggle={cerrarModal}>
                    Nuevo insumo
                </ModalHeader>

                <Form onSubmit={guardarInsumo}>

                    <ModalBody>

                        {error && (
                            <Alert transition={{ timeout: 150, unmountOnExit: true }} color="danger">{error}</Alert>
                        )}

                        <FormGroup>
                            <Label for="nombre">Nombre del insumo</Label>

                            <Input
                                id="nombre"
                                name="nombre"
                                value={formulario.nombre}
                                onChange={actualizarCampo}
                                maxLength={120}
                                disabled={guardando}
                                required
                            />
                        </FormGroup>

                        <FormGroup>
                            <Label for="categoria">Categoría</Label>

                            <Input
                                id="categoria"
                                name="categoria_id"
                                type="select"
                                value={formulario.categoria_id}
                                onChange={actualizarCampo}
                                disabled={guardando}
                                required
                            >
                                <option value="">Seleccionar categoría</option>

                                {categorias.map(c => (
                                    <option key={c.id} value={c.id}>
                                        {c.nombre}
                                    </option>
                                ))}
                            </Input>
                        </FormGroup>

                        <FormGroup>
                            <Label for="unidad">Unidad de medida</Label>

                            <Input
                                id="unidad"
                                name="unidad_id"
                                type="select"
                                value={formulario.unidad_id}
                                onChange={actualizarCampo}
                                disabled={guardando}
                                required
                            >
                                <option value="">Seleccionar unidad</option>

                                {unidades.map(u => (
                                    <option key={u.id} value={u.id}>
                                        {u.nombre}
                                    </option>
                                ))}
                            </Input>
                        </FormGroup>

                        <FormGroup>
                            <Label for="costo">
                                Costo promedio por unidad ($)
                            </Label>

                            <Input
                                id="costo"
                                name="costo_promedio"
                                type="number"
                                min="0"
                                step="0.0001"
                                value={formulario.costo_promedio}
                                onChange={actualizarCampo}
                                disabled={guardando}
                                required
                            />
                        </FormGroup>

                    </ModalBody>

                    <ModalFooter>

                        <Button
                            type="button"
                            color="secondary"
                            outline
                            onClick={cerrarModal}
                            disabled={guardando}
                        >
                            Cancelar
                        </Button>

                        <Button
                            type="submit"
                            color="primary"
                            disabled={guardando}
                        >
                            {guardando ? 'Guardando...' : 'Guardar insumo'}
                        </Button>

                    </ModalFooter>

                </Form>
            </Modal>

        </div>
    );
}
