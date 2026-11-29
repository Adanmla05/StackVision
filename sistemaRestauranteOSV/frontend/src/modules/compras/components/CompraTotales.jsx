
import { Card, CardBody } from 'reactstrap';

const formatoUSD = new Intl.NumberFormat('es-SV', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
});

function mostrarMonto(valor) {
    const numero = Number(valor ?? 0);

    return Number.isFinite(numero)
        ? formatoUSD.format(numero)
        : '—';
}

export default function CompraTotales({
    subtotal = 0,
    iva = 0,
    total = 0,
}) {
    return (
        <Card className="shadow-sm">
            <CardBody>
                <h5 className="mb-3">
                    Resumen de compra
                </h5>

                <div className="d-flex justify-content-between mb-2">
                    <span>Subtotal:</span>
                    <span>{mostrarMonto(subtotal)}</span>
                </div>

                <div className="d-flex justify-content-between mb-2">
                    <span>IVA:</span>
                    <span>{mostrarMonto(iva)}</span>
                </div>

                <hr />

                <div className="d-flex justify-content-between fw-bold fs-5">
                    <span>Total:</span>
                    <span>{mostrarMonto(total)}</span>
                </div>
            </CardBody>
        </Card>
    );
}
