// Tout ce qui est sous /api/admin exige d'être connecté
import { utilisateur } from '../../../lib/acces.js'
import { json } from '../../../lib/stock.js'

export async function onRequest(contexte) {
  const email = await utilisateur(contexte.request, contexte.env)
  if (!email) return json({ erreur: 'Accès refusé' }, 401)
  const methode = contexte.request.method
  if (methode !== 'GET') {
    // Protection contre les requêtes venues d'un autre site
    const origine = contexte.request.headers.get('Origin')
    if (origine && origine !== new URL(contexte.request.url).origin) return json({ erreur: 'Origine refusée' }, 403)
    if (!(contexte.request.headers.get('Content-Type') || '').startsWith('application/json') && methode !== 'DELETE') return json({ erreur: 'JSON attendu' }, 415)
  }
  contexte.data.email = email
  return contexte.next()
}
