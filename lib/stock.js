// Lecture et écriture du contenu dans la base D1 (une ligne par partie du portfolio)
import * as D from '../site/src/donnees.js'
import { versions } from './fichiers.js'

export const DEFAUTS = {
  profil: D.PROFIL,
  chiffres: D.CHIFFRES,
  etapes: D.ETAPES,
  savoirs: D.SAVOIRS,
  projets: D.PROJETS,
  cartes: D.CARTES,
  liens: D.LIENS,
  formation: D.FORMATION,
  experiences: D.EXPERIENCES,
  competences: D.COMPETENCES,
  textes: D.TEXTES,
}

let pret = false
async function preparer(db) {
  if (pret) return
  await db.prepare('CREATE TABLE IF NOT EXISTS contenu (cle TEXT PRIMARY KEY, valeur TEXT NOT NULL, maj TEXT NOT NULL, auteur TEXT NOT NULL)').run()
  pret = true
}

export async function lireTout(db) {
  const contenu = { ...DEFAUTS, fichiers: {} }
  if (!db) return contenu
  try { contenu.fichiers = await versions(db) } catch { /* pas encore de fichiers */ }
  await preparer(db)
  const { results } = await db.prepare('SELECT cle, valeur, maj FROM contenu').all()
  for (const r of results) {
    if (r.cle in DEFAUTS) {
      try { contenu[r.cle] = JSON.parse(r.valeur) } catch { /* on garde la valeur par défaut */ }
    }
  }
  return contenu
}

export async function lireDates(db) {
  if (!db) return {}
  await preparer(db)
  const { results } = await db.prepare('SELECT cle, maj, auteur FROM contenu').all()
  return Object.fromEntries(results.map((r) => [r.cle, { maj: r.maj, auteur: r.auteur }]))
}

export async function ecrire(db, cle, valeur, auteur) {
  await preparer(db)
  await db.prepare('INSERT INTO contenu (cle, valeur, maj, auteur) VALUES (?1, ?2, ?3, ?4) ON CONFLICT(cle) DO UPDATE SET valeur = excluded.valeur, maj = excluded.maj, auteur = excluded.auteur')
    .bind(cle, JSON.stringify(valeur), new Date().toISOString(), auteur).run()
}

export async function effacer(db, cle) {
  await preparer(db)
  await db.prepare('DELETE FROM contenu WHERE cle = ?1').bind(cle).run()
}

export const json = (donnees, statut = 200, entetes = {}) => new Response(JSON.stringify(donnees), {
  status: statut,
  headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...entetes },
})
