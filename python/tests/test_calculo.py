"""Pruebas del paquete: reproduce los casos calculados con las funciones del sitio de SolarPro Chile.

tests/casos.json es el mismo archivo que usa el paquete de npm.

    PYTHONPATH=src python3 -m unittest discover -s tests
"""

import json
import math
import unittest
from pathlib import Path

import calculo_solar_chile as C

CASOS = json.loads((Path(__file__).parent / "casos.json").read_text(encoding="utf-8"))


class TestCalculoSolarChile(unittest.TestCase):
    def test_version(self):
        self.assertEqual(C.VERSION_DATOS, CASOS["version"])

    def test_comunas_atribucion_licencia(self):
        todas = C.comunas()
        self.assertEqual(len(todas), 346)
        self.assertEqual(len({f["comuna"] for f in todas}), 346)
        self.assertEqual(C.ATRIBUCION, "SolarPro Chile (solarprochile.com)")
        self.assertEqual(C.LICENCIA_DATOS["spdx"], "CC-BY-4.0")
        self.assertIn("SolarPro Chile", C.COMO_CITAR)
        for col in C.COLUMNAS:
            self.assertIn(col["nombre"], todas[0])

    def test_buscar_comuna(self):
        for k in CASOS["buscar_comuna"]:
            fila = C.datos_comuna(k["texto"])
            self.assertEqual(fila["comuna"] if fila else None, k["comuna"], k["texto"])

    def test_copia(self):
        a = C.datos_comuna("Santiago")
        a["hsp_anual"] = 99
        self.assertNotEqual(C.datos_comuna("Santiago")["hsp_anual"], 99)

    def test_generacion_anual(self):
        for k in CASOS["generacion_anual"]:
            self.assertEqual(C.generacion_anual(k["kwp"], k["hsp"], k["pr"]), k["esperado"], k)

    def test_generacion_mensual(self):
        for k in CASOS["generacion_mensual"]:
            self.assertEqual(C.generacion_mensual(k["kwp"], k["hsp_mensual"], k["pr"]), k["esperado"])

    def test_ahorro_net_billing(self):
        for k in CASOS["ahorro_net_billing"]:
            r = C.ahorro_net_billing(k["generacion_kwh"], k["tarifa"], k["autoconsumo"], k["factor_inyeccion"])
            self.assertEqual(r, k["esperado"], k)
        self.assertEqual(C.factor_ahorro(), C.FACTOR_AHORRO)

    def test_potencia_por_cuenta(self):
        for k in CASOS["potencia_por_cuenta"]:
            if "ahorro_por_kw_mes" in k:
                r = C.potencia_por_cuenta(k["cuenta"], ahorro_por_kw_mes=k["ahorro_por_kw_mes"])
            else:
                r = C.potencia_por_cuenta(k["cuenta"])
            self.assertEqual(r, k["esperado"], k)
        self.assertEqual(C.potencia_por_cuenta(30000, minimo_kwp=0), 1.5)

    def test_hsp_con_margen(self):
        for k in CASOS["hsp_con_margen"]:
            self.assertEqual(C.hsp_con_margen(k["hsp"]), k["esperado"], k["hsp"])

    def test_simular_comuna(self):
        for k in CASOS["simular_comuna"]:
            s = C.simular_comuna(k["comuna"], k["kwp"])
            e = k["esperado"]
            self.assertEqual(s["comuna"], k["comuna"])
            self.assertEqual(s["hsp_calculo"], e["hsp_calculo"], k["comuna"])
            self.assertEqual(s["generacion_anual_kwh"], e["generacion_anual_kwh"], k["comuna"])
            self.assertEqual(s["generacion_mensual_kwh"], e["generacion_mensual_kwh"], k["comuna"])
            self.assertEqual(s["ahorro_anual_clp"], e["ahorro_anual_clp"], k["comuna"])
            self.assertEqual("sol" in s["sin_dato"], s["hsp_anual"] is None)
            self.assertEqual("tarifa" in s["sin_dato"], s["tarifa_bt1_clp_kwh"] is None)
            if s["hsp_anual"] is not None:
                self.assertTrue(s["fuentes"]["sol"]["url"])
            if s["tarifa_bt1_clp_kwh"] is not None:
                self.assertTrue(s["fuentes"]["tarifa"]["url"] and s["fuentes"]["tarifa"]["vigente_desde"])
            self.assertEqual(s["atribucion"], C.ATRIBUCION)
        self.assertIsNone(C.simular_comuna("Springfield", 5))
        # Sin margen: el dato del Explorador Solar tal cual.
        sin_margen = C.simular_comuna("Santiago", 5, margen_sol=1)
        self.assertEqual(sin_margen["hsp_calculo"], sin_margen["hsp_anual"])
        self.assertEqual(sin_margen["generacion_anual_kwh"], C.generacion_anual(5, sin_margen["hsp_anual"]))

    def test_ejemplo_por_partes_del_readme(self):
        for f in C.comunas():
            s = C.simular_comuna(f["comuna"], 4)
            if f["hsp_anual"] is None:
                self.assertIsNone(s["generacion_anual_kwh"], f["comuna"])
                continue
            kwh = C.generacion_anual(4, C.hsp_con_margen(f["hsp_anual"]))
            self.assertEqual(kwh, s["generacion_anual_kwh"], f["comuna"])
            if f["tarifa_bt1_clp_kwh"] is not None:
                self.assertEqual(C.ahorro_net_billing(kwh, f["tarifa_bt1_clp_kwh"]), s["ahorro_anual_clp"], f["comuna"])
            meses = C.hsp_mensual(f)
            if meses:
                self.assertEqual(s["generacion_mensual_kwh"],
                                 C.generacion_mensual(4, C.escalar_hsp_mensual(meses, s["hsp_calculo"])), f["comuna"])

    def test_escalar_hsp_mensual(self):
        m = C.escalar_hsp_mensual([1, 2, 3, 4, 5, 6, 6, 5, 4, 3, 2, 1], 7)
        self.assertAlmostEqual(sum(m) / 12, 7, places=9)
        self.assertAlmostEqual(m[5] / m[0], 6, places=9)

    def test_alias_ingles(self):
        c = C.comuna_data("Santiago")
        kwh = C.annual_generation(5, c["hsp_anual"])
        self.assertEqual(kwh, C.generacion_anual(5, c["hsp_anual"]))
        self.assertEqual(C.net_billing_savings(kwh, c["tarifa_bt1_clp_kwh"]), C.ahorro_net_billing(kwh, c["tarifa_bt1_clp_kwh"]))
        self.assertEqual(C.size_from_bill(80000), C.potencia_por_cuenta(80000))
        self.assertIs(C.scale_monthly_peak_sun_hours, C.escalar_hsp_mensual)
        self.assertEqual(C.simulate_comuna("Santiago", 5), C.simular_comuna("Santiago", 5))

    def test_entradas_invalidas(self):
        with self.assertRaises(ValueError):
            C.generacion_anual(-1, 5)
        with self.assertRaises(ValueError):
            C.generacion_anual(5, math.nan)
        with self.assertRaises(ValueError):
            C.generacion_mensual(5, [1, 2, 3])
        with self.assertRaises(ValueError):
            C.escalar_hsp_mensual([1, 2, 3], 5)
        with self.assertRaises(ValueError):
            C.escalar_hsp_mensual([0] * 12, 5)
        with self.assertRaises(ValueError):
            C.ahorro_net_billing(100, 200, autoconsumo=1.5)
        with self.assertRaises(ValueError):
            C.potencia_por_cuenta(50000, ahorro_por_kw_mes=0)

    def test_redondeo_como_javascript(self):
        # round() de Python redondea 2.5 a 2; Math.round de JavaScript, a 3.
        self.assertEqual(C._redondear(2.5), 3)
        self.assertEqual(C._redondear(0.49999999999999994), 0)


if __name__ == "__main__":
    unittest.main()
