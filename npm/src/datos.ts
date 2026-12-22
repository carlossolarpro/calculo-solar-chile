// ARCHIVO GENERADO por scripts/paquetes/generar-datos.mjs desde el sitio de SolarPro Chile (www.solarprochile.com).
// No editar a mano: se regenera cuando cambia un pliego tarifario, un dato del Explorador Solar o un supuesto.
// Datos: CC BY 4.0, atribución «SolarPro Chile (solarprochile.com)». Versión 2026-12-21.

/** Una comuna de Chile. Un valor null significa «sin dato»: nunca se rellena ni se aproxima. */
export interface FilaComuna {
  /** Nombre de la comuna. */
  comuna: string
  /** Región. */
  region: string
  /** Macrozona que usa SolarPro según la región: norte, norte_chico, central, sur_centro, sur o austral. */
  zona: 'norte' | 'norte_chico' | 'central' | 'sur_centro' | 'sur' | 'austral'
  /** true si hay tarifa BT1 leída en el pliego de la distribuidora para esta comuna. */
  tarifa_disponible: boolean
  /** Distribuidora cuyo pliego se leyó. Una comuna puede tener más de una; se usa la que atiende el centro urbano. */
  distribuidora: string | null
  /** Identificador corto del pliego (enel, cge, chilquinta, litoral, edecsa, saesa, edelaysen, edelmag, eemtt). */
  pliego_id: string | null
  /** Primer día de vigencia del pliego (AAAA-MM-DD). */
  pliego_vigente_desde: string | null
  /** Tarifa BT1a residencial, red aérea, consumo sobre 240 kWh al mes: energía + compras de potencia + potencia base de distribución + transmisión, en valor final, como en la boleta. Sin cargo fijo, servicio público ni recargo sobre 350 kWh. Unidad: CLP/kWh. */
  tarifa_bt1_clp_kwh: number | null
  /** Cargo fijo mensual BT1a, en valor final, como en la boleta. Vacío si no está confirmado para la comuna. Unidad: CLP/mes. */
  cargo_fijo_clp_mes: number | null
  /** Precio de la energía inyectada en baja tensión (Net Billing), en valor neto. Vacío si no está confirmado para la comuna. Unidad: CLP/kWh. */
  inyeccion_clp_kwh: number | null
  /** false si el cargo fijo y la inyección del pliego no se pudieron atribuir con certeza a esta comuna (se dejan vacíos). */
  cargo_fijo_e_inyeccion_confirmados: boolean | null
  /** true si la tarifa es la de una comuna vecina de la misma distribuidora, sin fila propia en el pliego. */
  tarifa_aproximada: boolean | null
  /** Pliego tarifario oficial (PDF) o página donde la distribuidora lo publica. */
  tarifa_fuente_url: string | null
  /** Mes en que se leyó el pliego (AAAA-MM). */
  tarifa_consultada: string | null
  /** true si hay horas de sol pico para esta comuna. */
  sol_disponible: boolean
  /** true si el promedio anual no se consultó en la coordenada de la comuna: se estimó con comunas cercanas que sí se consultaron. Esas filas no traen sol_consultado. */
  sol_estimado: boolean | null
  /** Cómo se estimó el promedio anual, cuando sol_estimado es true. */
  sol_estimacion: string | null
  /** true si el mes más bajo y el más alto se estimaron con la forma del año de Santiago. */
  rango_mensual_estimado: boolean | null
  /** Horas de sol pico: irradiación global en plano inclinado a la latitud, promedio anual 2004-2016 (Explorador Solar), con dos decimales. Sin el margen de cálculo de SolarPro. Si sol_estimado es true, es una estimación. Unidad: kWh/m²/día. */
  hsp_anual: number | null
  /** Horas de sol pico del mes más bajo. Donde están los 12 meses, el menor de ellos. Unidad: kWh/m²/día. */
  hsp_mes_min: number | null
  /** Mes más bajo. */
  mes_min: string | null
  /** Horas de sol pico del mes más alto. Donde están los 12 meses, el mayor de ellos. Unidad: kWh/m²/día. */
  hsp_mes_max: number | null
  /** Mes más alto. */
  mes_max: string | null
  /** Horas de sol pico de enero, donde se consultaron los 12 meses. Unidad: kWh/m²/día. */
  hsp_ene: number | null
  /** Horas de sol pico de febrero, donde se consultaron los 12 meses. Unidad: kWh/m²/día. */
  hsp_feb: number | null
  /** Horas de sol pico de marzo, donde se consultaron los 12 meses. Unidad: kWh/m²/día. */
  hsp_mar: number | null
  /** Horas de sol pico de abril, donde se consultaron los 12 meses. Unidad: kWh/m²/día. */
  hsp_abr: number | null
  /** Horas de sol pico de mayo, donde se consultaron los 12 meses. Unidad: kWh/m²/día. */
  hsp_may: number | null
  /** Horas de sol pico de junio, donde se consultaron los 12 meses. Unidad: kWh/m²/día. */
  hsp_jun: number | null
  /** Horas de sol pico de julio, donde se consultaron los 12 meses. Unidad: kWh/m²/día. */
  hsp_jul: number | null
  /** Horas de sol pico de agosto, donde se consultaron los 12 meses. Unidad: kWh/m²/día. */
  hsp_ago: number | null
  /** Horas de sol pico de septiembre, donde se consultaron los 12 meses. Unidad: kWh/m²/día. */
  hsp_sep: number | null
  /** Horas de sol pico de octubre, donde se consultaron los 12 meses. Unidad: kWh/m²/día. */
  hsp_oct: number | null
  /** Horas de sol pico de noviembre, donde se consultaron los 12 meses. Unidad: kWh/m²/día. */
  hsp_nov: number | null
  /** Horas de sol pico de diciembre, donde se consultaron los 12 meses. Unidad: kWh/m²/día. */
  hsp_dic: number | null
  /** Rendimiento del sistema supuesto para la generación teórica (performance ratio). Supuesto, no medición. */
  supuesto_pr: number | null
  /** hsp_anual × 365 × supuesto_pr, redondeado. Sin sombras, con inclinación y orientación óptimas. Unidad: kWh/kWp/año. */
  generacion_teorica_kwh_kwp_ano: number | null
  /** Explorador Solar del Ministerio de Energía. En las filas con sol_estimado, la fuente de las comunas cercanas con que se estimó. */
  sol_fuente_url: string | null
  /** Mes en que se consultó el Explorador Solar en la coordenada de la comuna (AAAA-MM). Vacío si el sol es estimado. */
  sol_consultado: string | null
  /** Página de la comuna en solarprochile.com, donde existe. */
  pagina_solarpro: string | null
}

/** Una columna del conjunto de datos y lo que significa. */
export interface Columna {
  nombre: keyof FilaComuna
  tipo: 'texto' | 'número' | 'booleano' | 'fecha' | 'url'
  unidad?: string
  descripcion: string
}

export type NombreConstante = 'pr' | 'autoconsumo' | 'factor_inyeccion' | 'factor_ahorro' | 'ahorro_mensual_por_kw_clp' | 'kwp_minimo' | 'margen_sol'

/** Un supuesto de cálculo, con su fuente. */
export interface Constante {
  valor: number
  unidad?: string
  descripcion: string
  fuente: string
  /** Desde cuándo rige el valor (AAAA-MM-DD), si está documentado. */
  desde?: string
}

export interface FuenteTarifa {
  id: string
  distribuidora: string
  vigente_desde: string
  url: string
  consultado: string
}

export interface DatosPaquete {
  nombre: string
  descripcion: string
  version: string
  url: string
  creador: { nombre: string; url: string }
  licencia: { nombre: string; url: string; spdx: string }
  atribucion: string
  como_citar: string
  orden: string
  supuestos: Record<string, string>
  fuentes: { tarifas: FuenteTarifa[]; sol: { nombre: string; url: string; consultado: string; periodo: string } }
  cobertura: Record<string, number>
  constantes: Record<NombreConstante, Constante>
  /** Nombres de uso común (clave de búsqueda, sin tildes ni espacios) → nombre oficial de la comuna. */
  alias: Record<string, string>
  columnas: Columna[]
  /** Una fila por comuna, con las celdas en el orden de columnas. */
  filas: (string | number | boolean | null)[][]
}

export const DATOS: DatosPaquete = {
  "nombre": "Datos abiertos de energía solar por comuna de Chile",
  "descripcion": "Las 346 comunas de Chile, una fila cada una: tarifa eléctrica BT1 en 111, precio de inyección en 103 y horas de sol pico en 99 (7 estimadas); el resto, sin dato.",
  "version": "2026-12-21",
  "url": "https://www.solarprochile.com/datos-abiertos",
  "creador": {
    "nombre": "SolarPro Chile",
    "url": "https://www.solarprochile.com"
  },
  "licencia": {
    "nombre": "CC BY 4.0",
    "url": "https://creativecommons.org/licenses/by/4.0/deed.es",
    "spdx": "CC-BY-4.0"
  },
  "atribucion": "SolarPro Chile (solarprochile.com)",
  "como_citar": "SolarPro Chile (2026). Datos abiertos de energía solar por comuna de Chile, versión 2026-12-21. https://www.solarprochile.com/datos-abiertos. Licencia CC BY 4.0. Fuentes: pliegos tarifarios de las distribuidoras y Explorador Solar (Ministerio de Energía y Universidad de Chile).",
  "orden": "Regiones de norte a sur y, dentro de cada región, por provincia.",
  "supuestos": {
    "supuesto_pr": "Rendimiento del sistema de 0.8 para la generación teórica: supuesto, no medición.",
    "hsp": "Dato del Explorador Solar, sin el margen de cálculo que SolarPro aplica en sus cotizaciones. 7 comunas tienen el promedio anual estimado con comunas cercanas (sol_estimado)."
  },
  "fuentes": {
    "tarifas": [
      {
        "id": "cge",
        "distribuidora": "CGE",
        "vigente_desde": "2026-12-01",
        "url": "https://www.cge.cl/wp-content/uploads/2026/12/Tarifas-de-Suministro-Electrico-vigentes-a-partir-del-1-de-diciembre-2026.pdf",
        "consultado": "2026-12"
      },
      {
        "id": "chilquinta",
        "distribuidora": "Chilquinta Distribución",
        "vigente_desde": "2026-12-01",
        "url": "https://a.storyblok.com/f/82872/x/e1528826cb/suministro_chilquinta_202612.pdf",
        "consultado": "2026-12"
      },
      {
        "id": "edecsa",
        "distribuidora": "Empresa Eléctrica de Casablanca (EDECSA, filial Chilquinta)",
        "vigente_desde": "2026-12-01",
        "url": "https://a.storyblok.com/f/271216/x/ad50af2fc8/suministro_edecsa_202612.pdf",
        "consultado": "2026-12"
      },
      {
        "id": "litoral",
        "distribuidora": "Compañía Eléctrica del Litoral (76,48% Chilquinta)",
        "vigente_desde": "2026-12-01",
        "url": "https://a.storyblok.com/f/188585/x/d9c1500008/suministro_litoral_202612.pdf",
        "consultado": "2026-12"
      },
      {
        "id": "enel",
        "distribuidora": "Enel Distribución Chile",
        "vigente_desde": "2026-12-01",
        "url": "https://www.enel.cl/content/dam/enel-cl/es/personas/informacion-de-utilidad/tarifas-y-reglamentos/tarifas/tarifas-reguladas/2026/Enel%20Distribuci%C3%B3n%20Chile%20SA._Tarifas%20Suministro%20El%C3%A9ctrico%208T_%20VAD%205T%20Diciembre%20de%202026.pdf",
        "consultado": "2026-12"
      },
      {
        "id": "eemtt",
        "distribuidora": "Empresa Eléctrica Municipal de Til Til (EEMTT)",
        "vigente_desde": "2026-12-01",
        "url": "https://electricatiltil.cl/wp-content/uploads/Suministro-2026-Diciembre.pdf",
        "consultado": "2026-12"
      },
      {
        "id": "saesa",
        "distribuidora": "SAESA",
        "vigente_desde": "2026-11-01",
        "url": "https://web.gruposaesa.cl/web/saesa/pago-y-boleta/tarifas-vigentes",
        "consultado": "2026-12"
      },
      {
        "id": "edelaysen",
        "distribuidora": "Edelaysen",
        "vigente_desde": "2026-11-01",
        "url": "https://web.gruposaesa.cl/web/saesa/pago-y-boleta/tarifas-vigentes",
        "consultado": "2026-12"
      },
      {
        "id": "edelmag",
        "distribuidora": "Edelmag",
        "vigente_desde": "2026-12-01",
        "url": "https://www.edelmag.cl/wp-content/uploads/2026/12/EDELMAG-Tarifas-Suministro-diciembre-2026-PNP.8T.pdf",
        "consultado": "2026-12"
      }
    ],
    "sol": {
      "nombre": "Explorador Solar, Ministerio de Energía y Universidad de Chile (climatología 2004-2016)",
      "url": "https://solar.minenergia.cl/",
      "consultado": "2026-09 y 2026-12",
      "periodo": "2004-2016"
    }
  },
  "cobertura": {
    "comunas": 346,
    "con_tarifa": 111,
    "con_cargo_fijo_e_inyeccion": 103,
    "con_sol": 99,
    "con_sol_estimado": 7,
    "con_hsp_mensual": 47
  },
  "constantes": {
    "pr": {
      "valor": 0.8,
      "descripcion": "Rendimiento del sistema (performance ratio) para pasar de horas de sol a kWh. Supuesto, no medición.",
      "fuente": "SolarPro Chile (www.solarprochile.com)"
    },
    "autoconsumo": {
      "valor": 0.3,
      "descripcion": "Parte de la generación que se usa en el momento; el resto se inyecta a la red.",
      "fuente": "SolarPro Chile (www.solarprochile.com)",
      "desde": "2026-10-28"
    },
    "factor_inyeccion": {
      "valor": 0.5,
      "descripcion": "Valor de cada kWh inyectado, como fracción de la tarifa.",
      "fuente": "SolarPro Chile (www.solarprochile.com)"
    },
    "factor_ahorro": {
      "valor": 0.65,
      "descripcion": "Lo que ahorra cada kWh generado, como fracción de la tarifa: autoconsumo + (1 − autoconsumo) × factor_inyeccion.",
      "fuente": "SolarPro Chile (www.solarprochile.com)",
      "desde": "2026-10-28"
    },
    "ahorro_mensual_por_kw_clp": {
      "valor": 20000,
      "unidad": "CLP/kW/mes",
      "descripcion": "Ahorro de referencia al mes por kW instalado, de casas con paneles en Santiago. Sirve para dimensionar con la cuenta de luz: kW ≈ cuenta ÷ este valor.",
      "fuente": "SolarPro Chile (www.solarprochile.com)"
    },
    "kwp_minimo": {
      "valor": 3,
      "unidad": "kWp",
      "descripcion": "Tamaño mínimo de un sistema en potenciaPorCuenta (se puede cambiar).",
      "fuente": "SolarPro Chile (www.solarprochile.com)"
    },
    "margen_sol": {
      "valor": 0.92,
      "descripcion": "Margen de seguridad que SolarPro aplica al sol del Explorador Solar en sus cotizaciones (hspConMargen). Los datos de las comunas van sin él.",
      "fuente": "SolarPro Chile (www.solarprochile.com)",
      "desde": "2026-10-29"
    }
  },
  "alias": {
    "aisen": "Aysén",
    "calera": "La Calera",
    "coihaique": "Coyhaique",
    "laserenaycoquimbo": "La Serena",
    "llayllay": "Llaillay",
    "marchihue": "Marchigüe",
    "natales": "Puerto Natales",
    "paihuano": "Paiguano",
    "puertoaisen": "Aysén",
    "puertoaysen": "Aysén",
    "puertowilliams": "Cabo de Hornos",
    "sanfranciscodemostazal": "Mostazal",
    "santiagocentro": "Santiago",
    "trehuaco": "Treguaco",
    "villaohiggins": "O'Higgins (Aysén)"
  },
  "columnas": [
    {
      "nombre": "comuna",
      "tipo": "texto",
      "descripcion": "Nombre de la comuna."
    },
    {
      "nombre": "region",
      "tipo": "texto",
      "descripcion": "Región."
    },
    {
      "nombre": "zona",
      "tipo": "texto",
      "descripcion": "Macrozona que usa SolarPro según la región: norte, norte_chico, central, sur_centro, sur o austral."
    },
    {
      "nombre": "tarifa_disponible",
      "tipo": "booleano",
      "descripcion": "true si hay tarifa BT1 leída en el pliego de la distribuidora para esta comuna."
    },
    {
      "nombre": "distribuidora",
      "tipo": "texto",
      "descripcion": "Distribuidora cuyo pliego se leyó. Una comuna puede tener más de una; se usa la que atiende el centro urbano."
    },
    {
      "nombre": "pliego_id",
      "tipo": "texto",
      "descripcion": "Identificador corto del pliego (enel, cge, chilquinta, litoral, edecsa, saesa, edelaysen, edelmag, eemtt)."
    },
    {
      "nombre": "pliego_vigente_desde",
      "tipo": "fecha",
      "descripcion": "Primer día de vigencia del pliego (AAAA-MM-DD)."
    },
    {
      "nombre": "tarifa_bt1_clp_kwh",
      "tipo": "número",
      "unidad": "CLP/kWh",
      "descripcion": "Tarifa BT1a residencial, red aérea, consumo sobre 240 kWh al mes: energía + compras de potencia + potencia base de distribución + transmisión, en valor final, como en la boleta. Sin cargo fijo, servicio público ni recargo sobre 350 kWh."
    },
    {
      "nombre": "cargo_fijo_clp_mes",
      "tipo": "número",
      "unidad": "CLP/mes",
      "descripcion": "Cargo fijo mensual BT1a, en valor final, como en la boleta. Vacío si no está confirmado para la comuna."
    },
    {
      "nombre": "inyeccion_clp_kwh",
      "tipo": "número",
      "unidad": "CLP/kWh",
      "descripcion": "Precio de la energía inyectada en baja tensión (Net Billing), en valor neto. Vacío si no está confirmado para la comuna."
    },
    {
      "nombre": "cargo_fijo_e_inyeccion_confirmados",
      "tipo": "booleano",
      "descripcion": "false si el cargo fijo y la inyección del pliego no se pudieron atribuir con certeza a esta comuna (se dejan vacíos)."
    },
    {
      "nombre": "tarifa_aproximada",
      "tipo": "booleano",
      "descripcion": "true si la tarifa es la de una comuna vecina de la misma distribuidora, sin fila propia en el pliego."
    },
    {
      "nombre": "tarifa_fuente_url",
      "tipo": "url",
      "descripcion": "Pliego tarifario oficial (PDF) o página donde la distribuidora lo publica."
    },
    {
      "nombre": "tarifa_consultada",
      "tipo": "fecha",
      "descripcion": "Mes en que se leyó el pliego (AAAA-MM)."
    },
    {
      "nombre": "sol_disponible",
      "tipo": "booleano",
      "descripcion": "true si hay horas de sol pico para esta comuna."
    },
    {
      "nombre": "sol_estimado",
      "tipo": "booleano",
      "descripcion": "true si el promedio anual no se consultó en la coordenada de la comuna: se estimó con comunas cercanas que sí se consultaron. Esas filas no traen sol_consultado."
    },
    {
      "nombre": "sol_estimacion",
      "tipo": "texto",
      "descripcion": "Cómo se estimó el promedio anual, cuando sol_estimado es true."
    },
    {
      "nombre": "rango_mensual_estimado",
      "tipo": "booleano",
      "descripcion": "true si el mes más bajo y el más alto se estimaron con la forma del año de Santiago."
    },
    {
      "nombre": "hsp_anual",
      "tipo": "número",
      "unidad": "kWh/m²/día",
      "descripcion": "Horas de sol pico: irradiación global en plano inclinado a la latitud, promedio anual 2004-2016 (Explorador Solar), con dos decimales. Sin el margen de cálculo de SolarPro. Si sol_estimado es true, es una estimación."
    },
    {
      "nombre": "hsp_mes_min",
      "tipo": "número",
      "unidad": "kWh/m²/día",
      "descripcion": "Horas de sol pico del mes más bajo. Donde están los 12 meses, el menor de ellos."
    },
    {
      "nombre": "mes_min",
      "tipo": "texto",
      "descripcion": "Mes más bajo."
    },
    {
      "nombre": "hsp_mes_max",
      "tipo": "número",
      "unidad": "kWh/m²/día",
      "descripcion": "Horas de sol pico del mes más alto. Donde están los 12 meses, el mayor de ellos."
    },
    {
      "nombre": "mes_max",
      "tipo": "texto",
      "descripcion": "Mes más alto."
    },
    {
      "nombre": "hsp_ene",
      "tipo": "número",
      "unidad": "kWh/m²/día",
      "descripcion": "Horas de sol pico de enero, donde se consultaron los 12 meses."
    },
    {
      "nombre": "hsp_feb",
      "tipo": "número",
      "unidad": "kWh/m²/día",
      "descripcion": "Horas de sol pico de febrero, donde se consultaron los 12 meses."
    },
    {
      "nombre": "hsp_mar",
      "tipo": "número",
      "unidad": "kWh/m²/día",
      "descripcion": "Horas de sol pico de marzo, donde se consultaron los 12 meses."
    },
    {
      "nombre": "hsp_abr",
      "tipo": "número",
      "unidad": "kWh/m²/día",
      "descripcion": "Horas de sol pico de abril, donde se consultaron los 12 meses."
    },
    {
      "nombre": "hsp_may",
      "tipo": "número",
      "unidad": "kWh/m²/día",
      "descripcion": "Horas de sol pico de mayo, donde se consultaron los 12 meses."
    },
    {
      "nombre": "hsp_jun",
      "tipo": "número",
      "unidad": "kWh/m²/día",
      "descripcion": "Horas de sol pico de junio, donde se consultaron los 12 meses."
    },
    {
      "nombre": "hsp_jul",
      "tipo": "número",
      "unidad": "kWh/m²/día",
      "descripcion": "Horas de sol pico de julio, donde se consultaron los 12 meses."
    },
    {
      "nombre": "hsp_ago",
      "tipo": "número",
      "unidad": "kWh/m²/día",
      "descripcion": "Horas de sol pico de agosto, donde se consultaron los 12 meses."
    },
    {
      "nombre": "hsp_sep",
      "tipo": "número",
      "unidad": "kWh/m²/día",
      "descripcion": "Horas de sol pico de septiembre, donde se consultaron los 12 meses."
    },
    {
      "nombre": "hsp_oct",
      "tipo": "número",
      "unidad": "kWh/m²/día",
      "descripcion": "Horas de sol pico de octubre, donde se consultaron los 12 meses."
    },
    {
      "nombre": "hsp_nov",
      "tipo": "número",
      "unidad": "kWh/m²/día",
      "descripcion": "Horas de sol pico de noviembre, donde se consultaron los 12 meses."
    },
    {
      "nombre": "hsp_dic",
      "tipo": "número",
      "unidad": "kWh/m²/día",
      "descripcion": "Horas de sol pico de diciembre, donde se consultaron los 12 meses."
    },
    {
      "nombre": "supuesto_pr",
      "tipo": "número",
      "descripcion": "Rendimiento del sistema supuesto para la generación teórica (performance ratio). Supuesto, no medición."
    },
    {
      "nombre": "generacion_teorica_kwh_kwp_ano",
      "tipo": "número",
      "unidad": "kWh/kWp/año",
      "descripcion": "hsp_anual × 365 × supuesto_pr, redondeado. Sin sombras, con inclinación y orientación óptimas."
    },
    {
      "nombre": "sol_fuente_url",
      "tipo": "url",
      "descripcion": "Explorador Solar del Ministerio de Energía. En las filas con sol_estimado, la fuente de las comunas cercanas con que se estimó."
    },
    {
      "nombre": "sol_consultado",
      "tipo": "fecha",
      "descripcion": "Mes en que se consultó el Explorador Solar en la coordenada de la comuna (AAAA-MM). Vacío si el sol es estimado."
    },
    {
      "nombre": "pagina_solarpro",
      "tipo": "url",
      "descripcion": "Página de la comuna en solarprochile.com, donde existe."
    }
  ],
  "filas": [
    ["Arica","Arica y Parinacota","norte",true,"CGE","cge","2026-12-01",276.244,1080.41,115.538,true,false,"https://www.cge.cl/wp-content/uploads/2026/12/Tarifas-de-Suministro-Electrico-vigentes-a-partir-del-1-de-diciembre-2026.pdf","2026-12",false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Camarones","Arica y Parinacota","norte",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Putre","Arica y Parinacota","norte",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["General Lagos","Arica y Parinacota","norte",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Iquique","Tarapacá","norte",true,"CGE","cge","2026-12-01",267.038,1080.41,108.428,true,false,"https://www.cge.cl/wp-content/uploads/2026/12/Tarifas-de-Suministro-Electrico-vigentes-a-partir-del-1-de-diciembre-2026.pdf","2026-12",false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Alto Hospicio","Tarapacá","norte",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Pozo Almonte","Tarapacá","norte",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Camiña","Tarapacá","norte",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Colchane","Tarapacá","norte",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Huara","Tarapacá","norte",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Pica","Tarapacá","norte",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Antofagasta","Antofagasta","norte",true,"CGE","cge","2026-12-01",270.636,1080.41,112.654,true,false,"https://www.cge.cl/wp-content/uploads/2026/12/Tarifas-de-Suministro-Electrico-vigentes-a-partir-del-1-de-diciembre-2026.pdf","2026-12",true,false,null,false,6.13,4.19,"julio",7.67,"febrero",7.55,7.67,7.21,5.94,5.01,4.28,4.19,4.81,5.62,6.52,7.16,7.57,0.8,1790,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/antofagasta"],
    ["Mejillones","Antofagasta","norte",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Sierra Gorda","Antofagasta","norte",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Taltal","Antofagasta","norte",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Calama","Antofagasta","norte",true,"CGE","cge","2026-12-01",270.636,1080.41,112.654,true,false,"https://www.cge.cl/wp-content/uploads/2026/12/Tarifas-de-Suministro-Electrico-vigentes-a-partir-del-1-de-diciembre-2026.pdf","2026-12",false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Ollagüe","Antofagasta","norte",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["San Pedro de Atacama","Antofagasta","norte",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Tocopilla","Antofagasta","norte",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["María Elena","Antofagasta","norte",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Copiapó","Atacama","norte",true,"CGE","cge","2026-12-01",266.961,1080.41,111.97,true,false,"https://www.cge.cl/wp-content/uploads/2026/12/Tarifas-de-Suministro-Electrico-vigentes-a-partir-del-1-de-diciembre-2026.pdf","2026-12",true,false,null,false,7.02,5.47,"junio",7.88,"febrero",7.82,7.88,7.61,6.64,5.66,5.47,5.79,6.52,7.41,7.75,7.83,7.81,0.8,2050,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/copiapo"],
    ["Caldera","Atacama","norte",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Tierra Amarilla","Atacama","norte",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Chañaral","Atacama","norte",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Diego de Almagro","Atacama","norte",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Vallenar","Atacama","norte",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Alto del Carmen","Atacama","norte",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Freirina","Atacama","norte",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Huasco","Atacama","norte",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["La Serena","Coquimbo","norte_chico",true,"CGE","cge","2026-12-01",275.177,1080.41,115.8,true,false,"https://www.cge.cl/wp-content/uploads/2026/12/Tarifas-de-Suministro-Electrico-vigentes-a-partir-del-1-de-diciembre-2026.pdf","2026-12",true,false,null,false,5.35,3.86,"mayo",6.81,"febrero",6.71,6.81,5.74,4.57,3.86,3.91,4.11,4.52,5.16,5.97,6.16,6.66,0.8,1562,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/la-serena"],
    ["Coquimbo","Coquimbo","norte_chico",true,"CGE","cge","2026-12-01",275.177,1080.41,115.8,true,false,"https://www.cge.cl/wp-content/uploads/2026/12/Tarifas-de-Suministro-Electrico-vigentes-a-partir-del-1-de-diciembre-2026.pdf","2026-12",false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Andacollo","Coquimbo","norte_chico",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["La Higuera","Coquimbo","norte_chico",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Paiguano","Coquimbo","norte_chico",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Vicuña","Coquimbo","norte_chico",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Illapel","Coquimbo","norte_chico",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Canela","Coquimbo","norte_chico",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Los Vilos","Coquimbo","norte_chico",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Salamanca","Coquimbo","norte_chico",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Ovalle","Coquimbo","norte_chico",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Combarbalá","Coquimbo","norte_chico",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Monte Patria","Coquimbo","norte_chico",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Punitaqui","Coquimbo","norte_chico",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Río Hurtado","Coquimbo","norte_chico",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Valparaíso","Valparaíso","central",true,"Chilquinta Distribución","chilquinta","2026-12-01",293.204,1263.16,120.493,true,false,"https://a.storyblok.com/f/82872/x/e1528826cb/suministro_chilquinta_202612.pdf","2026-12",true,false,null,false,5.17,2.78,"julio",7.01,"diciembre",6.95,6.65,6.01,4.67,3,2.83,2.78,3.75,5.3,6.29,6.77,7.01,0.8,1510,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/valparaiso"],
    ["Casablanca","Valparaíso","central",true,"Empresa Eléctrica de Casablanca (EDECSA, filial Chilquinta)","edecsa","2026-12-01",275.274,1252.36,81.049,true,false,"https://a.storyblok.com/f/271216/x/ad50af2fc8/suministro_edecsa_202612.pdf","2026-12",true,false,null,false,5.83,3.64,"junio",7.59,"enero",7.59,7.46,7.02,5.62,3.94,3.64,3.79,4.41,5.41,6.38,7.1,7.57,0.8,1702,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/casablanca"],
    ["Concón","Valparaíso","central",true,"Chilquinta Distribución","chilquinta","2026-12-01",283.636,1263.16,112.453,true,false,"https://a.storyblok.com/f/82872/x/e1528826cb/suministro_chilquinta_202612.pdf","2026-12",true,true,"con el dato de Viña del Mar, la comuna consultada más cercana",false,5.4,3.08,"junio",6.95,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1577,"https://solar.minenergia.cl/",null,"https://www.solarprochile.com/solar-en/concon"],
    ["Juan Fernández","Valparaíso","central",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Puchuncaví","Valparaíso","central",true,"Chilquinta Distribución","chilquinta","2026-12-01",200.177,1263.16,42.319,true,false,"https://a.storyblok.com/f/82872/x/e1528826cb/suministro_chilquinta_202612.pdf","2026-12",true,false,null,false,5.37,3.5,"junio",6.93,"enero",6.93,6.71,6.15,5.12,3.63,3.5,3.77,4.34,4.98,5.95,6.49,6.84,0.8,1568,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/puchuncavi"],
    ["Quintero","Valparaíso","central",true,"Chilquinta Distribución","chilquinta","2026-12-01",221.016,1263.16,59.831,true,false,"https://a.storyblok.com/f/82872/x/e1528826cb/suministro_chilquinta_202612.pdf","2026-12",true,false,null,false,5.07,3.21,"mayo",6.83,"enero",6.83,6.55,5.36,4.36,3.21,3.21,3.35,3.94,4.79,5.89,6.53,6.83,0.8,1480,"https://solar.minenergia.cl/","2026-12","https://www.solarprochile.com/solar-en/quintero"],
    ["Viña del Mar","Valparaíso","central",true,"Chilquinta Distribución","chilquinta","2026-12-01",293.204,1263.16,120.493,true,false,"https://a.storyblok.com/f/82872/x/e1528826cb/suministro_chilquinta_202612.pdf","2026-12",true,false,null,false,5.42,3.51,"junio",7.01,"diciembre",6.97,6.71,5.97,4.96,3.63,3.51,3.68,4.33,5.29,6.22,6.73,7.01,0.8,1583,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/vina-del-mar"],
    ["Isla de Pascua","Valparaíso","central",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Los Andes","Valparaíso","central",true,"Chilquinta Distribución","chilquinta","2026-12-01",283.636,1263.16,112.453,true,false,"https://a.storyblok.com/f/82872/x/e1528826cb/suministro_chilquinta_202612.pdf","2026-12",true,false,null,false,6.27,3.91,"julio",8.11,"febrero",8.07,8.11,7.61,6.22,4.5,3.93,3.91,4.54,5.85,6.78,7.67,8.05,0.8,1831,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/los-andes"],
    ["Calle Larga","Valparaíso","central",true,"Chilquinta Distribución","chilquinta","2026-12-01",293.204,1263.16,120.493,true,false,"https://a.storyblok.com/f/82872/x/e1528826cb/suministro_chilquinta_202612.pdf","2026-12",true,false,null,false,6.29,3.94,"julio",8.13,"febrero",8.06,8.13,7.62,6.18,4.52,3.95,3.94,4.62,5.87,6.8,7.69,8.06,0.8,1837,"https://solar.minenergia.cl/","2026-12","https://www.solarprochile.com/solar-en/calle-larga"],
    ["Rinconada","Valparaíso","central",true,"Chilquinta Distribución","chilquinta","2026-12-01",283.636,1263.16,112.453,true,false,"https://a.storyblok.com/f/82872/x/e1528826cb/suministro_chilquinta_202612.pdf","2026-12",true,false,null,false,6.28,3.98,"julio",8.13,"febrero",8.07,8.13,7.6,6.16,4.54,3.99,3.98,4.61,5.74,6.83,7.7,8.05,0.8,1834,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/rinconada"],
    ["San Esteban","Valparaíso","central",true,"Chilquinta Distribución","chilquinta","2026-12-01",283.636,1263.16,112.453,true,false,"https://a.storyblok.com/f/82872/x/e1528826cb/suministro_chilquinta_202612.pdf","2026-12",true,false,null,false,6.24,3.84,"julio",8.1,"febrero",8.05,8.1,7.61,6.19,4.53,3.97,3.84,4.48,5.68,6.71,7.66,8.05,0.8,1822,"https://solar.minenergia.cl/","2026-12","https://www.solarprochile.com/solar-en/san-esteban"],
    ["La Ligua","Valparaíso","central",true,"CGE","cge","2026-12-01",265.98,1080.41,108.071,true,false,"https://www.cge.cl/wp-content/uploads/2026/12/Tarifas-de-Suministro-Electrico-vigentes-a-partir-del-1-de-diciembre-2026.pdf","2026-12",true,false,null,false,5.57,3.71,"junio",7.23,"enero",7.23,6.97,6.67,5.48,4.05,3.71,3.83,4.35,4.92,5.92,6.64,7.1,0.8,1626,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/la-ligua"],
    ["Cabildo","Valparaíso","central",true,"CGE","cge","2026-12-01",265.98,1080.41,108.071,true,false,"https://www.cge.cl/wp-content/uploads/2026/12/Tarifas-de-Suministro-Electrico-vigentes-a-partir-del-1-de-diciembre-2026.pdf","2026-12",true,false,null,false,6.04,3.8,"junio",7.82,"enero",7.82,7.69,7.32,5.9,4.41,3.8,4.05,4.61,5.45,6.47,7.29,7.69,0.8,1764,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/cabildo"],
    ["Papudo","Valparaíso","central",true,"CGE","cge","2026-12-01",275.177,1080.41,115.8,true,false,"https://www.cge.cl/wp-content/uploads/2026/12/Tarifas-de-Suministro-Electrico-vigentes-a-partir-del-1-de-diciembre-2026.pdf","2026-12",true,false,null,false,5.1,3.26,"junio",6.67,"enero",6.67,6.54,5.66,4.75,3.33,3.26,3.44,4.09,4.78,5.76,6.26,6.66,0.8,1489,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/papudo"],
    ["Petorca","Valparaíso","central",true,"CGE","cge","2026-12-01",265.98,1080.41,108.071,true,false,"https://www.cge.cl/wp-content/uploads/2026/12/Tarifas-de-Suministro-Electrico-vigentes-a-partir-del-1-de-diciembre-2026.pdf","2026-12",true,false,null,false,6.37,3.81,"junio",8.12,"febrero",8.07,8.12,7.6,6.3,4.45,3.81,3.95,4.97,6.15,7.07,7.85,8.08,0.8,1860,"https://solar.minenergia.cl/","2026-12","https://www.solarprochile.com/solar-en/petorca"],
    ["Zapallar","Valparaíso","central",true,"CGE","cge","2026-12-01",275.177,1080.41,115.8,true,false,"https://www.cge.cl/wp-content/uploads/2026/12/Tarifas-de-Suministro-Electrico-vigentes-a-partir-del-1-de-diciembre-2026.pdf","2026-12",true,false,null,false,5,3.26,"junio",6.45,"diciembre",6.4,6.28,5.44,4.63,3.41,3.26,3.5,4.15,4.81,5.65,6.05,6.45,0.8,1460,"https://solar.minenergia.cl/","2026-12","https://www.solarprochile.com/solar-en/zapallar"],
    ["Quillota","Valparaíso","central",true,"Chilquinta Distribución","chilquinta","2026-12-01",256.527,1263.16,89.672,true,false,"https://a.storyblok.com/f/82872/x/e1528826cb/suministro_chilquinta_202612.pdf","2026-12",true,false,null,false,5.79,3.82,"junio",7.53,"enero",7.53,7.29,6.82,5.61,4.2,3.82,3.91,4.47,5.26,6.23,6.93,7.35,0.8,1691,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/quillota"],
    ["La Calera","Valparaíso","central",true,"Chilquinta Distribución","chilquinta","2026-12-01",293.204,1263.16,120.493,true,false,"https://a.storyblok.com/f/82872/x/e1528826cb/suministro_chilquinta_202612.pdf","2026-12",true,false,null,false,5.91,3.96,"julio",7.68,"enero",7.68,7.48,7.05,5.79,4.36,3.97,3.96,4.54,5.32,6.3,7.06,7.48,0.8,1726,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/la-calera"],
    ["Hijuelas","Valparaíso","central",true,"Chilquinta Distribución","chilquinta","2026-12-01",293.204,1263.16,120.493,true,false,"https://a.storyblok.com/f/82872/x/e1528826cb/suministro_chilquinta_202612.pdf","2026-12",true,false,null,false,5.9,3.97,"julio",7.66,"enero",7.66,7.48,7.07,5.79,4.34,3.98,3.97,4.47,5.32,6.22,7.01,7.47,0.8,1723,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/hijuelas"],
    ["La Cruz","Valparaíso","central",true,"Chilquinta Distribución","chilquinta","2026-12-01",293.204,1263.16,120.493,true,false,"https://a.storyblok.com/f/82872/x/e1528826cb/suministro_chilquinta_202612.pdf","2026-12",true,false,null,false,5.6,3.34,"junio",7.63,"enero",7.63,7.38,6.84,5.28,3.66,3.34,3.4,3.95,5.15,6.21,6.97,7.43,0.8,1635,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/la-cruz"],
    ["Nogales","Valparaíso","central",true,"Chilquinta Distribución","chilquinta","2026-12-01",293.204,1263.16,120.493,true,false,"https://a.storyblok.com/f/82872/x/e1528826cb/suministro_chilquinta_202612.pdf","2026-12",true,false,null,false,5.9,3.93,"julio",7.72,"enero",7.72,7.55,7,5.68,4.33,3.96,3.93,4.47,5.28,6.31,7.04,7.48,0.8,1723,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/nogales"],
    ["San Antonio","Valparaíso","central",true,"Chilquinta Distribución","chilquinta","2026-12-01",283.636,1263.16,112.453,true,false,"https://a.storyblok.com/f/82872/x/e1528826cb/suministro_chilquinta_202612.pdf","2026-12",true,true,"con el dato de Valparaíso, del mismo litoral central",false,5.2,3.66,"mayo",6.83,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1518,"https://solar.minenergia.cl/",null,"https://www.solarprochile.com/solar-en/san-antonio"],
    ["Algarrobo","Valparaíso","central",true,"Compañía Eléctrica del Litoral (76,48% Chilquinta)","litoral","2026-12-01",270.647,2346.18,85.283,true,false,"https://a.storyblok.com/f/188585/x/d9c1500008/suministro_litoral_202612.pdf","2026-12",true,false,null,false,5.23,3.24,"mayo",6.86,"enero",6.86,6.66,5.81,4.62,3.24,3.31,3.41,4.01,5.23,6.2,6.57,6.85,0.8,1527,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/algarrobo"],
    ["Cartagena","Valparaíso","central",true,"Compañía Eléctrica del Litoral (76,48% Chilquinta)","litoral","2026-12-01",270.647,2346.18,85.283,true,false,"https://a.storyblok.com/f/188585/x/d9c1500008/suministro_litoral_202612.pdf","2026-12",true,false,null,false,5.43,3.68,"mayo",6.89,"enero",6.89,6.7,6.05,5.12,3.68,3.69,3.78,4.38,5.37,6.12,6.58,6.8,0.8,1586,"https://solar.minenergia.cl/","2026-12","https://www.solarprochile.com/solar-en/cartagena"],
    ["El Quisco","Valparaíso","central",true,"Compañía Eléctrica del Litoral (76,48% Chilquinta)","litoral","2026-12-01",270.647,2346.18,85.283,true,false,"https://a.storyblok.com/f/188585/x/d9c1500008/suministro_litoral_202612.pdf","2026-12",true,false,null,false,5.34,3.47,"mayo",6.79,"enero",6.79,6.6,5.85,5.01,3.47,3.52,3.7,4.38,5.38,6.14,6.48,6.76,0.8,1559,"https://solar.minenergia.cl/","2026-12","https://www.solarprochile.com/solar-en/el-quisco"],
    ["El Tabo","Valparaíso","central",true,"Compañía Eléctrica del Litoral (76,48% Chilquinta)","litoral","2026-12-01",270.647,2346.18,85.283,true,false,"https://a.storyblok.com/f/188585/x/d9c1500008/suministro_litoral_202612.pdf","2026-12",true,false,null,false,5.36,3.51,"mayo",6.78,"enero",6.78,6.58,5.88,5,3.51,3.6,3.77,4.38,5.36,6.12,6.53,6.77,0.8,1565,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/el-tabo"],
    ["Santo Domingo","Valparaíso","central",true,"Chilquinta Distribución","chilquinta","2026-12-01",293.204,1263.16,120.493,true,false,"https://a.storyblok.com/f/82872/x/e1528826cb/suministro_chilquinta_202612.pdf","2026-12",true,false,null,false,5.42,3.65,"junio",6.87,"enero",6.87,6.64,5.91,5.08,3.7,3.65,3.76,4.41,5.43,6.2,6.6,6.78,0.8,1583,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/santo-domingo"],
    ["San Felipe","Valparaíso","central",true,"Chilquinta Distribución","chilquinta","2026-12-01",293.204,1263.16,120.493,true,false,"https://a.storyblok.com/f/82872/x/e1528826cb/suministro_chilquinta_202612.pdf","2026-12",true,false,null,false,6.36,4.06,"julio",8.12,"febrero",8.06,8.12,7.61,6.22,4.67,4.09,4.06,4.73,6.03,6.94,7.74,8.04,0.8,1857,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/san-felipe"],
    ["Catemu","Valparaíso","central",true,"Chilquinta Distribución","chilquinta","2026-12-01",283.636,1263.16,112.453,true,false,"https://a.storyblok.com/f/82872/x/e1528826cb/suministro_chilquinta_202612.pdf","2026-12",true,false,null,false,6.31,3.94,"junio",7.99,"enero",7.99,7.99,7.46,6.19,4.67,3.94,4.13,4.82,5.95,6.93,7.7,7.97,0.8,1843,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/catemu"],
    ["Llaillay","Valparaíso","central",true,"Chilquinta Distribución","chilquinta","2026-12-01",277.519,1263.16,107.313,true,false,"https://a.storyblok.com/f/82872/x/e1528826cb/suministro_chilquinta_202612.pdf","2026-12",true,false,null,false,6.29,4.1,"junio",7.98,"enero",7.98,7.98,7.42,6.16,4.57,4.1,4.1,4.77,5.94,6.89,7.67,7.95,0.8,1837,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/llay-llay"],
    ["Panquehue","Valparaíso","central",true,"Chilquinta Distribución","chilquinta","2026-12-01",283.636,1263.16,112.453,true,false,"https://a.storyblok.com/f/82872/x/e1528826cb/suministro_chilquinta_202612.pdf","2026-12",true,false,null,false,6.34,3.95,"junio",8.03,"enero",8.03,8.02,7.55,6.26,4.63,3.95,4.12,4.91,5.95,6.89,7.75,8.02,0.8,1851,"https://solar.minenergia.cl/","2026-12","https://www.solarprochile.com/solar-en/panquehue"],
    ["Putaendo","Valparaíso","central",true,"Chilquinta Distribución","chilquinta","2026-12-01",293.204,1263.16,120.493,true,false,"https://a.storyblok.com/f/82872/x/e1528826cb/suministro_chilquinta_202612.pdf","2026-12",true,false,null,false,6.4,4.08,"junio",8.14,"febrero",8.09,8.14,7.66,6.14,4.7,4.08,4.11,4.88,6.07,7.01,7.82,8.09,0.8,1869,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/putaendo"],
    ["Santa María","Valparaíso","central",true,"Chilquinta Distribución","chilquinta","2026-12-01",293.204,1263.16,120.493,true,false,"https://a.storyblok.com/f/82872/x/e1528826cb/suministro_chilquinta_202612.pdf","2026-12",true,false,null,false,6.32,4.03,"julio",8.09,"febrero",8.07,8.09,7.61,6.27,4.6,4.07,4.03,4.65,5.82,6.85,7.69,8.04,0.8,1845,"https://solar.minenergia.cl/","2026-12","https://www.solarprochile.com/solar-en/santa-maria"],
    ["Quilpué","Valparaíso","central",true,"Chilquinta Distribución","chilquinta","2026-12-01",293.204,1263.16,120.493,true,false,"https://a.storyblok.com/f/82872/x/e1528826cb/suministro_chilquinta_202612.pdf","2026-12",true,false,null,false,5.68,3.71,"junio",7.28,"enero",7.28,7.06,6.69,5.44,3.88,3.71,3.8,4.41,5.39,6.31,6.91,7.26,0.8,1659,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/quilpue"],
    ["Limache","Valparaíso","central",true,"Chilquinta Distribución","chilquinta","2026-12-01",293.204,1263.16,120.493,true,false,"https://a.storyblok.com/f/82872/x/e1528826cb/suministro_chilquinta_202612.pdf","2026-12",true,false,null,false,5.74,3.71,"junio",7.48,"enero",7.48,7.26,6.79,5.55,4.05,3.71,3.86,4.41,5.23,6.24,6.9,7.34,0.8,1676,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/limache"],
    ["Olmué","Valparaíso","central",true,"Chilquinta Distribución","chilquinta","2026-12-01",293.204,1263.16,120.493,true,false,"https://a.storyblok.com/f/82872/x/e1528826cb/suministro_chilquinta_202612.pdf","2026-12",true,false,null,false,5.76,3.78,"junio",7.55,"enero",7.55,7.33,6.9,5.66,4.05,3.78,3.84,4.35,5.2,6.17,6.91,7.4,0.8,1682,"https://solar.minenergia.cl/","2026-12","https://www.solarprochile.com/solar-en/olmue"],
    ["Villa Alemana","Valparaíso","central",true,"Chilquinta Distribución","chilquinta","2026-12-01",293.204,1263.16,120.493,true,false,"https://a.storyblok.com/f/82872/x/e1528826cb/suministro_chilquinta_202612.pdf","2026-12",true,false,null,false,5.66,3.62,"junio",7.35,"enero",7.35,7.13,6.7,5.4,3.84,3.62,3.78,4.37,5.28,6.26,6.92,7.28,0.8,1653,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/villa-alemana"],
    ["Santiago","Metropolitana","central",true,"Enel Distribución Chile","enel","2026-12-01",243.327,738.1,110.4588,true,false,"https://www.enel.cl/content/dam/enel-cl/es/personas/informacion-de-utilidad/tarifas-y-reglamentos/tarifas/tarifas-reguladas/2026/Enel%20Distribuci%C3%B3n%20Chile%20SA._Tarifas%20Suministro%20El%C3%A9ctrico%208T_%20VAD%205T%20Diciembre%20de%202026.pdf","2026-12",true,false,null,false,5.74,3.45,"junio",7.68,"enero",7.68,7.6,7.02,5.61,4.01,3.45,3.49,4.01,5.2,6.1,7.15,7.58,0.8,1676,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/santiago"],
    ["Cerrillos","Metropolitana","central",true,"Enel Distribución Chile","enel","2026-12-01",243.327,738.1,110.4588,true,false,"https://www.enel.cl/content/dam/enel-cl/es/personas/informacion-de-utilidad/tarifas-y-reglamentos/tarifas/tarifas-reguladas/2026/Enel%20Distribuci%C3%B3n%20Chile%20SA._Tarifas%20Suministro%20El%C3%A9ctrico%208T_%20VAD%205T%20Diciembre%20de%202026.pdf","2026-12",true,false,null,false,5.76,3.46,"junio",7.69,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1682,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/cerrillos"],
    ["Cerro Navia","Metropolitana","central",true,"Enel Distribución Chile","enel","2026-12-01",243.327,738.1,110.4588,true,false,"https://www.enel.cl/content/dam/enel-cl/es/personas/informacion-de-utilidad/tarifas-y-reglamentos/tarifas/tarifas-reguladas/2026/Enel%20Distribuci%C3%B3n%20Chile%20SA._Tarifas%20Suministro%20El%C3%A9ctrico%208T_%20VAD%205T%20Diciembre%20de%202026.pdf","2026-12",true,false,null,false,5.79,3.52,"junio",7.69,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1691,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/cerro-navia"],
    ["Conchalí","Metropolitana","central",true,"Enel Distribución Chile","enel","2026-12-01",243.327,738.1,110.4588,true,false,"https://www.enel.cl/content/dam/enel-cl/es/personas/informacion-de-utilidad/tarifas-y-reglamentos/tarifas/tarifas-reguladas/2026/Enel%20Distribuci%C3%B3n%20Chile%20SA._Tarifas%20Suministro%20El%C3%A9ctrico%208T_%20VAD%205T%20Diciembre%20de%202026.pdf","2026-12",true,false,null,false,5.77,3.5,"junio",7.69,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1685,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/conchali"],
    ["El Bosque","Metropolitana","central",true,"CGE","cge","2026-12-01",248.512,1080.41,103.533,true,false,"https://www.cge.cl/wp-content/uploads/2026/12/Tarifas-de-Suministro-Electrico-vigentes-a-partir-del-1-de-diciembre-2026.pdf","2026-12",true,false,null,false,5.74,3.53,"junio",7.64,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1676,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/el-bosque"],
    ["Estación Central","Metropolitana","central",true,"Enel Distribución Chile","enel","2026-12-01",243.327,738.1,110.4588,true,false,"https://www.enel.cl/content/dam/enel-cl/es/personas/informacion-de-utilidad/tarifas-y-reglamentos/tarifas/tarifas-reguladas/2026/Enel%20Distribuci%C3%B3n%20Chile%20SA._Tarifas%20Suministro%20El%C3%A9ctrico%208T_%20VAD%205T%20Diciembre%20de%202026.pdf","2026-12",true,false,null,false,5.74,3.43,"junio",7.68,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1676,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/estacion-central"],
    ["Huechuraba","Metropolitana","central",true,"Enel Distribución Chile","enel","2026-12-01",243.327,738.1,110.4588,true,false,"https://www.enel.cl/content/dam/enel-cl/es/personas/informacion-de-utilidad/tarifas-y-reglamentos/tarifas/tarifas-reguladas/2026/Enel%20Distribuci%C3%B3n%20Chile%20SA._Tarifas%20Suministro%20El%C3%A9ctrico%208T_%20VAD%205T%20Diciembre%20de%202026.pdf","2026-12",true,false,null,false,5.67,3.31,"julio",7.67,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1656,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/huechuraba"],
    ["Independencia","Metropolitana","central",true,"Enel Distribución Chile","enel","2026-12-01",243.327,738.1,110.4588,true,false,"https://www.enel.cl/content/dam/enel-cl/es/personas/informacion-de-utilidad/tarifas-y-reglamentos/tarifas/tarifas-reguladas/2026/Enel%20Distribuci%C3%B3n%20Chile%20SA._Tarifas%20Suministro%20El%C3%A9ctrico%208T_%20VAD%205T%20Diciembre%20de%202026.pdf","2026-12",true,false,null,false,5.72,3.41,"julio",7.68,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1670,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/independencia"],
    ["La Cisterna","Metropolitana","central",true,"Enel Distribución Chile","enel","2026-12-01",243.327,738.1,110.4588,true,false,"https://www.enel.cl/content/dam/enel-cl/es/personas/informacion-de-utilidad/tarifas-y-reglamentos/tarifas/tarifas-reguladas/2026/Enel%20Distribuci%C3%B3n%20Chile%20SA._Tarifas%20Suministro%20El%C3%A9ctrico%208T_%20VAD%205T%20Diciembre%20de%202026.pdf","2026-12",true,false,null,false,5.75,3.51,"julio",7.63,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1679,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/la-cisterna"],
    ["La Florida","Metropolitana","central",true,"Enel Distribución Chile","enel","2026-12-01",243.327,738.1,110.4588,true,false,"https://www.enel.cl/content/dam/enel-cl/es/personas/informacion-de-utilidad/tarifas-y-reglamentos/tarifas/tarifas-reguladas/2026/Enel%20Distribuci%C3%B3n%20Chile%20SA._Tarifas%20Suministro%20El%C3%A9ctrico%208T_%20VAD%205T%20Diciembre%20de%202026.pdf","2026-12",true,false,null,false,5.71,3.49,"julio",7.62,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1667,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/la-florida"],
    ["La Granja","Metropolitana","central",true,"Enel Distribución Chile","enel","2026-12-01",243.327,738.1,110.4588,true,false,"https://www.enel.cl/content/dam/enel-cl/es/personas/informacion-de-utilidad/tarifas-y-reglamentos/tarifas/tarifas-reguladas/2026/Enel%20Distribuci%C3%B3n%20Chile%20SA._Tarifas%20Suministro%20El%C3%A9ctrico%208T_%20VAD%205T%20Diciembre%20de%202026.pdf","2026-12",true,false,null,false,5.73,3.51,"junio",7.64,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1673,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/la-granja"],
    ["La Pintana","Metropolitana","central",true,"CGE","cge","2026-12-01",248.512,1080.41,103.533,true,false,"https://www.cge.cl/wp-content/uploads/2026/12/Tarifas-de-Suministro-Electrico-vigentes-a-partir-del-1-de-diciembre-2026.pdf","2026-12",true,false,null,false,5.75,3.51,"julio",7.69,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1679,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/la-pintana"],
    ["La Reina","Metropolitana","central",true,"Enel Distribución Chile","enel","2026-12-01",243.327,738.1,110.4588,true,false,"https://www.enel.cl/content/dam/enel-cl/es/personas/informacion-de-utilidad/tarifas-y-reglamentos/tarifas/tarifas-reguladas/2026/Enel%20Distribuci%C3%B3n%20Chile%20SA._Tarifas%20Suministro%20El%C3%A9ctrico%208T_%20VAD%205T%20Diciembre%20de%202026.pdf","2026-12",true,true,"por interpolación geográfica y de altitud con Santiago y Providencia",false,5.8,3.51,"julio",7.72,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1694,"https://solar.minenergia.cl/",null,"https://www.solarprochile.com/solar-en/la-reina"],
    ["Las Condes","Metropolitana","central",true,"Enel Distribución Chile","enel","2026-12-01",243.327,738.1,110.4588,true,false,"https://www.enel.cl/content/dam/enel-cl/es/personas/informacion-de-utilidad/tarifas-y-reglamentos/tarifas/tarifas-reguladas/2026/Enel%20Distribuci%C3%B3n%20Chile%20SA._Tarifas%20Suministro%20El%C3%A9ctrico%208T_%20VAD%205T%20Diciembre%20de%202026.pdf","2026-12",true,true,"por interpolación geográfica y de altitud con Santiago y Providencia",false,5.8,3.35,"julio",7.68,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1694,"https://solar.minenergia.cl/",null,"https://www.solarprochile.com/solar-en/las-condes"],
    ["Lo Barnechea","Metropolitana","central",true,"Enel Distribución Chile","enel","2026-12-01",243.327,738.1,110.4588,true,false,"https://www.enel.cl/content/dam/enel-cl/es/personas/informacion-de-utilidad/tarifas-y-reglamentos/tarifas/tarifas-reguladas/2026/Enel%20Distribuci%C3%B3n%20Chile%20SA._Tarifas%20Suministro%20El%C3%A9ctrico%208T_%20VAD%205T%20Diciembre%20de%202026.pdf","2026-12",true,true,"por interpolación geográfica y de altitud para el núcleo urbano, no para el sector cordillerano",false,5.8,3.63,"julio",7.82,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1694,"https://solar.minenergia.cl/",null,"https://www.solarprochile.com/solar-en/lo-barnechea"],
    ["Lo Espejo","Metropolitana","central",true,"Enel Distribución Chile","enel","2026-12-01",243.327,738.1,110.4588,true,false,"https://www.enel.cl/content/dam/enel-cl/es/personas/informacion-de-utilidad/tarifas-y-reglamentos/tarifas/tarifas-reguladas/2026/Enel%20Distribuci%C3%B3n%20Chile%20SA._Tarifas%20Suministro%20El%C3%A9ctrico%208T_%20VAD%205T%20Diciembre%20de%202026.pdf","2026-12",true,false,null,false,5.76,3.55,"junio",7.63,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1682,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/lo-espejo"],
    ["Lo Prado","Metropolitana","central",true,"Enel Distribución Chile","enel","2026-12-01",243.327,738.1,110.4588,true,false,"https://www.enel.cl/content/dam/enel-cl/es/personas/informacion-de-utilidad/tarifas-y-reglamentos/tarifas/tarifas-reguladas/2026/Enel%20Distribuci%C3%B3n%20Chile%20SA._Tarifas%20Suministro%20El%C3%A9ctrico%208T_%20VAD%205T%20Diciembre%20de%202026.pdf","2026-12",true,false,null,false,5.77,3.48,"junio",7.68,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1685,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/lo-prado"],
    ["Macul","Metropolitana","central",true,"Enel Distribución Chile","enel","2026-12-01",243.327,738.1,110.4588,true,false,"https://www.enel.cl/content/dam/enel-cl/es/personas/informacion-de-utilidad/tarifas-y-reglamentos/tarifas/tarifas-reguladas/2026/Enel%20Distribuci%C3%B3n%20Chile%20SA._Tarifas%20Suministro%20El%C3%A9ctrico%208T_%20VAD%205T%20Diciembre%20de%202026.pdf","2026-12",true,false,null,false,5.68,3.29,"julio",7.68,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1659,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/macul"],
    ["Maipú","Metropolitana","central",true,"Enel Distribución Chile","enel","2026-12-01",243.327,738.1,110.4588,true,false,"https://www.enel.cl/content/dam/enel-cl/es/personas/informacion-de-utilidad/tarifas-y-reglamentos/tarifas/tarifas-reguladas/2026/Enel%20Distribuci%C3%B3n%20Chile%20SA._Tarifas%20Suministro%20El%C3%A9ctrico%208T_%20VAD%205T%20Diciembre%20de%202026.pdf","2026-12",true,false,null,false,5.79,3.52,"junio",7.68,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1691,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/maipu"],
    ["Ñuñoa","Metropolitana","central",true,"Enel Distribución Chile","enel","2026-12-01",243.327,738.1,110.4588,true,false,"https://www.enel.cl/content/dam/enel-cl/es/personas/informacion-de-utilidad/tarifas-y-reglamentos/tarifas/tarifas-reguladas/2026/Enel%20Distribuci%C3%B3n%20Chile%20SA._Tarifas%20Suministro%20El%C3%A9ctrico%208T_%20VAD%205T%20Diciembre%20de%202026.pdf","2026-12",true,true,"por interpolación con Santiago y Providencia, consultadas a pocos kilómetros",false,5.7,3.28,"julio",7.68,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1664,"https://solar.minenergia.cl/",null,"https://www.solarprochile.com/solar-en/nunoa"],
    ["Pedro Aguirre Cerda","Metropolitana","central",true,"Enel Distribución Chile","enel","2026-12-01",243.327,738.1,110.4588,true,false,"https://www.enel.cl/content/dam/enel-cl/es/personas/informacion-de-utilidad/tarifas-y-reglamentos/tarifas/tarifas-reguladas/2026/Enel%20Distribuci%C3%B3n%20Chile%20SA._Tarifas%20Suministro%20El%C3%A9ctrico%208T_%20VAD%205T%20Diciembre%20de%202026.pdf","2026-12",true,false,null,false,5.76,3.5,"junio",7.68,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1682,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/pedro-aguirre-cerda"],
    ["Peñalolén","Metropolitana","central",true,"Enel Distribución Chile","enel","2026-12-01",243.327,738.1,110.4588,true,false,"https://www.enel.cl/content/dam/enel-cl/es/personas/informacion-de-utilidad/tarifas-y-reglamentos/tarifas/tarifas-reguladas/2026/Enel%20Distribuci%C3%B3n%20Chile%20SA._Tarifas%20Suministro%20El%C3%A9ctrico%208T_%20VAD%205T%20Diciembre%20de%202026.pdf","2026-12",true,false,null,false,5.69,3.38,"julio",7.7,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1661,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/penalolen"],
    ["Providencia","Metropolitana","central",true,"Enel Distribución Chile","enel","2026-12-01",243.327,738.1,110.4588,true,false,"https://www.enel.cl/content/dam/enel-cl/es/personas/informacion-de-utilidad/tarifas-y-reglamentos/tarifas/tarifas-reguladas/2026/Enel%20Distribuci%C3%B3n%20Chile%20SA._Tarifas%20Suministro%20El%C3%A9ctrico%208T_%20VAD%205T%20Diciembre%20de%202026.pdf","2026-12",true,false,null,false,5.73,3.45,"julio",7.69,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1673,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/providencia"],
    ["Pudahuel","Metropolitana","central",true,"Enel Distribución Chile","enel","2026-12-01",243.327,738.1,110.4588,true,false,"https://www.enel.cl/content/dam/enel-cl/es/personas/informacion-de-utilidad/tarifas-y-reglamentos/tarifas/tarifas-reguladas/2026/Enel%20Distribuci%C3%B3n%20Chile%20SA._Tarifas%20Suministro%20El%C3%A9ctrico%208T_%20VAD%205T%20Diciembre%20de%202026.pdf","2026-12",true,false,null,false,5.78,3.5,"junio",7.67,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1688,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/pudahuel"],
    ["Quilicura","Metropolitana","central",true,"Enel Distribución Chile","enel","2026-12-01",243.327,738.1,110.4588,true,false,"https://www.enel.cl/content/dam/enel-cl/es/personas/informacion-de-utilidad/tarifas-y-reglamentos/tarifas/tarifas-reguladas/2026/Enel%20Distribuci%C3%B3n%20Chile%20SA._Tarifas%20Suministro%20El%C3%A9ctrico%208T_%20VAD%205T%20Diciembre%20de%202026.pdf","2026-12",true,false,null,false,5.89,3.59,"junio",7.79,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1720,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/quilicura"],
    ["Quinta Normal","Metropolitana","central",true,"Enel Distribución Chile","enel","2026-12-01",243.327,738.1,110.4588,true,false,"https://www.enel.cl/content/dam/enel-cl/es/personas/informacion-de-utilidad/tarifas-y-reglamentos/tarifas/tarifas-reguladas/2026/Enel%20Distribuci%C3%B3n%20Chile%20SA._Tarifas%20Suministro%20El%C3%A9ctrico%208T_%20VAD%205T%20Diciembre%20de%202026.pdf","2026-12",true,false,null,false,5.76,3.49,"junio",7.69,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1682,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/quinta-normal"],
    ["Recoleta","Metropolitana","central",true,"Enel Distribución Chile","enel","2026-12-01",243.327,738.1,110.4588,true,false,"https://www.enel.cl/content/dam/enel-cl/es/personas/informacion-de-utilidad/tarifas-y-reglamentos/tarifas/tarifas-reguladas/2026/Enel%20Distribuci%C3%B3n%20Chile%20SA._Tarifas%20Suministro%20El%C3%A9ctrico%208T_%20VAD%205T%20Diciembre%20de%202026.pdf","2026-12",true,false,null,false,5.74,3.46,"junio",7.68,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1676,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/recoleta"],
    ["Renca","Metropolitana","central",true,"Enel Distribución Chile","enel","2026-12-01",234.555,738.1,103.0873,true,false,"https://www.enel.cl/content/dam/enel-cl/es/personas/informacion-de-utilidad/tarifas-y-reglamentos/tarifas/tarifas-reguladas/2026/Enel%20Distribuci%C3%B3n%20Chile%20SA._Tarifas%20Suministro%20El%C3%A9ctrico%208T_%20VAD%205T%20Diciembre%20de%202026.pdf","2026-12",true,false,null,false,5.77,3.35,"julio",7.71,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1685,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/renca"],
    ["San Joaquín","Metropolitana","central",true,"Enel Distribución Chile","enel","2026-12-01",243.327,738.1,110.4588,true,false,"https://www.enel.cl/content/dam/enel-cl/es/personas/informacion-de-utilidad/tarifas-y-reglamentos/tarifas/tarifas-reguladas/2026/Enel%20Distribuci%C3%B3n%20Chile%20SA._Tarifas%20Suministro%20El%C3%A9ctrico%208T_%20VAD%205T%20Diciembre%20de%202026.pdf","2026-12",true,false,null,false,5.7,3.44,"julio",7.62,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1664,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/san-joaquin"],
    ["San Miguel","Metropolitana","central",true,"Enel Distribución Chile","enel","2026-12-01",243.327,738.1,110.4588,true,false,"https://www.enel.cl/content/dam/enel-cl/es/personas/informacion-de-utilidad/tarifas-y-reglamentos/tarifas/tarifas-reguladas/2026/Enel%20Distribuci%C3%B3n%20Chile%20SA._Tarifas%20Suministro%20El%C3%A9ctrico%208T_%20VAD%205T%20Diciembre%20de%202026.pdf","2026-12",true,false,null,false,5.71,3.38,"julio",7.68,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1667,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/san-miguel"],
    ["San Ramón","Metropolitana","central",true,"Enel Distribución Chile","enel","2026-12-01",243.327,738.1,110.4588,true,false,"https://www.enel.cl/content/dam/enel-cl/es/personas/informacion-de-utilidad/tarifas-y-reglamentos/tarifas/tarifas-reguladas/2026/Enel%20Distribuci%C3%B3n%20Chile%20SA._Tarifas%20Suministro%20El%C3%A9ctrico%208T_%20VAD%205T%20Diciembre%20de%202026.pdf","2026-12",true,false,null,false,5.73,3.52,"julio",7.63,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1673,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/san-ramon"],
    ["Vitacura","Metropolitana","central",true,"Enel Distribución Chile","enel","2026-12-01",243.327,738.1,110.4588,true,false,"https://www.enel.cl/content/dam/enel-cl/es/personas/informacion-de-utilidad/tarifas-y-reglamentos/tarifas/tarifas-reguladas/2026/Enel%20Distribuci%C3%B3n%20Chile%20SA._Tarifas%20Suministro%20El%C3%A9ctrico%208T_%20VAD%205T%20Diciembre%20de%202026.pdf","2026-12",true,true,"por interpolación geográfica y de altitud con Santiago y Providencia",false,5.8,3.48,"julio",7.68,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1694,"https://solar.minenergia.cl/",null,"https://www.solarprochile.com/solar-en/vitacura"],
    ["Puente Alto","Metropolitana","central",true,"CGE","cge","2026-12-01",243.965,1080.41,103.533,true,false,"https://www.cge.cl/wp-content/uploads/2026/12/Tarifas-de-Suministro-Electrico-vigentes-a-partir-del-1-de-diciembre-2026.pdf","2026-12",true,false,null,false,5.85,3.59,"julio",7.79,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1708,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/puente-alto"],
    ["Pirque","Metropolitana","central",true,"CGE","cge","2026-12-01",240.288,1080.41,96.622,true,false,"https://www.cge.cl/wp-content/uploads/2026/12/Tarifas-de-Suministro-Electrico-vigentes-a-partir-del-1-de-diciembre-2026.pdf","2026-12",true,false,null,false,5.88,3.51,"junio",7.88,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1717,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/pirque"],
    ["San José de Maipo","Metropolitana","central",true,"CGE","cge","2026-12-01",224.511,1080.41,83.365,true,false,"https://www.cge.cl/wp-content/uploads/2026/12/Tarifas-de-Suministro-Electrico-vigentes-a-partir-del-1-de-diciembre-2026.pdf","2026-12",true,false,null,false,5.72,3.02,"julio",7.98,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1670,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/san-jose-de-maipo"],
    ["Colina","Metropolitana","central",true,"Enel Distribución Chile","enel","2026-12-01",263.881,738.1,110.4588,true,false,"https://www.enel.cl/content/dam/enel-cl/es/personas/informacion-de-utilidad/tarifas-y-reglamentos/tarifas/tarifas-reguladas/2026/Enel%20Distribuci%C3%B3n%20Chile%20SA._Tarifas%20Suministro%20El%C3%A9ctrico%208T_%20VAD%205T%20Diciembre%20de%202026.pdf","2026-12",true,false,null,false,6.15,3.83,"junio",8.06,"febrero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1796,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/colina"],
    ["Lampa","Metropolitana","central",true,"Enel Distribución Chile","enel","2026-12-01",243.327,738.1,110.4588,true,false,"https://www.enel.cl/content/dam/enel-cl/es/personas/informacion-de-utilidad/tarifas-y-reglamentos/tarifas/tarifas-reguladas/2026/Enel%20Distribuci%C3%B3n%20Chile%20SA._Tarifas%20Suministro%20El%C3%A9ctrico%208T_%20VAD%205T%20Diciembre%20de%202026.pdf","2026-12",true,false,null,false,6.18,3.9,"junio",8.05,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1805,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/lampa"],
    ["Tiltil","Metropolitana","central",true,"Empresa Eléctrica Municipal de Til Til (EEMTT)","eemtt","2026-12-01",258.289,5182.06,141.423,true,false,"https://electricatiltil.cl/wp-content/uploads/Suministro-2026-Diciembre.pdf","2026-12",true,false,null,false,6.28,3.88,"junio",8.08,"febrero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1834,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/til-til"],
    ["San Bernardo","Metropolitana","central",true,"CGE","cge","2026-12-01",248.512,1080.41,103.533,true,false,"https://www.cge.cl/wp-content/uploads/2026/12/Tarifas-de-Suministro-Electrico-vigentes-a-partir-del-1-de-diciembre-2026.pdf","2026-12",true,false,null,false,5.8,3.56,"julio",7.7,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1694,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/san-bernardo"],
    ["Buin","Metropolitana","central",true,"CGE","cge","2026-12-01",262.146,1080.41,105.74,true,false,"https://www.cge.cl/wp-content/uploads/2026/12/Tarifas-de-Suministro-Electrico-vigentes-a-partir-del-1-de-diciembre-2026.pdf","2026-12",true,false,null,false,6,3.74,"junio",7.94,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1752,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/buin"],
    ["Calera de Tango","Metropolitana","central",true,"CGE","cge","2026-12-01",248.512,1080.41,103.533,true,false,"https://www.cge.cl/wp-content/uploads/2026/12/Tarifas-de-Suministro-Electrico-vigentes-a-partir-del-1-de-diciembre-2026.pdf","2026-12",true,false,null,false,5.91,3.64,"junio",7.84,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1726,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/calera-de-tango"],
    ["Paine","Metropolitana","central",true,"CGE","cge","2026-12-01",262.146,1080.41,105.74,true,false,"https://www.cge.cl/wp-content/uploads/2026/12/Tarifas-de-Suministro-Electrico-vigentes-a-partir-del-1-de-diciembre-2026.pdf","2026-12",true,false,null,false,5.97,3.66,"junio",7.94,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1743,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/paine"],
    ["Melipilla","Metropolitana","central",true,"CGE","cge","2026-12-01",262.146,null,null,false,false,"https://www.cge.cl/wp-content/uploads/2026/12/Tarifas-de-Suministro-Electrico-vigentes-a-partir-del-1-de-diciembre-2026.pdf","2026-12",true,false,null,false,5.8,3.5,"junio",7.69,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1694,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/melipilla"],
    ["Alhué","Metropolitana","central",true,"CGE","cge","2026-12-01",253.747,null,null,false,false,"https://www.cge.cl/wp-content/uploads/2026/12/Tarifas-de-Suministro-Electrico-vigentes-a-partir-del-1-de-diciembre-2026.pdf","2026-12",true,false,null,false,5.9,3.55,"junio",7.92,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1723,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/alhue"],
    ["Curacaví","Metropolitana","central",true,"CGE","cge","2026-12-01",258.914,null,null,false,false,"https://www.cge.cl/wp-content/uploads/2026/12/Tarifas-de-Suministro-Electrico-vigentes-a-partir-del-1-de-diciembre-2026.pdf","2026-12",true,false,null,false,5.96,3.56,"junio",7.95,"enero",7.95,7.82,7.27,5.84,3.99,3.56,3.61,4.36,5.46,6.4,7.39,7.83,0.8,1740,"https://solar.minenergia.cl/","2026-12","https://www.solarprochile.com/solar-en/curacavi"],
    ["María Pinto","Metropolitana","central",true,"CGE","cge","2026-12-01",240.288,null,null,false,false,"https://www.cge.cl/wp-content/uploads/2026/12/Tarifas-de-Suministro-Electrico-vigentes-a-partir-del-1-de-diciembre-2026.pdf","2026-12",true,false,null,false,5.82,3.42,"junio",7.78,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1699,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/maria-pinto"],
    ["San Pedro","Metropolitana","central",true,"CGE","cge","2026-12-01",248.379,null,null,false,false,"https://www.cge.cl/wp-content/uploads/2026/12/Tarifas-de-Suministro-Electrico-vigentes-a-partir-del-1-de-diciembre-2026.pdf","2026-12",true,false,null,false,5.74,3.47,"junio",7.56,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1676,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/san-pedro-melipilla"],
    ["Talagante","Metropolitana","central",true,"CGE","cge","2026-12-01",248.512,1080.41,103.533,true,false,"https://www.cge.cl/wp-content/uploads/2026/12/Tarifas-de-Suministro-Electrico-vigentes-a-partir-del-1-de-diciembre-2026.pdf","2026-12",true,false,null,false,5.97,3.66,"junio",7.89,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1743,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/talagante"],
    ["El Monte","Metropolitana","central",true,"CGE","cge","2026-12-01",262.146,null,null,false,false,"https://www.cge.cl/wp-content/uploads/2026/12/Tarifas-de-Suministro-Electrico-vigentes-a-partir-del-1-de-diciembre-2026.pdf","2026-12",true,false,null,false,5.94,3.61,"junio",7.88,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1734,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/el-monte"],
    ["Isla de Maipo","Metropolitana","central",true,"CGE","cge","2026-12-01",262.146,null,null,false,false,"https://www.cge.cl/wp-content/uploads/2026/12/Tarifas-de-Suministro-Electrico-vigentes-a-partir-del-1-de-diciembre-2026.pdf","2026-12",true,false,null,false,5.98,3.62,"junio",7.92,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1746,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/isla-de-maipo"],
    ["Padre Hurtado","Metropolitana","central",true,"CGE","cge","2026-12-01",248.512,null,null,false,false,"https://www.cge.cl/wp-content/uploads/2026/12/Tarifas-de-Suministro-Electrico-vigentes-a-partir-del-1-de-diciembre-2026.pdf","2026-12",true,false,null,false,5.93,3.64,"junio",7.85,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1732,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/padre-hurtado"],
    ["Peñaflor","Metropolitana","central",true,"CGE","cge","2026-12-01",248.512,1080.41,103.533,true,false,"https://www.cge.cl/wp-content/uploads/2026/12/Tarifas-de-Suministro-Electrico-vigentes-a-partir-del-1-de-diciembre-2026.pdf","2026-12",true,false,null,false,5.97,3.67,"junio",7.89,"enero",null,null,null,null,null,null,null,null,null,null,null,null,0.8,1743,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/penaflor"],
    ["Rancagua","O'Higgins","central",true,"CGE","cge","2026-12-01",262.146,1080.41,105.74,true,false,"https://www.cge.cl/wp-content/uploads/2026/12/Tarifas-de-Suministro-Electrico-vigentes-a-partir-del-1-de-diciembre-2026.pdf","2026-12",true,false,null,false,5.83,3.37,"julio",7.97,"enero",7.97,7.83,7.28,5.68,4.02,3.41,3.37,3.93,5.32,6.1,7.32,7.71,0.8,1702,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/rancagua"],
    ["Codegua","O'Higgins","central",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Coinco","O'Higgins","central",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Coltauco","O'Higgins","central",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Doñihue","O'Higgins","central",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Graneros","O'Higgins","central",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Las Cabras","O'Higgins","central",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Machalí","O'Higgins","central",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Malloa","O'Higgins","central",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Mostazal","O'Higgins","central",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Olivar","O'Higgins","central",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Peumo","O'Higgins","central",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Pichidegua","O'Higgins","central",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Quinta de Tilcoco","O'Higgins","central",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Rengo","O'Higgins","central",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Requínoa","O'Higgins","central",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["San Vicente","O'Higgins","central",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Pichilemu","O'Higgins","central",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["La Estrella","O'Higgins","central",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Litueche","O'Higgins","central",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Marchigüe","O'Higgins","central",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Navidad","O'Higgins","central",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Paredones","O'Higgins","central",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["San Fernando","O'Higgins","central",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Chépica","O'Higgins","central",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Chimbarongo","O'Higgins","central",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Lolol","O'Higgins","central",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Nancagua","O'Higgins","central",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Palmilla","O'Higgins","central",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Peralillo","O'Higgins","central",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Placilla","O'Higgins","central",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Pumanque","O'Higgins","central",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Santa Cruz","O'Higgins","central",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Talca","Maule","sur_centro",true,"CGE","cge","2026-12-01",262.146,1080.41,105.74,true,false,"https://www.cge.cl/wp-content/uploads/2026/12/Tarifas-de-Suministro-Electrico-vigentes-a-partir-del-1-de-diciembre-2026.pdf","2026-12",false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Constitución","Maule","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Curepto","Maule","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Empedrado","Maule","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Maule","Maule","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Pelarco","Maule","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Pencahue","Maule","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Río Claro","Maule","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["San Clemente","Maule","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["San Rafael","Maule","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Cauquenes","Maule","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Chanco","Maule","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Pelluhue","Maule","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Curicó","Maule","sur_centro",true,"CGE","cge","2026-12-01",262.146,1080.41,105.74,true,false,"https://www.cge.cl/wp-content/uploads/2026/12/Tarifas-de-Suministro-Electrico-vigentes-a-partir-del-1-de-diciembre-2026.pdf","2026-12",false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Hualañé","Maule","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Licantén","Maule","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Molina","Maule","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Rauco","Maule","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Romeral","Maule","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Sagrada Familia","Maule","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Teno","Maule","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Vichuquén","Maule","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Linares","Maule","sur_centro",true,"CGE","cge","2026-12-01",272.55,1080.41,105.74,true,false,"https://www.cge.cl/wp-content/uploads/2026/12/Tarifas-de-Suministro-Electrico-vigentes-a-partir-del-1-de-diciembre-2026.pdf","2026-12",true,false,null,false,5.28,2.38,"junio",7.78,"enero",7.78,7.61,6.8,4.85,2.96,2.38,2.38,3.37,4.93,5.85,7.04,7.37,0.8,1542,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/linares"],
    ["Colbún","Maule","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Longaví","Maule","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Parral","Maule","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Retiro","Maule","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["San Javier","Maule","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Villa Alegre","Maule","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Yerbas Buenas","Maule","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Chillán","Ñuble","sur_centro",true,"CGE","cge","2026-12-01",277.617,1080.41,105.74,true,false,"https://www.cge.cl/wp-content/uploads/2026/12/Tarifas-de-Suministro-Electrico-vigentes-a-partir-del-1-de-diciembre-2026.pdf","2026-12",true,false,null,false,5.4,2.69,"junio",7.69,"enero",7.69,7.57,6.78,5.13,3.29,2.69,2.7,3.53,5.19,5.9,7,7.34,0.8,1577,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/chillan"],
    ["Bulnes","Ñuble","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Chillán Viejo","Ñuble","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["El Carmen","Ñuble","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Pemuco","Ñuble","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Pinto","Ñuble","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Quillón","Ñuble","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["San Ignacio","Ñuble","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Yungay","Ñuble","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Cobquecura","Ñuble","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Coelemu","Ñuble","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Ninhue","Ñuble","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Portezuelo","Ñuble","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Quirihue","Ñuble","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Ránquil","Ñuble","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Treguaco","Ñuble","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["San Carlos","Ñuble","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Coihueco","Ñuble","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Ñiquén","Ñuble","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["San Fabián","Ñuble","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["San Nicolás","Ñuble","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Concepción","Biobío","sur_centro",true,"CGE","cge","2026-12-01",262.146,1080.41,105.74,true,false,"https://www.cge.cl/wp-content/uploads/2026/12/Tarifas-de-Suministro-Electrico-vigentes-a-partir-del-1-de-diciembre-2026.pdf","2026-12",true,false,null,false,5.27,2.73,"julio",7.27,"enero",7.27,7.05,6.53,4.97,3.27,2.83,2.73,3.53,5.17,5.94,6.85,7.11,0.8,1539,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/concepcion"],
    ["Coronel","Biobío","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Chiguayante","Biobío","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Florida","Biobío","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Hualqui","Biobío","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Lota","Biobío","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Penco","Biobío","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["San Pedro de la Paz","Biobío","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Santa Juana","Biobío","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Talcahuano","Biobío","sur_centro",true,"CGE","cge","2026-12-01",262.146,1080.41,105.74,true,false,"https://www.cge.cl/wp-content/uploads/2026/12/Tarifas-de-Suministro-Electrico-vigentes-a-partir-del-1-de-diciembre-2026.pdf","2026-12",false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Tomé","Biobío","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Hualpén","Biobío","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Lebu","Biobío","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Arauco","Biobío","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Cañete","Biobío","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Contulmo","Biobío","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Curanilahue","Biobío","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Los Álamos","Biobío","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Tirúa","Biobío","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Los Ángeles","Biobío","sur_centro",true,"CGE","cge","2026-12-01",287.554,1080.41,98.682,true,false,"https://www.cge.cl/wp-content/uploads/2026/12/Tarifas-de-Suministro-Electrico-vigentes-a-partir-del-1-de-diciembre-2026.pdf","2026-12",false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Antuco","Biobío","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Cabrero","Biobío","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Laja","Biobío","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Mulchén","Biobío","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Nacimiento","Biobío","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Negrete","Biobío","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Quilaco","Biobío","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Quilleco","Biobío","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["San Rosendo","Biobío","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Santa Bárbara","Biobío","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Tucapel","Biobío","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Yumbel","Biobío","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Alto Biobío","Biobío","sur_centro",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Temuco","Araucanía","sur",true,"CGE","cge","2026-12-01",277.617,1080.41,105.74,true,false,"https://www.cge.cl/wp-content/uploads/2026/12/Tarifas-de-Suministro-Electrico-vigentes-a-partir-del-1-de-diciembre-2026.pdf","2026-12",true,false,null,false,4.62,2.2,"junio",7.03,"enero",7.03,6.68,5.65,4.01,2.92,2.2,2.32,3.02,4.37,4.89,5.82,6.49,0.8,1349,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/temuco"],
    ["Carahue","Araucanía","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Cunco","Araucanía","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Curarrehue","Araucanía","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Freire","Araucanía","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Galvarino","Araucanía","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Gorbea","Araucanía","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Lautaro","Araucanía","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Loncoche","Araucanía","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Melipeuco","Araucanía","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Nueva Imperial","Araucanía","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Padre Las Casas","Araucanía","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Perquenco","Araucanía","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Pitrufquén","Araucanía","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Pucón","Araucanía","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Saavedra","Araucanía","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Teodoro Schmidt","Araucanía","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Toltén","Araucanía","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Vilcún","Araucanía","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Villarrica","Araucanía","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Cholchol","Araucanía","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Angol","Araucanía","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Collipulli","Araucanía","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Curacautín","Araucanía","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Ercilla","Araucanía","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Lonquimay","Araucanía","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Los Sauces","Araucanía","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Lumaco","Araucanía","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Purén","Araucanía","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Renaico","Araucanía","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Traiguén","Araucanía","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Victoria","Araucanía","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Valdivia","Los Ríos","sur",true,"SAESA","saesa","2026-11-01",254.203,1246.485,86.161,true,false,"https://web.gruposaesa.cl/web/saesa/pago-y-boleta/tarifas-vigentes","2026-12",false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Corral","Los Ríos","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Lanco","Los Ríos","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Los Lagos","Los Ríos","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Máfil","Los Ríos","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Mariquina","Los Ríos","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Paillaco","Los Ríos","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Panguipulli","Los Ríos","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["La Unión","Los Ríos","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Futrono","Los Ríos","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Lago Ranco","Los Ríos","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Río Bueno","Los Ríos","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Puerto Montt","Los Lagos","sur",true,"SAESA","saesa","2026-11-01",255.377,1246.485,83.539,true,false,"https://web.gruposaesa.cl/web/saesa/pago-y-boleta/tarifas-vigentes","2026-12",true,false,null,false,3.85,1.87,"junio",6.09,"enero",6.09,5.48,4.4,2.98,2.23,1.87,1.96,2.61,3.73,4.17,4.99,5.66,0.8,1124,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/puerto-montt"],
    ["Calbuco","Los Lagos","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Cochamó","Los Lagos","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Fresia","Los Lagos","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Frutillar","Los Lagos","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Los Muermos","Los Lagos","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Llanquihue","Los Lagos","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Maullín","Los Lagos","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Puerto Varas","Los Lagos","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Castro","Los Lagos","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Ancud","Los Lagos","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Chonchi","Los Lagos","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Curaco de Vélez","Los Lagos","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Dalcahue","Los Lagos","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Puqueldón","Los Lagos","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Queilén","Los Lagos","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Quellón","Los Lagos","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Quemchi","Los Lagos","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Quinchao","Los Lagos","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Osorno","Los Lagos","sur",true,"SAESA","saesa","2026-11-01",265.121,1246.485,91.728,true,false,"https://web.gruposaesa.cl/web/saesa/pago-y-boleta/tarifas-vigentes","2026-12",false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Puerto Octay","Los Lagos","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Purranque","Los Lagos","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Puyehue","Los Lagos","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Río Negro","Los Lagos","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["San Juan de la Costa","Los Lagos","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["San Pablo","Los Lagos","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Chaitén","Los Lagos","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Futaleufú","Los Lagos","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Hualaihué","Los Lagos","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Palena","Los Lagos","sur",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Coyhaique","Aysén","austral",true,"Edelaysen","edelaysen","2026-11-01",286.915,1319.135,117.971,true,false,"https://web.gruposaesa.cl/web/saesa/pago-y-boleta/tarifas-vigentes","2026-12",true,false,null,false,4.7,3.3,"junio",6.1,"enero",6.1,5.77,4.87,4.17,3.56,3.3,3.35,3.68,4.53,5.3,5.67,6.07,0.8,1372,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/coyhaique"],
    ["Lago Verde","Aysén","austral",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Aysén","Aysén","austral",true,"Edelaysen","edelaysen","2026-11-01",286.915,1319.135,117.971,true,false,"https://web.gruposaesa.cl/web/saesa/pago-y-boleta/tarifas-vigentes","2026-12",true,false,null,false,3.92,2.91,"junio",5.14,"enero",5.14,4.91,3.92,3.34,3.25,2.91,3.04,2.96,3.87,4.1,4.47,5.1,0.8,1145,"https://solar.minenergia.cl/","2026-09","https://www.solarprochile.com/solar-en/aysen"],
    ["Cisnes","Aysén","austral",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Guaitecas","Aysén","austral",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Cochrane","Aysén","austral",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["O'Higgins (Aysén)","Aysén","austral",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Tortel","Aysén","austral",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Chile Chico","Aysén","austral",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Río Ibáñez","Aysén","austral",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Punta Arenas","Magallanes","austral",true,"Edelmag","edelmag","2026-12-01",255.42,2346.18,83.268,true,false,"https://www.edelmag.cl/wp-content/uploads/2026/12/EDELMAG-Tarifas-Suministro-diciembre-2026-PNP.8T.pdf","2026-12",false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Laguna Blanca","Magallanes","austral",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Río Verde","Magallanes","austral",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["San Gregorio","Magallanes","austral",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Cabo de Hornos","Magallanes","austral",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Antártica","Magallanes","austral",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Porvenir","Magallanes","austral",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Primavera","Magallanes","austral",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Timaukel","Magallanes","austral",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Puerto Natales","Magallanes","austral",true,"Edelmag","edelmag","2026-12-01",255.42,2346.18,83.268,true,false,"https://www.edelmag.cl/wp-content/uploads/2026/12/EDELMAG-Tarifas-Suministro-diciembre-2026-PNP.8T.pdf","2026-12",false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    ["Torres del Paine","Magallanes","austral",false,null,null,null,null,null,null,null,null,null,null,false,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null]
  ]
}
