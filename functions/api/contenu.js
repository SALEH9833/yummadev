// GET /api/contenu : tout le contenu public du portfolio
import { lireTout, json } from '../../lib/stock.js'

export async function onRequestGet({ env }) {
  try {
    return json(await lireTout(env.DB), 200, { 'Cache-Control': 'public, max-age=30' })
  } catch {
    return json({ erreur: 'Contenu indisponible' }, 503)
  }
}
