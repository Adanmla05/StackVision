
import React from 'react';
import { Card, CardBody, Row, Col, Table, Badge } from 'reactstrap';
import { existenciasPrueba } from './inventario.mock.js';
import { tieneStockBajo, obtenerAlertas } from './inventario.utils.js';

export default function Inventario({ inventario = existenciasPrueba }) {

    const totalInsumos = inventario.length;
    const totalAlertas = obtenerAlertas(inventario).length;
    const stockNormal = totalInsumos - totalAlertas;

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

            <Card>
                <CardBody>
                    <h5>Existencias de inventario</h5>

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
                            {inventario.map(item => (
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
                        </tbody>
                    </Table>

                </CardBody>
            </Card>

        </div>
    );
}
