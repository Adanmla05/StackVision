'use strict';

const esEfectivo = (metodo) => String(metodo.nombre).trim().toUpperCase() === 'EFECTIVO';

const calcularEsperados = ({ metodos, ventasPorMetodo, montoInicial, ingresos, retiros }) =>
  metodos.map((metodo) => {
    const ventas = ventasPorMetodo.get(Number(metodo.id)) || 0n;
    const efectivo = esEfectivo(metodo);
    return {
      metodo_pago_id: Number(metodo.id),
      nombre: metodo.nombre,
      es_efectivo: efectivo,
      ventas,
      esperado: efectivo ? montoInicial + ventas + ingresos - retiros : ventas
    };
  });

const clasificar = (diferencia) =>
  diferencia === 0n ? 'CUADRADO' : diferencia > 0n ? 'SOBRANTE' : 'FALTANTE';

const armarCuadre = (esperados, conteos) => {
  const contado = new Map(conteos.map((c) => [c.metodoId, c.contado]));
  const conocidos = new Set(esperados.map((e) => e.metodo_pago_id));
  const desconocidos = [...contado.keys()].filter((id) => !conocidos.has(id));
  const faltantes = esperados
    .filter((e) => (e.es_efectivo || e.esperado > 0n) && !contado.has(e.metodo_pago_id))
    .map((e) => e.nombre);

  const detalle = esperados
    .filter((e) => contado.has(e.metodo_pago_id))
    .map((e) => {
      const monto = contado.get(e.metodo_pago_id);
      const diferencia = monto - e.esperado;
      return { ...e, contado: monto, diferencia, resultado: clasificar(diferencia) };
    });

  const total = (campo) => detalle.reduce((acc, d) => acc + d[campo], 0n);
  return {
    detalle,
    faltantes,
    desconocidos,
    total_esperado: total('esperado'),
    total_contado: total('contado'),
    diferencia_total: total('diferencia'),
    cuadra: detalle.every((d) => d.diferencia === 0n)
  };
};

module.exports = { esEfectivo, calcularEsperados, armarCuadre, clasificar };
