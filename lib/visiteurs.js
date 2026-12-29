// Audience anonyme et messages de contact
// Visites : un simple compteur par jour, pays et région. Aucune adresse IP, aucun cookie, aucune empreinte.
// Contacts : seulement ce que la personne écrit elle-même dans le formulaire, avec son accord.

const ROBOTS = /bot|crawl|spider|slurp|preview|monitor|headless|lighthouse|curl|wget|python|axios|node-fetch|go-http|facebookexternalhit|whatsapp|telegram/i
export const DUREE_VISITES_JOURS = 395
export const DUREE_CONTACTS_JOURS = 730

let pret = false
async function preparer(db) {
  if (pret) return
  await db.batch([
    db.prepare('CREATE TABLE IF NOT EXISTS visites (jour TEXT NOT NULL, pays TEXT NOT NULL, region TEXT NOT NULL, nombre INTEGER NOT NULL, PRIMARY KEY (jour, pays, region))'),
    db.prepare('CREATE TABLE IF NOT EXISTS contacts (id INTEGER PRIMARY KEY AUTOINCREMENT, cree TEXT NOT NULL, nom TEXT NOT NULL, email TEXT NOT NULL, message TEXT NOT NULL, pays TEXT NOT NULL, region TEXT NOT NULL, accord TEXT NOT NULL)'),
  ])
  pret = true
}

const lieu = (request) => {
  const cf = request.cf || {}
  const pays = /^[A-Z]{2}$/.test(cf.country || '') ? cf.country : 'XX'
  const region = String(cf.region || '').slice(0, 60) || 'Inconnue'
  return { pays, region }
}

const avant = (jours) => new Date(Date.now() - jours * 864e5).toISOString()

export const estRobot = (request) => ROBOTS.test(request.headers.get('User-Agent') || '') || !request.headers.get('User-Agent')

export async function compterVisite(db, request) {
  await preparer(db)
  const { pays, region } = lieu(request)
  const jour = new Date().toISOString().slice(0, 10)
  await db.prepare('INSERT INTO visites (jour, pays, region, nombre) VALUES (?1, ?2, ?3, 1) ON CONFLICT(jour, pays, region) DO UPDATE SET nombre = nombre + 1')
    .bind(jour, pays, region).run()
  // Ménage : les vieilles statistiques et les vieux messages disparaissent tout seuls
  if (Math.random() < 0.02) {
    await db.batch([
      db.prepare('DELETE FROM visites WHERE jour < ?1').bind(avant(DUREE_VISITES_JOURS).slice(0, 10)),
      db.prepare('DELETE FROM contacts WHERE cree < ?1').bind(avant(DUREE_CONTACTS_JOURS)),
    ])
  }
}

const EMAIL = /^[^\s@<>()[\]\\,;:"]{1,64}@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i
const propre = (v, max) => String(v ?? '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '').trim().slice(0, max)

export function verifierContact(d) {
  if (!d || typeof d !== 'object') return [null, 'Message invalide']
  if (d.site) return [null, 'piege']
  if (typeof d.duree !== 'number' || d.duree < 3000) return [null, 'Prends quelques secondes pour écrire ton message.']
  if (d.accord !== true) return [null, 'Coche la case pour accepter que je te recontacte.']
  const email = propre(d.email, 180).toLowerCase()
  if (!EMAIL.test(email)) return [null, 'Ton adresse e-mail ne semble pas valide.']
  const message = propre(d.message, 1500)
  if (message.length < 10) return [null, 'Ton message est un peu court (10 caractères minimum).']
  return [{ nom: propre(d.nom, 80), email, message }, null]
}

export async function ajouterContact(db, request, c) {
  await preparer(db)
  // Limite simple contre les envois en masse : 20 messages par heure au total
  const { n } = await db.prepare('SELECT COUNT(*) AS n FROM contacts WHERE cree > ?1').bind(avant(1 / 24)).first()
  if (n >= 20) return false
  const { pays, region } = lieu(request)
  await db.prepare('INSERT INTO contacts (cree, nom, email, message, pays, region, accord) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)')
    .bind(new Date().toISOString(), c.nom, c.email, c.message, pays, region, 'Accord donné dans le formulaire de contact').run()
  return true
}

export async function statistiques(db, jours) {
  await preparer(db)
  const depuis = avant(jours).slice(0, 10)
  const [pays, regions, parJour, total, contacts] = await db.batch([
    db.prepare('SELECT pays, SUM(nombre) AS nombre FROM visites WHERE jour >= ?1 GROUP BY pays ORDER BY nombre DESC').bind(depuis),
    db.prepare('SELECT pays, region, SUM(nombre) AS nombre FROM visites WHERE jour >= ?1 GROUP BY pays, region ORDER BY nombre DESC LIMIT 60').bind(depuis),
    db.prepare('SELECT jour, SUM(nombre) AS nombre FROM visites WHERE jour >= ?1 GROUP BY jour ORDER BY jour').bind(depuis),
    db.prepare('SELECT COALESCE(SUM(nombre), 0) AS nombre FROM visites WHERE jour >= ?1').bind(depuis),
    db.prepare('SELECT id, cree, nom, email, message, pays, region FROM contacts ORDER BY cree DESC LIMIT 200'),
  ])
  return { jours, total: total.results[0].nombre, pays: pays.results, regions: regions.results, parJour: parJour.results, contacts: contacts.results }
}

export async function supprimerContact(db, id) {
  await preparer(db)
  const r = await db.prepare('DELETE FROM contacts WHERE id = ?1').bind(id).run()
  return r.meta.changes > 0
}
