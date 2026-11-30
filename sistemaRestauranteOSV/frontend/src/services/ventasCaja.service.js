export async function enviar(ruta, body, token) {
  const headers = { "Content-Type": "application/json" };
  if (token) headers.Authorization = "Bearer " + token;
  const response = await fetch("/api/" + ruta, {
    method: body === undefined ? "GET" : "POST",
    headers,
    body: JSON.stringify(body),
  });
  const data = await response.json().catch(() => ({
    error: "Respuesta inesperada. Verificá que Express esté activo.",
  }));
  if (response.status === 401 && token)
    window.dispatchEvent(new CustomEvent("sesion-vencida", { detail: token }));
  if (!response.ok || data.error)
    throw Error(
      data.errores?.join(" ") ||
        data.error ||
        data.mensaje ||
        "Error del servidor.",
    );
  return data;
}
export const login = (username, password) =>
  enviar("auth/login", { username, password });
export function registrarVenta(sesion, turno, pedido) {
  return enviar(
    "ventas",
    {
      sucursal_id: sesion.usuario.sucursal_id,
      turno_id: turno,
      tipo_documento: pedido.tipo,
      cliente_id: pedido.cliente || null,
      items: pedido.lineas.map(({ id, cantidad }) => ({
        producto_id: id,
        cantidad,
      })),
      pagos: [
        {
          metodo: pedido.metodo,
          monto: (pedido.total / 100).toFixed(2),
          referencia: pedido.referencia || null,
        },
      ],
    },
    sesion.token,
  );
}