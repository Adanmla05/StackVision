import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "reactstrap";
import { dinero, desglosar, metodos, centavos } from "../ventas-caja/caja.js";
import { registrarVenta } from "../../services/ventasCaja.service.js";

export default function Pos({
  turno,
  sesion,
  actualizar,
  catalogo,
  clientes,
  habilitado,
  medios,
}) {
  const [grupo, setGrupo] = useState("Todo");
  const [busca, setBusca] = useState("");
  const clavePedido =
    "osv4-pedido-" + sesion.usuario.id + "-" + (turno?.id || "cerrado");
  const [cantidades, setCantidades] = useState(() =>
    JSON.parse(sessionStorage.getItem(clavePedido) || "{}"),
  );
  useEffect(() => {
    sessionStorage.setItem(clavePedido, JSON.stringify(cantidades));
  }, [cantidades, clavePedido]);
  const [tipo, setTipo] = useState("FACTURA");
  const [cliente, setCliente] = useState("");
  const [metodo, setMetodo] = useState(medios[0] || "");
  const [referencia, setReferencia] = useState("");
  const [recibido, setRecibido] = useState("");

  const [recibo, setRecibo] = useState(null);
  const [error, setError] = useState("");
  const dialogo = useRef(null);
  useEffect(() => {
    if (recibo && dialogo.current) dialogo.current.showModal();
  }, [recibo]);
  const [ocupado, setOcupado] = useState(false);
  const grupos = ["Todo", ...new Set(catalogo.map((p) => p.grupo))];
  const normalizar = (s) =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  const visibles = catalogo.filter(
    (p) =>
      (grupo === "Todo" || p.grupo === grupo) &&
      normalizar(p.nombre).includes(normalizar(busca)),
  );
  const lineas = catalogo
    .filter((p) => cantidades[p.id] > 0)
    .map((p) => ({ ...p, cantidad: cantidades[p.id] }));
  const importes = desglosar(
    lineas.reduce((s, p) => s + p.cantidad * p.centavos, 0),
  );
  function cambiar(id, paso) {
    setCantidades((prev) => ({
      ...prev,
      [id]:
        paso < 0
          ? Math.max(0, (prev[id] || 0) - 1)
          : Math.min(
              catalogo.find((p) => p.id === id).stock,
              (prev[id] || 0) + 1,
            ),
    }));
    setError("");
  }
  async function cobrar(e) {
    e.preventDefault();
    if (ocupado || !lineas.length || !turno || !habilitado) return;
    setError("");
    setOcupado(true);
    try {
      const efectivo = metodo === "EFECTIVO";
      const pagado = efectivo ? centavos(recibido) : importes.total;
      if (pagado < importes.total)
        throw Error("Falta efectivo para cubrir el pedido.");
      if (!efectivo && !referencia.trim())
        throw Error("Ingresá la referencia del pago.");
      const pedido = {
        lineas,
        ...importes,
        tipo,
        cliente: tipo === "CCF" ? cliente : null,
        metodo,
        referencia: efectivo ? "" : referencia.trim(),
        cambio: pagado - importes.total,
      };
      if (lineas.some((p) => p.cantidad > p.stock))
        throw Error("La cantidad supera las existencias. Ajustá el pedido.");
      const respuesta = await registrarVenta(sesion, turno.id, pedido);
      const venta = {
        ...pedido,
        numero: respuesta.numero_documento,
        fecha: respuesta.fecha,
        subtotal: centavos(respuesta.subtotal),
        iva: centavos(respuesta.iva),
        total: centavos(respuesta.total),
      };
      setRecibo(venta);
      setCantidades({});
      setRecibido("");
      setReferencia("");
      setCliente("");
      setTipo("FACTURA");
      actualizar();
    } catch (err) {
      setError(err.message);
    } finally {
      setOcupado(false);
    }
  }
  return (
    <>
      <section className="hero">
        <div>
          <small>ORÍGENES SV · CAFETERÍA</small>
          <h1>Menú de la casa</h1>
          <p>Café, bebidas y sabores de El Salvador.</p>
        </div>
        <img src="/photos/latte.webp" alt="Latte con espuma en forma de hoja" />
      </section>
      <div className="pos-grid">
        <section>
          <div className="section-head">
            <h2>Menú</h2>
            <input
              type="search"
              aria-label="Buscar producto"
              placeholder="Buscar producto…"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
            />
          </div>
          <div className="chips">
            {grupos.map((g) => (
              <button
                key={g}
                aria-pressed={g === grupo}
                onClick={() => setGrupo(g)}
              >
                {g}
              </button>
            ))}
          </div>
          <div className="productos">
            {visibles.map((p) => (
              <button
                className="producto"
                key={p.id}
                disabled={
                  ocupado || p.stock < 1 || (cantidades[p.id] || 0) >= p.stock
                }
                aria-label={"Agregar " + p.nombre}
                onClick={() => cambiar(p.id, 1)}
              >
                {p.foto && <img src={"/photos/" + p.foto + ".webp"} alt="" />}
                <span>
                  <small>{p.grupo}</small>
                  <strong>{p.nombre}</strong>
                  <small>
                    {p.stock > 0 ? p.stock + " disponibles" : "Agotado"}
                  </small>
                  <span className="price">
                    {dinero(p.centavos)} <b>{p.stock > 0 ? "+" : "−"}</b>
                  </span>
                </span>
              </button>
            ))}
          </div>
          {!visibles.length && <p>Sin productos para esta búsqueda.</p>}
        </section>
        <aside className="panel pedido">
          <h2>Pedido actual</h2>
          {!lineas.length && (
            <p className="muted">Elegí un producto del menú para comenzar.</p>
          )}
          <fieldset disabled={ocupado}>
            {lineas.map((p) => (
              <div className="renglon" key={p.id}>
                <strong>{p.nombre}</strong>
                <small>
                  {p.stock > 0 ? p.stock + " disponibles" : "Agotado"}
                </small>
                <span>{dinero(p.cantidad * p.centavos)}</span>
                <div className="contador">
                  <button
                    aria-label={"Quitar uno de " + p.nombre}
                    onClick={() => cambiar(p.id, -1)}
                  >
                    −
                  </button>{" "}
                  {p.cantidad}{" "}
                  <button
                    aria-label={"Añadir uno de " + p.nombre}
                    onClick={() => cambiar(p.id, 1)}
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </fieldset>
          <div className="totales">
            <p>
              Subtotal <b>{dinero(importes.subtotal)}</b>
            </p>
            <p>
              IVA incluido (13 %) <b>{dinero(importes.iva)}</b>
            </p>
            <p className="gran">
              Total <b>{dinero(importes.total)}</b>
            </p>
          </div>
          <form onSubmit={cobrar}>
            <fieldset disabled={ocupado}>
              <label>
                Comprobante
                <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
                  <option value="FACTURA">Factura de consumidor final</option>
                  <option value="CCF">Comprobante de crédito fiscal</option>
                </select>
              </label>
              {tipo === "CCF" && (
                <label>
                  Cliente registrado
                  <select
                    required
                    value={cliente}
                    onChange={(e) => setCliente(e.target.value)}
                  >
                    <option value="">Elegir cliente con NIT y NRC</option>
                    {clientes.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.nombre} · {c.nrc}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              <label>
                Forma de pago
                <select
                  value={metodo}
                  onChange={(e) => {
                    setMetodo(e.target.value);
                    setReferencia("");
                  }}
                >
                  {Object.entries(metodos)
                    .filter(([k]) => medios.includes(k))
                    .map(([k, v]) => (
                      <option key={k} value={k}>
                        {v}
                      </option>
                    ))}
                </select>
              </label>
              {metodo === "EFECTIVO" ? (
                <>
                  <label>
                    Efectivo recibido ($)
                    <input
                      type="number"
                      min="0"
                      step=".01"
                      required
                      value={recibido}
                      onChange={(e) => setRecibido(e.target.value)}
                    />
                  </label>
                  {recibido && Number(recibido) * 100 >= importes.total && (
                    <p>
                      Cambio{" "}
                      <b>
                        {dinero(
                          Math.round(Number(recibido) * 100) - importes.total,
                        )}
                      </b>
                    </p>
                  )}
                </>
              ) : (
                <label>
                  Referencia del pago
                  <input
                    required
                    maxLength="100"
                    value={referencia}
                    onChange={(e) => setReferencia(e.target.value)}
                  />
                </label>
              )}
              {!turno && (
                <p>
                  <Link to="/caja">Abrir caja</Link> para habilitar el cobro.
                </p>
              )}
              {error && <p role="alert">{error}</p>}
              <Button
                className="accion"
                disabled={
                  !lineas.length ||
                  !turno ||
                  !habilitado ||
                  !medios.includes(metodo) ||
                  ocupado
                }
              >
                {ocupado ? "Registrando…" : "Cobrar pedido"}
              </Button>
            </fieldset>
          </form>
        </aside>
      </div>
      {recibo && (
        <dialog
          ref={dialogo}
          onCancel={() => setRecibo(null)}
          className="recibo"
          aria-label="Comprobante de venta"
        >
          <small>ORÍGENES SV · VENTA REGISTRADA</small>
          <h2>
            {recibo.tipo === "CCF" ? "Crédito fiscal" : "Consumidor final"}
          </h2>
          <p>
            {recibo.numero} · {new Date(recibo.fecha).toLocaleString("es-SV")}
          </p>
          {recibo.cliente && <p>Cliente #{recibo.cliente}</p>}
          {recibo.lineas.map((p) => (
            <p key={p.id}>
              {p.cantidad} × {p.nombre} <b>{dinero(p.centavos * p.cantidad)}</b>
            </p>
          ))}
          <hr />
          <p>
            Subtotal {dinero(recibo.subtotal)} · IVA {dinero(recibo.iva)}
          </p>
          <h3>Total {dinero(recibo.total)}</h3>
          <p>
            {metodos[recibo.metodo]} ·{" "}
            {recibo.referencia || "Cambio " + dinero(recibo.cambio)}
          </p>

          <button autoFocus onClick={() => setRecibo(null)}>
            Listo
          </button>
        </dialog>
      )}
    </>
  );
}