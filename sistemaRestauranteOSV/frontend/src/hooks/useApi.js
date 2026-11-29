import { useCallback, useEffect, useState } from 'react';

export function useApi(funcion, dependencias = []) {
  const [datos, setDatos] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const cargar = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
      setDatos(await funcion());
    } catch (e) {
      setError(e.message);
    } finally {
      setCargando(false);
    }
  }, dependencias);

  useEffect(() => {
    cargar();
  }, [cargar]);

  return { datos, cargando, error, recargar: cargar };
}
