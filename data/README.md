# Datos abiertos de energía solar por comuna de Chile

Las 346 comunas de Chile, una fila cada una: tarifa eléctrica BT1 en 111, precio de inyección en 103 y horas de sol pico en 99 (7 estimadas); el resto, sin dato. Con fuente y fecha en cada fila.

Lo mantiene [SolarPro Chile](https://www.solarprochile.com). Versión 2026-12-21. Página: https://www.solarprochile.com/datos-abiertos

## Cobertura

| | Comunas |
|---|---:|
| Total | 346 |
| Con tarifa BT1 | 111 |
| Con cargo fijo e inyección confirmados | 103 |
| Con horas de sol pico | 99 |
| De ellas, estimadas con comunas cercanas | 7 |
| Con los 12 meses | 47 |

Celda vacía = sin dato. Lo estimado va marcado: en 7 comunas el promedio anual de sol se estimó con comunas cercanas (`sol_estimado` = true, cómo en `sol_estimacion`, sin `sol_consultado`), y una tarifa tomada de una comuna vecina lleva `tarifa_aproximada` = true.

## Archivos

- `comunas.csv`: una fila por comuna. UTF-8, coma como separador, punto decimal, sin separador de miles.
- `comunas.json`: las mismas filas, con licencia, fuentes, supuestos, cobertura y diccionario de columnas.

Orden: regiones de norte a sur y, dentro de cada región, por provincia.

## Columnas

| Columna | Unidad | Qué es |
|---|---|---|
| `comuna` | texto | Nombre de la comuna. |
| `region` | texto | Región. |
| `zona` | texto | Macrozona que usa SolarPro según la región: norte, norte_chico, central, sur_centro, sur o austral. |
| `tarifa_disponible` | booleano | true si hay tarifa BT1 leída en el pliego de la distribuidora para esta comuna. |
| `distribuidora` | texto | Distribuidora cuyo pliego se leyó. Una comuna puede tener más de una; se usa la que atiende el centro urbano. |
| `pliego_id` | texto | Identificador corto del pliego (enel, cge, chilquinta, litoral, edecsa, saesa, edelaysen, edelmag, eemtt). |
| `pliego_vigente_desde` | fecha | Primer día de vigencia del pliego (AAAA-MM-DD). |
| `tarifa_bt1_clp_kwh` | CLP/kWh | Tarifa BT1a residencial, red aérea, consumo sobre 240 kWh al mes: energía + compras de potencia + potencia base de distribución + transmisión, en valor final, como en la boleta. Sin cargo fijo, servicio público ni recargo sobre 350 kWh. |
| `cargo_fijo_clp_mes` | CLP/mes | Cargo fijo mensual BT1a, en valor final, como en la boleta. Vacío si no está confirmado para la comuna. |
| `inyeccion_clp_kwh` | CLP/kWh | Precio de la energía inyectada en baja tensión (Net Billing), en valor neto. Vacío si no está confirmado para la comuna. |
| `cargo_fijo_e_inyeccion_confirmados` | booleano | false si el cargo fijo y la inyección del pliego no se pudieron atribuir con certeza a esta comuna (se dejan vacíos). |
| `tarifa_aproximada` | booleano | true si la tarifa es la de una comuna vecina de la misma distribuidora, sin fila propia en el pliego. |
| `tarifa_fuente_url` | url | Pliego tarifario oficial (PDF) o página donde la distribuidora lo publica. |
| `tarifa_consultada` | fecha | Mes en que se leyó el pliego (AAAA-MM). |
| `sol_disponible` | booleano | true si hay horas de sol pico para esta comuna. |
| `sol_estimado` | booleano | true si el promedio anual no se consultó en la coordenada de la comuna: se estimó con comunas cercanas que sí se consultaron. Esas filas no traen sol_consultado. |
| `sol_estimacion` | texto | Cómo se estimó el promedio anual, cuando sol_estimado es true. |
| `rango_mensual_estimado` | booleano | true si el mes más bajo y el más alto se estimaron con la forma del año de Santiago. |
| `hsp_anual` | kWh/m²/día | Horas de sol pico: irradiación global en plano inclinado a la latitud, promedio anual 2004-2016 (Explorador Solar), con dos decimales. Sin el margen de cálculo de SolarPro. Si sol_estimado es true, es una estimación. |
| `hsp_mes_min` | kWh/m²/día | Horas de sol pico del mes más bajo. Donde están los 12 meses, el menor de ellos. |
| `mes_min` | texto | Mes más bajo. |
| `hsp_mes_max` | kWh/m²/día | Horas de sol pico del mes más alto. Donde están los 12 meses, el mayor de ellos. |
| `mes_max` | texto | Mes más alto. |
| `hsp_ene` | kWh/m²/día | Horas de sol pico de enero, donde se consultaron los 12 meses. |
| `hsp_feb` | kWh/m²/día | Horas de sol pico de febrero, donde se consultaron los 12 meses. |
| `hsp_mar` | kWh/m²/día | Horas de sol pico de marzo, donde se consultaron los 12 meses. |
| `hsp_abr` | kWh/m²/día | Horas de sol pico de abril, donde se consultaron los 12 meses. |
| `hsp_may` | kWh/m²/día | Horas de sol pico de mayo, donde se consultaron los 12 meses. |
| `hsp_jun` | kWh/m²/día | Horas de sol pico de junio, donde se consultaron los 12 meses. |
| `hsp_jul` | kWh/m²/día | Horas de sol pico de julio, donde se consultaron los 12 meses. |
| `hsp_ago` | kWh/m²/día | Horas de sol pico de agosto, donde se consultaron los 12 meses. |
| `hsp_sep` | kWh/m²/día | Horas de sol pico de septiembre, donde se consultaron los 12 meses. |
| `hsp_oct` | kWh/m²/día | Horas de sol pico de octubre, donde se consultaron los 12 meses. |
| `hsp_nov` | kWh/m²/día | Horas de sol pico de noviembre, donde se consultaron los 12 meses. |
| `hsp_dic` | kWh/m²/día | Horas de sol pico de diciembre, donde se consultaron los 12 meses. |
| `supuesto_pr` | número | Rendimiento del sistema supuesto para la generación teórica (performance ratio). Supuesto, no medición. |
| `generacion_teorica_kwh_kwp_ano` | kWh/kWp/año | hsp_anual × 365 × supuesto_pr, redondeado. Sin sombras, con inclinación y orientación óptimas. |
| `sol_fuente_url` | url | Explorador Solar del Ministerio de Energía. En las filas con sol_estimado, la fuente de las comunas cercanas con que se estimó. |
| `sol_consultado` | fecha | Mes en que se consultó el Explorador Solar en la coordenada de la comuna (AAAA-MM). Vacío si el sol es estimado. |
| `pagina_solarpro` | url | Página de la comuna en solarprochile.com, donde existe. |

## Fuentes

- Sol: [Explorador Solar, Ministerio de Energía y Universidad de Chile (climatología 2004-2016)](https://solar.minenergia.cl/), consultado en 2026-09 y 2026-12.
- Tarifa: [pliego de CGE](https://www.cge.cl/wp-content/uploads/2026/12/Tarifas-de-Suministro-Electrico-vigentes-a-partir-del-1-de-diciembre-2026.pdf), vigente desde el 2026-12-01, leído en 2026-12.
- Tarifa: [pliego de Chilquinta Distribución](https://a.storyblok.com/f/82872/x/e1528826cb/suministro_chilquinta_202612.pdf), vigente desde el 2026-12-01, leído en 2026-12.
- Tarifa: [pliego de Empresa Eléctrica de Casablanca (EDECSA, filial Chilquinta)](https://a.storyblok.com/f/271216/x/ad50af2fc8/suministro_edecsa_202612.pdf), vigente desde el 2026-12-01, leído en 2026-12.
- Tarifa: [pliego de Compañía Eléctrica del Litoral (76,48% Chilquinta)](https://a.storyblok.com/f/188585/x/d9c1500008/suministro_litoral_202612.pdf), vigente desde el 2026-12-01, leído en 2026-12.
- Tarifa: [pliego de Enel Distribución Chile](https://www.enel.cl/content/dam/enel-cl/es/personas/informacion-de-utilidad/tarifas-y-reglamentos/tarifas/tarifas-reguladas/2026/Enel%20Distribuci%C3%B3n%20Chile%20SA._Tarifas%20Suministro%20El%C3%A9ctrico%208T_%20VAD%205T%20Diciembre%20de%202026.pdf), vigente desde el 2026-12-01, leído en 2026-12.
- Tarifa: [pliego de Empresa Eléctrica Municipal de Til Til (EEMTT)](https://electricatiltil.cl/wp-content/uploads/Suministro-2026-Diciembre.pdf), vigente desde el 2026-12-01, leído en 2026-12.
- Tarifa: [pliego de SAESA](https://web.gruposaesa.cl/web/saesa/pago-y-boleta/tarifas-vigentes), vigente desde el 2026-11-01, leído en 2026-12.
- Tarifa: [pliego de Edelaysen](https://web.gruposaesa.cl/web/saesa/pago-y-boleta/tarifas-vigentes), vigente desde el 2026-11-01, leído en 2026-12.
- Tarifa: [pliego de Edelmag](https://www.edelmag.cl/wp-content/uploads/2026/12/EDELMAG-Tarifas-Suministro-diciembre-2026-PNP.8T.pdf), vigente desde el 2026-12-01, leído en 2026-12.

## Supuestos

- Dato del Explorador Solar, sin el margen de cálculo que SolarPro aplica en sus cotizaciones. 7 comunas tienen el promedio anual estimado con comunas cercanas (sol_estimado).
- Rendimiento del sistema de 0.8 para la generación teórica: supuesto, no medición.

## Cómo citar

> SolarPro Chile (2026). Datos abiertos de energía solar por comuna de Chile, versión 2026-12-21. https://www.solarprochile.com/datos-abiertos. Licencia CC BY 4.0. Fuentes: pliegos tarifarios de las distribuidoras y Explorador Solar (Ministerio de Energía y Universidad de Chile).

## Licencia

Datos: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Puedes copiarlos, adaptarlos y usarlos, también con fines comerciales, nombrando a SolarPro Chile (solarprochile.com).

El código de este repositorio: MIT. El resumen de las dos licencias está en `LICENSE` y `LICENSE-DATA`, en la raíz.

## Ejemplo

Desde la raíz del repositorio, solo con la biblioteca estándar de Python:

```python
import csv
with open("data/comunas.csv", encoding="utf-8", newline="") as f:
    filas = list(csv.DictReader(f))
con_tarifa = [x for x in filas if x["tarifa_disponible"] == "true"]
min(con_tarifa, key=lambda x: float(x["tarifa_bt1_clp_kwh"]))["comuna"]
```

El mismo ejemplo, listo para correr: `python3 examples/read_data.py`.
