# calculo-solar-chile

Solar calculations and open data for the 346 comunas (municipalities) of Chile.

[Leer en español](./README.es.md)

This repository has three things:

- **`npm/`**: a TypeScript package, `calculo-solar-chile`. No dependencies. Node 18 or newer, and browsers.
- **`python/`**: a Python package, `calculo_solar_chile`. No dependencies. Python 3.9 or newer.
- **`data/`**: the open data as CSV and JSON. One row per comuna: residential electricity tariff (BT1), Net Billing
  injection price and peak sun hours, each with its source and its date.

Both packages have the same functions, bundle the same data and are tested against the same cases. They estimate how
much a solar system generates in a comuna and how much it saves on the electricity bill under Net Billing, Chile's
scheme for selling surplus energy back to the grid.

Maintained by [SolarPro Chile](https://www.solarprochile.com), a solar installer in Chile. Data version 2026-12-21.

There are no SolarPro prices in this repository. It only has public data and the calculation.

## Installation

The packages are not published on npm or PyPI yet. For now, install from the repository.

```sh
git clone https://github.com/carlossolarpro/calculo-solar-chile.git
cd calculo-solar-chile
```

Node:

```sh
cd npm && npm install && npm run build && cd ..
```

Python (either install it, or just point `PYTHONPATH` at the source):

```sh
python3 -m pip install ./python
```

## Minimal example

Node, from the repository root (`node examples/example.mjs`):

```js
import { simulateComuna, comunaData, VERSION_DATOS } from './npm/dist/index.js'

const r = simulateComuna({ comuna: 'Viña del Mar', kWp: 5 })
console.log('data version:', VERSION_DATOS)
console.log('comuna:', r.comuna, '(' + r.region + ')')
console.log('generation, kWh per year:', r.generacion_anual_kwh)
console.log('Net Billing savings, CLP per year:', r.ahorro_anual_clp)
console.log('missing data:', JSON.stringify(r.sin_dato))

// A comuna with no solar data: fields come back as null, never filled in.
const arica = comunaData('Arica')
console.log('Arica peak sun hours:', arica.hsp_anual, '| BT1 tariff, CLP/kWh:', arica.tarifa_bt1_clp_kwh)
```

Python, from the repository root (`PYTHONPATH=python/src python3 examples/example.py`, or plain `python3` if you
installed the package):

```python
from calculo_solar_chile import VERSION_DATOS, comuna_data, simulate_comuna

r = simulate_comuna("Viña del Mar", 5)
print("data version:", VERSION_DATOS)
print("comuna:", r["comuna"], "(" + r["region"] + ")")
print("generation, kWh per year:", r["generacion_anual_kwh"])
print("Net Billing savings, CLP per year:", r["ahorro_anual_clp"])
print("missing data:", r["sin_dato"])

arica = comuna_data("Arica")
print("Arica peak sun hours:", arica["hsp_anual"], "| BT1 tariff, CLP/kWh:", arica["tarifa_bt1_clp_kwh"])
```

Both print the same (Python writes `None` where Node writes `null`):

```text
data version: 2026-12-21
comuna: Viña del Mar (Valparaíso)
generation, kWh per year: 7285
Net Billing savings, CLP per year: 1388394
missing data: []
Arica peak sun hours: null | BT1 tariff, CLP/kWh: 276.244
```

The result also carries the 12 monthly figures, the assumptions used and the source of each number
(`fuentes.sol`, `fuentes.tarifa`).

To read the data without any package: `python3 examples/read_data.py`.

The full list of functions is in [`npm/README.md`](./npm/README.md) and [`python/README.md`](./python/README.md)
(in Spanish, with a short English section). Function names exist in Spanish and in English
(`simularComuna` / `simulateComuna`, `simular_comuna` / `simulate_comuna`). Data fields keep their Spanish names.

## What the calculation does

```text
generation (kWh per year) = kWp × peak sun hours × 365 × 0.8
savings (CLP per year)    = generation × BT1 tariff × 0.65
```

- `simulateComuna` multiplies the peak sun hours by 0.92 first. That is the safety margin SolarPro uses in its own
  quotes. Pass `sunMargin: 1` (Node) or `sun_margin=1` (Python) to use the Explorador Solar figure as it is.
- 0.8 is an assumed system performance ratio. It is an assumption, not a measurement.
- 0.65 comes from assuming that 30 % of the energy is used on the spot and saves the full tariff, and 70 % is
  injected into the grid and is worth half the tariff: 0.3 + 0.7 × 0.5.

Every assumption is a parameter with a default. You can change them in each function.

## Where each number comes from

| Data | Source | In force since | Consulted |
|---|---|---|---|
| Peak sun hours, annual and monthly | [Explorador Solar](https://solar.minenergia.cl/), Ministry of Energy of Chile and Universidad de Chile. Global irradiation on a plane tilted at the latitude, 2004-2016 average | | 2026-09 and 2026-12 |
| BT1 tariff, fixed charge and injection price | Tariff schedule (pliego tarifario) published by each distribution company: CGE, Chilquinta, EDECSA, Litoral, Enel Distribución, EEMTT, Edelmag | 2026-12-01 | 2026-12 |
| Same, for SAESA and Edelaysen | Tariff schedule published by Grupo SAESA | 2026-11-01 | 2026-12 |
| Performance ratio 0.8, self-consumption 30 %, injection at half the tariff, sun margin 0.92 | SolarPro Chile's assumptions, in force on 2026-12-21 | | |

The link to each tariff schedule (a PDF or the page where the company publishes it) is in every row
(`tarifa_fuente_url`), together with `pliego_vigente_desde`, `tarifa_consultada`, `sol_fuente_url` and
`sol_consultado`. The full list is in [`data/README.md`](./data/README.md) and in `fuentes` inside
`data/comunas.json`.

## The data

`data/comunas.csv` and `data/comunas.json` have the same 346 rows and 40 columns. The JSON file also has the license,
the sources, the assumptions, the coverage and the description of every column. The field dictionary, in Spanish, is
in [`data/README.md`](./data/README.md).

| Coverage | Comunas |
|---|---:|
| Total | 346 |
| With BT1 tariff | 111 |
| With fixed charge and injection price confirmed | 103 |
| With peak sun hours | 99 |
| Of those, estimated from nearby comunas | 7 |
| With all 12 months | 47 |

The main columns:

| Column | Unit | What it is |
|---|---|---|
| `comuna`, `region`, `zona` | text | Name, region and macro-zone. |
| `tarifa_bt1_clp_kwh` | CLP/kWh | BT1a residential tariff for consumption above 240 kWh a month, as it appears on the bill. No fixed charge. |
| `cargo_fijo_clp_mes` | CLP/month | Monthly fixed charge. |
| `inyeccion_clp_kwh` | CLP/kWh | Price of the energy injected into the grid under Net Billing. |
| `hsp_anual` | kWh/m²/day | Peak sun hours, annual average, without SolarPro's margin. |
| `hsp_ene` … `hsp_dic` | kWh/m²/day | Peak sun hours for each month, where all 12 were consulted. |
| `generacion_teorica_kwh_kwp_ano` | kWh/kWp/year | `hsp_anual` × 365 × 0.8, rounded. |
| `sol_estimado`, `tarifa_aproximada` | boolean | `true` marks a value that was estimated or taken from a neighbouring comuna. |

## Limits

Read this before using the numbers for a decision.

- **Most comunas are incomplete.** Of 346, 111 have a tariff and 99 have peak sun hours. An empty cell (or `null`)
  means there is no data. Nothing is filled in. `simulateComuna` lists what is missing in `sin_dato`.
- **Seven comunas have estimated sun.** Their annual average was estimated from nearby comunas, not consulted at
  their own coordinates. They are marked with `sol_estimado`, and `sol_estimacion` says how.
- **One point per comuna.** The sun figure is for one coordinate. A large comuna has more than one climate.
- **It is a climatology.** The 2004-2016 average does not predict a given year or month.
- **Ideal roof.** The calculation assumes the best tilt and orientation, and no shade. A real roof gives less.
- **Tariffs change.** They are a snapshot of the schedules read in 2026-12. Check `pliego_vigente_desde` and the
  source link before relying on a figure. A comuna can have more than one distribution company; the row uses the one
  that serves the urban centre.
- **One tariff only.** BT1 residential. It does not cover other tariffs (BT2, BT3, AT) or businesses with demand
  charges. It leaves out the fixed charge and the surcharge above 350 kWh a month.
- **The savings are an estimate.** They depend on how much of the energy you use on the spot. 30 % is an assumption.
  Where the row has the real injection price (`inyeccion_clp_kwh`), compare it with the "half the tariff" default.
- **No costs.** There are no system prices, no financing and no payback period here.
- **It is not a design or a quote.** A real system is sized with the actual bill and a visit to the roof.

## Tests

```sh
cd npm && npm install && npm test
cd python && PYTHONPATH=src python3 -m unittest discover -s tests
python3 tools/check_data.py     # the copies of the data are the same
```

## How to cite

> SolarPro Chile (2026). Datos abiertos de energía solar por comuna de Chile, versión 2026-12-21.
> https://www.solarprochile.com/datos-abiertos. License CC BY 4.0. Sources: tariff schedules of the distribution
> companies and Explorador Solar (Ministry of Energy of Chile and Universidad de Chile).

There is a [`CITATION.cff`](./CITATION.cff) file. In code: `COMO_CITAR` and `ATRIBUCION`.

## Licenses

- Code (`npm/`, `python/`, `examples/` and `tools/`): MIT. See [`LICENSE`](./LICENSE).
- Data: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). See [`LICENSE-DATA`](./LICENSE-DATA). You can use
  it, also commercially, as long as you credit **SolarPro Chile (solarprochile.com)**.

## Changes

The packages and the data are generated from SolarPro's website code, so this repository is updated by copying from
there, not edited by hand. If you find a wrong figure, open an issue with the comuna and the source you checked.

## More from SolarPro Chile

- [Open data by comuna](https://www.solarprochile.com/datos-abiertos): the same table on the web.
- [Solar calculator](https://www.solarprochile.com/calculadora-solar): the same calculation on the web.
- [MCP server](https://www.solarprochile.com/mcp): this data for AI assistants.
