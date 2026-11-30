import React from 'react';
import { NavLink, Navigate, Route, Routes } from 'react-router-dom';
import InventarioApi from './InventarioApi.jsx';
import Insumos from './Insumos.jsx';
import Productos from './Productos.jsx';
import Recetas from './Recetas.jsx';
import Disponibilidad from './Disponibilidad.jsx';
import Movimientos from './Movimientos.jsx';

const pantallas = [
    { ruta: 'existencias', nombre: 'Inventario', Componente: InventarioApi },
    { ruta: 'insumos', nombre: 'Insumos', Componente: Insumos },
    { ruta: 'productos', nombre: 'Productos', Componente: Productos },
    { ruta: 'recetas', nombre: 'Recetas', Componente: Recetas },
    { ruta: 'disponibilidad', nombre: 'Disponibilidad', Componente: Disponibilidad },
    { ruta: 'movimientos', nombre: 'Kardex', Componente: Movimientos }
];

// Montar este módulo bajo la ruta /inventario/* del enrutador general.
export default function InventarioModulo({ token, usuario, crearServicio }) {
    const props = { token, usuario, crearServicio };

    return (
        <section>
            <div className="barra-og px-3 py-3 no-imprimir" style={{ color: 'white' }}>
                <div className="container-fluid">
                    <div className="fw-bold fs-5 mb-1">Orígenes SV</div>
                    <p className="small mb-3" style={{ color: 'var(--og-menta, #A3CEBA)' }}>
                        Inventario y recetas
                    </p>
                    <nav aria-label="Navegación de inventario" className="d-flex flex-wrap gap-2">
                        {pantallas.map(({ ruta, nombre }) => (
                            <NavLink key={ruta} to={`/inventario/${ruta}`} end
                                className={({ isActive }) => `btn btn-sm ${isActive ? 'btn-primary' : 'btn-outline-light'}`}>
                                {nombre}
                            </NavLink>
                        ))}
                    </nav>
                </div>
            </div>
            <Routes>
                <Route index element={<Navigate to="existencias" replace />} />
                {pantallas.map(({ ruta, Componente }) => (
                    <Route key={ruta} path={ruta} element={<Componente {...props} />} />
                ))}
                <Route path="*" element={<Navigate to="/inventario/existencias" replace />} />
            </Routes>
        </section>
    );
}
