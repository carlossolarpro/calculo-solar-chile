# calculo-solar-chile

Cálculo solar para Chile: horas de sol y tarifa eléctrica de las 346 comunas, generación de paneles solares y ahorro con Net Billing.

Sin dependencias. Python 3.9 o más nuevo.

Mantenido por **SolarPro Chile** — [www.solarprochile.com](https://www.solarprochile.com)

Todavía no está publicado en PyPI. Por ahora se instala desde el repositorio:

```sh
git clone https://github.com/carlossolarpro/calculo-solar-chile.git
cd calculo-solar-chile
python3 -m pip install ./python
```

Sin instalar nada también funciona: `PYTHONPATH=python/src python3 examples/example.py`.

## Ejemplo

```python
from calculo_solar_chile import simular_comuna

simular_comuna("Viña del Mar", 5)
# {"comuna", "region", "generacion_anual_kwh", "generacion_mensual_kwh", "ahorro_anual_clp",
#  "fuentes": {"sol", "tarifa"}, "sin_dato": [], "pagina_solarpro", ...}
```

Calcula como SolarPro: sol del Explorador Solar × 0,92 de margen. Si a la comuna le falta un dato, el campo viene en `None` y `sin_dato` dice cuál. Nunca se rellena.

Por partes:

```python
from calculo_solar_chile import datos_comuna, hsp_con_margen, generacion_anual, ahorro_net_billing, potencia_por_cuenta

c = datos_comuna("santiago")
if c and c["hsp_anual"] is not None and c["tarifa_bt1_clp_kwh"] is not None:
    kwp = potencia_por_cuenta(80000)                             # 4 kWp para una cuenta de $80.000
    kwh = generacion_anual(kwp, hsp_con_margen(c["hsp_anual"]))   # kWh al año, con el margen de SolarPro
    ahorro = ahorro_net_billing(kwh, c["tarifa_bt1_clp_kwh"])     # CLP al año
# hsp_anual o la tarifa en None: sin dato para esa comuna. No le pongas un valor de otra.
```

`generacion_anual(kwp, c["hsp_anual"])`, sin `hsp_con_margen`, da la generación teórica del Explorador Solar: cerca de un 8,7 % más (1 ÷ 0,92) que lo que calcula SolarPro.

Con pandas:

```python
import pandas as pd
from calculo_solar_chile import comunas
df = pd.DataFrame(comunas())
```

## Funciones

| Función | Qué hace |
|---|---|
| `datos_comuna(nombre)` | La fila de la comuna (dict), o `None`. Acepta «vina del mar», «VIÑA DEL MAR», «Coihaique». |
| `comunas()` | Las 346 comunas, de norte a sur. |
| `hsp_mensual(comuna)` | Horas de sol pico de enero a diciembre, o `None`. |
| `generacion_anual(kwp, hsp, pr=0.8)` | kWp × HSP × 365 × PR, en kWh. |
| `generacion_mensual(kwp, hsp_mensual, pr=0.8)` | Lo mismo por mes, con los días de cada mes. |
| `ahorro_net_billing(generacion_kwh, tarifa, autoconsumo=0.3, factor_inyeccion=0.5)` | Ahorro en CLP: lo autoconsumido ahorra la tarifa; lo inyectado, la mitad. Con los valores por defecto, generación × tarifa × 0,65. |
| `factor_ahorro(autoconsumo, factor_inyeccion)` | La fracción de la tarifa que ahorra cada kWh (0,65 por defecto). |
| `potencia_por_cuenta(cuenta, ahorro_por_kw_mes=20000, minimo_kwp=3)` | kWp para una cuenta mensual: cuenta ÷ $20.000, hacia arriba con un decimal, mínimo 3. |
| `ahorro_mensual_por_kw(hsp, tarifa)` | CLP que ahorra 1 kWp al mes en una comuna. Sirve como `ahorro_por_kw_mes`. |
| `hsp_con_margen(hsp, margen=0.92)` | Horas de sol con el margen de seguridad que usa SolarPro al cotizar. |
| `escalar_hsp_mensual(hsp_mensual, hsp_anual)` | Los 12 meses con la forma del año de `hsp_mensual` y el promedio de `hsp_anual`. Así calcula los meses `simular_comuna`. |
| `simular_comuna(comuna, kwp)` | Generación anual y mensual, ahorro, fuentes y lo que falta. Calcula con el sol × 0,92, como SolarPro; con `margen_sol=1`, sin margen. Los 12 meses pueden sumar unos kWh distinto del anual (largo de cada mes y redondeo). |

También trae `COLUMNAS` (qué significa cada campo), `FUENTES`, `COBERTURA`, `SUPUESTOS`, `VERSION_DATOS`, `COMO_CITAR` y `ATRIBUCION`.

Da los mismos resultados que el paquete de TypeScript de este repositorio (carpeta `npm/`): los dos se prueban con los mismos casos.

## Datos y fuentes

Cada fila trae su fuente y su fecha: `tarifa_fuente_url`, `pliego_vigente_desde`, `tarifa_consultada`, `sol_fuente_url` y `sol_consultado`.

- **Sol:** horas de sol pico del [Explorador Solar](https://solar.minenergia.cl/) (Ministerio de Energía y Universidad de Chile): irradiación en plano inclinado a la latitud, promedio 2004-2016. Sin el margen de SolarPro.
- **Tarifa:** BT1 residencial de cada pliego tarifario, consumo sobre 240 kWh al mes, en valor final como en la cuenta de luz. Sin cargo fijo.
- **Supuestos:** margen de 0,92 sobre el sol en `simular_comuna`, rendimiento 0,8, autoconsumo 30 % e inyección a la mitad de la tarifa son supuestos de SolarPro, no mediciones. Se pueden cambiar en cada función.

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

Cómo citar: `from calculo_solar_chile import COMO_CITAR`.

## Más de SolarPro Chile

- [Datos abiertos por comuna](https://www.solarprochile.com/datos-abiertos): CSV y JSON.
- [Calculadora solar](https://www.solarprochile.com/calculadora-solar): el mismo cálculo, en la web.
- [Servidor MCP](https://www.solarprochile.com/mcp): estos datos para asistentes de IA.

---

## English

Solar calculations for Chile: peak sun hours and residential electricity tariffs for all 346 comunas, PV generation and Net Billing savings. Zero dependencies, Python 3.9+.

```python
from calculo_solar_chile import simulate_comuna, comuna_data, hsp_con_margen, annual_generation, net_billing_savings, size_from_bill

simulate_comuna("Antofagasta", 5)   # generation, savings, sources and missing data

c = comuna_data("Santiago")
if c and c["hsp_anual"] is not None and c["tarifa_bt1_clp_kwh"] is not None:
    kwh = annual_generation(5, hsp_con_margen(c["hsp_anual"]))   # kWh per year, with SolarPro's 0.92 sun margin
    net_billing_savings(kwh, c["tarifa_bt1_clp_kwh"])            # CLP per year
size_from_bill(80000)                                            # kWp for a CLP 80,000 monthly bill
```

Data fields keep their Spanish names (see `COLUMNAS`). A `None` field means "no data"; values are never filled in. Sources: Explorador Solar (Chilean Ministry of Energy) and the distribution companies' tariff schedules, with dates in every row.

Code: MIT. Data: CC BY 4.0, attribution "SolarPro Chile (solarprochile.com)". Maintained by [SolarPro Chile](https://www.solarprochile.com).
