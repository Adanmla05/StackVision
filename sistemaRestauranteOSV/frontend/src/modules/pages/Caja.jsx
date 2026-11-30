import React, { useState } from "react";
import { Button } from "reactstrap";
import { enviar } from "../../services/ventasCaja.service.js";
import { centavos, dinero } from "../ventas-caja/caja.js";
const usd = (x) => dinero(Math.round(Number(x) * 100));
const hora = (x) => new Date(x).toLocaleString("es-SV");
function CierreAnterior({ t, token }) {
  const [detalle, setDetalle] = useState(null),
    [error, setError] = useState("");
  async function cargar(e) {
    if (!e.currentTarget.open || detalle) return;
    try {
      setDetalle(await enviar("cajas/turnos/" + t.id, undefined, token));
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }
  return (
    <details className="panel" onToggle={cargar}>
      <summary>
        Turno {t.id} · Caja {t.caja_id} · {hora(t.fecha_cierre)}
      </summary>
      {error && <p role="alert">{error}</p>}
      {detalle && (
        <div className="scroll">
          <table>
            <thead>
              <tr>
                <th>Medio</th>
                <th>Esperado</th>
                <th>Contado</th>
                <th>Diferencia</th>
              </tr>
            </thead>
            <tbody>
              {detalle.cierre.map((m) => (
                <tr key={m.metodo_pago_id}>
                  <th>
                    {
                      detalle.metodos.find(
                        (f) => f.metodo_pago_id === m.metodo_pago_id,
                      )?.metodo
                    }
                  </th>
                  <td>{usd(m.monto_esperado)}</td>
                  <td>{usd(m.monto_contado)}</td>
                  <td>{usd(m.diferencia)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </details>
  );
}
export default function Caja({
  sesion,
  datos,
  detalle,
  actualizar,
  habilitado,
}) {
  const [error, setError] = useState(""),
    [ocupado, setOcupado] = useState(false);
  const [conteo, setConteo] = useState({});
  const turno = detalle?.turno;
  const libres = datos.cajas.filter((c) => !c.turno_abierto);
  const anteriores = datos.turnos.filter(
    (t) =>
      t.estado === "CERRADO" &&
      String(t.usuario_id) === String(sesion.usuario.id),
  );
  async function guardar(e, accion) {
    e.preventDefault();
    if (ocupado || !habilitado) return;
    const form = e.currentTarget;
    const f = new FormData(form);
    setOcupado(true);
    setError("");
    try {
      let ruta = "cajas/turnos";
      let body;
      if (accion === "abrir")
        body = {
          caja_id: Number(f.get("caja")),
          monto_inicial: f.get("fondo"),
        };
      if (accion === "mover") {
        ruta += "/" + turno.id + "/movimientos";
        body = {
          tipo: f.get("tipo"),
          monto: f.get("monto"),
          concepto: f.get("concepto").trim(),
        };
      }
      if (accion === "cerrar") {
        ruta += "/" + turno.id + "/cerrar";
        body = {
          conteos: detalle.metodos.map((m) => ({
            metodo_pago_id: m.metodo_pago_id,
            monto_contado: conteo[m.metodo_pago_id],
          })),
        };
      }
      await enviar(ruta, body, sesion.token);
      form.reset();
      await actualizar();
    } catch (err) {
      setError(err.message);
      await actualizar();
    } finally {
      setOcupado(false);
    }
  }
  return (
    <>
      <header className="titulo">
        <small>ADMINISTRACIÓN DEL TURNO</small>
        <h1>Caja y flujos</h1>
        <p>
          {turno
            ? "Turno " + turno.id + " · " + hora(turno.fecha_apertura)
            : "Apertura de caja"}{" "}
          · {sesion.usuario.nombres}
        </p>
      </header>
      {error && <p role="alert">{error}</p>}
      {!turno ? (
        <form className="panel estrecho" onSubmit={(e) => guardar(e, "abrir")}>
          <h2>Apertura de turno</h2>
          <label>
            Caja
            <select required name="caja" defaultValue="">
              <option value="">Elegir caja disponible</option>
              {libres.map((c) => (
                <option value={c.id} key={c.id}>
                  {c.nombre}
                </option>
              ))}
            </select>
          </label>
          {!libres.length && <p>No hay cajas libres en esta sucursal.</p>}
          <label>
            Fondo inicial en efectivo ($)
            <input type="number" min="0" step=".01" name="fondo" required />
          </label>
          <Button
            className="accion"
            disabled={!libres.length || ocupado || !habilitado}
          >
            Abrir turno
          </Button>
        </form>
      ) : (
        <>
          <section className="saldos">
            {detalle.metodos.map((m) => (
              <div className="panel" key={m.metodo_pago_id}>
                <small>{m.metodo}</small>
                <h2>{usd(m.esperado)}</h2>
              </div>
            ))}
          </section>
          <div className="caja-grid">
            <form className="panel" onSubmit={(e) => guardar(e, "mover")}>
              <h2>Movimiento de efectivo</h2>
              <p>Fondo inicial {usd(detalle.monto_inicial)}</p>
              <label>
                Tipo
                <select name="tipo">
                  <option value="INGRESO">Ingreso</option>
                  <option value="RETIRO">Retiro</option>
                </select>
              </label>
              <label>
                Importe ($)
                <input
                  name="monto"
                  type="number"
                  min=".01"
                  step=".01"
                  required
                />
              </label>
              <label>
                Motivo
                <input name="concepto" required maxLength="200" />
              </label>
              <Button disabled={ocupado || !habilitado}>
                Registrar movimiento
              </Button>
            </form>
            <form className="panel" onSubmit={(e) => guardar(e, "cerrar")}>
              <h2>Cuadre y cierre</h2>
              <p>
                Ingresá el efectivo contado y los totales de cada medio de pago.
              </p>
              <div className="scroll">
                <table>
                  <thead>
                    <tr>
                      <th>Medio</th>
                      <th>Esperado</th>
                      <th>Contado ($)</th>
                      <th>Diferencia</th>
                    </tr>
                  </thead>
                  <tbody>
                    {detalle.metodos.map((m) => {
                      const id = m.metodo_pago_id;
                      return (
                        <tr key={id}>
                          <th>{m.metodo}</th>
                          <td>{usd(m.esperado)}</td>
                          <td>
                            <input
                              aria-label={"Contado " + m.metodo}
                              required
                              type="number"
                              min="0"
                              step=".01"
                              value={conteo[id] || ""}
                              onChange={(e) =>
                                setConteo({ ...conteo, [id]: e.target.value })
                              }
                            />
                          </td>
                          <td>
                            {conteo[id]
                              ? dinero(
                                  Math.round(Number(conteo[id]) * 100) -
                                    centavos(m.esperado),
                                )
                              : "—"}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <Button className="accion" disabled={ocupado || !habilitado}>
                Confirmar cierre
              </Button>
            </form>
          </div>
          <section className="panel">
            <h2>Movimientos del turno</h2>
            <p>
              Ingresos {usd(detalle.ingresos)} · Retiros {usd(detalle.retiros)}
            </p>
            {detalle.movimientos
              .slice()
              .reverse()
              .map((m) => (
                <p key={m.id}>
                  {hora(m.fecha)} · {m.concepto} ·{" "}
                  {m.tipo === "RETIRO" ? "−" : "+"}
                  {usd(m.monto)}
                </p>
              ))}
          </section>
        </>
      )}
      <section className="historial">
        <h2>Mis cierres recientes</h2>
        {anteriores.length ? (
          anteriores.map((t) => (
            <CierreAnterior key={t.id} t={t} token={sesion.token} />
          ))
        ) : (
          <p>Todavía no hay cierres para mostrar.</p>
        )}
      </section>
    </>
  );
}