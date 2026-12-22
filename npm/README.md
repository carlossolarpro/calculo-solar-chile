# calculo-solar-chile

Cálculo solar para Chile: horas de sol y tarifa eléctrica de las 346 comunas, generación de paneles solares y ahorro con Net Billing.

Sin dependencias. Node 18 o más nuevo y navegador. Con tipos de TypeScript.

Mantenido por **SolarPro Chile** — [www.solarprochile.com](https://www.solarprochile.com)

Todavía no está publicado en npm. Por ahora se instala desde el repositorio:

```sh
git clone https://github.com/carlossolarpro/calculo-solar-chile.git
cd calculo-solar-chile/npm
npm install && npm run build      # deja el paquete compilado en dist/
```

Los ejemplos de abajo importan `'calculo-solar-chile'`, el nombre que tendrá en npm. Desde el repositorio, importa `./npm/dist/index.js` (ver `examples/example.mjs`).

## Ejemplo

```js
import { simularComuna } from 'calculo-solar-chile'

simularComuna({ comuna: 'Viña del Mar', kWp: 5 })
// { comuna, region, generacion_anual_kwh, generacion_mensual_kwh, ahorro_anual_clp,
//   fuentes: { sol, tarifa }, sin_dato: [], pagina_solarpro, ... }
```

Calcula como SolarPro: sol del Explorador Solar × 0,92 de margen. Si a la comuna le falta un dato, el campo viene en `null` y `sin_dato` dice cuál. Nunca se rellena.

Por partes:

```js
import { datosComuna, hspConMargen, generacionAnual, ahorroNetBilling, potenciaPorCuenta } from 'calculo-solar-chile'

const c = datosComuna('santiago')
if (c && c.hsp_anual !== null && c.tarifa_bt1_clp_kwh !== null) {
  const kWp = potenciaPorCuenta(80000)                          // 4 kWp para una cuenta de $80.000
  const kwh = generacionAnual(kWp, hspConMargen(c.hsp_anual))   // kWh al año, con el margen de SolarPro
  const ahorro = ahorroNetBilling({ generacionKwh: kwh, tarifa: c.tarifa_bt1_clp_kwh }) // CLP al año
}
// hsp_anual o la tarifa en null: sin dato para esa comuna. No le pongas un valor de otra.
```

`generacionAnual(kWp, c.hsp_anual)`, sin `hspConMargen`, da la generación teórica del Explorador Solar: cerca de un 8,7 % más (1 ÷ 0,92) que lo que calcula SolarPro.

## Funciones

| Función | Qué hace |
|---|---|
| `datosComuna(nombre)` | La fila de la comuna, o `null`. Acepta «vina del mar», «VIÑA DEL MAR», «Coihaique». |
| `comunas()` | Las 346 comunas, de norte a sur. |
| `hspMensual(comuna)` | Horas de sol pico de enero a diciembre, o `null`. |
| `generacionAnual(kWp, hsp, pr = 0.8)` | kWp × HSP × 365 × PR, en kWh. |
| `generacionMensual(kWp, hspMensual, pr = 0.8)` | Lo mismo por mes, con los días de cada mes. |
| `ahorroNetBilling({ generacionKwh, tarifa, autoconsumo = 0.3, factorInyeccion = 0.5 })` | Ahorro en CLP: lo autoconsumido ahorra la tarifa; lo inyectado, la mitad. Con los valores por defecto, generación × tarifa × 0,65. |
| `factorAhorro(autoconsumo, factorInyeccion)` | La fracción de la tarifa que ahorra cada kWh (0,65 por defecto). |
| `potenciaPorCuenta(cuenta, { ahorroPorKwMes = 20000, minimoKwp = 3 })` | kWp para una cuenta mensual: cuenta ÷ $20.000, hacia arriba con un decimal, mínimo 3. |
| `ahorroMensualPorKw(hsp, tarifa)` | CLP que ahorra 1 kWp al mes en una comuna. Sirve como `ahorroPorKwMes`. |
| `hspConMargen(hsp, margen = 0.92)` | Horas de sol con el margen de seguridad que usa SolarPro al cotizar. |
| `escalarHspMensual(hspMensual, hspAnual)` | Los 12 meses con la forma del año de `hspMensual` y el promedio de `hspAnual`. Así calcula los meses `simularComuna`. |
| `simularComuna({ comuna, kWp })` | Generación anual y mensual, ahorro, fuentes y lo que falta. Calcula con el sol × 0,92, como SolarPro; con `margenSol: 1`, sin margen. Los 12 meses pueden sumar unos kWh distinto del anual (largo de cada mes y redondeo). |

También exporta `COLUMNAS` (qué significa cada campo), `FUENTES`, `COBERTURA`, `SUPUESTOS`, `VERSION_DATOS`, `COMO_CITAR` y `ATRIBUCION`.

## Datos y fuentes

Cada fila trae su fuente y su fecha: `tarifa_fuente_url`, `pliego_vigente_desde`, `tarifa_consultada`, `sol_fuente_url` y `sol_consultado`.

- **Sol:** horas de sol pico del [Explorador Solar](https://solar.minenergia.cl/) (Ministerio de Energía y Universidad de Chile): irradiación en plano inclinado a la latitud, promedio 2004-2016. Sin el margen de SolarPro.
- **Tarifa:** BT1 residencial de cada pliego tarifario, consumo sobre 240 kWh al mes, en valor final como en la cuenta de luz. Sin cargo fijo.
- **Supuestos:** margen de 0,92 sobre el sol en `simularComuna`, rendimiento 0,8, autoconsumo 30 % e inyección a la mitad de la tarifa son supuestos de SolarPro, no mediciones. Se pueden cambiar en cada función.

<!-- datos:inicio (lo escribe scripts/paquetes/generar-datos.mjs; no editar a mano) -->
**Datos versión 2026-12-21** · Las 346 comunas de Chile, una fila cada una: tarifa eléctrica BT1 en 111, precio de inyección en 103 y horas de sol pico en 99 (7 estimadas); el resto, sin dato.

| Dato | Fuente | Vigente desde | Consultado |
|---|---|---|---|
| Horas de sol pico (HSP) anuales y mensuales | [Explorador Solar, Ministerio de Energía y Universidad de Chile (climatología 2004-2016)](https://solar.minenergia.cl/) | — | 2026-09 y 2026-12 |
| Tarifa BT1 (CGE) | [pliego tarifario](https://www.cge.cl/wp-content/uploads/2026/12/Tarifas-de-Suministro-Electrico-vigentes-a-partir-del-1-de-diciembre-2026.pdf) | 2026-12-01 | 2026-12 |
| Tarifa BT1 (Chilquinta Distribución) | [pliego tarifario](https://a.storyblok.com/f/82872/x/e1528826cb/suministro_chilquinta_202612.pdf) | 2026-12-01 | 2026-12 |
| Tarifa BT1 (Empresa Eléctrica de Casablanca (EDECSA, filial Chilquinta)) | [pliego tarifario](https://a.storyblok.com/f/271216/x/ad50af2fc8/suministro_edecsa_202612.pdf) | 2026-12-01 | 2026-12 |
| Tarifa BT1 (Compañía Eléctrica del Litoral (76,48% Chilquinta)) | [pliego tarifario](https://a.storyblok.com/f/188585/x/d9c1500008/suministro_litoral_202612.pdf) | 2026-12-01 | 2026-12 |
| Tarifa BT1 (Enel Distribución Chile) | [pliego tarifario](https://www.enel.cl/content/dam/enel-cl/es/personas/informacion-de-utilidad/tarifas-y-reglamentos/tarifas/tarifas-reguladas/2026/Enel%20Distribuci%C3%B3n%20Chile%20SA._Tarifas%20Suministro%20El%C3%A9ctrico%208T_%20VAD%205T%20Diciembre%20de%202026.pdf) | 2026-12-01 | 2026-12 |
| Tarifa BT1 (Empresa Eléctrica Municipal de Til Til (EEMTT)) | [pliego tarifario](https://electricatiltil.cl/wp-content/uploads/Suministro-2026-Diciembre.pdf) | 2026-12-01 | 2026-12 |
| Tarifa BT1 (SAESA) | [pliego tarifario](https://web.gruposaesa.cl/web/saesa/pago-y-boleta/tarifas-vigentes) | 2026-11-01 | 2026-12 |
| Tarifa BT1 (Edelaysen) | [pliego tarifario](https://web.gruposaesa.cl/web/saesa/pago-y-boleta/tarifas-vigentes) | 2026-11-01 | 2026-12 |
| Tarifa BT1 (Edelmag) | [pliego tarifario](https://www.edelmag.cl/wp-content/uploads/2026/12/EDELMAG-Tarifas-Suministro-diciembre-2026-PNP.8T.pdf) | 2026-12-01 | 2026-12 |

| Cobertura | Comunas |
|---|---:|
| Total | 346 |
| Con tarifa BT1 | 111 |
| Con cargo fijo e inyección confirmados | 103 |
| Con horas de sol pico | 99 |
| De ellas, estimadas con comunas cercanas | 7 |
| Con los 12 meses | 47 |

Supuestos por defecto (de SolarPro Chile, vigentes al 2026-12-21):

| Supuesto | Valor | Qué es |
|---|---:|---|
| `pr` | 0,8 | Rendimiento del sistema (performance ratio) para pasar de horas de sol a kWh. Supuesto, no medición. |
| `autoconsumo` | 0,3 | Parte de la generación que se usa en el momento; el resto se inyecta a la red. Desde el 2026-10-28. |
| `factor_inyeccion` | 0,5 | Valor de cada kWh inyectado, como fracción de la tarifa. |
| `factor_ahorro` | 0,65 | Lo que ahorra cada kWh generado, como fracción de la tarifa: autoconsumo + (1 − autoconsumo) × factor_inyeccion. Desde el 2026-10-28. |
| `ahorro_mensual_por_kw_clp` | $20.000 | Ahorro de referencia al mes por kW instalado, de casas con paneles en Santiago. Sirve para dimensionar con la cuenta de luz: kW ≈ cuenta ÷ este valor. |
| `kwp_minimo` | 3 kWp | Tamaño mínimo de un sistema en potenciaPorCuenta (se puede cambiar). |
| `margen_sol` | 0,92 | Margen de seguridad que SolarPro aplica al sol del Explorador Solar en sus cotizaciones (hspConMargen). Los datos de las comunas van sin él. Desde el 2026-10-29. |
<!-- datos:fin -->

La misma tabla, en CSV y JSON: [solarprochile.com/datos-abiertos](https://www.solarprochile.com/datos-abiertos).

## Licencias

- Código: MIT ([LICENSE](./LICENSE)).
- Datos: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es) ([LICENSE-DATOS](./LICENSE-DATOS)). Puedes usarlos, también con fines comerciales, nombrando a **SolarPro Chile (solarprochile.com)**.

Cómo citar: `import { COMO_CITAR } from 'calculo-solar-chile'`.

## Más de SolarPro Chile

- [Datos abiertos por comuna](https://www.solarprochile.com/datos-abiertos): CSV y JSON.
- [Calculadora solar](https://www.solarprochile.com/calculadora-solar): el mismo cálculo, en la web.
- [Servidor MCP](https://www.solarprochile.com/mcp): estos datos para asistentes de IA.

---

## English

Solar calculations for Chile: peak sun hours and residential electricity tariffs for all 346 comunas, PV generation and Net Billing savings. Zero dependencies, Node 18+ and browsers, TypeScript types included.

```js
import { simulateComuna, comunaData, hspConMargen, annualGeneration, netBillingSavings, sizeFromBill } from 'calculo-solar-chile'

simulateComuna({ comuna: 'Antofagasta', kWp: 5 })   // generation, savings, sources and missing data

const c = comunaData('Santiago')
if (c && c.hsp_anual !== null && c.tarifa_bt1_clp_kwh !== null) {
  const kwh = annualGeneration(5, hspConMargen(c.hsp_anual))             // kWh per year, with SolarPro's 0.92 sun margin
  netBillingSavings({ generationKwh: kwh, tariff: c.tarifa_bt1_clp_kwh }) // CLP per year
}
sizeFromBill(80000)                                                     // kWp for a CLP 80,000 monthly bill
```

Data fields keep their Spanish names (see `COLUMNAS`). A `null` field means "no data"; values are never filled in. Sources: Explorador Solar (Chilean Ministry of Energy) and the distribution companies' tariff schedules, with dates in every row.

Code: MIT. Data: CC BY 4.0, attribution "SolarPro Chile (solarprochile.com)". Maintained by [SolarPro Chile](https://www.solarprochile.com).
