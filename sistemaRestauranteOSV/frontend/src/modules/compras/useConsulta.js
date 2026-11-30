import { useEffect, useState } from 'react';
import { mensajeError } from './compras.utils';

// El cliente compartido puede ignorar signal; la bandera activo evita
// que una respuesta anterior actualice una página desmontada.
export default function useConsulta(cargar, dependencias = []) {
  const [estado, setEstado] = useState({ data: null, error: '', cargando: true, status: null });
  const [version, setVersion] = useState(0);
  useEffect(() => {
    const controlador = new AbortController();
    let activo = true;
    setEstado({ data: null, error: '', cargando: true, status: null });
    Promise.resolve().then(() => cargar(controlador.signal)).then(data => {
      if (activo) setEstado({ data, error: '', cargando: false, status: null });
    }).catch(error => {
      if (activo && error?.name !== 'AbortError') {
        setEstado({ data: null, error: mensajeError(error), cargando: false, status: error?.status ?? null });
      }
    });
    return () => { activo = false; controlador.abort(); };
  }, [...dependencias, version]);
  return { ...estado, reintentar: () => setVersion(v => v + 1) };
}
