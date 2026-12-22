// calculo-solar-chile: cálculo solar para Chile con los datos de las 346 comunas.
// Mantenido por SolarPro Chile — https://www.solarprochile.com
// Código: MIT. Datos (src/datos.ts): CC BY 4.0, atribución «SolarPro Chile (solarprochile.com)».

import { DATOS, type Columna, type Constante, type FilaComuna, type FuenteTarifa, type NombreConstante } from './datos.js'

export type { Columna, Constante, FilaComuna, FuenteTarifa, NombreConstante }

const constante = (n: NombreConstante) => DATOS.constantes[n].valor

/** Versión de los datos (AAAA-MM-DD). */
export const VERSION_DATOS: string = DATOS.version
/** «SolarPro Chile (solarprochile.com)»: la atribución que pide la licencia CC BY 4.0 de los datos. */
export const ATRIBUCION: string = DATOS.atribucion
/** Cómo citar los datos. */
export const COMO_CITAR: string = DATOS.como_citar
/** Licencia de los datos. El código es MIT. */
export const LICENCIA_DATOS = DATOS.licencia
/** Página del conjunto de datos. */
export const URL_DATOS: string = DATOS.url
/** Pliegos tarifarios y Explorador Solar, con fechas. */
export const FUENTES = DATOS.fuentes
/** Cuántas comunas tienen cada dato. */
export const COBERTURA = DATOS.cobertura
/** Diccionario de datos: qué significa cada campo de FilaComuna. */
export const COLUMNAS: readonly Columna[] = DATOS.columnas
/** Supuestos de cálculo con su descripción y fuente. */
export const SUPUESTOS: Readonly<Record<NombreConstante, Constante>> = DATOS.constantes

/** Rendimiento del sistema (performance ratio) por defecto: 0,8. */
export const PR = constante('pr')
/** Parte de la generación que se usa en el momento, por defecto: 0,3. */
export const AUTOCONSUMO = constante('autoconsumo')
/** Valor del kWh inyectado como fracción de la tarifa, por defecto: 0,5. */
export const FACTOR_INYECCION = constante('factor_inyeccion')
/** Ahorro por kWh generado como fracción de la tarifa con los supuestos por defecto: 0,65. */
export const FACTOR_AHORRO = constante('factor_ahorro')
/** Ahorro de referencia al mes por kW instalado, en CLP: 20000. */
export const AHORRO_MENSUAL_POR_KW = constante('ahorro_mensual_por_kw_clp')
/** Tamaño mínimo por defecto en potenciaPorCuenta, en kWp: 3. */
export const KWP_MINIMO = constante('kwp_minimo')
/** Margen de seguridad sobre las horas de sol que usa SolarPro en sus cotizaciones: 0,92. */
export const MARGEN_SOL = constante('margen_sol')

/** Enero a diciembre. */
export const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'] as const
/** Días de cada mes (año no bisiesto). */
export const DIAS_MES = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31] as const
const COLS_MES = ['hsp_ene', 'hsp_feb', 'hsp_mar', 'hsp_abr', 'hsp_may', 'hsp_jun', 'hsp_jul', 'hsp_ago', 'hsp_sep', 'hsp_oct', 'hsp_nov', 'hsp_dic'] as const

// ── Comunas ──

let filasCache: FilaComuna[] | null = null
let porClave: Map<string, FilaComuna> | null = null

function filas(): FilaComuna[] {
  if (!filasCache) {
    const nombres = DATOS.columnas.map((c) => c.nombre)
    filasCache = DATOS.filas.map((f) => Object.fromEntries(nombres.map((n, i) => [n, f[i]])) as unknown as FilaComuna)
    porClave = new Map(filasCache.map((f) => [claveComuna(f.comuna), f]))
  }
  return filasCache
}

/**
 * Clave de búsqueda de una comuna: sin tildes, sin mayúsculas, sin espacios ni signos.
 * «Viña del Mar», «vina del mar» y «VIÑADELMAR» dan lo mismo.
 */
export function claveComuna(texto: string): string {
  return String(texto ?? '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
}

/** Las 346 comunas, de norte a sur (copias: modificarlas no cambia los datos). */
export function comunas(): FilaComuna[] {
  return filas().map((f) => ({ ...f }))
}

/**
 * Datos de una comuna: tarifa BT1, horas de sol pico (anual y por mes), generación teórica, fuentes y fechas.
 * Acepta el nombre con o sin tildes y nombres de uso común («Coihaique», «Puerto Aysén»).
 * Devuelve null si no reconoce la comuna. Un campo null es «sin dato».
 */
export function datosComuna(nombre: string): FilaComuna | null {
  filas()
  const clave = claveComuna(nombre)
  if (!clave) return null
  const f = porClave!.get(clave) ?? (DATOS.alias[clave] ? porClave!.get(claveComuna(DATOS.alias[clave])) : undefined)
  return f ? { ...f } : null
}

/** Las horas de sol pico de enero a diciembre de una comuna (o de su fila), o null si no están los 12 meses. */
export function hspMensual(comuna: string | FilaComuna): number[] | null {
  const f = typeof comuna === 'string' ? datosComuna(comuna) : comuna
  if (!f) return null
  const meses = COLS_MES.map((c) => f[c])
  return meses.every((h): h is number => typeof h === 'number') ? meses : null
}

// ── Cálculo ──

function numero(valor: unknown, nombre: string, { min = 0, max = Infinity } = {}): number {
  if (typeof valor !== 'number' || !Number.isFinite(valor) || valor < min || valor > max) {
    throw new RangeError(`calculo-solar-chile: ${nombre} debe ser un número entre ${min} y ${max} (llegó ${String(valor)})`)
  }
  return valor
}

/**
 * kWh al año de un sistema de `kWp` con `hsp` horas de sol pico al día: kWp × HSP × 365 × PR, redondeado.
 * Con las horas de sol del Explorador Solar (datosComuna(...).hsp_anual) es la generación teórica, sin sombras.
 */
export function generacionAnual(kWp: number, hsp: number, pr: number = PR): number {
  return Math.round(numero(kWp, 'kWp') * numero(hsp, 'hsp', { max: 24 }) * 365 * numero(pr, 'pr', { max: 1 }))
}

/**
 * kWh de cada mes, de enero a diciembre: kWp × HSP del mes × días del mes × PR, redondeados.
 * `hspMensual` son las 12 horas de sol pico (hspMensual('Santiago')).
 */
export function generacionMensual(kWp: number, hspMensual: readonly number[], pr: number = PR): number[] {
  if (!Array.isArray(hspMensual) || hspMensual.length !== 12) throw new RangeError('calculo-solar-chile: hspMensual debe traer los 12 meses')
  numero(kWp, 'kWp')
  numero(pr, 'pr', { max: 1 })
  return hspMensual.map((h, i) => Math.round(kWp * numero(h, `hspMensual[${i}]`, { max: 24 }) * DIAS_MES[i] * pr))
}

/**
 * Fracción de la tarifa que ahorra cada kWh generado: autoconsumo + (1 − autoconsumo) × factorInyeccion.
 * Con los valores por defecto, 0,65. Redondeado a 12 decimales para quitar el ruido de la coma flotante.
 */
export function factorAhorro(autoconsumo: number = AUTOCONSUMO, factorInyeccion: number = FACTOR_INYECCION): number {
  const a = numero(autoconsumo, 'autoconsumo', { max: 1 })
  const f = numero(factorInyeccion, 'factorInyeccion', { max: 1 })
  return Math.round((a + (1 - a) * f) * 1e12) / 1e12
}

export interface EntradaAhorro {
  /** kWh generados en el período (un año, un mes). */
  generacionKwh: number
  /** Tarifa de la energía en CLP por kWh, como en la cuenta de luz (datosComuna(...).tarifa_bt1_clp_kwh). */
  tarifa: number
  /** Parte de la generación que se usa en el momento. Por defecto 0,3. */
  autoconsumo?: number
  /** Valor del kWh inyectado como fracción de la tarifa. Por defecto 0,5. */
  factorInyeccion?: number
}

/**
 * Ahorro en CLP con Net Billing: lo que se usa en el momento ahorra la tarifa completa y lo inyectado se valoriza a
 * `factorInyeccion` de ella. Con los valores por defecto: generación × tarifa × 0,65, redondeado.
 */
export function ahorroNetBilling({ generacionKwh, tarifa, autoconsumo = AUTOCONSUMO, factorInyeccion = FACTOR_INYECCION }: EntradaAhorro): number {
  return Math.round(numero(generacionKwh, 'generacionKwh') * numero(tarifa, 'tarifa') * factorAhorro(autoconsumo, factorInyeccion))
}

export interface OpcionesPotencia {
  /** CLP que ahorra 1 kW al mes. Por defecto 20.000, la referencia de SolarPro; para una comuna, ahorroMensualPorKw. */
  ahorroPorKwMes?: number
  /** Tamaño mínimo en kWp. Por defecto 3; con 0 no hay mínimo. */
  minimoKwp?: number
}

/**
 * kWp aproximados para cubrir una cuenta de luz mensual en CLP: cuenta ÷ ahorro por kW al mes, hacia arriba con un
 * decimal, con un mínimo de 3 kWp. Es la regla con que dimensiona SolarPro (kW ≈ cuenta ÷ $20.000).
 */
export function potenciaPorCuenta(cuentaMensual: number, { ahorroPorKwMes = AHORRO_MENSUAL_POR_KW, minimoKwp = KWP_MINIMO }: OpcionesPotencia = {}): number {
  const cuenta = numero(cuentaMensual, 'cuentaMensual')
  const ahorro = numero(ahorroPorKwMes, 'ahorroPorKwMes', { min: Number.MIN_VALUE })
  const kw = Math.ceil((cuenta / ahorro) * 10) / 10
  return Math.max(numero(minimoKwp, 'minimoKwp'), kw)
}

/**
 * CLP que ahorra 1 kWp al mes con unas horas de sol y una tarifa: HSP × 30 × PR × tarifa × factor de ahorro.
 * Sirve como `ahorroPorKwMes` de potenciaPorCuenta para una comuna.
 */
export function ahorroMensualPorKw(hsp: number, tarifa: number, { pr = PR, autoconsumo = AUTOCONSUMO, factorInyeccion = FACTOR_INYECCION } = {}): number {
  return numero(hsp, 'hsp', { max: 24 }) * 30 * numero(pr, 'pr', { max: 1 }) * numero(tarifa, 'tarifa') * factorAhorro(autoconsumo, factorInyeccion)
}

/**
 * Horas de sol con el margen de seguridad que usa SolarPro en sus cotizaciones (0,92 por defecto): el valor con dos
 * decimales × margen, redondeado a dos decimales. Más conservador que el dato del Explorador Solar.
 */
export function hspConMargen(hsp: number, margen: number = MARGEN_SOL): number {
  const publicado = Number(numero(hsp, 'hsp', { max: 24 }).toLocaleString('en-US', { maximumFractionDigits: 2, useGrouping: false }))
  return Math.round(publicado * numero(margen, 'margen', { max: 1 }) * 100) / 100
}

/**
 * Las 12 horas de sol con la forma del año de `hspMensual` y el promedio de `hspAnual`: hspAnual × (h ÷ promedio de
 * los 12). Así calcula SolarPro los meses: la forma la da el Explorador Solar y el total, el sol de cálculo anual.
 */
export function escalarHspMensual(hspMensual: readonly number[], hspAnual: number): number[] {
  if (!Array.isArray(hspMensual) || hspMensual.length !== 12) throw new RangeError('calculo-solar-chile: hspMensual debe traer los 12 meses')
  const anual = numero(hspAnual, 'hspAnual', { max: 24 })
  const media = hspMensual.reduce((a, h, i) => a + numero(h, `hspMensual[${i}]`, { max: 24 }), 0) / 12
  if (media <= 0) throw new RangeError('calculo-solar-chile: hspMensual no puede ser todo cero')
  return hspMensual.map((h) => anual * (h / media))
}

export interface EntradaSimulacion {
  /** Nombre de la comuna. */
  comuna: string
  /** Potencia del sistema en kWp. */
  kWp: number
  pr?: number
  autoconsumo?: number
  factorInyeccion?: number
  /** Margen sobre las horas de sol. Por defecto 0,92, como calcula SolarPro; con 1, el dato del Explorador Solar tal cual. */
  margenSol?: number
}

export interface Simulacion {
  comuna: string
  region: string
  kwp: number
  /** Horas de sol pico del Explorador Solar (sin margen). */
  hsp_anual: number | null
  /** Horas de sol con que se calculó: hsp_anual con el margen (hspConMargen). */
  hsp_calculo: number | null
  sol_estimado: boolean | null
  generacion_anual_kwh: number | null
  /** kWh de enero a diciembre. Pueden sumar unos kWh más o menos que generacion_anual_kwh (largo de los meses y redondeo). */
  generacion_mensual_kwh: number[] | null
  tarifa_bt1_clp_kwh: number | null
  ahorro_anual_clp: number | null
  supuestos: { pr: number; autoconsumo: number; factor_inyeccion: number; margen_sol: number }
  fuentes: {
    sol: { url: string; consultado: string | null; estimado: boolean } | null
    tarifa: { distribuidora: string; url: string; vigente_desde: string; consultada: string } | null
  }
  /** Lo que falta para la comuna: 'sol', 'sol_mensual' o 'tarifa'. */
  sin_dato: string[]
  /** Página de la comuna en solarprochile.com, donde existe. */
  pagina_solarpro: string | null
  atribucion: string
}

/**
 * Generación y ahorro de un sistema de `kWp` en una comuna, con los datos de la comuna y sus fuentes.
 * Calcula con las horas de sol con margen (0,92 por defecto, como SolarPro en sus cotizaciones y páginas de comuna).
 * Los meses usan la forma del año del Explorador Solar escalada al sol de cálculo anual (escalarHspMensual), como el
 * sitio. La suma de los 12 meses puede diferir en unos kWh del anual, por el largo de cada mes y el redondeo.
 * Lo que no tiene dato queda en null y se lista en `sin_dato`. Devuelve null si no reconoce la comuna.
 */
export function simularComuna({
  comuna,
  kWp,
  pr = PR,
  autoconsumo = AUTOCONSUMO,
  factorInyeccion = FACTOR_INYECCION,
  margenSol = MARGEN_SOL,
}: EntradaSimulacion): Simulacion | null {
  const f = datosComuna(comuna)
  if (!f) return null
  numero(kWp, 'kWp')
  const hspCalculo = f.hsp_anual === null ? null : hspConMargen(f.hsp_anual, margenSol)
  const mesesOficiales = hspMensual(f)
  const meses = mesesOficiales && hspCalculo !== null ? escalarHspMensual(mesesOficiales, hspCalculo) : null
  const gen = hspCalculo === null ? null : generacionAnual(kWp, hspCalculo, pr)
  const sinDato: string[] = []
  if (f.hsp_anual === null) sinDato.push('sol')
  if (!meses) sinDato.push('sol_mensual')
  if (f.tarifa_bt1_clp_kwh === null) sinDato.push('tarifa')
  return {
    comuna: f.comuna,
    region: f.region,
    kwp: kWp,
    hsp_anual: f.hsp_anual,
    hsp_calculo: hspCalculo,
    sol_estimado: f.sol_estimado,
    generacion_anual_kwh: gen,
    generacion_mensual_kwh: meses ? generacionMensual(kWp, meses, pr) : null,
    tarifa_bt1_clp_kwh: f.tarifa_bt1_clp_kwh,
    ahorro_anual_clp: gen === null || f.tarifa_bt1_clp_kwh === null ? null : ahorroNetBilling({ generacionKwh: gen, tarifa: f.tarifa_bt1_clp_kwh, autoconsumo, factorInyeccion }),
    supuestos: { pr, autoconsumo, factor_inyeccion: factorInyeccion, margen_sol: margenSol },
    fuentes: {
      sol: f.sol_fuente_url ? { url: f.sol_fuente_url, consultado: f.sol_consultado, estimado: f.sol_estimado === true } : null,
      tarifa:
        f.distribuidora && f.tarifa_fuente_url && f.pliego_vigente_desde && f.tarifa_consultada
          ? { distribuidora: f.distribuidora, url: f.tarifa_fuente_url, vigente_desde: f.pliego_vigente_desde, consultada: f.tarifa_consultada }
          : null,
    },
    sin_dato: sinDato,
    pagina_solarpro: f.pagina_solarpro,
    atribucion: ATRIBUCION,
  }
}

// ── Alias en inglés ──

/** English alias of datosComuna. */
export const comunaData = datosComuna
/** English alias of generacionAnual: annual kWh = kWp × peak sun hours × 365 × PR. */
export const annualGeneration = generacionAnual
/** English alias of generacionMensual. */
export const monthlyGeneration = generacionMensual
/** English alias of hspMensual. */
export const monthlyPeakSunHours = hspMensual
/** English alias of escalarHspMensual: monthly shape scaled to an annual average. */
export const scaleMonthlyPeakSunHours = escalarHspMensual
/** Net Billing savings in CLP (English alias of ahorroNetBilling). */
export const netBillingSavings = ({
  generationKwh,
  tariff,
  selfConsumption,
  injectionFactor,
}: {
  generationKwh: number
  tariff: number
  selfConsumption?: number
  injectionFactor?: number
}): number => ahorroNetBilling({ generacionKwh: generationKwh, tarifa: tariff, autoconsumo: selfConsumption, factorInyeccion: injectionFactor })
/** kWp needed for a monthly electricity bill in CLP (English alias of potenciaPorCuenta). */
export const sizeFromBill = (monthlyBill: number, { savingsPerKwMonth, minimumKwp }: { savingsPerKwMonth?: number; minimumKwp?: number } = {}): number =>
  potenciaPorCuenta(monthlyBill, { ahorroPorKwMes: savingsPerKwMonth, minimoKwp: minimumKwp })
/** Generation and savings for a comuna (English alias of simularComuna). */
export const simulateComuna = ({
  comuna,
  kWp,
  pr,
  selfConsumption,
  injectionFactor,
  sunMargin,
}: {
  comuna: string
  kWp: number
  pr?: number
  selfConsumption?: number
  injectionFactor?: number
  sunMargin?: number
}): Simulacion | null => simularComuna({ comuna, kWp, pr, autoconsumo: selfConsumption, factorInyeccion: injectionFactor, margenSol: sunMargin })
