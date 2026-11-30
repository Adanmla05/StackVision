'use strict';

// Dinero en centavos y tasas como fracciones enteras: evita errores binarios al redondear.
const fallo = (mensaje) => Object.assign(new Error(mensaje), { status: 409 });
function fraccion(valor) {
  const texto = String(valor);
  if (!/^\d+(\.\d+)?$/.test(texto)) throw fallo('Importe o parámetro legal inválido');
  const [entero, decimal = ''] = texto.split('.');
  return [BigInt(entero + decimal), 10n ** BigInt(decimal.length)];
}
const dividir = (numerador, denominador) => (numerador + denominador / 2n) / denominador;
const centavos = (valor) => { const [n, d] = fraccion(valor); return dividir(n * 100n, d); };
const dinero = (valor) => Number(valor) / 100;
const redondear = (valor) => dinero(centavos(valor));

function calcularAporte(salarioQuincenal, parametro) {
  let base = centavos(salarioQuincenal) * 2n;
  if (parametro.tope !== null) {
    const tope = centavos(parametro.tope);
    if (base > tope) base = tope;
  }
  const [tasa, escala] = fraccion(parametro.valor);
  if (tasa > escala) throw fallo('La tasa de cotización no es válida');
  return dinero(dividir(base * tasa, 2n * escala));
}

function calcularRenta(baseRenta, tramos) {
  const base = centavos(baseRenta);
  const candidatos = tramos.filter(t => base >= centavos(t.desde) && (t.hasta === null || base <= centavos(t.hasta)));
  if (candidatos.length !== 1) throw fallo('La tabla de renta no cubre el importe o tiene tramos superpuestos');
  const tramo = candidatos[0];
  const [tasa, escala] = fraccion(tramo.porcentaje);
  if (tasa > escala) throw fallo('La tasa de renta no es válida');
  if (!tasa) return 0;
  const exceso = base - centavos(tramo.exceso_sobre);
  if (exceso < 0n) throw fallo('El exceso del tramo de renta no es válido');
  return dinero(dividir(exceso * tasa, escala) + centavos(tramo.cuota_fija));
}

function calcularLinea(salarioMensual, parametros) {
  const devengado = dividir(centavos(salarioMensual), 2n);
  const salario_devengado = dinero(devengado);
  const isss = calcularAporte(salario_devengado, parametros.isss);
  const afp = calcularAporte(salario_devengado, parametros.afp);
  const base = devengado - centavos(isss) - centavos(afp);
  if (base < 0n) throw fallo('Las cotizaciones superan el salario devengado');
  const base_renta = dinero(base);
  const renta = calcularRenta(base_renta, parametros.tramos);
  const neto = base - centavos(renta);
  if (neto < 0n) throw fallo('Las deducciones superan el salario devengado');
  return { salario_devengado, isss, afp, base_renta, renta, otras_deducciones: 0, neto_pagar: dinero(neto) };
}

module.exports = { redondear, calcularAporte, calcularRenta, calcularLinea };
