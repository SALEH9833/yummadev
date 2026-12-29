// La photo et le CV envoyés depuis l'administration, rangés dans la base D1.
// Tant que rien n'a été envoyé, le site garde les fichiers d'origine (/saleh.webp et /cv.pdf).

export const FICHIERS = {
  photo: {
    titre: 'Photo', max: 1_500_000, origine: '/saleh.webp',
    types: ['image/png', 'image/webp', 'image/jpeg'],
    aide: 'Ta photo, découpée sur fond transparent (PNG ou WebP), pour qu\'elle sorte bien du cadre. 1,5 Mo au plus.',
  },
  cv: {
    titre: 'CV', max: 1_900_000, origine: '/cv.pdf',
    types: ['application/pdf'],
    aide: 'Ton CV en PDF, celui qu\'on télécharge depuis le site. Pense à la version sans numéro de téléphone. 1,9 Mo au plus.',
  },
}

// Images des projets : une par projet, nommée projet-<nom-court> (par exemple projet-quiz)
export const NOM_IMAGE_PROJET = /^projet-[a-z0-9][a-z0-9-]{0,39}$/
const IMAGE_PROJET = {
  titre: 'Image du projet', max: 1_500_000, origine: null,
  types: ['image/png', 'image/webp', 'image/jpeg'],
}
export const definition = (nom) => (Object.hasOwn(FICHIERS, nom) ? FICHIERS[nom] : NOM_IMAGE_PROJET.test(nom) ? IMAGE_PROJET : null)
export const nomImageProjet = (texte) => 'projet-' + (String(texte || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40).replace(/-+$/, '') || 'sans-nom')

// Reconnaît le vrai type du fichier à ses premiers octets (on ne fait pas confiance au nom ni au navigateur)
export function typeReel(o) {
  const debut = (n) => Array.from(o.slice(0, n))
  const egal = (a, b) => a.length === b.length && a.every((x, i) => x === b[i])
  if (egal(debut(5), [0x25, 0x50, 0x44, 0x46, 0x2d])) return 'application/pdf'
  if (egal(debut(8), [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) return 'image/png'
  if (egal(debut(3), [0xff, 0xd8, 0xff])) return 'image/jpeg'
  if (egal(debut(4), [0x52, 0x49, 0x46, 0x46]) && egal(Array.from(o.slice(8, 12)), [0x57, 0x45, 0x42, 0x50])) return 'image/webp'
  return null
}

let pret = false
async function preparer(db) {
  if (pret) return
  await db.prepare('CREATE TABLE IF NOT EXISTS fichiers (nom TEXT PRIMARY KEY, type TEXT NOT NULL, donnees BLOB NOT NULL, taille INTEGER NOT NULL, maj TEXT NOT NULL, auteur TEXT NOT NULL)').run()
  pret = true
}

export async function versions(db) {
  if (!db) return {}
  await preparer(db)
  const { results } = await db.prepare('SELECT nom, maj, taille FROM fichiers').all()
  return Object.fromEntries(results.map((r) => [r.nom, { maj: r.maj, taille: r.taille }]))
}

export async function lire(db, nom) {
  if (!db) return null
  await preparer(db)
  return db.prepare('SELECT type, donnees, maj FROM fichiers WHERE nom = ?1').bind(nom).first()
}

export async function ecrire(db, nom, type, octets, auteur) {
  await preparer(db)
  await db.prepare('INSERT INTO fichiers (nom, type, donnees, taille, maj, auteur) VALUES (?1, ?2, ?3, ?4, ?5, ?6) ON CONFLICT(nom) DO UPDATE SET type = excluded.type, donnees = excluded.donnees, taille = excluded.taille, maj = excluded.maj, auteur = excluded.auteur')
    .bind(nom, type, octets, octets.byteLength, new Date().toISOString(), auteur).run()
}

export async function effacer(db, nom) {
  await preparer(db)
  await db.prepare('DELETE FROM fichiers WHERE nom = ?1').bind(nom).run()
}
