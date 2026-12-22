"""Cálculo solar para Chile con los datos de las 346 comunas.

Horas de sol y tarifa eléctrica por comuna, generación de paneles solares y ahorro con Net Billing.
Mantenido por SolarPro Chile — https://www.solarprochile.com

Código: MIT. Datos (datos.json): CC BY 4.0, atribución «SolarPro Chile (solarprochile.com)».
Da los mismos resultados que el paquete de npm calculo-solar-chile.
"""

from __future__ import annotations

import json
import math
import unicodedata
from decimal import ROUND_HALF_UP, Decimal
from importlib import resources
from typing import Any, Dict, List, Optional, Sequence, Union

__version__ = "1.0.0"

__all__ = [
    "VERSION_DATOS", "ATRIBUCION", "COMO_CITAR", "LICENCIA_DATOS", "URL_DATOS", "FUENTES", "COBERTURA", "COLUMNAS",
    "SUPUESTOS", "PR", "AUTOCONSUMO", "FACTOR_INYECCION", "FACTOR_AHORRO", "AHORRO_MENSUAL_POR_KW", "KWP_MINIMO",
    "MARGEN_SOL", "MESES", "DIAS_MES", "clave_comuna", "comunas", "datos_comuna", "hsp_mensual", "generacion_anual",
    "generacion_mensual", "factor_ahorro", "ahorro_net_billing", "potencia_por_cuenta", "ahorro_mensual_por_kw",
    "hsp_con_margen", "escalar_hsp_mensual", "simular_comuna", "comuna_data", "annual_generation", "monthly_generation",
    "monthly_peak_sun_hours", "scale_monthly_peak_sun_hours", "net_billing_savings", "size_from_bill", "simulate_comuna",
]

Fila = Dict[str, Any]


def _cargar() -> Dict[str, Any]:
    return json.loads(resources.files(__package__).joinpath("datos.json").read_text(encoding="utf-8"))


_DATOS = _cargar()

#: Versión de los datos (AAAA-MM-DD).
VERSION_DATOS: str = _DATOS["version"]
#: La atribución que pide la licencia CC BY 4.0 de los datos.
ATRIBUCION: str = _DATOS["atribucion"]
#: Cómo citar los datos.
COMO_CITAR: str = _DATOS["como_citar"]
#: Licencia de los datos. El código es MIT.
LICENCIA_DATOS: Dict[str, str] = _DATOS["licencia"]
#: Página del conjunto de datos.
URL_DATOS: str = _DATOS["url"]
#: Pliegos tarifarios y Explorador Solar, con fechas.
FUENTES: Dict[str, Any] = _DATOS["fuentes"]
#: Cuántas comunas tienen cada dato.
COBERTURA: Dict[str, int] = _DATOS["cobertura"]
#: Diccionario de datos: qué significa cada campo de una comuna.
COLUMNAS: List[Dict[str, str]] = _DATOS["columnas"]
#: Supuestos de cálculo con su descripción y fuente.
SUPUESTOS: Dict[str, Dict[str, Any]] = _DATOS["constantes"]

#: Rendimiento del sistema (performance ratio) por defecto: 0,8.
PR: float = SUPUESTOS["pr"]["valor"]
#: Parte de la generación que se usa en el momento, por defecto: 0,3.
AUTOCONSUMO: float = SUPUESTOS["autoconsumo"]["valor"]
#: Valor del kWh inyectado como fracción de la tarifa, por defecto: 0,5.
FACTOR_INYECCION: float = SUPUESTOS["factor_inyeccion"]["valor"]
#: Ahorro por kWh generado como fracción de la tarifa con los supuestos por defecto: 0,65.
FACTOR_AHORRO: float = SUPUESTOS["factor_ahorro"]["valor"]
#: Ahorro de referencia al mes por kW instalado, en CLP: 20000.
AHORRO_MENSUAL_POR_KW: float = SUPUESTOS["ahorro_mensual_por_kw_clp"]["valor"]
#: Tamaño mínimo por defecto en potencia_por_cuenta, en kWp: 3.
KWP_MINIMO: float = SUPUESTOS["kwp_minimo"]["valor"]
#: Margen de seguridad sobre las horas de sol que usa SolarPro en sus cotizaciones: 0,92.
MARGEN_SOL: float = SUPUESTOS["margen_sol"]["valor"]

MESES = ("enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre",
         "noviembre", "diciembre")
DIAS_MES = (31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31)
_COLS_MES = ("hsp_ene", "hsp_feb", "hsp_mar", "hsp_abr", "hsp_may", "hsp_jun", "hsp_jul", "hsp_ago", "hsp_sep",
             "hsp_oct", "hsp_nov", "hsp_dic")

_NOMBRES = [c["nombre"] for c in COLUMNAS]
_FILAS: List[Fila] = [dict(zip(_NOMBRES, f)) for f in _DATOS["filas"]]


# ── Redondeo igual al de JavaScript ──

def _redondear(x: float) -> int:
    """Math.round de JavaScript: al entero más cercano, los empates hacia arriba (round() de Python redondea al par)."""
    piso = math.floor(x)
    return int(piso + 1 if x - piso >= 0.5 else piso)


def _numero(valor: Any, nombre: str, minimo: float = 0, maximo: float = math.inf) -> float:
    if isinstance(valor, bool) or not isinstance(valor, (int, float)) or not math.isfinite(valor) \
            or valor < minimo or valor > maximo:
        raise ValueError(f"calculo-solar-chile: {nombre} debe ser un número entre {minimo} y {maximo} (llegó {valor!r})")
    return float(valor)


# ── Comunas ──

def clave_comuna(texto: str) -> str:
    """Clave de búsqueda: sin tildes, sin mayúsculas, sin espacios ni signos («Viña del Mar» = «VIÑADELMAR»)."""
    s = unicodedata.normalize("NFD", str(texto or ""))
    s = "".join(ch for ch in s if not ("̀" <= ch <= "ͯ")).lower()
    return "".join(ch for ch in s if ("a" <= ch <= "z") or ("0" <= ch <= "9"))


_POR_CLAVE: Dict[str, Fila] = {clave_comuna(f["comuna"]): f for f in _FILAS}


def comunas() -> List[Fila]:
    """Las 346 comunas, de norte a sur (copias: modificarlas no cambia los datos)."""
    return [dict(f) for f in _FILAS]


def datos_comuna(nombre: str) -> Optional[Fila]:
    """Datos de una comuna: tarifa BT1, horas de sol pico (anual y por mes), generación teórica, fuentes y fechas.

    Acepta el nombre con o sin tildes y nombres de uso común («Coihaique», «Puerto Aysén»).
    Devuelve None si no reconoce la comuna. Un campo None es «sin dato».
    """
    clave = clave_comuna(nombre)
    if not clave:
        return None
    fila = _POR_CLAVE.get(clave)
    if fila is None and clave in _DATOS["alias"]:
        fila = _POR_CLAVE.get(clave_comuna(_DATOS["alias"][clave]))
    return dict(fila) if fila else None


def hsp_mensual(comuna: Union[str, Fila]) -> Optional[List[float]]:
    """Horas de sol pico de enero a diciembre de una comuna (o de su fila), o None si no están los 12 meses."""
    fila = datos_comuna(comuna) if isinstance(comuna, str) else comuna
    if not fila:
        return None
    meses = [fila.get(c) for c in _COLS_MES]
    return meses if all(isinstance(h, (int, float)) and not isinstance(h, bool) for h in meses) else None


# ── Cálculo ──

def generacion_anual(kwp: float, hsp: float, pr: float = PR) -> int:
    """kWh al año: kWp × HSP × 365 × PR, redondeado."""
    return _redondear(_numero(kwp, "kwp") * _numero(hsp, "hsp", maximo=24) * 365 * _numero(pr, "pr", maximo=1))


def generacion_mensual(kwp: float, hsp_mensual: Sequence[float], pr: float = PR) -> List[int]:
    """kWh de cada mes, de enero a diciembre: kWp × HSP del mes × días del mes × PR, redondeados."""
    if isinstance(hsp_mensual, (str, bytes)) or len(hsp_mensual) != 12:
        raise ValueError("calculo-solar-chile: hsp_mensual debe traer los 12 meses")
    k = _numero(kwp, "kwp")
    p = _numero(pr, "pr", maximo=1)
    return [_redondear(k * _numero(h, f"hsp_mensual[{i}]", maximo=24) * DIAS_MES[i] * p) for i, h in enumerate(hsp_mensual)]


def factor_ahorro(autoconsumo: float = AUTOCONSUMO, factor_inyeccion: float = FACTOR_INYECCION) -> float:
    """Fracción de la tarifa que ahorra cada kWh generado: autoconsumo + (1 − autoconsumo) × factor_inyeccion.

    Con los valores por defecto, 0,65. Redondeado a 12 decimales para quitar el ruido de la coma flotante.
    """
    a = _numero(autoconsumo, "autoconsumo", maximo=1)
    f = _numero(factor_inyeccion, "factor_inyeccion", maximo=1)
    return _redondear((a + (1 - a) * f) * 1e12) / 1e12


def ahorro_net_billing(generacion_kwh: float, tarifa: float, autoconsumo: float = AUTOCONSUMO,
                       factor_inyeccion: float = FACTOR_INYECCION) -> int:
    """Ahorro en CLP con Net Billing: generación × tarifa × factor_ahorro, redondeado.

    Lo que se usa en el momento ahorra la tarifa completa; lo inyectado se valoriza a factor_inyeccion de ella.
    La tarifa va en CLP por kWh, como en la cuenta de luz (datos_comuna(...)["tarifa_bt1_clp_kwh"]).
    """
    return _redondear(_numero(generacion_kwh, "generacion_kwh") * _numero(tarifa, "tarifa")
                      * factor_ahorro(autoconsumo, factor_inyeccion))


def potencia_por_cuenta(cuenta_mensual: float, ahorro_por_kw_mes: float = AHORRO_MENSUAL_POR_KW,
                        minimo_kwp: float = KWP_MINIMO) -> float:
    """kWp aproximados para una cuenta de luz mensual en CLP.

    Cuenta ÷ ahorro por kW al mes, hacia arriba con un decimal, con un mínimo de 3 kWp: la regla con que dimensiona
    SolarPro (kW ≈ cuenta ÷ $20.000). Con minimo_kwp=0 no hay mínimo.
    """
    cuenta = _numero(cuenta_mensual, "cuenta_mensual")
    ahorro = _numero(ahorro_por_kw_mes, "ahorro_por_kw_mes", minimo=5e-324)
    kw = math.ceil((cuenta / ahorro) * 10) / 10
    return float(max(_numero(minimo_kwp, "minimo_kwp"), kw))


def ahorro_mensual_por_kw(hsp: float, tarifa: float, pr: float = PR, autoconsumo: float = AUTOCONSUMO,
                          factor_inyeccion: float = FACTOR_INYECCION) -> float:
    """CLP que ahorra 1 kWp al mes: HSP × 30 × PR × tarifa × factor de ahorro. Sirve como ahorro_por_kw_mes."""
    return _numero(hsp, "hsp", maximo=24) * 30 * _numero(pr, "pr", maximo=1) * _numero(tarifa, "tarifa") \
        * factor_ahorro(autoconsumo, factor_inyeccion)


def hsp_con_margen(hsp: float, margen: float = MARGEN_SOL) -> float:
    """Horas de sol con el margen de seguridad que usa SolarPro en sus cotizaciones (0,92 por defecto).

    El valor con dos decimales × margen, redondeado a dos decimales. Más conservador que el dato del Explorador Solar.
    """
    publicado = float(Decimal(repr(_numero(hsp, "hsp", maximo=24))).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP))
    return _redondear(publicado * _numero(margen, "margen", maximo=1) * 100) / 100


def escalar_hsp_mensual(hsp_mensual: Sequence[float], hsp_anual: float) -> List[float]:
    """Las 12 horas de sol con la forma del año de hsp_mensual y el promedio de hsp_anual: hsp_anual × (h ÷ promedio).

    Así calcula SolarPro los meses: la forma la da el Explorador Solar y el total, el sol de cálculo anual.
    """
    if isinstance(hsp_mensual, (str, bytes)) or len(hsp_mensual) != 12:
        raise ValueError("calculo-solar-chile: hsp_mensual debe traer los 12 meses")
    anual = _numero(hsp_anual, "hsp_anual", maximo=24)
    suma = 0.0
    for i, h in enumerate(hsp_mensual):
        suma += _numero(h, f"hsp_mensual[{i}]", maximo=24)
    media = suma / 12
    if media <= 0:
        raise ValueError("calculo-solar-chile: hsp_mensual no puede ser todo cero")
    return [anual * (float(h) / media) for h in hsp_mensual]


def simular_comuna(comuna: str, kwp: float, pr: float = PR, autoconsumo: float = AUTOCONSUMO,
                   factor_inyeccion: float = FACTOR_INYECCION, margen_sol: float = MARGEN_SOL) -> Optional[Dict[str, Any]]:
    """Generación y ahorro de un sistema de kwp en una comuna, con los datos de la comuna y sus fuentes.

    Calcula con las horas de sol con margen (0,92 por defecto, como SolarPro en sus cotizaciones y páginas de comuna;
    con margen_sol=1, el dato del Explorador Solar tal cual). Los meses usan la forma del año del Explorador Solar
    escalada al sol de cálculo anual (escalar_hsp_mensual), como el sitio: la suma de los 12 meses puede diferir en unos
    kWh del anual, por el largo de cada mes y el redondeo. Lo que no tiene dato queda en None y se lista en "sin_dato".
    Devuelve None si no reconoce la comuna.
    """
    f = datos_comuna(comuna)
    if not f:
        return None
    _numero(kwp, "kwp")
    hsp_calculo = None if f["hsp_anual"] is None else hsp_con_margen(f["hsp_anual"], margen_sol)
    oficiales = hsp_mensual(f)
    meses = escalar_hsp_mensual(oficiales, hsp_calculo) if oficiales and hsp_calculo is not None else None
    gen = None if hsp_calculo is None else generacion_anual(kwp, hsp_calculo, pr)
    sin_dato = []
    if f["hsp_anual"] is None:
        sin_dato.append("sol")
    if not meses:
        sin_dato.append("sol_mensual")
    if f["tarifa_bt1_clp_kwh"] is None:
        sin_dato.append("tarifa")
    tarifa_ok = all(f[k] for k in ("distribuidora", "tarifa_fuente_url", "pliego_vigente_desde", "tarifa_consultada"))
    return {
        "comuna": f["comuna"],
        "region": f["region"],
        "kwp": kwp,
        "hsp_anual": f["hsp_anual"],
        "hsp_calculo": hsp_calculo,
        "sol_estimado": f["sol_estimado"],
        "generacion_anual_kwh": gen,
        "generacion_mensual_kwh": generacion_mensual(kwp, meses, pr) if meses else None,
        "tarifa_bt1_clp_kwh": f["tarifa_bt1_clp_kwh"],
        "ahorro_anual_clp": None if gen is None or f["tarifa_bt1_clp_kwh"] is None
        else ahorro_net_billing(gen, f["tarifa_bt1_clp_kwh"], autoconsumo, factor_inyeccion),
        "supuestos": {"pr": pr, "autoconsumo": autoconsumo, "factor_inyeccion": factor_inyeccion, "margen_sol": margen_sol},
        "fuentes": {
            "sol": {"url": f["sol_fuente_url"], "consultado": f["sol_consultado"], "estimado": f["sol_estimado"] is True}
            if f["sol_fuente_url"] else None,
            "tarifa": {"distribuidora": f["distribuidora"], "url": f["tarifa_fuente_url"],
                       "vigente_desde": f["pliego_vigente_desde"], "consultada": f["tarifa_consultada"]}
            if tarifa_ok else None,
        },
        "sin_dato": sin_dato,
        "pagina_solarpro": f["pagina_solarpro"],
        "atribucion": ATRIBUCION,
    }


# ── Alias en inglés ──

comuna_data = datos_comuna
annual_generation = generacion_anual
monthly_generation = generacion_mensual
monthly_peak_sun_hours = hsp_mensual
scale_monthly_peak_sun_hours = escalar_hsp_mensual


def net_billing_savings(generation_kwh: float, tariff: float, self_consumption: float = AUTOCONSUMO,
                        injection_factor: float = FACTOR_INYECCION) -> int:
    """Net Billing savings in CLP (English alias of ahorro_net_billing)."""
    return ahorro_net_billing(generation_kwh, tariff, self_consumption, injection_factor)


def size_from_bill(monthly_bill: float, savings_per_kw_month: float = AHORRO_MENSUAL_POR_KW,
                   minimum_kwp: float = KWP_MINIMO) -> float:
    """kWp needed for a monthly electricity bill in CLP (English alias of potencia_por_cuenta)."""
    return potencia_por_cuenta(monthly_bill, savings_per_kw_month, minimum_kwp)


def simulate_comuna(comuna: str, kwp: float, pr: float = PR, self_consumption: float = AUTOCONSUMO,
                    injection_factor: float = FACTOR_INYECCION, sun_margin: float = MARGEN_SOL) -> Optional[Dict[str, Any]]:
    """Generation and savings for a comuna (English alias of simular_comuna)."""
    return simular_comuna(comuna, kwp, pr, self_consumption, injection_factor, sun_margin)

