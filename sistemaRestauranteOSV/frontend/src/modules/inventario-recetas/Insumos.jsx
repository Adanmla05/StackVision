
import React, { useState } from 'react';

import {
    Card, CardBody, Table, Badge, Button,
    Modal, ModalHeader, ModalBody, ModalFooter,
    Form, FormGroup, Label, Input, Alert
} from 'reactstrap';

import {
    insumosPrueba,
    categoriasPrueba,
    unidadesPrueba
} from './inventario.mock.js';

const formularioInicial = {
    nombre: '',
    categoria_id: '',
    unidad_id: '',
    costo_promedio: '0'
};

export default function Insumos() {

    const [insumos, setInsumos] = useState(insumosPrueba);
    const [modal, setModal] = useState(false);
    const [formulario, setFormulario] = useState(formularioInicial);
    const [error, setError] = useState('');

    function abrirModal() {
        setFormulario(formularioInicial);
        setError('');
        setModal(true);
    }

    function cerrarModal() {
        setModal(false);
    }

    function actualizarCampo(e) {
        const { name, value } = e.target;

        setFormulario(anterior => ({
            ...anterior,
            [name]: value
        }));
    }

    function guardarInsumo(e) {
        e.preventDefault();

        const nombre = formulario.nombre.trim();
        const costo = Number(formulario.costo_promedio);

        if (!nombre || nombre.length > 120) {
            setError('Ingresá un nombre válido.');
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

        const nuevoInsumo = {
            id: Math.max(0, ...insumos.map(item => item.id)) + 1,
            nombre: nombre,
            categoria_id: Number(formulario.categoria_id),
            unidad_id: Number(formulario.unidad_id),
            costo_promedio: costo,
            activo: true
        };

        setInsumos(anterior => [...anterior, nuevoInsumo]);

        cerrarModal();
    }

    function obtenerCategoria(id) {
        const categoria = categoriasPrueba.find(
            item => item.id === id
        );

        return categoria ? categoria.nombre : 'Sin categoría';
    }

    function obtenerUnidad(id) {
        const unidad = unidadesPrueba.find(
            item => item.id === id
        );

        return unidad ? unidad.abreviatura : '-';
    }

    return (
        <div className="container-fluid py-4">

            <div className="seccion-menta mb-4">
                <h2>Gestión de insumos</h2>
                <p className="mb-0">
                    Administración de materias primas y empaques.
                </p>
            </div>

            <Card>
                <CardBody>

                    <div className="d-flex flex-wrap justify-content-between align-items-center mb-3">

                        <div>
                            <h5>Listado de insumos</h5>
                            <p className="text-muted mb-0">
                                Total registrados: {insumos.length}
                            </p>
                        </div>

                        <Button color="cta" onClick={abrirModal}>
                            + Nuevo insumo
                        </Button>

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
                                        <Badge color={item.activo ? 'menta' : 'secondary'}>
                                            {item.activo ? 'Activo' : 'Inactivo'}
                                        </Badge>
                                    </td>
                                </tr>
                            ))}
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
                            <Alert color="danger">{error}</Alert>
                        )}

                        <FormGroup>
                            <Label for="nombre">Nombre del insumo</Label>
                            <Input
                                id="nombre"
                                name="nombre"
                                value={formulario.nombre}
                                onChange={actualizarCampo}
                                maxLength={120}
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
                                required
                            >
                                <option value="">
                                    Seleccionar categoría
                                </option>

                                {categoriasPrueba.map(categoria => (
                                    <option key={categoria.id} value={categoria.id}>
                                        {categoria.nombre}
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
                                required
                            >
                                <option value="">
                                    Seleccionar unidad
                                </option>

                                {unidadesPrueba.map(unidad => (
                                    <option key={unidad.id} value={unidad.id}>
                                        {unidad.nombre}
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
                        >
                            Cancelar
                        </Button>

                        <Button type="submit" color="primary">
                            Guardar insumo
                        </Button>
                    </ModalFooter>

                </Form>

            </Modal>

        </div>
    );
}
