// Pruebas del paquete compilado (dist/): reproduce los casos calculados con las funciones del sitio de SolarPro Chile
// (test/casos.json, el mismo archivo que usa el paquete de Python).
//
//   npm test

import { describe, test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import * as C from '../dist/index.js'

const casos = JSON.parse(readFileSync(new URL('./casos.json', import.meta.url), 'utf8'))

describe('calculo-solar-chile', () => {
  test('los datos y los casos son de la misma versión', () => {
    assert.equal(C.VERSION_DATOS, casos.version)
  })

  test('346 comunas, sin duplicados, con atribución y licencia', () => {
    const todas = C.comunas()
    assert.equal(todas.length, 346)
    assert.equal(new Set(todas.map((f) => f.comuna)).size, 346)
    assert.equal(C.ATRIBUCION, 'SolarPro Chile (solarprochile.com)')
    assert.equal(C.LICENCIA_DATOS.spdx, 'CC-BY-4.0')
    assert.match(C.COMO_CITAR, /SolarPro Chile/)
    for (const col of C.COLUMNAS) assert.ok(col.nombre in todas[0], col.nombre)
  })

  test('datosComuna busca como el sitio (tildes, mayúsculas, alias)', () => {
    for (const { texto, comuna } of casos.buscar_comuna) {
      assert.equal(C.datosComuna(texto)?.comuna ?? null, comuna, JSON.stringify(texto))
    }
  })

  test('datosComuna devuelve una copia', () => {
    const a = C.datosComuna('Santiago')
    a.hsp_anual = 99
    assert.notEqual(C.datosComuna('Santiago').hsp_anual, 99)
  })

  test('generacionAnual', () => {
    for (const k of casos.generacion_anual) assert.equal(C.generacionAnual(k.kwp, k.hsp, k.pr), k.esperado, JSON.stringify(k))
  })

  test('generacionMensual', () => {
    for (const k of casos.generacion_mensual) assert.deepEqual(C.generacionMensual(k.kwp, k.hsp_mensual, k.pr), k.esperado)
  })

  test('ahorroNetBilling', () => {
    for (const k of casos.ahorro_net_billing) {
      const r = C.ahorroNetBilling({ generacionKwh: k.generacion_kwh, tarifa: k.tarifa, autoconsumo: k.autoconsumo, factorInyeccion: k.factor_inyeccion })
      assert.equal(r, k.esperado, JSON.stringify(k))
    }
    assert.equal(C.factorAhorro(), C.FACTOR_AHORRO)
  })

  test('potenciaPorCuenta', () => {
    for (const k of casos.potencia_por_cuenta) {
      const op = k.ahorro_por_kw_mes === undefined ? {} : { ahorroPorKwMes: k.ahorro_por_kw_mes }
      assert.equal(C.potenciaPorCuenta(k.cuenta, op), k.esperado, JSON.stringify(k))
    }
    assert.equal(C.potenciaPorCuenta(30000, { minimoKwp: 0 }), 1.5)
  })

  test('hspConMargen', () => {
    for (const k of casos.hsp_con_margen) assert.equal(C.hspConMargen(k.hsp), k.esperado, String(k.hsp))
  })

  test('simularComuna: cifras, fuentes y «sin dato»', () => {
    for (const k of casos.simular_comuna) {
      const s = C.simularComuna({ comuna: k.comuna, kWp: k.kwp })
      assert.equal(s.comuna, k.comuna)
      assert.equal(s.hsp_calculo, k.esperado.hsp_calculo, k.comuna)
      assert.equal(s.generacion_anual_kwh, k.esperado.generacion_anual_kwh, k.comuna)
      assert.deepEqual(s.generacion_mensual_kwh, k.esperado.generacion_mensual_kwh, k.comuna)
      assert.equal(s.ahorro_anual_clp, k.esperado.ahorro_anual_clp, k.comuna)
      assert.equal(s.sin_dato.includes('sol'), s.hsp_anual === null)
      assert.equal(s.sin_dato.includes('tarifa'), s.tarifa_bt1_clp_kwh === null)
      if (s.hsp_anual !== null) assert.ok(s.fuentes.sol.url)
      if (s.tarifa_bt1_clp_kwh !== null) assert.ok(s.fuentes.tarifa.url && s.fuentes.tarifa.vigente_desde)
      assert.equal(s.atribucion, C.ATRIBUCION)
    }
    assert.equal(C.simularComuna({ comuna: 'Springfield', kWp: 5 }), null)
    // Sin margen: el dato del Explorador Solar tal cual.
    const sinMargen = C.simularComuna({ comuna: 'Santiago', kWp: 5, margenSol: 1 })
    assert.equal(sinMargen.hsp_calculo, sinMargen.hsp_anual)
    assert.equal(sinMargen.generacion_anual_kwh, C.generacionAnual(5, sinMargen.hsp_anual))
  })

  test('el ejemplo «por partes» del README da lo mismo que simularComuna', () => {
    for (const f of C.comunas()) {
      const s = C.simularComuna({ comuna: f.comuna, kWp: 4 })
      if (f.hsp_anual === null) {
        assert.equal(s.generacion_anual_kwh, null, f.comuna)
        continue
      }
      const kwh = C.generacionAnual(4, C.hspConMargen(f.hsp_anual))
      assert.equal(kwh, s.generacion_anual_kwh, f.comuna)
      if (f.tarifa_bt1_clp_kwh !== null) assert.equal(C.ahorroNetBilling({ generacionKwh: kwh, tarifa: f.tarifa_bt1_clp_kwh }), s.ahorro_anual_clp, f.comuna)
      const meses = C.hspMensual(f)
      if (meses) assert.deepEqual(s.generacion_mensual_kwh, C.generacionMensual(4, C.escalarHspMensual(meses, s.hsp_calculo)), f.comuna)
    }
  })

  test('escalarHspMensual: la forma del año con el promedio anual', () => {
    const m = C.escalarHspMensual([1, 2, 3, 4, 5, 6, 6, 5, 4, 3, 2, 1], 7)
    assert.equal(Math.round((m.reduce((a, b) => a + b, 0) / 12) * 1e9) / 1e9, 7)
    assert.equal(Math.round((m[5] / m[0]) * 1e9) / 1e9, 6)
  })

  test('alias en inglés', () => {
    const c = C.comunaData('Santiago')
    const kwh = C.annualGeneration(5, c.hsp_anual)
    assert.equal(kwh, C.generacionAnual(5, c.hsp_anual))
    assert.equal(C.netBillingSavings({ generationKwh: kwh, tariff: c.tarifa_bt1_clp_kwh }), C.ahorroNetBilling({ generacionKwh: kwh, tarifa: c.tarifa_bt1_clp_kwh }))
    assert.equal(C.sizeFromBill(80000), C.potenciaPorCuenta(80000))
    assert.equal(C.scaleMonthlyPeakSunHours, C.escalarHspMensual)
    assert.deepEqual(C.simulateComuna({ comuna: 'Santiago', kWp: 5 }), C.simularComuna({ comuna: 'Santiago', kWp: 5 }))
  })

  test('entradas inválidas lanzan RangeError', () => {
    assert.throws(() => C.generacionAnual(-1, 5), RangeError)
    assert.throws(() => C.generacionAnual(5, Number.NaN), RangeError)
    assert.throws(() => C.generacionMensual(5, [1, 2, 3]), RangeError)
    assert.throws(() => C.escalarHspMensual([1, 2, 3], 5), RangeError)
    assert.throws(() => C.escalarHspMensual(new Array(12).fill(0), 5), RangeError)
    assert.throws(() => C.ahorroNetBilling({ generacionKwh: 100, tarifa: 200, autoconsumo: 1.5 }), RangeError)
    assert.throws(() => C.potenciaPorCuenta(50000, { ahorroPorKwMes: 0 }), RangeError)
  })
})
