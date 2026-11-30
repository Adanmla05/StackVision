
import React, { useState, useEffect } from 'react';
import { Alert, Spinner, Button } from 'reactstrap';

import Inventario from './Inventario.jsx';
import { crearServicioInventario } from './inventario.service.js';

export default function InventarioApi({
    token,
    usuario,
    crearServicio = crearServicioInventario
}) {

    const [datos, setDatos] = useState(null);
    const [sucursalId, setSucursalId] = useState('');
    const [error, setError] = useState('');
    const [reintento, setReintento] = useState(0);

    const rol = usuario?.rol;
    const sucursalUsuario = usuario?.sucursal_id;

    useEffect(() => {

        if (!token || !rol) return;

        let vigente = true;

        async function cargarInventario() {

            setError('');
            setDatos(null);

            try {

                const servicio = crearServicio(token);

                const catalogos = await servicio.obtenerCatalogos();

                const sucursales = catalogos.sucursales.filter(s =>
                    rol === 'ADMIN' ||
                    Number(s.id) === Number(sucursalUsuario)
                );

                const seleccion = sucursales.find(
                    s => String(s.id) === sucursalId
                ) || sucursales[0];

                if (!seleccion) {
                    throw new Error(
                        'No hay sucursales autorizadas.'
                    );
                }

                const registros = await servicio.obtenerInventario(
                    seleccion.id
                );

                const inventario = registros.map(item => ({
                    sucursal_id: item.sucursal_id,
                    item_id: item.item_id,
                    nombre: item.ItemInventario?.nombre || '-',
                    unidad: item.ItemInventario?.UnidadMedida?.abreviatura || '-',
                    stock_actual: Number(item.stock_actual),
                    stock_minimo: Number(item.stock_minimo)
                }));

                if (vigente) {
                    setDatos({
                        inventario,
                        sucursales,
                        sucursal: String(seleccion.id)
                    });
                }

            } catch (e) {

                if (vigente) {
                    setError(e.message);
                }

            }
        }

        cargarInventario();

        return () => {
            vigente = false;
        };

    }, [token, rol, sucursalUsuario, sucursalId, crearServicio, reintento]);

    if (!token || !rol) {
        return (
            <Alert transition={{ timeout: 150, unmountOnExit: true }} color="warning" className="m-4">
                Iniciá sesión para consultar el inventario.
            </Alert>
        );
    }

    if (error) {
        return (
            <Alert transition={{ timeout: 150, unmountOnExit: true }} color="danger" className="m-4">
                <p>{error}</p>

                <Button
                    color="primary"
                    onClick={() => setReintento(n => n + 1)}
                >
                    Reintentar
                </Button>
            </Alert>
        );
    }

    if (!datos) {
        return (
            <div className="text-center py-5">
                <Spinner color="success" />
                <p className="mt-3">Cargando inventario...</p>
            </div>
        );
    }

    return (
        <Inventario
            inventario={datos.inventario}
            sucursales={datos.sucursales}
            sucursalSeleccionada={datos.sucursal}
            onCambiarSucursal={id => {
                if (id !== datos.sucursal) {
                    setDatos(null);
                    setSucursalId(id);
                }
            }}
        />
    );
}
