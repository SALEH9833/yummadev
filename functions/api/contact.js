// POST /api/contact : enregistre un message laissé volontairement, avec accord, depuis le formulaire
import { ajouterContact, verifierContact } from '../../lib/visiteurs.js'
import { json } from '../../lib/stock.js'

export async function onRequestPost({ request, env }) {
  const origine = request.headers.get('Origin')
  if (!origine || origine !== new URL(request.url).origin) return json({ erreur: 'Origine refusée' }, 403)
  if ((request.headers.get('Content-Type') || '').split(';')[0].trim() !== 'application/json') return json({ erreur: 'Type de contenu refusé' }, 415)
  if (!env.DB) return json({ erreur: 'Service indisponible' }, 503)
  const brut = await request.text()
  if (brut.length > 5000) return json({ erreur: 'Message trop long' }, 413)
  let d
  try { d = JSON.parse(brut) } catch { return json({ erreur: 'Message invalide' }, 400) }
  const [contact, err] = verifierContact(d)
  if (err === 'piege') return json({ ok: true })
  if (err) return json({ erreur: err }, 422)
  const ok = await ajouterContact(env.DB, request, contact)
  if (!ok) return json({ erreur: 'Beaucoup de messages en ce moment, réessaie dans une heure ou écris-moi directement par e-mail.' }, 429)
  return json({ ok: true })
}
