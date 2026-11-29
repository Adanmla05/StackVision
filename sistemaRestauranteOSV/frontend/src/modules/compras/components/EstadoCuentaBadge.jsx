//componente visual de Reactstrap que permite mostrar una etiqueta de estado
import { Badge } from 'reactstrap';

//Almacena la configuración visual asociada a cada estado.
const estados = {
    PENDIENTE: {
        color: 'warning',
        texto: 'Pendiente',
        textoOscuro: true,
    },
    VENCIDA: {
        color: 'danger',
        texto: 'Vencida',
        textoOscuro: false,
    },
    PAGADA: {
        color: 'success',
        texto: 'Pagada',
        textoOscuro: false,
    },
};

export default function EstadoCuentaBadge({ estado }) {
    const estadoNormalizado = String(estado ?? '')
        .trim()
        .toUpperCase();

    //Selecciona la configuración correspondiente al estado recibido. 
    // Si no existe, muestra un estado desconocido en lugar de provocar un error.
    const configuracion = estados[estadoNormalizado] ?? {
        color: 'secondary',
        texto: 'Desconocido',
        textoOscuro: false,
    };

    return (
        <Badge
            color={configuracion.color}
            className={
                configuracion.textoOscuro ? 'text-dark' : ''
            }
            pill
        >
            {configuracion.texto}
        </Badge>
    );
}
