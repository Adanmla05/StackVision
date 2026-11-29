
import React, { useState } from 'react';

import {
    Card, CardBody, Row, Col, Table, Badge,
    Button, Form, FormGroup, Label, Input, Alert
} from 'reactstrap';

import {
    existenciasPrueba,
    sucursalesPrueba,
    insumosPrueba,
    unidadesPrueba
} from './inventario.mock.js';

export default function Movimientos() {

    const [inventario, setInventario] = useState(existenciasPrueba);
    const [movimientos, setMovimientos] = useState([]);

    const [sucursalId, setSucursalId] = useState('1');
    const [itemId, setItemId] = useState('');
    const [tipo, setTipo] = useState('ENTRADA');
    const [cantidad, setCantidad] = useState('');
    const [referencia, setReferencia] = useState('');
    const [filtroItem, setFiltroItem] = useState('');

    const [error, setError] = useState('');
    const [mensaje, setMensaje] = useState('');

    const insumo = insumosPrueba.find(
        i => String(i.id) === itemId
    );

    const existencia = inventario.find(i =>
        String(i.sucursal_id) === sucursalId &&
        String(i.item_id) === itemId
    );

    const stockActual = Number(existencia?.stock_actual || 0);
    const stockMinimo = Number(existencia?.stock_minimo || 0);

    const historial = movimientos.filter(m =>
        String(m.sucursal_id) === sucursalId &&
        (filtroItem === '' || String(m.item_id) === filtroItem)
    );

    function obtenerNombre(id) {
        return insumosPrueba.find(
            i => Number(i.id) === Number(id)
        )?.nombre || '-';
    }

    function obtenerUnidad(id) {
        const item = insumosPrueba.find(
            i => Number(i.id) === Number(id)
        );

        return unidadesPrueba.find(
            u => u.id === item?.unidad_id
        )?.abreviatura || '-';
    }

    function limpiarMensajes() {
        setError('');
        setMensaje('');
    }

    function registrarMovimiento(e) {

        e.preventDefault();
        limpiarMensajes();

        const valor = Number(cantidad);

        if (!insumo || !insumo.activo) {
            setError('Seleccioná un insumo activo.');
            return;
        }

        if (
            !/^\d+(\.\d{1,3})?$/.test(cantidad) ||
            !Number.isFinite(valor) ||
            valor < 0 ||
            valor > 99999999999.999 ||
            (tipo !== 'MINIMO' && valor === 0)
        ) {
            setError('Ingresá una cantidad válida.');
            return;
        }

        if (
            tipo !== 'MINIMO' &&
            referencia.length > 80
        ) {
            setError('La referencia admite hasta 80 caracteres.');
            return;
        }

        const anterior = Math.round(stockActual * 1000);
        const cantidadMil = Math.round(valor * 1000);

        let nuevoStock = anterior;
        let nuevoMinimo = stockMinimo;

        if (tipo === 'MINIMO') {

            if (!existencia) {
                setError('El insumo aún no tiene inventario en esta sucursal.');
                return;
            }

            nuevoMinimo = valor;

        } else if (
            tipo === 'ENTRADA' ||
            tipo === 'DEVOLUCION'
        ) {

            nuevoStock = anterior + cantidadMil;

        } else if (
            tipo === 'SALIDA' ||
            tipo === 'MERMA'
        ) {

            nuevoStock = anterior - cantidadMil;

        } else if (tipo === 'AJUSTE') {

            nuevoStock = cantidadMil;
        }

        if (nuevoStock < 0) {
            setError('Stock insuficiente para realizar esta salida.');
            return;
        }

        if (nuevoStock > 99999999999999) {
            setError('La existencia supera el límite permitido.');
            return;
        }

        const registro = {
            sucursal_id: Number(sucursalId),
            item_id: Number(itemId),
            nombre: insumo.nombre,
            unidad: obtenerUnidad(itemId),
            stock_actual: nuevoStock / 1000,
            stock_minimo: nuevoMinimo
        };

        setInventario(anterior => {

            if (existencia) {
                return anterior.map(i =>
                    Number(i.sucursal_id) === Number(sucursalId) &&
                    Number(i.item_id) === Number(itemId)
                        ? registro
                        : i
                );
            }

            return [...anterior, registro];
        });

        const diferencia = nuevoStock - anterior;

        if (tipo !== 'MINIMO' && diferencia !== 0) {

            const movimiento = {
                id: Math.max(0, ...movimientos.map(m => m.id)) + 1,
                sucursal_id: Number(sucursalId),
                item_id: Number(itemId),
                tipo: tipo === 'MERMA' || tipo === 'DEVOLUCION'
                    ? tipo
                    : 'AJUSTE',
                cantidad: Math.abs(diferencia) / 1000,
                costo_unitario: insumo.costo_promedio,
                referencia: referencia.trim() || 'AJUSTE MANUAL',
                fecha: new Date().toISOString()
            };

            setMovimientos(anterior => [
                movimiento,
                ...anterior
            ]);
        }

        setMensaje(
            tipo === 'MINIMO'
                ? 'Stock mínimo actualizado correctamente.'
                : 'Movimiento procesado correctamente.'
        );

        setCantidad('');
        setReferencia('');
    }

    return (
        <div className="container-fluid py-4">

            <div className="seccion-menta mb-4">
                <h2>Kardex y movimientos</h2>
                <p className="mb-0">
                    Control de entradas, salidas y ajustes de inventario.
                </p>
            </div>

            <Card className="mb-4">
                <CardBody>

                    <FormGroup className="mb-0">
                        <Label for="sucursalMovimiento">
                            Sucursal
                        </Label>

                        <Input
                            id="sucursalMovimiento"
                            type="select"
                            value={sucursalId}
                            onChange={e => {
                                setSucursalId(e.target.value);
                                limpiarMensajes();
                            }}
                        >
                            {sucursalesPrueba.map(s => (
                                <option key={s.id} value={s.id}>
                                    {s.nombre}
                                </option>
                            ))}
                        </Input>
                    </FormGroup>

                </CardBody>
            </Card>

            <Card className="mb-4">
                <CardBody>

                    <h5>Registrar movimiento</h5>

                    {error && (
                        <Alert color="danger">{error}</Alert>
                    )}

                    {mensaje && (
                        <Alert color="success">{mensaje}</Alert>
                    )}

                    <Form onSubmit={registrarMovimiento}>

                        <Row>

                            <Col md="6">
                                <FormGroup>
                                    <Label for="insumoMovimiento">
                                        Insumo
                                    </Label>

                                    <Input
                                        id="insumoMovimiento"
                                        type="select"
                                        value={itemId}
                                        onChange={e => {
                                            setItemId(e.target.value);
                                            limpiarMensajes();
                                        }}
                                        required
                                    >
                                        <option value="">
                                            Seleccionar insumo
                                        </option>

                                        {insumosPrueba.filter(
                                            i => i.activo
                                        ).map(i => (
                                            <option key={i.id} value={i.id}>
                                                {i.nombre}
                                            </option>
                                        ))}
                                    </Input>
                                </FormGroup>
                            </Col>

                            <Col md="6">
                                <FormGroup>
                                    <Label for="tipoMovimiento">
                                        Tipo de operación
                                    </Label>

                                    <Input
                                        id="tipoMovimiento"
                                        type="select"
                                        value={tipo}
                                        onChange={e => {
                                            setTipo(e.target.value);
                                            setCantidad('');
                                            limpiarMensajes();
                                        }}
                                    >
                                        <option value="ENTRADA">Entrada</option>
                                        <option value="SALIDA">Salida</option>
                                        <option value="MERMA">Merma</option>
                                        <option value="DEVOLUCION">Devolución</option>
                                        <option value="AJUSTE">Ajuste de stock</option>
                                        <option value="MINIMO">Modificar stock mínimo</option>
                                    </Input>
                                </FormGroup>
                            </Col>

                        </Row>

                        {itemId && (
                            <Alert color="light">
                                <strong>Stock actual:</strong> {stockActual}
                                {' '}{obtenerUnidad(itemId)}
                                {' | '}
                                <strong>Stock mínimo:</strong> {stockMinimo}
                                {' '}{obtenerUnidad(itemId)}
                            </Alert>
                        )}

                        <Row>

                            <Col md="6">
                                <FormGroup>
                                    <Label for="cantidadMovimiento">
                                        {tipo === 'MINIMO'
                                            ? 'Nuevo stock mínimo'
                                            : tipo === 'AJUSTE'
                                                ? 'Nueva existencia total'
                                                : 'Cantidad del movimiento'}
                                    </Label>

                                    <Input
                                        id="cantidadMovimiento"
                                        type="number"
                                        min={tipo === 'MINIMO' ? '0' : '0.001'}
                                        step="0.001"
                                        value={cantidad}
                                        onChange={e => setCantidad(e.target.value)}
                                        required
                                    />
                                </FormGroup>
                            </Col>

                            {tipo !== 'MINIMO' && (
                                <Col md="6">
                                    <FormGroup>
                                        <Label for="referenciaMovimiento">
                                            Referencia
                                        </Label>

                                        <Input
                                            id="referenciaMovimiento"
                                            placeholder="Ej. Reposición de insumos"
                                            maxLength={80}
                                            value={referencia}
                                            onChange={e => setReferencia(e.target.value)}
                                        />
                                    </FormGroup>
                                </Col>
                            )}

                        </Row>

                        <div className="d-flex justify-content-end">
                            <Button type="submit" color="primary">
                                {tipo === 'MINIMO'
                                    ? 'Actualizar mínimo'
                                    : 'Registrar movimiento'}
                            </Button>
                        </div>

                    </Form>

                </CardBody>
            </Card>

            <Card>
                <CardBody>

                    <h5>Historial de movimientos</h5>

                    <Row className="mb-3">
                        <Col md="6">
                            <Label for="filtroHistorial">
                                Filtrar por insumo
                            </Label>

                            <Input
                                id="filtroHistorial"
                                type="select"
                                value={filtroItem}
                                onChange={e => setFiltroItem(e.target.value)}
                            >
                                <option value="">Todos los insumos</option>

                                {insumosPrueba.map(i => (
                                    <option key={i.id} value={i.id}>
                                        {i.nombre}
                                    </option>
                                ))}
                            </Input>
                        </Col>
                    </Row>

                    <p className="text-muted">
                        Movimientos registrados: {historial.length}
                    </p>

                    <Table responsive hover className="tabla-og">

                        <thead>
                            <tr>
                                <th>Fecha</th>
                                <th>Insumo</th>
                                <th>Tipo</th>
                                <th>Cantidad</th>
                                <th>Costo unitario</th>
                                <th>Referencia</th>
                            </tr>
                        </thead>

                        <tbody>

                            {historial.map(m => (
                                <tr key={m.id}>

                                    <td>
                                        {new Date(m.fecha).toLocaleString('es-SV')}
                                    </td>

                                    <td>{obtenerNombre(m.item_id)}</td>

                                    <td>
                                        <Badge color={
                                            m.tipo === 'MERMA'
                                                ? 'danger'
                                                : m.tipo === 'DEVOLUCION'
                                                    ? 'menta'
                                                    : 'mostaza'
                                        }>
                                            {m.tipo}
                                        </Badge>
                                    </td>

                                    <td>
                                        {m.cantidad} {obtenerUnidad(m.item_id)}
                                    </td>

                                    <td>
                                        ${Number(m.costo_unitario).toFixed(4)}
                                    </td>

                                    <td>{m.referencia}</td>

                                </tr>
                            ))}

                            {historial.length === 0 && (
                                <tr>
                                    <td
                                        colSpan="6"
                                        className="text-center py-4"
                                    >
                                        No hay movimientos registrados.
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
