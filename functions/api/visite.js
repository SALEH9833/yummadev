// POST /api/visite : ajoute 1 au compteur du jour pour le pays et la région du visiteur (rien d'autre n'est gardé)
import { compterVisite, estRobot } from '../../lib/visiteurs.js'

export async function onRequestPost({ request, env }) {
  const origine = request.headers.get('Origin')
  if (!origine || origine !== new URL(request.url).origin) return new Response(null, { status: 403 })
  if (request.headers.get('DNT') === '1' || request.headers.get('Sec-GPC') === '1' || estRobot(request) || !env.DB) return new Response(null, { status: 204 })
  try { await compterVisite(env.DB, request) } catch { /* une statistique perdue n'est pas grave */ }
  return new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } })
}
