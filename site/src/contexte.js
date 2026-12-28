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
}

export const ContexteContenu = createContext(DEFAUTS)
export const useContenu = () => useContext(ContexteContenu)
