# calculo-solar-chile

Cálculo solar y datos abiertos de las 346 comunas de Chile.

[Read in English](./README.md)

Este repositorio tiene tres cosas:

- **`npm/`**: un paquete de TypeScript, `calculo-solar-chile`. Sin dependencias. Node 18 o más nuevo, y navegador.
- **`python/`**: un paquete de Python, `calculo_solar_chile`. Sin dependencias. Python 3.9 o más nuevo.
- **`data/`**: los datos abiertos en CSV y JSON. Una fila por comuna: tarifa eléctrica residencial (BT1), precio de
  inyección de Net Billing y horas de sol pico, cada dato con su fuente y su fecha.

Los dos paquetes tienen las mismas funciones, traen los mismos datos y se prueban con los mismos casos. Estiman cuánto
genera un sistema solar en una comuna y cuánto ahorra en la cuenta de luz con Net Billing.

Lo mantiene [SolarPro Chile](https://www.solarprochile.com), empresa instaladora de energía solar en Chile. Versión
de los datos: 2026-12-21.

Aquí no hay precios de SolarPro. Solo datos públicos y el cálculo.

## Instalación

Los paquetes todavía no están publicados en npm ni en PyPI. Por ahora, la instalación es desde el repositorio.

```sh
git clone https://github.com/carlossolarpro/calculo-solar-chile.git
cd calculo-solar-chile
```

Node:

```sh
cd npm && npm install && npm run build && cd ..
```

Python (se instala, o basta apuntar `PYTHONPATH` al código):

```sh
python3 -m pip install ./python
```

## Ejemplo mínimo

Node, desde la raíz del repositorio (`node examples/example.mjs`):

```js
import { simularComuna, datosComuna, VERSION_DATOS } from './npm/dist/index.js'

const r = simularComuna({ comuna: 'Viña del Mar', kWp: 5 })
console.log('versión de los datos:', VERSION_DATOS)
console.log('generación, kWh al año:', r.generacion_anual_kwh)
console.log('ahorro con Net Billing, CLP al año:', r.ahorro_anual_clp)
console.log('sin dato:', JSON.stringify(r.sin_dato))

// Una comuna sin dato de sol: el campo viene en null. Nunca se rellena.
const arica = datosComuna('Arica')
console.log('Arica, horas de sol pico:', arica.hsp_anual, '| tarifa BT1, CLP/kWh:', arica.tarifa_bt1_clp_kwh)
```

Python, desde la raíz del repositorio (con `PYTHONPATH=python/src` si no instalaste el paquete):

```python
from calculo_solar_chile import VERSION_DATOS, datos_comuna, simular_comuna

r = simular_comuna("Viña del Mar", 5)
print("versión de los datos:", VERSION_DATOS)
print("generación, kWh al año:", r["generacion_anual_kwh"])
print("ahorro con Net Billing, CLP al año:", r["ahorro_anual_clp"])
print("sin dato:", r["sin_dato"])

arica = datos_comuna("Arica")
print("Arica, horas de sol pico:", arica["hsp_anual"], "| tarifa BT1, CLP/kWh:", arica["tarifa_bt1_clp_kwh"])
```

Los dos escriben lo mismo (Python pone `None` donde Node pone `null`):

```text
versión de los datos: 2026-12-21
generación, kWh al año: 7285
ahorro con Net Billing, CLP al año: 1388394
sin dato: []
Arica, horas de sol pico: null | tarifa BT1, CLP/kWh: 276.244
```

El resultado trae además los 12 meses, los supuestos usados y la fuente de cada número (`fuentes.sol`,
`fuentes.tarifa`).

Para leer los datos sin ningún paquete: `python3 examples/read_data.py`.

La lista completa de funciones está en [`npm/README.md`](./npm/README.md) y [`python/README.md`](./python/README.md).

## Qué hace el cálculo

```text
generación (kWh al año) = kWp × horas de sol pico × 365 × 0,8
ahorro (CLP al año)     = generación × tarifa BT1 × 0,65
```

- `simularComuna` multiplica antes las horas de sol por 0,92. Es el margen de seguridad que SolarPro usa en sus
  cotizaciones. Con `margenSol: 1` (Node) o `margen_sol=1` (Python) se usa el dato del Explorador Solar tal cual.
- 0,8 es el rendimiento supuesto del sistema. Es un supuesto, no una medición.
- 0,65 sale de suponer que el 30 % de la energía se usa en el momento y ahorra la tarifa completa, y que el 70 % se
  inyecta a la red y vale la mitad de la tarifa: 0,3 + 0,7 × 0,5.

Cada supuesto es un parámetro con un valor por defecto. Se pueden cambiar en cada función.

## De dónde sale cada dato

| Dato | Fuente | Vigente desde | Consultado |
|---|---|---|---|
| Horas de sol pico, anuales y mensuales | [Explorador Solar](https://solar.minenergia.cl/), Ministerio de Energía y Universidad de Chile. Irradiación global en plano inclinado a la latitud, promedio 2004-2016 | | 2026-09 y 2026-12 |
| Tarifa BT1, cargo fijo y precio de inyección | Pliego tarifario que publica cada distribuidora: CGE, Chilquinta, EDECSA, Litoral, Enel Distribución, EEMTT, Edelmag | 2026-12-01 | 2026-12 |
| Lo mismo, para SAESA y Edelaysen | Pliego tarifario que publica el Grupo SAESA | 2026-11-01 | 2026-12 |
| Rendimiento 0,8, autoconsumo 30 %, inyección a la mitad de la tarifa, margen de sol 0,92 | Supuestos de SolarPro Chile, vigentes al 2026-12-21 | | |

El enlace a cada pliego (el PDF o la página donde la distribuidora lo publica) va en cada fila (`tarifa_fuente_url`),
junto con `pliego_vigente_desde`, `tarifa_consultada`, `sol_fuente_url` y `sol_consultado`. La lista completa está en
[`data/README.md`](./data/README.md) y en `fuentes`, dentro de `data/comunas.json`.

## Los datos

`data/comunas.csv` y `data/comunas.json` tienen las mismas 346 filas y 40 columnas. El JSON trae además la licencia,
las fuentes, los supuestos, la cobertura y la descripción de cada columna. El diccionario de campos está en
[`data/README.md`](./data/README.md).

| Cobertura | Comunas |
|---|---:|
| Total | 346 |
| Con tarifa BT1 | 111 |
| Con cargo fijo e inyección confirmados | 103 |
| Con horas de sol pico | 99 |
| De ellas, estimadas con comunas cercanas | 7 |
| Con los 12 meses | 47 |

## Límites

Léelos antes de usar los números para decidir algo.

- **La mayoría de las comunas está incompleta.** De 346, 111 tienen tarifa y 99 tienen horas de sol. Una celda vacía
  (o `null`) significa que no hay dato. Nada se rellena. `simularComuna` dice qué falta en `sin_dato`.
- **Siete comunas tienen el sol estimado.** Su promedio anual se estimó con comunas cercanas, no se consultó en su
  coordenada. Van marcadas con `sol_estimado`, y `sol_estimacion` dice cómo.
- **Un punto por comuna.** El dato de sol es de una coordenada. Una comuna grande tiene más de un clima.
- **Es una climatología.** El promedio 2004-2016 no predice un año ni un mes en particular.
- **Techo ideal.** El cálculo supone la mejor inclinación y orientación, y sin sombras. Un techo real da menos.
- **Las tarifas cambian.** Son una foto de los pliegos leídos en 2026-12. Revisa `pliego_vigente_desde` y el enlace
  de la fuente antes de confiar en una cifra. Una comuna puede tener más de una distribuidora; la fila usa la que
  atiende el centro urbano.
- **Una sola tarifa.** BT1 residencial. No cubre otras tarifas (BT2, BT3, AT) ni empresas con cargos por potencia.
  Deja fuera el cargo fijo y el recargo sobre 350 kWh al mes.
- **El ahorro es una estimación.** Depende de cuánta energía se usa en el momento. El 30 % es un supuesto. Donde la
  fila trae el precio real de inyección (`inyeccion_clp_kwh`), compáralo con «la mitad de la tarifa».
- **Sin costos.** Aquí no hay precios de sistemas, financiamiento ni plazo de recuperación.
- **No es un diseño ni una cotización.** Un sistema real se dimensiona con la cuenta de luz y una visita al techo.

## Pruebas

```sh
cd npm && npm install && npm test
cd python && PYTHONPATH=src python3 -m unittest discover -s tests
python3 tools/check_data.py     # las copias de los datos son iguales
```

## Cómo citar

> SolarPro Chile (2026). Datos abiertos de energía solar por comuna de Chile, versión 2026-12-21.
> https://www.solarprochile.com/datos-abiertos. Licencia CC BY 4.0. Fuentes: pliegos tarifarios de las distribuidoras
> y Explorador Solar (Ministerio de Energía y Universidad de Chile).

Hay un archivo [`CITATION.cff`](./CITATION.cff). En el código: `COMO_CITAR` y `ATRIBUCION`.

## Licencias

- Código: MIT. Ver [`LICENSE`](./LICENSE).
- Datos: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es). Ver [`LICENSE-DATA`](./LICENSE-DATA).
  Puedes usarlos, también con fines comerciales, nombrando a **SolarPro Chile (solarprochile.com)**.

## Cambios

Los paquetes y los datos se generan desde el código del sitio de SolarPro, así que este repositorio se actualiza
copiando desde ahí y no se edita a mano. Si encuentras una cifra mala, abre un issue con la comuna y la fuente que
revisaste.

## Más de SolarPro Chile

- [Datos abiertos por comuna](https://www.solarprochile.com/datos-abiertos): la misma tabla, en la web.
- [Calculadora solar](https://www.solarprochile.com/calculadora-solar): el mismo cálculo, en la web.
- [Servidor MCP](https://www.solarprochile.com/mcp): estos datos para asistentes de IA.
