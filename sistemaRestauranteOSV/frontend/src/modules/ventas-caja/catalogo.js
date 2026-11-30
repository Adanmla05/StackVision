import { centavos } from "./caja.js";
const fotos = {
  1: "pupusas",
  2: "desayuno",
  3: "parrilla",
  4: "mariscos",
  5: "sopa",
  6: "almuerzo",
  7: "yuca",
  8: "horchata",
  9: "empacados",
  10: "empanada",
};
export function tarjeta(p) {
  let foto = fotos[p.categoria_id];
  if (/americano/i.test(p.nombre)) foto = "americano";
  if (/café con leche/i.test(p.nombre)) foto = "latte";
  if (/tamarindo/i.test(p.nombre)) foto = "frio";
  if (/limonada/i.test(p.nombre)) foto = "limonada";
  return {
    id: p.id,
    nombre: p.nombre,
    grupo: p.Categoria?.nombre || p.Categorium?.nombre || p.tipo,
    centavos: centavos(p.precio_venta),
    foto,
    stock: Number(p.unidades_posibles),
  };
}
export function fondoActual(detalle) {
  const fila = detalle?.metodos.find(
    (m) => m.metodo.trim().toUpperCase() === "EFECTIVO",
  );
  return fila ? centavos(fila.esperado) : null;
}