"""Read the open data with the standard library only.

Run from the repository root:
    python3 examples/read_data.py
"""
import csv
from pathlib import Path

ruta = Path(__file__).resolve().parent.parent / "data" / "comunas.csv"
with ruta.open(encoding="utf-8", newline="") as f:
    filas = list(csv.DictReader(f))

con_tarifa = [x for x in filas if x["tarifa_disponible"] == "true"]
con_sol = [x for x in filas if x["sol_disponible"] == "true"]
print("comunas:", len(filas), "| with BT1 tariff:", len(con_tarifa), "| with peak sun hours:", len(con_sol))

mas_barata = min(con_tarifa, key=lambda x: float(x["tarifa_bt1_clp_kwh"]))
print("lowest BT1 tariff:", mas_barata["comuna"], mas_barata["tarifa_bt1_clp_kwh"], "CLP/kWh,",
      "schedule in force since", mas_barata["pliego_vigente_desde"])
