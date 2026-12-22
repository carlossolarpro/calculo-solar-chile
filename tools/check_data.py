"""Checks that the three copies of the data are the same.

data/comunas.json, data/comunas.csv and the data bundled in the Python package must hold the same 346 rows, and both
packages must share the same test cases. The npm package is checked by its own tests against those cases.

Run from the repository root:
    python3 tools/check_data.py
"""
import csv
import json
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent


def leer(ruta):
    return json.loads((RAIZ / ruta).read_text(encoding="utf-8"))


def celda(valor):
    """A JSON value written the way the CSV writes it."""
    if valor is None:
        return ""
    if valor is True:
        return "true"
    if valor is False:
        return "false"
    return str(valor)


def main():
    errores = []
    abiertos = leer("data/comunas.json")
    paquete = leer("python/src/calculo_solar_chile/datos.json")
    columnas = [c["nombre"] for c in abiertos["columnas"]]

    if abiertos["version"] != paquete["version"]:
        errores.append("data version differs: data/ %s, python/ %s" % (abiertos["version"], paquete["version"]))
    if columnas != [c["nombre"] for c in paquete["columnas"]]:
        errores.append("columns differ between data/comunas.json and the Python package")
    if len(abiertos["filas"]) != 346:
        errores.append("data/comunas.json has %d rows, expected 346" % len(abiertos["filas"]))

    filas_json = [[fila[c] for c in columnas] for fila in abiertos["filas"]]
    if filas_json != paquete["filas"]:
        errores.append("rows differ between data/comunas.json and the Python package")

    with (RAIZ / "data/comunas.csv").open(encoding="utf-8", newline="") as f:
        lector = csv.reader(f)
        encabezado = next(lector)
        filas_csv = list(lector)
    if encabezado != columnas:
        errores.append("CSV header differs from the columns in data/comunas.json")
    if len(filas_csv) != len(filas_json):
        errores.append("CSV has %d rows, JSON has %d" % (len(filas_csv), len(filas_json)))
    else:
        for i, (a, b) in enumerate(zip(filas_csv, filas_json)):
            for nombre, x, y in zip(columnas, a, b):
                if x == celda(y):
                    continue
                try:
                    iguales = y is not None and not isinstance(y, bool) and float(x) == float(y)
                except ValueError:
                    iguales = False
                if not iguales:
                    errores.append("row %d (%s), column %s: CSV %r, JSON %r" % (i + 1, b[0], nombre, x, y))

    if leer("npm/test/casos.json") != leer("python/tests/casos.json"):
        errores.append("npm/test/casos.json and python/tests/casos.json differ")

    if errores:
        print("\n".join(errores[:20]))
        return 1
    print("OK: %d comunas, %d columns, data version %s, same in data/ and in the Python package"
          % (len(filas_json), len(columnas), abiertos["version"]))
    return 0


if __name__ == "__main__":
    sys.exit(main())
