import { centavos } from "../pages/ventas-caja/caja.js";
export function tarjeta(p) {
  const nombreFoto = p.nombre.normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return {
    id: p.id,
    nombre: p.nombre,
    grupo: p.Categoria?.nombre || p.Categorium?.nombre || p.tipo,
    centavos: centavos(p.precio_venta),
    foto: "productos/" + nombreFoto,
    stock: Number(p.unidades_posibles),
  };
}
export function fondoActual(detalle) {
  const fila = detalle?.metodos.find(
    (m) => m.metodo.trim().toUpperCase() === "EFECTIVO",
  );
  return fila ? centavos(fila.esperado) : null;
}