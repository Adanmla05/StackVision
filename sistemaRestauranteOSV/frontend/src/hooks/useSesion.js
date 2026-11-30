import { useEffect, useState } from 'react';
import { escucharSesion, hidratarSesion, obtenerSesion } from '../services/sesion';

// Devuelve { token, usuario } o null, y se actualiza al iniciar, recargar o cerrar sesión
export function useSesion() {
  const [sesion, setSesion] = useState(obtenerSesion);
  useEffect(() => escucharSesion(() => setSesion(obtenerSesion())), []);
  useEffect(() => {
    if (sesion?.token) hidratarSesion();
  }, [sesion?.token]);
  return sesion;
}
