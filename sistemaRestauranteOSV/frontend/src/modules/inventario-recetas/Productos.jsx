
import React, { useState } from 'react';

import {
    Card, CardBody, Row, Col, Table, Badge,
    Button, Modal, ModalHeader, ModalBody,
    ModalFooter, Form, FormGroup, Label, Input, Alert
} from 'reactstrap';

import {
    productosPrueba,
    categoriasProductosPrueba,
    insumosPrueba
} from './inventario.mock.js';

const formularioInicial = {
    nombre: '',
    categoria_id: '',
    precio_venta: '',
    tipo: 'ELABORADO',
    item_id: '',
    descripcion: '',
    ingredientes: []
};

export default function Productos() {

    const [productos, setProductos] = useState(productosPrueba);
    const [formulario, setFormulario] = useState(formularioInicial);
    const [modal, setModal] = useState(false);
    const [error, setError] = useState('');

    const elaborados = productos.filter(
        p => p.tipo === 'ELABORADO'
    ).length;

    const reventa = productos.filter(
        p => p.tipo === 'REVENTA'
    ).length;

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

    function agregarIngrediente() {
        setFormulario(anterior => ({
            ...anterior,
            ingredientes: [
                ...anterior.ingredientes,
                { item_id: '', cantidad: '' }
            ]
        }));
    }

    function actualizarIngrediente(indice, campo, valor) {
        setFormulario(anterior => ({
            ...anterior,
            ingredientes: anterior.ingredientes.map((item, i) =>
                i === indice
                    ? { ...item, [campo]: valor }
                    : item
            )
        }));
    }

    function quitarIngrediente(indice) {
        setFormulario(anterior => ({
            ...anterior,
            ingredientes: anterior.ingredientes.filter(
                (_, i) => i !== indice
            )
        }));
    }

    function guardarProducto(e) {
        e.preventDefault();

        const nombre = formulario.nombre.trim();
        const precio = Number(formulario.precio_venta);

        if (!nombre || nombre.length > 120 || !formulario.categoria_id) {
            setError('Completá el nombre y la categoría.');
            return;
        }

        if (
            !/^\d+(\.\d{1,2})?$/.test(formulario.precio_venta) ||
            precio <= 0 ||
            precio > 9999999999.99
        ) {
            setError('Ingresá un precio válido mayor a cero.');
            return;
        }

        if (formulario.tipo === 'REVENTA') {

            if (!formulario.item_id) {
                setError('Seleccioná un insumo de inventario.');
                return;
            }

            const repetido = productos.some(p =>
                p.tipo === 'REVENTA' &&
                Number(p.item_id) === Number(formulario.item_id)
            );

            if (repetido) {
                setError('Ese insumo ya está asociado a un producto.');
                return;
            }
        }

        if (formulario.tipo === 'ELABORADO') {

            if (formulario.ingredientes.length === 0) {
                setError('Agregá al menos un ingrediente.');
                return;
            }

            const ingredienteInvalido = formulario.ingredientes.some(i =>
                !i.item_id ||
                !/^\d+(\.\d{1,3})?$/.test(i.cantidad) ||
                Number(i.cantidad) <= 0 ||
                Number(i.cantidad) > 999999999.999
            );

            if (ingredienteInvalido) {
                setError('Revisá las cantidades y los ingredientes.');
                return;
            }

            const ids = formulario.ingredientes.map(
                i => Number(i.item_id)
            );

            if (new Set(ids).size !== ids.length) {
                setError('No podés repetir ingredientes.');
                return;
            }
        }

        const nuevoProducto = {
            id: Math.max(0, ...productos.map(p => p.id)) + 1,
            nombre: nombre,
            categoria_id: Number(formulario.categoria_id),
            precio_venta: precio,
            tipo: formulario.tipo,
            item_id: formulario.tipo === 'REVENTA'
                ? Number(formulario.item_id)
                : null,
            descripcion: formulario.tipo === 'ELABORADO'
                ? formulario.descripcion
                : '',
            activo: true,
            ingredientes: formulario.tipo === 'ELABORADO'
                ? formulario.ingredientes.map(i => ({
                    item_id: Number(i.item_id),
                    cantidad: Number(i.cantidad)
                }))
                : []
        };

        setProductos(anterior => [...anterior, nuevoProducto]);
        cerrarModal();
    }

    function obtenerCategoria(id) {
        const categoria = categoriasProductosPrueba.find(
            c => c.id === id
        );

        return categoria ? categoria.nombre : '-';
    }

    return (
        <div className="container-fluid py-4">

            <div className="seccion-menta mb-4">
                <h2>Gestión de productos</h2>
                <p className="mb-0">
                    Administración del menú y productos de reventa.
                </p>
            </div>

            <Row className="g-3 mb-4">
                <Col md="4">
                    <Card className="tarjeta-dato">
                        <CardBody>
                            <h6>Total de productos</h6>
                            <h2>{productos.length}</h2>
                        </CardBody>
                    </Card>
                </Col>

                <Col md="4">
                    <Card className="tarjeta-dato neto">
                        <CardBody>
                            <h6>Productos elaborados</h6>
                            <h2 className="texto-neto">{elaborados}</h2>
                        </CardBody>
                    </Card>
                </Col>

                <Col md="4">
                    <Card className="tarjeta-dato">
                        <CardBody>
                            <h6>Productos de reventa</h6>
                            <h2>{reventa}</h2>
                        </CardBody>
                    </Card>
                </Col>
            </Row>

            <Card>
                <CardBody>

                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <h5>Catálogo de productos</h5>

                        <Button color="cta" onClick={abrirModal}>
                            + Nuevo producto
                        </Button>
                    </div>

                    <Table responsive hover className="tabla-og">
                        <thead>
                            <tr>
                                <th>Producto</th>
                                <th>Categoría</th>
                                <th>Tipo</th>
                                <th>Precio de venta</th>
                                <th>Estado</th>
                            </tr>
                        </thead>

                        <tbody>
                            {productos.map(p => (
                                <tr key={p.id}>
                                    <td>{p.nombre}</td>
                                    <td>{obtenerCategoria(p.categoria_id)}</td>
                                    <td>
                                        <Badge color={
                                            p.tipo === 'ELABORADO'
                                                ? 'menta'
                                                : 'mostaza'
                                        }>
                                            {p.tipo}
                                        </Badge>
                                    </td>
                                    <td>${Number(p.precio_venta).toFixed(2)}</td>
                                    <td>
                                        <Badge color={p.activo ? 'menta' : 'secondary'}>
                                            {p.activo ? 'Activo' : 'Inactivo'}
                                        </Badge>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </CardBody>
            </Card>

            <Modal isOpen={modal} toggle={cerrarModal} size="lg">

                <ModalHeader toggle={cerrarModal}>
                    Nuevo producto
                </ModalHeader>

                <Form onSubmit={guardarProducto}>
                    <ModalBody>

                        {error && <Alert color="danger">{error}</Alert>}

                        <FormGroup>
                            <Label for="nombreProducto">Nombre del producto</Label>
                            <Input
                                id="nombreProducto"
                                name="nombre"
                                value={formulario.nombre}
                                onChange={actualizarCampo}
                                maxLength={120}
                                required
                            />
                        </FormGroup>

                        <Row>
                            <Col md="6">
                                <FormGroup>
                                    <Label for="categoriaProducto">Categoría</Label>
                                    <Input
                                        id="categoriaProducto"
                                        type="select"
                                        name="categoria_id"
                                        value={formulario.categoria_id}
                                        onChange={actualizarCampo}
                                        required
                                    >
                                        <option value="">Seleccionar</option>

                                        {categoriasProductosPrueba.map(c => (
                                            <option key={c.id} value={c.id}>
                                                {c.nombre}
                                            </option>
                                        ))}
                                    </Input>
                                </FormGroup>
                            </Col>

                            <Col md="6">
                                <FormGroup>
                                    <Label for="precioProducto">Precio de venta ($)</Label>
                                    <Input
                                        id="precioProducto"
                                        type="number"
                                        name="precio_venta"
                                        min="0.01"
                                        step="0.01"
                                        value={formulario.precio_venta}
                                        onChange={actualizarCampo}
                                        required
                                    />
                                </FormGroup>
                            </Col>
                        </Row>

                        <FormGroup>
                            <Label for="tipoProducto">Tipo de producto</Label>
                            <Input
                                id="tipoProducto"
                                type="select"
                                name="tipo"
                                value={formulario.tipo}
                                onChange={actualizarCampo}
                            >
                                <option value="ELABORADO">Elaborado</option>
                                <option value="REVENTA">Reventa</option>
                            </Input>
                        </FormGroup>

                        {formulario.tipo === 'REVENTA' && (
                            <FormGroup>
                                <Label for="itemReventa">Insumo asociado</Label>
                                <Input
                                    id="itemReventa"
                                    type="select"
                                    name="item_id"
                                    value={formulario.item_id}
                                    onChange={actualizarCampo}
                                    required
                                >
                                    <option value="">Seleccionar insumo</option>

                                    {insumosPrueba.filter(i => i.activo).map(i => (
                                        <option key={i.id} value={i.id}>
                                            {i.nombre}
                                        </option>
                                    ))}
                                </Input>
                            </FormGroup>
                        )}

                        {formulario.tipo === 'ELABORADO' && (
                            <div className="border rounded p-3">

                                <h5>Ingredientes de la receta</h5>

                                <FormGroup>
                                    <Label for="descripcionReceta">
                                        Descripción
                                    </Label>
                                    <Input
                                        id="descripcionReceta"
                                        type="textarea"
                                        name="descripcion"
                                        maxLength={250}
                                        value={formulario.descripcion}
                                        onChange={actualizarCampo}
                                    />
                                </FormGroup>

                                {formulario.ingredientes.map((item, indice) => (
                                    <Row key={indice} className="mb-2 g-2">

                                        <Col xs="6">
                                            <Input
                                                type="select"
                                                aria-label="Ingrediente"
                                                value={item.item_id}
                                                onChange={e =>
                                                    actualizarIngrediente(
                                                        indice, 'item_id', e.target.value
                                                    )
                                                }
                                                required
                                            >
                                                <option value="">Ingrediente</option>

                                                {insumosPrueba.filter(i => i.activo).map(i => (
                                                    <option key={i.id} value={i.id}>
                                                        {i.nombre}
                                                    </option>
                                                ))}
                                            </Input>
                                        </Col>

                                        <Col xs="4">
                                            <Input
                                                type="number"
                                                aria-label="Cantidad"
                                                placeholder="Cantidad"
                                                min="0.001"
                                                step="0.001"
                                                value={item.cantidad}
                                                onChange={e =>
                                                    actualizarIngrediente(
                                                        indice, 'cantidad', e.target.value
                                                    )
                                                }
                                                required
                                            />
                                        </Col>

                                        <Col xs="2">
                                            <Button
                                                type="button"
                                                color="danger"
                                                outline
                                                onClick={() => quitarIngrediente(indice)}
                                            >
                                                X
                                            </Button>
                                        </Col>
                                    </Row>
                                ))}

                                <Button
                                    type="button"
                                    color="outline-dorado"
                                    onClick={agregarIngrediente}
                                >
                                    + Agregar ingrediente
                                </Button>

                            </div>
                        )}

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
                            Guardar producto
                        </Button>
                    </ModalFooter>

                </Form>
            </Modal>

        </div>
    );
}


