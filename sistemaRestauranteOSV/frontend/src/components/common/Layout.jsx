import { useState } from 'react';
import { NavLink as RouterLink, Outlet } from 'react-router-dom';
import { Collapse, Container, DropdownItem, DropdownMenu, DropdownToggle, Nav, Navbar, NavbarBrand, NavbarToggler, UncontrolledDropdown } from 'reactstrap';

// Menú principal: cada módulo agrega su grupo de enlaces a este arreglo
const menus = [
  { titulo: 'RRHH', enlaces: [['Empleados', '/rrhh/empleados'], ['Planillas', '/rrhh/planillas']] },
  {
    titulo: 'Compras',
    enlaces: [
      ['Resumen', '/compras'],
      ['Proveedores', '/compras/proveedores'],
      ['Facturas', '/compras/facturas'],
      ['Cuentas por pagar', '/compras/cuentas-por-pagar']
    ]
  },
];

export default function Layout() {
  const [abierto, setAbierto] = useState(false);
  return (
    <>
      <Navbar dark expand="md" className="barra-og mb-4 no-imprimir">
        <NavbarBrand tag={RouterLink} to="/">Orígenes SV</NavbarBrand>
        <NavbarToggler onClick={() => setAbierto(!abierto)} />
        <Collapse isOpen={abierto} navbar>
          <Nav className="me-auto" navbar>
            {menus.map((menu) => (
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
        </Collapse>
      </Navbar>
      <Container fluid="lg" className="pb-5">
        <Outlet />
      </Container>
    </>
  );
}
