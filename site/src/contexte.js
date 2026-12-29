import { createContext, useContext } from 'react'
import * as D from './donnees.js'

// Valeurs par défaut, affichées tout de suite, puis remplacées par celles de l'administration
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
  fichiers: {},
}

export const ContexteContenu = createContext(DEFAUTS)
export const useContenu = () => useContext(ContexteContenu)

// Adresse de la photo ou du CV : le fichier envoyé depuis l'administration s'il existe, sinon celui d'origine
const ORIGINES = { photo: '/saleh.webp', cv: '/cv.pdf' }
export const useFichier = (nom) => {
  const { fichiers, profil } = useContext(ContexteContenu)
  const f = fichiers?.[nom]
  if (f?.maj) return `/api/fichier/${nom}?v=${Date.parse(f.maj) || 1}`
  return nom === 'cv' ? profil?.cv || ORIGINES.cv : ORIGINES[nom]
}

// Les petits textes du site : ceux de l'administration, complétés par ceux d'origine
export const useTextes = () => {
  const { textes } = useContext(ContexteContenu)
  return { ...DEFAUTS.textes, ...(textes || {}) }
}
