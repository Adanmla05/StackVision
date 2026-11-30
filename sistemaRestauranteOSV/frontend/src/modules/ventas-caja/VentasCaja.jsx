import React, { useState, useCallback, useEffect, useRef } from "react";
import { NavLink, useMatch } from "react-router-dom";
import "../../Styles/ventasCaja.css";
import Pos from "../pages/Pos.jsx";
import Caja from "../pages/Caja.jsx";
import { enviar, login } from "../../services/ventasCaja.service.js";
import { useSesion } from "../../hooks/useSesion";
import { cerrarSesion, guardarSesion } from "../../services/sesion";
import { tarjeta, fondoActual } from "./catalogo.js";
import { dinero } from "./caja.js";

function Acceso({ entrar, aviso }) {
  const [error, setError] = useState(aviso);
  const [ocupado, setOcupado] = useState(false);
  async function iniciar(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setOcupado(true);
    setError("");
    try {
      const sesion = await login(f.get("usuario").trim(), f.get("clave"));
      if (
        !["ADMIN", "GERENTE", "CAJERO"].includes(
          sesion.usuario.rol.toUpperCase(),
        )
      )
        throw Error("Esta cuenta no tiene acceso a caja.");
      entrar(sesion);
    } catch (err) {
      setError(err.message);
    } finally {
      setOcupado(false);
    }
  }
  return (
    <main className="acceso">
      <section className="hero">
        <div>
          <small>ORÍGENES SV · CAFETERÍA</small>
          <h1>Punto de venta</h1>
        </div>
        <img src="/fotos/latte.webp" alt="Café de la casa" />
      </section>
      <form className="panel estrecho" onSubmit={iniciar}>
        <h2>Iniciar sesión</h2>
        <label>
          Usuario
          <input name="usuario" required autoComplete="username" autoFocus />
        </label>
        <label>
          Contraseña
          <input
            type="password"
            name="clave"
            required
            autoComplete="current-password"
          />
        </label>
        {error && <p role="alert">{error}</p>}
        <button className="accion" disabled={ocupado}>
          {ocupado ? "Ingresando…" : "Ingresar"}
        </button>
      </form>
    </main>
  );
}
async function listarClientes(token) {
  const clientes = [];
  let pagina = 1;
  let paginas;
  do {
    const r = await enviar(
      "ventas/clientes?limite=100&pagina=" + pagina,
      undefined,
      token,
    );
    clientes.push(...r.datos);
    paginas = r.paginacion.total_paginas;
    pagina++;
  } while (pagina <= paginas);
  return clientes.filter((c) => c.nit?.trim() && c.nrc?.trim());
}
function Sistema({ sesion, salir }) {
  const { usuario, token } = sesion;
  const esCaja = useMatch("/caja");
  const [datos, setDatos] = useState(null),
    [error, setError] = useState("");
  const [catalogos, setCatalogos] = useState(null),
    [errorCatalogos, setErrorCatalogos] = useState("");
  const [preferida, setPreferida] = useState("");
  const secuencia = useRef(0);
  const cargarCatalogos = useCallback(async () => {
    try {
      const [clientes, pagos] = await Promise.all([
        listarClientes(token),
        enviar("catalogos/metodos-pago", undefined, token),
      ]);
      const nombres = pagos.map((p) => p.nombre.trim().toUpperCase());
      const alias = {
        EFECTIVO: ["EFECTIVO"],
        TARJETA: ["TARJETA", "TARJETA DE CRÉDITO/DÉBITO"],
        BITCOIN: ["BITCOIN", "CHIVO WALLET / BITCOIN"],
        CHIVO: ["CHIVO", "CHIVO WALLET", "CHIVO WALLET / BITCOIN"],
      };
      setCatalogos({
        clientes,
        medios: Object.keys(alias).filter((k) =>
          alias[k].some((n) => nombres.includes(n)),
        ),
      });
      setErrorCatalogos("");
    } catch (e) {
      setErrorCatalogos(e.message);
    }
  }, [token]);
  useEffect(() => {
    cargarCatalogos();
  }, [cargarCatalogos]);
  const actualizar = useCallback(async () => {
    const revision = ++secuencia.current;
    try {
      const [cajas, turnos, menu] = await Promise.all(
        [
          "cajas",
          "cajas/turnos",
          "inventario/sucursales/" + usuario.sucursal_id + "/menu",
        ].map((r) => enviar(r, undefined, token)),
      );
      const propias = cajas.filter(
        (c) => String(c.turno_abierto?.usuario_id) === String(usuario.id),
      );
      const caja =
        propias.find((c) => String(c.id) === preferida) || propias[0];
      const detalle = caja
        ? await enviar(
            "cajas/turnos/" + caja.turno_abierto.id,
            undefined,
            token,
          )
        : null;
      if (revision === secuencia.current) {
        setDatos({
          cajas,
          turnos,
          propias,
          detalle: detalle?.turno.estado === "ABIERTO" ? detalle : null,
          menu: menu.map(tarjeta),
        });
        setError("");
      }
    } catch (e) {
      if (revision === secuencia.current) setError(e.message);
    }
  }, [usuario, token, preferida]);
  useEffect(() => {
    actualizar();
    const reloj = setInterval(actualizar, 15000);
    window.addEventListener("focus", actualizar);
    return () => {
      secuencia.current++;
      clearInterval(reloj);
      window.removeEventListener("focus", actualizar);
    };
  }, [actualizar]);
  const detalle = datos?.detalle;
  const turno = detalle?.turno;
  const fondo = fondoActual(detalle);
  return (
    <>
      <header className="barra">
        <div className="marca">
          Orígenes <small>SV</small>
        </div>
        <nav>
          <NavLink to="/" end>Inicio</NavLink>
          <NavLink to="/ventas">Punto de venta</NavLink>
          <NavLink to="/caja">Caja y flujos</NavLink>
        </nav>
        <button onClick={() => salir("")}>Cerrar sesión</button>
      </header>
      <main>
        <div className="estado">
          <span>
            {usuario.nombres} {usuario.apellidos} · Sucursal{" "}
            {usuario.sucursal_id}
          </span>
          <span className="indicador">
            {error
              ? "Fondo pendiente de actualizar"
              : !datos
                ? "Consultando caja…"
                : turno
                  ? "Fondo actual · " +
                    (fondo === null ? "Sin dato" : dinero(fondo))
                  : "Caja cerrada"}
          </span>
        </div>
        {datos?.propias.length > 1 && (
          <label>
            Caja activa
            <select
              value={turno?.caja_id || ""}
              onChange={(e) => setPreferida(e.target.value)}
            >
              {datos.propias.map((c) => (
                <option value={c.id} key={c.id}>
                  {c.nombre}
                </option>
              ))}
            </select>
          </label>
        )}
        {error && (
          <p role="alert">
            {error} <button onClick={actualizar}>Reintentar</button>
          </p>
        )}
        {errorCatalogos && (
          <p role="alert">
            {errorCatalogos}{" "}
            <button onClick={cargarCatalogos}>Recargar catálogos</button>
          </p>
        )}
        {datos && (esCaja ? (
          <Caja key={turno?.id || "cerrado"} {...{datos, detalle, sesion, actualizar}} habilitado={!error}/>
        ) : catalogos ? (
          <Pos key={turno?.id || "cerrado"} {...{sesion, turno, actualizar}} catalogo={datos.menu} {...catalogos} habilitado={!error}/>
        ) : <p>Cargando datos del punto de venta…</p>)}
      </main>
    </>
  );
}
export default function VentasCaja() {
  const sesion = useSesion();
  const [aviso, setAviso] = useState("");
  const salir = useCallback((mensaje) => {
    cerrarSesion();
    setAviso(mensaje);
  }, []);
  useEffect(() => {
    const vencer = (e) => {
      if (e.detail === sesion?.token)
        salir("La sesión venció. Ingresá nuevamente.");
    };
    window.addEventListener("sesion-vencida", vencer);
    return () => window.removeEventListener("sesion-vencida", vencer);
  }, [sesion, salir]);
  return sesion ? (
    <Sistema key={sesion.token} {...{ sesion, salir }} />
  ) : (
    <Acceso
      aviso={aviso}
      entrar={(s) => {
        guardarSesion({ token: s.token, usuario: s.usuario });
      }}
    />
  );
}