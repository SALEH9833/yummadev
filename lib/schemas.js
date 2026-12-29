// Ce que chaque partie du portfolio a le droit de contenir.
// Utilisé par l'API (pour refuser les données invalides) et par l'administration (pour construire les formulaires).

export const CATEGORIES = [['securite', 'Sécurité et réseaux'], ['web', 'Applications web']]

export const SCHEMAS = {
  textes: {
    titre: 'Textes', type: 'objet',
    aide: 'Tous les petits textes du site : titres des sections, boutons, introductions.',
    champs: {
      accueilNote: { label: 'Accueil · petit texte au-dessus du nom', type: 'texte', max: 40 },
      boutonProjets: { label: 'Accueil · bouton projets', type: 'texte', max: 30 },
      boutonCv: { label: 'Accueil · bouton CV', type: 'texte', max: 30 },
      disponible: { label: 'Disponibilité (accueil et contact)', type: 'texte', max: 80 },
      badgeTitre: { label: 'Étiquette près de la photo · titre', type: 'texte', max: 30 },
      badgeTexte: { label: 'Étiquette près de la photo · texte', type: 'texte', max: 40 },
      parcoursNote: { label: 'Parcours · petit texte', type: 'texte', max: 40 },
      parcoursTitre: { label: 'Parcours · titre', type: 'texte', max: 50 },
      valiseTitre: { label: 'Valise · titre', type: 'texte', max: 50 },
      valiseAide: { label: 'Valise · aide sous le titre', type: 'texte', max: 60 },
      projetsNote: { label: 'Projets · petit texte', type: 'texte', max: 40 },
      projetsTitre: { label: 'Projets · titre', type: 'texte', max: 50 },
      projetsIntro: { label: 'Projets · introduction', type: 'long', max: 140 },
      cvNote: { label: 'CV · petit texte', type: 'texte', max: 40 },
      cvTitre: { label: 'CV · titre', type: 'texte', max: 50 },
      cvBouton: { label: 'CV · bouton', type: 'texte', max: 40 },
      yummaNote: { label: 'YümmaDev · petit texte', type: 'texte', max: 40 },
      yummaTitre: { label: 'YümmaDev · titre', type: 'texte', max: 40 },
      yummaIntro: { label: 'YümmaDev · introduction', type: 'long', max: 260 },
      yummaBouton: { label: 'YümmaDev · bouton', type: 'texte', max: 40 },
      contactNote: { label: 'Contact · petit texte', type: 'texte', max: 40 },
      contactTitre: { label: 'Contact · titre', type: 'texte', max: 40 },
      contactTexte: { label: 'Contact · texte', type: 'long', max: 260 },
      formulaireTitre: { label: 'Contact · titre du formulaire', type: 'texte', max: 50 },
      piedDePage: { label: 'Pied de page', type: 'texte', max: 80 },
    },
  },
  profil: {
    titre: 'Profil', type: 'objet',
    champs: {
      nom: { label: 'Nom complet', type: 'texte', max: 80 },
      prenom: { label: 'Prénom affiché', type: 'texte', max: 40 },
      email: { label: 'E-mail de contact', type: 'email' },
      cv: { label: 'Chemin du CV', type: 'chemin' },
      roles: { label: "Ce que tu fais, sous ton nom (s'écrit tout seul, séparé par ·)", type: 'texte', max: 160 },
      presentation: { label: 'Présentation (sous ton nom)', type: 'long', max: 320 },
    },
  },
  chiffres: {
    titre: 'Chiffres', type: 'liste', max: 6, resume: 'texte',
    champs: {
      valeur: { label: 'Valeur (un nombre compte depuis zéro)', type: 'texte', max: 12 },
      texte: { label: 'Texte', type: 'texte', max: 80 },
    },
  },
  etapes: {
    titre: 'Parcours', type: 'liste', max: 10, resume: 'titre',
    champs: {
      quand: { label: 'Lieu et date', type: 'texte', max: 40 },
      titre: { label: 'Titre', type: 'texte', max: 60 },
      texte: { label: 'Texte', type: 'long', max: 300 },
      icone: { label: 'Icône Font Awesome (ex. fa-plane)', type: 'icone' },
      fin: { label: 'Étape actuelle (en orange)', type: 'oui' },
    },
  },
  savoirs: {
    titre: 'Valise', type: 'liste', max: 12, resume: 'nom',
    aide: 'Chaque compétence devient une touche de clavier en 3D, avec son icône et sa couleur (12 au plus). Le texte et les outils s\'affichent sous la touche.',
    champs: {
      nom: { label: 'Nom', type: 'texte', max: 20 },
      icone: { label: 'Icône Font Awesome (ex. fa-network-wired)', type: 'icone' },
      couleur: { label: 'Couleur de la touche', type: 'couleur' },
      texte: { label: 'Texte', type: 'long', max: 200 },
      outils: { label: 'Outils (séparés par ·)', type: 'texte', max: 140 },
    },
  },
  projets: {
    titre: 'Projets', type: 'liste', max: 40, resume: 'nom',
    champs: {
      nom: { label: 'Nom', type: 'texte', max: 40 },
      categorie: { label: 'Catégorie', type: 'choix', choix: CATEGORIES },
      accroche: { label: 'Accroche (sur le panneau)', type: 'texte', max: 60 },
      texte: { label: 'Description', type: 'long', max: 220 },
      outils: { label: 'Technologies', type: 'texte', max: 60 },
      depot: { label: 'Nom du dépôt GitHub (après github.com/SALEH9833/)', type: 'depot' },
      live: { label: 'Adresse du site en ligne (facultatif, https://…)', type: 'url', optionnel: true },
      image: { label: 'Image du projet (capture d\'écran, facultatif)', type: 'image', optionnel: true },
      icone: { label: 'Dessin du téléphone (tracé SVG 80 x 60)', type: 'trace' },
      enLigne: { label: 'Badge EN LIGNE', type: 'oui' },
    },
  },
  cartes: {
    titre: 'YümmaDev', type: 'liste', max: 8, resume: 'titre',
    champs: {
      titre: { label: 'Titre', type: 'texte', max: 50 },
      texte: { label: 'Texte', type: 'long', max: 200 },
      couleur: { label: 'Couleur du timbre', type: 'couleur' },
      cachet: { label: 'Cachet (3 lettres)', type: 'texte', max: 4 },
    },
  },
  formation: {
    titre: 'CV · Formation', type: 'liste', max: 6, resume: 'titre',
    champs: {
      titre: { label: 'Diplôme', type: 'texte', max: 120 },
      lieu: { label: 'École', type: 'texte', max: 120 },
      dates: { label: 'Dates', type: 'texte', max: 30 },
      enCours: { label: 'En cours', type: 'oui' },
    },
  },
  experiences: {
    titre: 'CV · Expériences', type: 'liste', max: 8, resume: 'lieu',
    champs: {
      titre: { label: 'Poste ou type de stage', type: 'texte', max: 60 },
      lieu: { label: 'Entreprise ou projet', type: 'texte', max: 60 },
      dates: { label: 'Dates', type: 'texte', max: 40 },
      texte: { label: 'En une phrase', type: 'long', max: 160 },
    },
  },
  competences: {
    titre: 'CV · Compétences', type: 'liste', max: 8, resume: 'groupe',
    champs: {
      groupe: { label: 'Groupe', type: 'texte', max: 30 },
      liste: { label: 'Outils (séparés par ·)', type: 'texte', max: 160 },
    },
  },
  liens: {
    titre: 'Liens', type: 'liste', max: 8, resume: 'texte',
    champs: {
      icone: { label: 'Icône de marque (ex. fa-github)', type: 'icone' },
      texte: { label: 'Texte', type: 'texte', max: 60 },
      url: { label: 'Adresse (https://…)', type: 'url' },
    },
  },
}

const MOTIFS = {
  email: /^[^\s@<>"]{1,64}@[^\s@<>"]{1,180}\.[a-z]{2,24}$/i,
  chemin: /^\/[A-Za-z0-9._/-]{1,120}$/,
  icone: /^fa-[a-z0-9-]{1,40}$/,
  depot: /^[A-Za-z0-9._-]{1,100}$/,
  trace: /^[MLHVCSQTAZmlhvcsqtaz0-9 .,-]{1,600}$/,
  couleur: /^#[0-9a-fA-F]{6}$/,
  image: /^\/api\/fichier\/projet-[a-z0-9][a-z0-9-]{0,39}(\?v=\d{1,15})?$/,
}

function verifierChamp(nom, def, v) {
  if (def.optionnel && (v === undefined || v === null || (typeof v === 'string' && !v.trim()))) return [undefined]
  if (def.type === 'oui') {
    if (v === undefined || v === null || v === false) return [false]
    if (v === true) return [true]
    return [null, `${nom} : vrai ou faux`]
  }
  if (typeof v !== 'string') return [null, `${nom} : texte attendu`]
  const t = v.trim()
  if (!t) return [null, `${nom} : obligatoire`]
  if (def.type === 'texte' || def.type === 'long') return t.length <= def.max ? [t] : [null, `${nom} : ${def.max} caractères au plus`]
  if (def.type === 'choix') return def.choix.some(([c]) => c === t) ? [t] : [null, `${nom} : choix inconnu`]
  if (def.type === 'url') {
    try { const u = new URL(t); return u.protocol === 'https:' && t.length <= 300 ? [t] : [null, `${nom} : une adresse https:// est attendue`] }
    catch { return [null, `${nom} : adresse invalide`] }
  }
  const motif = MOTIFS[def.type]
  return motif && motif.test(t) ? [t] : [null, `${nom} : format invalide`]
}

function verifierObjet(champs, o) {
  if (!o || typeof o !== 'object' || Array.isArray(o)) return [null, 'objet attendu']
  const propre = {}
  for (const [nom, def] of Object.entries(champs)) {
    const [v, err] = verifierChamp(def.label || nom, def, o[nom])
    if (err) return [null, err]
    if (v === undefined) continue
    if (v !== false || def.type !== 'oui') propre[nom] = v
    if (def.type === 'oui' && v) propre[nom] = true
  }
  return [propre]
}

// Renvoie [donnéesPropres] ou [null, message d'erreur]
export function verifier(cle, valeur) {
  const s = SCHEMAS[cle]
  if (!s) return [null, 'Partie inconnue']
  if (s.type === 'objet') return verifierObjet(s.champs, valeur)
  if (!Array.isArray(valeur)) return [null, 'Liste attendue']
  if (valeur.length > s.max) return [null, `${s.max} éléments au plus`]
  if (s.min && valeur.length < s.min) return [null, `${s.min} éléments au moins`]
  const propre = []
  for (let i = 0; i < valeur.length; i++) {
    const [o, err] = verifierObjet(s.champs, valeur[i])
    if (err) return [null, `Élément ${i + 1}, ${err}`]
    propre.push(o)
  }
  return [propre]
}
