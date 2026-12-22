// Minimal example (Node 18+). Build the package first:  cd npm && npm install && npm run build
// Run from the repository root:                          node examples/example.mjs
import { simulateComuna, comunaData, VERSION_DATOS } from '../npm/dist/index.js'

const r = simulateComuna({ comuna: 'Viña del Mar', kWp: 5 })
console.log('data version:', VERSION_DATOS)
console.log('comuna:', r.comuna, '(' + r.region + ')')
console.log('generation, kWh per year:', r.generacion_anual_kwh)
console.log('Net Billing savings, CLP per year:', r.ahorro_anual_clp)
console.log('missing data:', JSON.stringify(r.sin_dato))

// A comuna with no solar data: fields come back as null, never filled in.
const arica = comunaData('Arica')
console.log('Arica peak sun hours:', arica.hsp_anual, '| BT1 tariff, CLP/kWh:', arica.tarifa_bt1_clp_kwh)
