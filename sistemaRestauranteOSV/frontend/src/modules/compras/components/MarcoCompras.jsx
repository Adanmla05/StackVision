
import ComprasNav from './ComprasNav';
import '../styles/compras.css';

export default function MarcoCompras({
    titulo,
    descripcion,
    children,
}) {
    return (
        <section className="compras-modulo container-fluid py-3">

            <header className="compras-hero">

                <small className="fw-bold text-uppercase">
                    Orígenes SV · Administración
                </small>

                <h1>{titulo}</h1>

                <p className="mb-0">
                    {descripcion}
                </p>

            </header>

            <ComprasNav />

            {children}

        </section>
    );
}
