// GET /api/fichier/photo, /api/fichier/cv et /api/fichier/projet-… : le fichier envoyé depuis l'administration, sinon celui d'origine
import { definition, lire } from '../../../lib/fichiers.js'

export async function onRequestGet({ env, params, request }) {
  const def = definition(params.nom)
  if (!def) return new Response('Introuvable', { status: 404 })
  let ligne = null
  try { ligne = await lire(env.DB, params.nom) } catch { /* base indisponible : fichier d'origine */ }
  if (!ligne && !def.origine) return new Response('Introuvable', { status: 404 })
  if (!ligne) return Response.redirect(new URL(def.origine, request.url), 302)
  const octets = ligne.donnees instanceof ArrayBuffer ? new Uint8Array(ligne.donnees) : Uint8Array.from(ligne.donnees)
  const entetes = {
    'Content-Type': ligne.type,
    'Content-Length': String(octets.byteLength),
    'Cache-Control': 'public, max-age=300',
    'X-Content-Type-Options': 'nosniff',
    'Last-Modified': new Date(ligne.maj).toUTCString(),
  }
  if (params.nom === 'cv') entetes['Content-Disposition'] = 'inline; filename="CV-Saleh-Mahamat-Saleh.pdf"'
  return new Response(octets, { headers: entetes })
}
