// GET /api/admin/trafic?site=portfolio|quiz&jours=1|7|30 : trafic Cloudflare Web Analytics (pays, appareils, systèmes, navigateurs, sources, pages)
import { SITES, PERIODES, reglages, lireTrafic } from '../../../lib/trafic.js'
import { json } from '../../../lib/stock.js'

export async function onRequestGet({ request, env }) {
  const url = new URL(request.url)
  const site = Object.hasOwn(SITES, url.searchParams.get('site')) ? url.searchParams.get('site') : 'portfolio'
  const demande = Number(url.searchParams.get('jours'))
  const jours = PERIODES.includes(demande) ? demande : 7
  const manque = reglages(env, site)
  if (manque.length) return json({ site, jours, pret: false, manque, sites: SITES })
  try {
    return json({ site, jours, pret: true, sites: SITES, ...(await lireTrafic(env, site, jours)) })
  } catch (e) {
    return json({ site, jours, pret: true, sites: SITES, erreur: 'Cloudflare a refusé la demande : ' + String(e.message).slice(0, 200) }, 502)
  }
}
