// DELETE /api/admin/contact/:id : efface un message et l'adresse qui va avec (droit à l'effacement)
import { supprimerContact } from '../../../../lib/visiteurs.js'
import { json } from '../../../../lib/stock.js'

export async function onRequestDelete({ env, params }) {
  const id = Number(params.id)
  if (!Number.isInteger(id) || id < 1) return json({ erreur: 'Message inconnu' }, 404)
  if (!env.DB) return json({ erreur: 'Base de données non reliée au projet' }, 500)
  return (await supprimerContact(env.DB, id)) ? json({ ok: true }) : json({ erreur: 'Message inconnu' }, 404)
}
