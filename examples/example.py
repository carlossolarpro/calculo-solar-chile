"""Minimal example (Python 3.9+, no dependencies).

Run from the repository root without installing anything:
    PYTHONPATH=python/src python3 examples/example.py
"""
from calculo_solar_chile import VERSION_DATOS, comuna_data, simulate_comuna

r = simulate_comuna("Viña del Mar", 5)
print("data version:", VERSION_DATOS)
print("comuna:", r["comuna"], "(" + r["region"] + ")")
print("generation, kWh per year:", r["generacion_anual_kwh"])
print("Net Billing savings, CLP per year:", r["ahorro_anual_clp"])
print("missing data:", r["sin_dato"])

# A comuna with no solar data: fields come back as None, never filled in.
arica = comuna_data("Arica")
print("Arica peak sun hours:", arica["hsp_anual"], "| BT1 tariff, CLP/kWh:", arica["tarifa_bt1_clp_kwh"])
