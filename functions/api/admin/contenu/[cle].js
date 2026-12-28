// PUT /api/admin/contenu/:cle : enregistre une partie · DELETE : revient aux valeurs par défaut
import { SCHEMAS, verifier } from '../../../../lib/schemas.js'
import { ecrire, effacer, json } from '../../../../lib/stock.js'

export async function onRequestPut({ request, env, params, data }) {
  const cle = params.cle
  if (!SCHEMAS[cle]) return json({ erreur: 'Partie inconnue' }, 404)
  if (!env.DB) return json({ erreur: 'Base de données non reliée au projet' }, 500)
  const brut = await request.text()
  if (brut.length > 100_000) return json({ erreur: 'Trop volumineux' }, 413)
  let valeur
  try { valeur = JSON.parse(brut) } catch { return json({ erreur: 'JSON invalide' }, 400) }
  const [propre, err] = verifier(cle, valeur)
  if (err) return json({ erreur: err }, 422)
  await ecrire(env.DB, cle, propre, data.email)
  return json({ ok: true, valeur: propre })
}

export async function onRequestDelete({ env, params }) {
  if (!SCHEMAS[params.cle]) return json({ erreur: 'Partie inconnue' }, 404)
  if (!env.DB) return json({ erreur: 'Base de données non reliée au projet' }, 500)
  await effacer(env.DB, params.cle)
  return json({ ok: true })
}
