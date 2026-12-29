// GET /api/admin/visiteurs?jours=30 : audience anonyme par pays et région, et messages reçus
import { statistiques } from '../../../lib/visiteurs.js'
import { json } from '../../../lib/stock.js'

export async function onRequestGet({ request, env }) {
  if (!env.DB) return json({ erreur: 'Base de données non reliée au projet' }, 500)
  const demande = Number(new URL(request.url).searchParams.get('jours'))
  const jours = [7, 30, 90, 365].includes(demande) ? demande : 30
  return json(await statistiques(env.DB, jours))
}
