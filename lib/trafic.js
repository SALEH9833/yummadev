// Trafic Cloudflare Web Analytics (portfolio et quiz), lu par l'API GraphQL de Cloudflare
// Variables Cloudflare Pages : CF_API_TOKEN (secret, droit « Account Analytics : Read »), CF_ACCOUNT_ID,
// CF_SITE_PORTFOLIO et CF_SITE_QUIZ (les « site tags » des deux sites dans Web Analytics)

export const SITES = {
  portfolio: { nom: 'Portfolio', adresse: 'yummadev.com', variable: 'CF_SITE_PORTFOLIO' },
  quiz: { nom: 'Quiz', adresse: 'quiz.salehmahamatsaleh.com', variable: 'CF_SITE_QUIZ' },
}
export const PERIODES = [1, 7, 30]

const GROUPES = {
  pays: 'countryName',
  appareils: 'deviceType',
  systemes: 'userAgentOS',
  navigateurs: 'userAgentBrowser',
  sources: 'refererHost',
  pages: 'requestPath',
}

const requete = (compte, filtre) => `query Trafic {
  viewer { accounts(filter: { accountTag: "${compte}" }) {
    total: rumPageloadEventsAdaptiveGroups(filter: ${filtre}, limit: 1) { count sum { visits } }
    parJour: rumPageloadEventsAdaptiveGroups(filter: ${filtre}, limit: 40, orderBy: [date_ASC]) { count sum { visits } dimensions { date } }
${Object.entries(GROUPES).map(([alias, champ]) => `    ${alias}: rumPageloadEventsAdaptiveGroups(filter: ${filtre}, limit: 12, orderBy: [count_DESC]) { count sum { visits } dimensions { valeur: ${champ} } }`).join('\n')}
  } }
}`

const jour = (d) => d.toISOString().slice(0, 10)

export function reglages(env, site) {
  const manque = ['CF_API_TOKEN', 'CF_ACCOUNT_ID', SITES[site].variable].filter((v) => !env[v])
  return manque
}

export async function lireTrafic(env, site, jours) {
  const fin = new Date()
  const debut = new Date(fin.getTime() - (jours - 1) * 864e5)
  // Les identifiants viennent des variables Cloudflare : on ne garde que lettres et chiffres
  const propre = (v) => String(v || '').replace(/[^a-zA-Z0-9]/g, '')
  const filtre = `{ siteTag: "${propre(env[SITES[site].variable])}", date_geq: "${jour(debut)}", date_leq: "${jour(fin)}" }`
  const r = await fetch('https://api.cloudflare.com/client/v4/graphql', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + env.CF_API_TOKEN, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query: requete(propre(env.CF_ACCOUNT_ID), filtre) }),
  })
  const d = await r.json().catch(() => null)
  if (!r.ok || !d || d.errors?.length) throw new Error(d?.errors?.[0]?.message || 'HTTP ' + r.status)
  return mettreEnForme(d)
}

function mettreEnForme(d) {
  const a = d.data?.viewer?.accounts?.[0]
  if (!a) throw new Error('Compte Cloudflare introuvable : vérifie CF_ACCOUNT_ID et les droits du jeton')
  const ligne = (g) => ({ vues: g.count || 0, visites: g.sum?.visits || 0 })
  const res = {
    total: a.total?.[0] ? ligne(a.total[0]) : { vues: 0, visites: 0 },
    parJour: (a.parJour || []).map((g) => ({ jour: g.dimensions.date, ...ligne(g) })),
  }
  for (const k of Object.keys(GROUPES)) res[k] = (a[k] || []).map((g) => ({ valeur: g.dimensions.valeur ?? '', ...ligne(g) }))
  return res
}
