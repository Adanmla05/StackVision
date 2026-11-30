
import React, { useState } from 'react';
import {
    Card, CardBody, Row, Col,
    Table, Badge, Input, Button
} from 'reactstrap';

import {
    existenciasPrueba,
    sucursalesPrueba
} from './inventario.mock.js';

import {
    tieneStockBajo,
    obtenerAlertas
} from './inventario.utils.js';

export default function Inventario({
    inventario = existenciasPrueba,
    sucursales = sucursalesPrueba,
    sucursalSeleccionada,
    onCambiarSucursal
}) {

    const [busqueda, setBusqueda] = useState('');
    const [sucursalLocal, setSucursalLocal] = useState('1');

    const sucursal = sucursalSeleccionada ?? sucursalLocal;
    const setSucursal = onCambiarSucursal ?? setSucursalLocal;
    const [estado, setEstado] = useState('todos');

    const inventarioSucursal = inventario.filter(
        item => String(item.sucursal_id) === sucursal
    );

    const inventarioFiltrado = inventarioSucursal.filter(item => {

        const coincideNombre = item.nombre.toLowerCase()
            .includes(busqueda.toLowerCase().trim());

        const stockBajo = tieneStockBajo(item);

        const coincideEstado =
            estado === 'todos' ||
            (estado === 'bajo' && stockBajo) ||
            (estado === 'normal' && !stockBajo);

        return coincideNombre && coincideEstado;
    });

    const totalInsumos = inventarioSucursal.length;
    const totalAlertas = obtenerAlertas(inventarioSucursal).length;
    const stockNormal = totalInsumos - totalAlertas;

    function limpiarFiltros() {
        setBusqueda('');
        setEstado('todos');
    }

    return (
        <div className="container-fluid py-4">

            <div className="seccion-menta mb-4">
                <h2>Inventario</h2>
                <p className="mb-0">
                    Control de existencias e insumos del restaurante.
                </p>
            </div>

            <Row className="mb-4 g-3">
                <Col md="4">
                    <Card className="tarjeta-dato">
                        <CardBody>
                            <h6>Total de insumos</h6>
                            <h2>{totalInsumos}</h2>
                        </CardBody>
                    </Card>
                </Col>

                <Col md="4">
                    <Card className="tarjeta-dato neto">
                        <CardBody>
                            <h6>Stock normal</h6>
                            <h2 className="texto-neto">
                                {stockNormal}
                            </h2>
                        </CardBody>
                    </Card>
                </Col>

                <Col md="4">
                    <Card className="tarjeta-dato deduccion">
                        <CardBody>
                            <h6>Alertas de stock</h6>
                            <h2 className="texto-deduccion">
                                {totalAlertas}
                            </h2>
                        </CardBody>
                    </Card>
                </Col>
            </Row>

            <Card className="mb-4">
                <CardBody>
                    <h5>Filtros de inventario</h5>

                    <Row className="g-3 align-items-end">

                        <Col md="4">
                            <label htmlFor="busqueda">Buscar insumo</label>
                            <Input
                                id="busqueda"
                                placeholder="Nombre del insumo..."
                                value={busqueda}
                                onChange={e => setBusqueda(e.target.value)}
                            />
                        </Col>

                        <Col md="3">
                            <label htmlFor="sucursal">Sucursal</label>
                            <Input
                                id="sucursal"
                                type="select"
                                value={sucursal}
                                onChange={e => setSucursal(e.target.value)}
                            >
                                {sucursales.map(s => (
                                    <option key={s.id} value={s.id}>
                                        {s.nombre}
                                    </option>
                                ))}
                            </Input>
                        </Col>

                        <Col md="3">
                            <label htmlFor="estado">Estado de stock</label>
                            <Input
                                id="estado"
                                type="select"
                                value={estado}
                                onChange={e => setEstado(e.target.value)}
                            >
                                <option value="todos">Todos</option>
                                <option value="normal">Normal</option>
                                <option value="bajo">Stock bajo</option>
                            </Input>
                        </Col>

                        <Col md="2">
                            <Button
                                color="outline-dorado"
                                className="w-100"
                                onClick={limpiarFiltros}
                            >
                                Limpiar filtros
                            </Button>
                        </Col>

                    </Row>
                </CardBody>
            </Card>

            <Card>
                <CardBody>
                    <h5>Existencias de inventario</h5>

                    <p className="text-muted">
                        Resultados encontrados: {inventarioFiltrado.length}
                    </p>

                    <Table responsive hover className="tabla-og">
                        <thead>
                            <tr>
                                <th>Insumo</th>
                                <th>Unidad</th>
                                <th>Stock actual</th>
                                <th>Stock mínimo</th>
                                <th>Estado</th>
                            </tr>
                        </thead>

                        <tbody>
                            {inventarioFiltrado.map(item => (
                                <tr key={`${item.sucursal_id}-${item.item_id}`}>
                                    <td>{item.nombre}</td>
                                    <td>{item.unidad}</td>
                                    <td>{item.stock_actual}</td>
                                    <td>{item.stock_minimo}</td>
                                    <td>
                                        <Badge color={
                                            tieneStockBajo(item)
                                                ? 'danger'
                                                : 'menta'
                                        }>
                                            {tieneStockBajo(item)
                                                ? 'Stock bajo'
                                                : 'Normal'}
                                        </Badge>
                                    </td>
                                </tr>
                            ))}

                            {inventarioFiltrado.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="text-center py-4">
                                        No se encontraron insumos.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </Table>
                </CardBody>
            </Card>

        </div>
    );
}
