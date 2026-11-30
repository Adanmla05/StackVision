import { useEffect, useState } from 'react';
import { escucharSesion, obtenerSesion } from '../services/sesion';

// Devuelve { token, usuario } o null, y se actualiza al iniciar o cerrar sesión
export function useSesion() {
  const [sesion, setSesion] = useState(obtenerSesion);
  useEffect(() => escucharSesion(() => setSesion(obtenerSesion())), []);
  return sesion;
}
