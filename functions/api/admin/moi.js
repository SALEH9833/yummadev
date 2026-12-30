// GET /api/admin/moi : qui est connecté, et quand chaque partie a été modifiée
import { lireDates, json } from '../../../lib/stock.js'

// Adresse de déconnexion complète : celle de l'équipe Cloudflare Access ferme aussi la session globale,
// sinon Access reconnecte tout seul sans redemander le code
const domaine = (v) => (/^[a-z0-9-]+\.cloudflareaccess\.com$/i.test(v || '') ? v : '')

export async function onRequestGet({ env, data }) {
  const equipe = domaine(env.ACCES_EQUIPE)
  return json({ email: data.email, sortie: equipe ? `https://${equipe}/cdn-cgi/access/logout` : '/cdn-cgi/access/logout', base: Boolean(env.DB), modifs: await lireDates(env.DB) })
}
