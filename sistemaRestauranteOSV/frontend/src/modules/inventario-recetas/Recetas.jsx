
import React, { useState } from 'react';

import {
    Card, CardBody, Row, Col, Table,
    Button, Form, FormGroup, Label,
    Input, Alert
} from 'reactstrap';

import {
    productosPrueba,
    insumosPrueba,
    unidadesPrueba
} from './inventario.mock.js';

export default function Recetas() {

    const [productos, setProductos] = useState(productosPrueba);
    const [productoId, setProductoId] = useState('');
    const [descripcion, setDescripcion] = useState('');
    const [ingredientes, setIngredientes] = useState([]);
    const [error, setError] = useState('');
    const [mensaje, setMensaje] = useState('');

    const elaborados = productos.filter(
        p => p.tipo === 'ELABORADO'
    );

    function seleccionarProducto(e) {
        const id = e.target.value;

        setProductoId(id);
        setError('');
        setMensaje('');

        const producto = elaborados.find(
            p => String(p.id) === id
        );

        setDescripcion(producto?.descripcion || '');

        setIngredientes(
            (producto?.ingredientes || []).map(i => ({
                ...i,
                cantidad: String(i.cantidad)
            }))
        );
    }

    function agregarIngrediente() {
        setMensaje('');

        setIngredientes(anterior => [
            ...anterior,
            { item_id: '', cantidad: '' }
        ]);
    }

    function actualizarIngrediente(indice, campo, valor) {
        setMensaje('');

        setIngredientes(anterior =>
            anterior.map((item, i) =>
                i === indice
                    ? { ...item, [campo]: valor }
                    : item
            )
        );
    }

    function quitarIngrediente(indice) {
        setMensaje('');

        setIngredientes(anterior =>
            anterior.filter((_, i) => i !== indice)
        );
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

    function guardarReceta(e) {
        e.preventDefault();

        setError('');
        setMensaje('');

        if (!productoId) {
            setError('Seleccioná un producto.');
            return;
        }

        if (ingredientes.length === 0) {
            setError('La receta debe tener al menos un ingrediente.');
            return;
        }

        const invalido = ingredientes.some(i =>
            !insumosPrueba.some(insumo =>
                Number(insumo.id) === Number(i.item_id) &&
                insumo.activo
            ) ||
            !/^\d+(\.\d{1,3})?$/.test(i.cantidad) ||
            Number(i.cantidad) <= 0 ||
            Number(i.cantidad) > 999999999.999
        );

        if (invalido) {
            setError('Revisá los ingredientes y sus cantidades.');
            return;
        }

        const ids = ingredientes.map(
            i => Number(i.item_id)
        );

        if (new Set(ids).size !== ids.length) {
            setError('No se permiten ingredientes repetidos.');
            return;
        }

        const recetaActualizada = ingredientes.map(i => ({
            item_id: Number(i.item_id),
            cantidad: Number(i.cantidad)
        }));

        setProductos(anterior =>
            anterior.map(p =>
                String(p.id) === productoId
                    ? {
                        ...p,
                        descripcion: descripcion.trim(),
                        ingredientes: recetaActualizada
                    }
                    : p
            )
        );

        setMensaje('Receta actualizada en los datos de prueba.');
    }

    return (
        <div className="container-fluid py-4">

            <div className="seccion-menta mb-4">
                <h2>Gestión de recetas</h2>
                <p className="mb-0">
                    Configuración de ingredientes por producto elaborado.
                </p>
            </div>

            <Card className="mb-4">
                <CardBody>

                    <FormGroup className="mb-0">
                        <Label for="productoReceta">
                            Seleccionar producto elaborado
                        </Label>

                        <Input
                            id="productoReceta"
                            type="select"
                            value={productoId}
                            onChange={seleccionarProducto}
                        >
                            <option value="">
                                Seleccionar producto
                            </option>

                            {elaborados.map(p => (
                                <option key={p.id} value={p.id}>
                                    {p.nombre}
                                </option>
                            ))}
                        </Input>
                    </FormGroup>

                </CardBody>
            </Card>

            {!productoId && (
                <Alert color="light">
                    Seleccioná un producto para consultar su receta.
                </Alert>
            )}

            {productoId && (
                <Card>
                    <CardBody>

                        {error && (
                            <Alert color="danger">{error}</Alert>
                        )}

                        {mensaje && (
                            <Alert color="success">{mensaje}</Alert>
                        )}

                        <Form onSubmit={guardarReceta}>

                            <FormGroup>
                                <Label for="descripcionReceta">
                                    Descripción de la receta
                                </Label>

                                <Input
                                    id="descripcionReceta"
                                    type="textarea"
                                    maxLength={250}
                                    rows={3}
                                    value={descripcion}
                                    onChange={e => {
                                        setDescripcion(e.target.value);
                                        setMensaje('');
                                    }}
                                />
                            </FormGroup>

                            <Row className="align-items-center mb-3">
                                <Col>
                                    <h5>Ingredientes</h5>
                                    <p className="text-muted mb-0">
                                        Cantidades por unidad de producto.
                                    </p>
                                </Col>

                                <Col xs="auto">
                                    <Button
                                        type="button"
                                        color="cta"
                                        onClick={agregarIngrediente}
                                    >
                                        + Agregar ingrediente
                                    </Button>
                                </Col>
                            </Row>

                            <Table responsive className="tabla-og">
                                <thead>
                                    <tr>
                                        <th>Ingrediente</th>
                                        <th>Cantidad</th>
                                        <th>Unidad</th>
                                        <th>Acciones</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {ingredientes.map((item, indice) => (
                                        <tr key={indice}>

                                            <td>
                                                <Input
                                                    type="select"
                                                    aria-label="Ingrediente"
                                                    value={item.item_id}
                                                    onChange={e =>
                                                        actualizarIngrediente(
                                                            indice,
                                                            'item_id',
                                                            e.target.value
                                                        )
                                                    }
                                                    required
                                                >
                                                    <option value="">
                                                        Seleccionar
                                                    </option>

                                                    {insumosPrueba.filter(
                                                        i => i.activo
                                                    ).map(i => (
                                                        <option
                                                            key={i.id}
                                                            value={i.id}
                                                        >
                                                            {i.nombre}
                                                        </option>
                                                    ))}
                                                </Input>
                                            </td>

                                            <td>
                                                <Input
                                                    type="number"
                                                    aria-label="Cantidad"
                                                    min="0.001"
                                                    step="0.001"
                                                    value={item.cantidad}
                                                    onChange={e =>
                                                        actualizarIngrediente(
                                                            indice,
                                                            'cantidad',
                                                            e.target.value
                                                        )
                                                    }
                                                    required
                                                />
                                            </td>

                                            <td className="align-middle">
                                                {obtenerUnidad(item.item_id)}
                                            </td>

                                            <td>
                                                <Button
                                                    type="button"
                                                    color="danger"
                                                    outline
                                                    size="sm"
                                                    onClick={() =>
                                                        quitarIngrediente(indice)
                                                    }
                                                >
                                                    Eliminar
                                                </Button>
                                            </td>

                                        </tr>
                                    ))}

                                    {ingredientes.length === 0 && (
                                        <tr>
                                            <td colSpan="4" className="text-center">
                                                No hay ingredientes registrados.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </Table>

                            <div className="d-flex justify-content-end">
                                <Button type="submit" color="primary">
                                    Guardar receta
                                </Button>
                            </div>

                        </Form>
                    </CardBody>
                </Card>
            )}

        </div>
    );
}
