// Vérifie que la requête vient bien de toi, connecté par Cloudflare Access.
// Cloudflare Access bloque déjà /admin et /api/admin avant le site ; on revérifie ici le jeton signé
// (signature, audience, émetteur, date d'expiration, e-mail autorisé) pour ne jamais faire confiance à un simple en-tête.

const b64url = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(s.length / 4) * 4, '=')), (c) => c.charCodeAt(0))
const texte = (s) => JSON.parse(new TextDecoder().decode(b64url(s)))

let cache = { cles: null, quand: 0 }
async function clesPubliques(equipe) {
  if (cache.cles && Date.now() - cache.quand < 3600_000) return cache.cles
  const r = await fetch(`https://${equipe}/cdn-cgi/access/certs`)
  if (!r.ok) throw new Error('certificats Access introuvables')
  const { keys } = await r.json()
  cache = { cles: keys, quand: Date.now() }
  return keys
}

// Renvoie l'e-mail de la personne connectée, ou null
export async function utilisateur(request, env) {
  // Développement sur ton ordinateur uniquement (fichier .dev.vars, jamais en ligne)
  if (env.MODE_LOCAL === 'oui' && new URL(request.url).hostname === 'localhost') return env.ADMIN_EMAIL || 'local@exemple.com'

  const { ACCES_EQUIPE: equipe, ACCES_AUD: aud, ADMIN_EMAIL: autorise } = env
  if (!equipe || !aud || !autorise) return null // configuration incomplète : on refuse tout
  const jeton = request.headers.get('Cf-Access-Jwt-Assertion')
  if (!jeton) return null
  const morceaux = jeton.split('.')
  if (morceaux.length !== 3) return null
  try {
    const [h, p, s] = morceaux
    const entete = texte(h), charge = texte(p)
    if (entete.alg !== 'RS256') return null
    const jwk = (await clesPubliques(equipe)).find((k) => k.kid === entete.kid)
    if (!jwk) return null
    const cle = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify'])
    const ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', cle, b64url(s), new TextEncoder().encode(`${h}.${p}`))
    if (!ok) return null
    const audiences = Array.isArray(charge.aud) ? charge.aud : [charge.aud]
    const maintenant = Date.now() / 1000
    if (!audiences.includes(aud)) return null
    if (charge.iss !== `https://${equipe}`) return null
    if (!charge.exp || charge.exp < maintenant) return null
    if (charge.nbf && charge.nbf > maintenant + 60) return null
    const email = String(charge.email || '').toLowerCase()
    const liste = autorise.toLowerCase().split(',').map((e) => e.trim())
    return liste.includes(email) ? email : null
  } catch {
    return null
  }
}
