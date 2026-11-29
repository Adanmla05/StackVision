
import { NavLink } from 'react-router-dom';

// Enlaces principales del modulo
const enlaces = [
    ['/compras', 'Resumen'],
    ['/compras/proveedores', 'Proveedores'],
    ['/compras/facturas', 'Facturas'],
    ['/compras/cuentas-por-pagar', 'Cuentas por pagar'],
];

export default function ComprasNav() {
    return (
        <nav
            className="compras-nav"
            aria-label="Compras"
        >
            {enlaces.map(([to, nombre], i) => (
                <NavLink
                    key={to}
                    to={to}
                    end={i === 0}
                >
                    {nombre}
                </NavLink>
            ))}
        </nav>
    );
}
