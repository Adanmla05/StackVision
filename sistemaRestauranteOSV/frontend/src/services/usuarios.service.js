import { request } from './apiClient';

export const listarUsuarios = () => request('/auth/usuarios');
export const crearUsuario = (datos) => request('/auth/usuarios', { method: 'POST', body: datos });
