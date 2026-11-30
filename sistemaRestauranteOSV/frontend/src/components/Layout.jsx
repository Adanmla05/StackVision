import { useState } from 'react';
import { NavLink as RouterLink, Outlet } from 'react-router-dom';
import { Button, Collapse, Container, DropdownItem, DropdownMenu, DropdownToggle, Nav, Navbar, NavbarBrand, NavbarToggler, UncontrolledDropdown } from 'reactstrap';
import { useSesion } from '../hooks/useSesion';
import { cerrarSesion } from '../services/sesion';

// Menú principal: cada módulo agrega su grupo de enlaces (y los roles que lo ven)
export const menus = [
    {
    titulo: 'Compras',
    roles: ['ADMIN', 'GERENTE', 'BODEGUERO'],
    enlaces: [
      ['Resumen', '/compras'],
      ['Proveedores', '/compras/proveedores'],
      ['Facturas', '/compras/facturas'],
      ['Cuentas por pagar', '/compras/cuentas-por-pagar']
    ]
  },
  { titulo: 'Ventas y caja', roles: ['ADMIN', 'GERENTE', 'CAJERO'], enlaces: [['Punto de venta', '/ventas'], ['Caja y flujos', '/caja']] },
  { titulo: 'Inventario', roles: ['ADMIN', 'GERENTE', 'BODEGUERO', 'COCINERO'], enlaces: [['Existencias', '/inventario/existencias'], ['Insumos', '/inventario/insumos'], ['Productos', '/inventario/productos'], ['Recetas', '/inventario/recetas'], ['Disponibilidad', '/inventario/disponibilidad'], ['Kardex', '/inventario/movimientos']] },
  { titulo: 'RRHH', roles: ['ADMIN', 'GERENTE'], enlaces: [['Empleados', '/rrhh/empleados'], ['Planillas', '/rrhh/planillas']] },
  { titulo: 'Administración', roles: ['ADMIN'], enlaces: [['Usuarios', '/usuarios']] },
];

export default function Layout() {
  const [abierto, setAbierto] = useState(false);
  const { usuario } = useSesion();
  const visibles = menus.filter((m) => !m.roles || m.roles.includes(usuario.rol));
  return (
    <>
      <Navbar dark expand="md" className="barra-og mb-4 no-imprimir">
        <NavbarBrand tag={RouterLink} to="/">Orígenes SV</NavbarBrand>
        <NavbarToggler onClick={() => setAbierto(!abierto)} />
        <Collapse isOpen={abierto} navbar>
          <Nav className="me-auto" navbar>
            {visibles.map((menu) => (
              <UncontrolledDropdown nav inNavbar key={menu.titulo}>
                <DropdownToggle nav caret>{menu.titulo}</DropdownToggle>
                <DropdownMenu>
                  {menu.enlaces.map(([texto, ruta]) => (
                    <DropdownItem key={ruta} tag={RouterLink} to={ruta}>{texto}</DropdownItem>
                  ))}
                </DropdownMenu>
              </UncontrolledDropdown>
            ))}
          </Nav>
          <span className="navbar-text text-light small me-3">{usuario.nombres} {usuario.apellidos} · {usuario.rol}</span>
          <Button size="sm" color="light" outline onClick={cerrarSesion}>Cerrar sesión</Button>
        </Collapse>
      </Navbar>
      <Container fluid="lg" className="pb-5">
        <Outlet />
      </Container>
    </>
  );
}
