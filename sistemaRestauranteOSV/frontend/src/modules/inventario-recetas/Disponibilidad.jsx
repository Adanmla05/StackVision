
import React, { useState } from 'react';

import {
    Card, CardBody, Row, Col, Table,
    Badge, Input, Label, FormGroup, Alert
} from 'reactstrap';

import {
    productosPrueba,
    sucursalesPrueba,
    existenciasPrueba,
    insumosPrueba,
    unidadesPrueba
} from './inventario.mock.js';

import {
    calcularDisponibilidad
} from './inventario.utils.js';

export default function Disponibilidad() {

    const [productoId, setProductoId] = useState('');
    const [sucursalId, setSucursalId] = useState('1');

    const producto = productosPrueba.find(
        p => String(p.id) === productoId && p.activo
    );

    const resultado = producto
        ? calcularDisponibilidad(
            producto,
            existenciasPrueba,
            sucursalId
        )
        : null;

    function obtenerNombre(itemId) {

        const insumo = insumosPrueba.find(
            i => Number(i.id) === Number(itemId)
        );

        return insumo?.nombre || 'Insumo desconocido';
    }

    function obtenerUnidad(itemId) {

        const insumo = insumosPrueba.find(
            i => Number(i.id) === Number(itemId)
        );

        const unidad = unidadesPrueba.find(
            u => u.id === insumo?.unidad_id
        );

        return unidad?.abreviatura || '-';
    }

    return (
        <div className="container-fluid py-4">

            <div className="seccion-menta mb-4">
                <h2>Disponibilidad de productos</h2>
                <p className="mb-0">
                    Consulta de capacidad de elaboración
                    y venta por sucursal.
                </p>
            </div>

            <Card className="mb-4">
                <CardBody>

                    <Row>
                        <Col md="6">
                            <FormGroup>
                                <Label for="producto">
                                    Producto
                                </Label>

                                <Input
                                    id="producto"
                                    type="select"
                                    value={productoId}
                                    onChange={e =>
                                        setProductoId(e.target.value)
                                    }
                                >
                                    <option value="">
                                        Seleccionar producto
                                    </option>

                                    {productosPrueba.filter(
                                        p => p.activo
                                    ).map(p => (
                                        <option key={p.id} value={p.id}>
                                            {p.nombre}
                                        </option>
                                    ))}
                                </Input>
                            </FormGroup>
                        </Col>

                        <Col md="6">
                            <FormGroup>
                                <Label for="sucursal">
                                    Sucursal
                                </Label>

                                <Input
                                    id="sucursal"
                                    type="select"
                                    value={sucursalId}
                                    onChange={e =>
                                        setSucursalId(e.target.value)
                                    }
                                >
                                    {sucursalesPrueba.map(s => (
                                        <option key={s.id} value={s.id}>
                                            {s.nombre}
                                        </option>
                                    ))}
                                </Input>
                            </FormGroup>
                        </Col>
                    </Row>

                </CardBody>
            </Card>

            {!resultado && (
                <Alert color="light">
                    Seleccioná un producto para consultar
                    su disponibilidad.
                </Alert>
            )}

            {resultado && (
                <>

                    <Row className="g-3 mb-4">

                        <Col md="4">
                            <Card className="tarjeta-dato">
                                <CardBody>
                                    <h6>Producto seleccionado</h6>
                                    <h4>{producto.nombre}</h4>
                                </CardBody>
                            </Card>
                        </Col>

                        <Col md="4">
                            <Card className="tarjeta-dato">
                                <CardBody>
                                    <h6>Tipo de producto</h6>

                                    <Badge color="menta">
                                        {producto.tipo}
                                    </Badge>
                                </CardBody>
                            </Card>
                        </Col>

                        <Col md="4">
                            <Card className={
                                resultado.unidades_posibles > 0
                                    ? 'tarjeta-dato neto'
                                    : 'tarjeta-dato deduccion'
                            }>
                                <CardBody>
                                    <h6>Unidades disponibles</h6>

                                    <h2 className={
                                        resultado.unidades_posibles > 0
                                            ? 'texto-neto'
                                            : 'texto-deduccion'
                                    }>
                                        {resultado.unidades_posibles}
                                    </h2>
                                </CardBody>
                            </Card>
                        </Col>

                    </Row>

                    {resultado.unidades_posibles === 0 && (
                        <Alert color="danger">
                            No hay existencias suficientes o no hay
                            una receta configurada.
                        </Alert>
                    )}

                    <Card>
                        <CardBody>

                            <h5>Detalle de disponibilidad</h5>

                            <p className="text-muted">
                                Existencias necesarias para elaborar
                                o vender una unidad del producto.
                            </p>

                            <Table responsive hover className="tabla-og">

                                <thead>
                                    <tr>
                                        <th>Insumo</th>
                                        <th>Unidad</th>
                                        <th>Disponible</th>
                                        <th>Requerido</th>
                                        <th>Unidades posibles</th>
                                        <th>Estado</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {resultado.ingredientes.map(i => (
                                        <tr key={i.item_id}>

                                            <td>
                                                {obtenerNombre(i.item_id)}
                                            </td>

                                            <td>
                                                {obtenerUnidad(i.item_id)}
                                            </td>

                                            <td>{i.disponible}</td>
                                            <td>{i.requerido}</td>
                                            <td>{i.unidades_posibles}</td>

                                            <td>
                                                <Badge color={
                                                    i.unidades_posibles === 0
                                                        ? 'danger'
                                                        : i.unidades_posibles === resultado.unidades_posibles
                                                            ? 'mostaza'
                                                            : 'menta'
                                                }>
                                                    {i.unidades_posibles === 0
                                                        ? 'Insuficiente'
                                                        : i.unidades_posibles === resultado.unidades_posibles
                                                            ? 'Limitante'
                                                            : 'Disponible'}
                                                </Badge>
                                            </td>

                                        </tr>
                                    ))}
                                </tbody>

                            </Table>

                        </CardBody>
                    </Card>

                </>
            )}

        </div>
    );
}
