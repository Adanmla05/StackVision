
import {
    useNavigate,
    Link,
} from 'react-router-dom';

import { Alert } from 'reactstrap';

import MarcoCompras
    from '../components/MarcoCompras';

import EstadoConsulta
    from '../components/EstadoConsulta';

import CompraForm
    from '../components/CompraForm';

import useConsulta
    from '../useConsulta';

import { lista }
    from '../compras.utils';

import {
    listarCatalogosCompras,
    crearCompra,
} from '../services/compras.service';

// Estado inicial sin registros ficticios

const sinCatalogos = {
    proveedores: [],
    sucursales: [],
    items: [],
};

export default function CompraNuevaPage() {

    const nav = useNavigate();

    // Consultar catalogos reales

    const q = useConsulta(async s => {

        const c = await listarCatalogosCompras(s);

        return {
            proveedores: lista(c.proveedores),
            sucursales: lista(c.sucursales),
            items: lista(c.items),
        };

    });

    // Verificar que existan registros

    const incompletos =
        q.data &&
        Object.values(q.data).some(
            a => !a.length
        );

    return (

        <MarcoCompras

            titulo="Registrar factura"

            descripcion="Adquisición de insumos y registro de costos y gastos."

        >

            {/* Estado de la consulta */}

            <EstadoConsulta {...q} />

            {/* Advertencia si faltan catalogos */}

            {incompletos && (

                <Alert transition={{ timeout: 150, unmountOnExit: true }} color="warning">

                    Faltan registros reales en uno o más
                    catálogos. No se puede registrar
                    la compra.

                </Alert>

            )}

            {/* Formulario principal */}

            <CompraForm

                catalogos={
                    q.data ?? sinCatalogos
                }

                bloqueado={
                    q.cargando ||
                    !q.data ||
                    Boolean(q.error) ||
                    Boolean(incompletos)
                }

                guardar={async v => {

                    const r = await crearCompra(v);

                    if (r?.compra?.id == null) {

                        throw new Error(
                            'Respuesta inesperada. Consulta el listado antes de repetir el registro.'
                        );

                    }

                    nav(
                        `/compras/facturas/${r.compra.id}`
                    );

                }}

            />

            {/* Regresar al listado */}

            <Link
                className="d-inline-block mt-3"
                to="/compras/facturas"
            >
                Cancelar y volver
            </Link>

        </MarcoCompras>

    );

}
