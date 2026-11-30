export const metodos = {
  EFECTIVO: "Efectivo",
  TARJETA: "Tarjeta",
  BITCOIN: "Bitcoin",
  CHIVO: "Chivo Wallet",
};
export const dinero = (valor) =>
  (valor / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });
export function centavos(texto) {
  if (!/^\d{1,10}(\.\d{1,2})?$/.test(String(texto)))
    throw Error("Escribí un monto válido con hasta dos decimales.");
  return Math.round(Number(texto) * 100);
}
export function desglosar(total) {
  const subtotal = Math.round((total * 100) / 113);
  return { subtotal, iva: total - subtotal, total };
}