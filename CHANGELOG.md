# Changelog

Versions follow semantic versioning: new data is a minor version, a fix is a patch, a breaking API change is a major
version. The npm and Python packages always carry the same version number.

## 1.0.0 (not published yet)

First version in this repository. Not on npm or PyPI yet: install from the repository.

- TypeScript package `calculo-solar-chile` (`npm/`) and Python package `calculo_solar_chile` (`python/`), same API and
  same test cases.
- Open data for the 346 comunas of Chile (`data/comunas.csv`, `data/comunas.json`), data version 2026-12-21:
  BT1 tariff in 111 comunas, fixed charge and Net Billing injection price in 103, peak sun hours in 99 (7 of them
  estimated from nearby comunas), all 12 months in 47.
- Tariff schedules read in 2026-12 (in force since 2026-12-01; SAESA and Edelaysen since 2026-11-01).
  Explorador Solar consulted in 2026-09 and 2026-12.
