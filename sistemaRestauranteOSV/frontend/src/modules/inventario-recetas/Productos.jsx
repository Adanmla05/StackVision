import React, { useState, useEffect } from 'react';

import {
    Card, CardBody, Row, Col, Table, Badge,
    Button, Modal, ModalHeader, ModalBody,
    ModalFooter, Form, FormGroup, Label, Input, Alert, Spinner
} from 'reactstrap';

import { crearServicioInventario } from './inventario.service.js';

const formularioInicial = {
    nombre: '',
    categoria_id: '',
    precio_venta: '',
    tipo: 'ELABORADO',
    item_id: '',
    descripcion: '',
    ingredientes: []
};

// Fotografías locales compartidas por el grupo 2. No requieren una API de imágenes.
function obtenerFotoProducto(producto, categoria) {
    const normalizar = valor => String(valor ?? '').normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const nombre = normalizar(producto.nombre);
    const grupo = normalizar(categoria);

    // Las fotos específicas tienen prioridad sobre las de categoría.
    const fotosEspecificas = [
        [/^agua(?:\s|$)/, 'agua.webp'],
        [/nachos/, 'nachos.webp'],
        [/guacamol/, 'guacamol.webp'],
        [/tamarindo/, 'tamarindo.webp'],
        [/cafe con leche/, 'cafe-leche.webp'],
        [/jugo.*naranja|jugo del valle/, 'jugo.webp']
    ];
    const fotoEspecifica = fotosEspecificas.find(([patron]) => patron.test(nombre.trim()))?.[1];
    if (fotoEspecifica) return fotoEspecifica;
    if (producto.tipo === 'REVENTA') return 'empacados.webp';

    const fotosPorNombre = [
        [/pupusa/, 'pupusas.webp'],
        [/americano/, 'americano.webp'],
        [/latte|cappuccino|capuchino/, 'latte.webp'],
        [/horchata/, 'horchata.webp'],
        [/limonada/, 'limonada.webp'],
        [/empanada/, 'empanada.webp'],
        [/yuca/, 'yuca.webp'],
        [/sopa|caldo/, 'sopa.webp'],
        [/desayuno|omelette|huevos|platanos fritos/, 'desayuno.webp'],
        [/ejecutivo|almuerzo|casamiento|arroz con camarones|bistec encebollado/, 'almuerzo.webp'],
        [/ceviche|camaron|marisc|pescado|curvina/, 'mariscos.webp'],
        [/parrill|churrasco|puyazo|asada|asado|pechuga de pollo|lomo de cerdo|choripan|pinchos/, 'parrilla.webp'],
        [/bebida fria|cafe frio|cafe helado|frappe|smoothie|fresco|batido/, 'frio.webp']
    ];
    const fotosPorCategoria = [
        [/pupusa/, 'pupusas.webp'],
        [/desayuno/, 'desayuno.webp'],
        [/sopa/, 'sopa.webp'],
        [/marisc/, 'mariscos.webp'],
        [/parrill|carnes/, 'parrilla.webp'],
        [/almuerzo|ejecutivo/, 'almuerzo.webp'],
        [/bebidas frias/, 'frio.webp'],
        [/empacad/, 'empacados.webp']
    ];
    return fotosPorNombre.find(([patron]) => patron.test(nombre))?.[1]
        || fotosPorCategoria.find(([patron]) => patron.test(grupo))?.[1]
        || null;
}

function FotoProducto({ producto, categoria }) {
    const archivo = obtenerFotoProducto(producto, categoria);
    const [fotoFallida, setFotoFallida] = useState(null);
    const mostrarFoto = archivo && fotoFallida !== archivo;
    const base = import.meta.env.BASE_URL || '/';

    return (
        <div style={{
            width: '100%',
            aspectRatio: '3 / 2',
            position: 'relative',
            overflow: 'hidden',
            background: 'var(--og-fondo, #F3F8F5)',
            flexShrink: 0
        }}>
            {mostrarFoto ? (
                <img
                    src={`${base}photos/${archivo}`}
                    alt={`Imagen de referencia de ${producto.nombre}`}
                    loading="lazy"
                    decoding="async"
                    style={{
                        position: 'absolute',
                        inset: 0,
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        objectPosition: 'center',
                        display: 'block'
                    }}
                    onError={() => setFotoFallida(archivo)}
                />
            ) : (
                <div className="d-flex flex-column align-items-center justify-content-center text-center p-3"
                    style={{ position: 'absolute', inset: 0, color: 'var(--og-menta-texto, #2F6B52)' }}>
                    <small>Sin fotografía disponible</small>
                </div>
            )}
        </div>
    );
}

export default function Productos({
    token,
    usuario,
    crearServicio = crearServicioInventario
}) {

    const [productos, setProductos] = useState([]);
    const [categoriasProductos, setCategoriasProductos] = useState([]);
    const [insumos, setInsumos] = useState([]);
    const [busqueda, setBusqueda] = useState('');
    const [categoriaFiltro, setCategoriaFiltro] = useState('');
    const [tipoFiltro, setTipoFiltro] = useState('');
    const [vista, setVista] = useState('tabla');
    const [pagina, setPagina] = useState(1);
    const porPagina = 12;

    const [cargando, setCargando] = useState(true);
    const [guardando, setGuardando] = useState(false);
    const [errorCarga, setErrorCarga] = useState('');
    const [mensaje, setMensaje] = useState('');
    const [reintento, setReintento] = useState(0);

    const puedeCrear = [
        'ADMIN', 'GERENTE', 'BODEGUERO', 'COCINERO'
    ].includes(usuario?.rol);
    const [formulario, setFormulario] = useState(formularioInicial);
    const [modal, setModal] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {

        if (!token) return;

        let vigente = true;

        async function cargarDatos() {

            setCargando(true);
            setErrorCarga('');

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

                    setCategoriasProductos(
                        catalogos.categorias.filter(
                            c => c.tipo === 'PRODUCTO'
                        )
                    );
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


    const elaborados = productos.filter(
        p => p.tipo === 'ELABORADO'
    ).length;

    const reventa = productos.filter(
        p => p.tipo === 'REVENTA'
    ).length;

    function abrirModal() {
        setFormulario(formularioInicial);
        setError('');
        setMensaje('');
        setModal(true);
    }

    function cerrarModal() {
        if (!guardando) setModal(false);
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

    async function guardarProducto(e) {
        e.preventDefault();
        if (!token || !puedeCrear || guardando) return;
        setError('');
        setMensaje('');

        const nombre = formulario.nombre.trim();
        const precio = Number(formulario.precio_venta);

        if (!nombre || nombre.length > 120 || !categoriasProductos.some(c => String(c.id) === formulario.categoria_id)) {
            setError('Completá el nombre y la categoría.');
            return;
        }

        if (!/\p{L}/u.test(nombre)) {
            setError('El nombre del producto debe contener al menos una letra.');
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

            if (!insumos.some(i => i.activo && String(i.id) === formulario.item_id)) {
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
                !insumos.some(insumo => insumo.activo && String(insumo.id) === String(i.item_id)) ||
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

        const datos = {
            nombre,
            categoria_id: Number(formulario.categoria_id),
            precio_venta: formulario.precio_venta,
            tipo: formulario.tipo,
            item_id: formulario.tipo === 'REVENTA'
                ? Number(formulario.item_id)
                : null,
            descripcion: formulario.tipo === 'ELABORADO'
                ? formulario.descripcion.trim()
                : '',
            ingredientes: formulario.tipo === 'ELABORADO'
                ? formulario.ingredientes.map(i => ({
                    item_id: Number(i.item_id),
                    cantidad: i.cantidad
                }))
                : []
        };

        setGuardando(true);

        try {
            const servicio = crearServicio(token);
            const nuevoProducto = await servicio.crearProducto(datos);
            setProductos(anterior => [...anterior, nuevoProducto]);
            setModal(false);
            setMensaje('Producto registrado correctamente.');
        } catch (e) {
            setError(e.message);
        } finally {
            setGuardando(false);
        }
    }

    function obtenerCategoria(id) {
        const categoria = categoriasProductos.find(
            c => Number(c.id) === Number(id)
        );

        return categoria ? categoria.nombre : '-';
    }

    const normalizar = texto => String(texto ?? '')
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

    const filtrados = productos.filter(p =>
        normalizar(p.nombre).includes(normalizar(busqueda.trim())) &&
        (!categoriaFiltro || String(p.categoria_id) === categoriaFiltro) &&
        (!tipoFiltro || p.tipo === tipoFiltro)
    );
    const totalPaginas = Math.max(1, Math.ceil(filtrados.length / porPagina));
    const paginaActual = Math.min(pagina, totalPaginas);
    const inicio = (paginaActual - 1) * porPagina;
    const visibles = filtrados.slice(inicio, inicio + porPagina);

    function limpiarFiltros() {
        setBusqueda('');
        setCategoriaFiltro('');
        setTipoFiltro('');
        setPagina(1);
    }

    if (!token) {
        return <Alert transition={{ timeout: 150, unmountOnExit: true }} color="warning" className="m-4">Iniciá sesión para consultar los productos.</Alert>;
    }

    if (cargando) {
        return <div className="text-center py-5"><Spinner color="success" /><p>Cargando productos...</p></div>;
    }

    if (errorCarga) {
        return (
            <Alert transition={{ timeout: 150, unmountOnExit: true }} color="danger" className="m-4">
                <p>{errorCarga}</p>
                <Button color="primary" onClick={() => setReintento(n => n + 1)}>Reintentar</Button>
            </Alert>
        );
    }

    return (
        <div className="container-fluid py-4">

            <div className="seccion-menta mb-4">
                <h2>Gestión de productos</h2>
                <p className="mb-0">
                    Administración del menú y productos de reventa.
                </p>
            </div>

            {mensaje && <Alert transition={{ timeout: 150, unmountOnExit: true }} color="success">{mensaje}</Alert>}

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

                    <div className="d-flex flex-wrap gap-2 justify-content-between align-items-center mb-3">
                        <h5 className="mb-0">Catálogo de productos</h5>

                        {puedeCrear && (
                            <Button color="cta" onClick={abrirModal}>
                                + Nuevo producto
                            </Button>
                        )}
                    </div>

                    <Row className="g-3 mb-3 align-items-end">
                        <Col md="4">
                            <Label for="buscarProducto">Buscar producto</Label>
                            <Input id="buscarProducto" placeholder="Nombre del producto..."
                                value={busqueda} onChange={e => { setBusqueda(e.target.value); setPagina(1); }} />
                        </Col>
                        <Col md="3">
                            <Label for="filtroCategoria">Categoría</Label>
                            <Input id="filtroCategoria" type="select" value={categoriaFiltro}
                                onChange={e => { setCategoriaFiltro(e.target.value); setPagina(1); }}>
                                <option value="">Todas</option>
                                {categoriasProductos.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
                            </Input>
                        </Col>
                        <Col md="3">
                            <Label for="filtroTipo">Tipo</Label>
                            <Input id="filtroTipo" type="select" value={tipoFiltro}
                                onChange={e => { setTipoFiltro(e.target.value); setPagina(1); }}>
                                <option value="">Todos</option>
                                <option value="ELABORADO">Elaborados</option>
                                <option value="REVENTA">Reventa</option>
                            </Input>
                        </Col>
                        <Col md="2">
                            <Button color="outline-dorado" className="w-100" onClick={limpiarFiltros}>Limpiar filtros</Button>
                        </Col>
                    </Row>

                    <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                        <span className="text-muted" aria-live="polite">{filtrados.length} productos encontrados</span>
                        <div className="btn-group" role="group" aria-label="Vista del catálogo">
                            <Button color={vista === 'tabla' ? 'primary' : 'outline-dorado'} aria-pressed={vista === 'tabla'} onClick={() => setVista('tabla')}>Tabla</Button>
                            <Button color={vista === 'tarjetas' ? 'primary' : 'outline-dorado'} aria-pressed={vista === 'tarjetas'} onClick={() => setVista('tarjetas')}>Tarjetas</Button>
                        </div>
                    </div>

                    {visibles.length === 0 ? (
                        <div className="text-center py-4 text-muted">No se encontraron productos.</div>
                    ) : vista === 'tabla' ? (
                        <Table responsive hover className="tabla-og">
                            <thead><tr><th>Producto</th><th>Categoría</th><th>Tipo</th><th>Precio de venta</th><th>Estado</th></tr></thead>
                            <tbody>
                                {visibles.map(p => (
                                    <tr key={p.id}>
                                        <td>{p.nombre}</td>
                                        <td>{obtenerCategoria(p.categoria_id)}</td>
                                        <td><Badge color={p.tipo === 'ELABORADO' ? 'menta' : 'mostaza'}>{p.tipo}</Badge></td>
                                        <td>${Number(p.precio_venta).toFixed(2)}</td>
                                        <td><Badge color={p.activo ? 'menta' : 'secondary'}>{p.activo ? 'Activo' : 'Inactivo'}</Badge></td>
                                    </tr>
                                ))}
                            </tbody>
                        </Table>
                    ) : (
                        <div className="d-grid gap-3" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, max(240px, calc((100% - 3rem) / 4))), 1fr))', maxWidth: '1488px' }}>
                            {visibles.map(p => (
                                <div key={p.id}>
                                    <Card className="h-100 shadow-sm rounded-3 overflow-hidden border"
                                        style={{ width: '100%' }}>
                                        <FotoProducto producto={p} categoria={obtenerCategoria(p.categoria_id)} />
                                        <CardBody className="d-flex flex-column gap-2 p-3">
                                            <div><Badge color={p.tipo === 'ELABORADO' ? 'menta' : 'mostaza'}>{p.tipo}</Badge></div>
                                            <h5 className="mb-0 fw-semibold text-break">{p.nombre}</h5>
                                            <small className="text-muted">{obtenerCategoria(p.categoria_id)}</small>
                                            <div className="d-flex flex-wrap gap-2 align-items-center justify-content-between mt-auto pt-2 border-top">
                                                <span className="fs-4 fw-bold texto-neto">${Number(p.precio_venta).toFixed(2)}</span>
                                                <Badge color={p.activo ? 'menta' : 'secondary'}>{p.activo ? 'Activo' : 'Inactivo'}</Badge>
                                            </div>
                                        </CardBody>
                                    </Card>
                                </div>
                            ))}
                        </div>
                    )}

                    <div className="d-flex flex-wrap gap-2 align-items-center justify-content-between mt-3">
                        <small className="text-muted">{filtrados.length ? `Mostrando ${inicio + 1}–${Math.min(inicio + porPagina, filtrados.length)} de ${filtrados.length}` : '0 resultados'}</small>
                        <div className="d-flex align-items-center gap-2" aria-label="Paginación">
                            <Button size="sm" color="outline-dorado" disabled={paginaActual <= 1} onClick={() => setPagina(paginaActual - 1)}>Anterior</Button>
                            <small>Página {paginaActual} de {totalPaginas}</small>
                            <Button size="sm" color="outline-dorado" disabled={paginaActual >= totalPaginas} onClick={() => setPagina(paginaActual + 1)}>Siguiente</Button>
                        </div>
                    </div>
                </CardBody>
            </Card>

            <Modal isOpen={modal} toggle={cerrarModal} size="lg">

                <ModalHeader toggle={cerrarModal}>
                    Nuevo producto
                </ModalHeader>

                <Form onSubmit={guardarProducto}>
                    <ModalBody>

                        {error && <Alert transition={{ timeout: 150, unmountOnExit: true }} color="danger">{error}</Alert>}
                        <fieldset disabled={guardando}>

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

                                        {categoriasProductos.map(c => (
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

                                    {insumos.filter(i => i.activo).map(i => (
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

                                                {insumos.filter(i => i.activo).map(i => (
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

                        </fieldset>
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

                        <Button type="submit" color="primary" disabled={guardando || !puedeCrear}>
                            {guardando ? 'Guardando...' : 'Guardar producto'}
                        </Button>
                    </ModalFooter>

                </Form>
            </Modal>

        </div>
    );
}


