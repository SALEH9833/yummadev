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
    const type = (contexte.request.headers.get('Content-Type') || '').split(';')[0].trim()
    const envoiFichier = new URL(contexte.request.url).pathname.startsWith('/api/admin/fichier/') && ['image/png', 'image/webp', 'image/jpeg', 'application/pdf'].includes(type)
    if (methode !== 'DELETE' && type !== 'application/json' && !envoiFichier) return json({ erreur: 'Type de contenu refusé' }, 415)
  }
  contexte.data.email = email
  return contexte.next()
}
