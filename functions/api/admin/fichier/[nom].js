// PUT /api/admin/fichier/:nom : remplace la photo ou le CV · DELETE : revient au fichier d'origine
import { FICHIERS, typeReel, ecrire, effacer } from '../../../../lib/fichiers.js'
import { json } from '../../../../lib/stock.js'

export async function onRequestPut({ request, env, params, data }) {
  const def = FICHIERS[params.nom]
  if (!def) return json({ erreur: 'Fichier inconnu' }, 404)
  if (!env.DB) return json({ erreur: 'Base de données non reliée au projet' }, 500)
  const annonce = Number(request.headers.get('Content-Length') || 0)
  if (annonce > def.max) return json({ erreur: `Fichier trop lourd : ${Math.round(def.max / 100_000) / 10} Mo au plus` }, 413)
  const octets = new Uint8Array(await request.arrayBuffer())
  if (!octets.byteLength) return json({ erreur: 'Fichier vide' }, 400)
  if (octets.byteLength > def.max) return json({ erreur: `Fichier trop lourd : ${Math.round(def.max / 100_000) / 10} Mo au plus` }, 413)
  const type = typeReel(octets)
  if (!type || !def.types.includes(type)) return json({ erreur: params.nom === 'cv' ? 'Le CV doit être un vrai fichier PDF' : 'La photo doit être une image PNG, WebP ou JPEG' }, 415)
  await ecrire(env.DB, params.nom, type, octets, data.email)
  return json({ ok: true, taille: octets.byteLength, maj: new Date().toISOString() })
}

export async function onRequestDelete({ env, params }) {
  if (!FICHIERS[params.nom]) return json({ erreur: 'Fichier inconnu' }, 404)
  if (!env.DB) return json({ erreur: 'Base de données non reliée au projet' }, 500)
  await effacer(env.DB, params.nom)
  return json({ ok: true })
}
