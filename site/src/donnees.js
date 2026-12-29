// Tout le contenu du portfolio est ici.
// Pour ajouter un projet ou changer un texte, on modifie seulement ce fichier.
// Ce sont les valeurs par défaut : ce que tu modifies dans l'administration (yummadev.com/admin) passe devant.

export const PROFIL = {
  nom: 'Saleh Mahamat Saleh',
  prenom: 'Saleh',
  email: 'contact@yummadev.com',
  cv: '/cv.pdf',
  roles: "Étudiant en cybersécurité · Applications web sécurisées · Futur testeur d'intrusion",
  presentation: "Étudiant en cybersécurité à Safi, je conçois des applications web sécurisées dès la première ligne de code. Mon objectif : devenir testeur d'intrusion, pour aider les entreprises à trouver leurs failles avant les autres. Je cherche un stage de trois mois pour avancer vers ce métier.",
}

export const CHIFFRES = [
  { valeur: '12', texte: 'projets sur GitHub' },
  { valeur: 'CCNA', texte: 'certification Cisco' },
  { valeur: '2', texte: 'stages en entreprise' },
  { valeur: '3', texte: 'langues : français, arabe, anglais' },
]

export const ETAPES = [
  { icone: 'fa-graduation-cap', quand: "N'Djaména · 2023", titre: 'Le point de départ', texte: 'Le baccalauréat en poche, avec une envie : comprendre comment marchent les réseaux.' },
  { icone: 'fa-store', quand: "N'Djaména · 2024", titre: 'Premier travail', texte: 'Responsable et caissier chez HYBAH : clients, commandes et équipe.' },
  { icone: 'fa-plane', quand: 'Safi · 2024', titre: 'Cap au nord', texte: 'Diplôme Universitaire de Technologie en Génie informatique, option Sécurité des Systèmes et Réseaux.' },
  { icone: 'fa-briefcase', quand: '2025 · 2026', titre: 'Sur le terrain', texte: 'Stages chez Ciments du Maroc et GITECH Solutions, certification Cisco CCNA.' },
  { icone: 'fa-location-dot', quand: "aujourd'hui", titre: 'Bachelor', texte: "Ingénierie des Systèmes d'Information et Réseaux, École Supérieure de Technologie de Safi, Université Cadi Ayyad.", fin: true },
]

// La valise : autant d'autocollants que tu veux (12 au plus)
export const SAVOIRS = [
  { nom: 'Réseaux', icone: 'fa-network-wired', couleur: '#2b4f86', texte: 'Relier les machines et comprendre comment elles se parlent.', outils: 'Cisco CCNA · routage · VLAN · NAT · DHCP · DNS' },
  { nom: 'Sécurité', icone: 'fa-shield-halved', couleur: '#e8743b', texte: "Protéger les réseaux et les données : pare-feu, détection d'intrusion, audits et certificats.", outils: 'pfSense · Suricata · Kali Linux · Nmap · Wireshark · OpenSSL' },
  { nom: 'Web', icone: 'fa-laptop-code', couleur: '#5c8f3e', texte: 'Des applications complètes, du serveur jusqu’à l’écran, en ligne et installables.', outils: 'React · Next.js · Node.js · Express · Flask' },
  { nom: 'Code', icone: 'fa-code', couleur: '#1d3a66', texte: 'Des programmes clairs, testés et faciles à faire évoluer.', outils: 'JavaScript · Python · Java · PHP · C' },
  { nom: 'Données', icone: 'fa-database', couleur: '#6a55d8', texte: 'Des bases bien rangées derrière chaque application, et des tableaux de bord pour les comprendre.', outils: 'PostgreSQL · MySQL · Oracle · Neo4j · Pentaho · Power BI' },
  { nom: 'Systèmes', icone: 'fa-terminal', couleur: '#2e2118', texte: 'Installer, configurer et durcir des serveurs.', outils: 'Linux (Ubuntu, Fedora, RHEL) · FreeBSD · Windows · VirtualBox · GNS3' },
  { nom: 'DevOps', icone: 'fa-cubes', couleur: '#0f7b8a', texte: 'Mettre une application en boîte et la déployer sans coupure.', outils: 'Docker · Kubernetes · Git · GitHub · Render · Cloudflare' },
  { nom: 'Conception', icone: 'fa-diagram-project', couleur: '#b4601f', texte: 'Penser une application avant de la coder, et organiser le travail d’équipe.', outils: 'UML · design patterns · PERT · Gantt · LaTeX' },
  { nom: 'Vidéos', icone: 'fa-video', couleur: '#d9466f', texte: 'J’explique la sécurité et le web en vidéos courtes, sous le nom YümmaDev.', outils: 'TikTok · Instagram · Facebook · YouTube' },
]

// categorie : 'securite' ou 'web' · icone : tracé SVG dans une boîte de 80 sur 60
export const PROJETS = [
  { categorie: 'securite', nom: 'Bastion pfSense', accroche: 'Le périmètre sous contrôle.', icone: 'M40 6 L66 16 V32 C66 46 54 54 40 58 C26 54 14 46 14 32 V16 Z M28 32 L37 41 L53 24', texte: 'Pare-feu sous pfSense : segmentation, NAT, filtrage fin et DNS sinkholing.', outils: 'pfSense · FreeBSD', depot: 'Securite-Reseau-pfSense' },
  { categorie: 'securite', nom: 'Sentinelle Suricata', accroche: 'Bloquer avant d’alerter.', icone: 'M40 56 a26 26 0 1 1 0.1 0 M40 44 a14 14 0 1 1 0.1 0 M40 32 L58 14 M40 32 a2 2 0 1 0 0.1 0', texte: 'Prévention d’intrusion en coupure : règles sur mesure et blocage d’une attaque en direct.', outils: 'Suricata · iptables', depot: 'Syst-me-de-pr-vention-d-intrusion' },
  { categorie: 'securite', nom: 'GraphSense', accroche: 'Les réseaux vus en graphe.', icone: 'M12 44 L32 16 L52 40 L68 14 M12 44 L52 40 M32 16 L68 14 M12 44 a4 4 0 1 0 0.1 0 M32 16 a4 4 0 1 0 0.1 0 M52 40 a5 5 0 1 0 0.1 0 M68 14 a4 4 0 1 0 0.1 0', texte: 'Projet de fin d’études : transformer un réseau en graphe pour repérer les comptes suspects.', outils: 'Neo4j · Graph Data Science', depot: 'graphsense-pfe' },
  { categorie: 'web', nom: 'Quiz', accroche: 'Apprendre en jouant.', icone: 'M14 10 H66 V50 H14 Z M24 22 H48 M24 32 H40 M24 42 H44 M54 30 L58 34 L64 26', texte: 'Quiz en direct par QR code, examens surveillés, trois langues, installable.', outils: 'React · Express · PostgreSQL', depot: 'quiz', enLigne: true, live: 'https://quiz.salehmahamatsaleh.com' },
  { categorie: 'web', nom: 'Comptoir', accroche: 'La papeterie de Safi, connectée.', icone: 'M16 22 H64 L60 54 H20 Z M28 22 V16 a12 12 0 0 1 24 0 V22 M30 34 H50', texte: 'Boutique et gestion d’une papeterie de Safi, avec une assistante qui remplit les listes scolaires.', outils: 'React · Express · PostgreSQL', depot: 'comptoir' },
  { categorie: 'web', nom: 'NdjamCar', accroche: 'Louer une voiture à N’Djaména.', icone: 'M10 40 V32 L18 20 H58 L68 32 V40 Z M10 40 H70 M22 46 a5 5 0 1 0 0.1 0 M58 46 a5 5 0 1 0 0.1 0 M20 30 H62', texte: 'Location de voitures : réservations, suivi des véhicules et alertes de zone.', outils: 'Next.js · Express · Prisma', depot: 'ndjamcar' },
  { categorie: 'web', nom: 'ANJS', accroche: 'La solidarité, en ligne.', icone: 'M40 50 C 20 38 12 30 12 22 a10 10 0 0 1 28 -6 a10 10 0 0 1 28 6 C 68 30 60 38 40 50 Z', texte: 'Plateforme de l’Association Nova Jeunesse pour la Solidarité : bénévoles, dons, événements.', outils: 'Next.js · Express · Prisma', depot: 'ANJS' },
  { categorie: 'web', nom: 'HYBAH Réservations', accroche: 'Salles et gâteaux en un clic.', icone: 'M16 54 H64 V34 H16 Z M16 44 C 26 40 34 48 40 44 C 46 40 54 48 64 44 M40 34 V24 M40 18 a3 4 0 1 0 0.1 0', texte: 'Réservation de salles et commande de gâteaux, avec annulation automatique.', outils: 'Django · Python', depot: 'hybah-reservations' },
  { categorie: 'web', nom: 'Porte d’Avenir', accroche: 'Les inscriptions simplifiées.', icone: 'M10 26 L40 12 L70 26 L40 40 Z M22 32 V46 C 30 52 50 52 58 46 V32 M70 26 V40', texte: 'Gestion des inscriptions d’un complexe scolaire à N’Djaména.', outils: 'Django · Python', depot: 'PORTE-D-AVENIR' },
  { categorie: 'web', nom: 'Nori', accroche: 'Le soin au naturel.', icone: 'M18 50 C 18 24 38 12 64 12 C 64 38 50 54 22 52 Z M18 50 L46 26', texte: 'Boutique de cosmétiques artisanaux et de bien-être naturel.', outils: 'HTML · Tailwind', depot: 'nori-shop' },
  { categorie: 'web', nom: 'Portfolio et assistant', accroche: 'Mon site, avec un assistant.', icone: 'M12 14 H68 V42 H34 L22 52 V42 H12 Z M24 26 H56 M24 33 H46', texte: 'Mon portfolio actuel, avec un assistant qui répond aux visiteurs.', outils: 'Next.js · Express · Neon', depot: 'portfolio' },
  { categorie: 'web', nom: 'Gestion des notes', accroche: 'Les notes, sans papier.', icone: 'M20 8 H60 V54 H20 Z M28 8 V54 M36 20 H52 M36 28 H52 M36 36 H48', texte: 'Saisie et consultation des notes des étudiants par module.', outils: 'PHP · MySQL', depot: 'NOTEMANAGEMENTS' },
]

export const CARTES = [
  { titre: 'Repérer un faux lien', texte: 'Une série de vidéos sur le phishing : les signes qui trahissent un message piégé.', couleur: '#2b4f86', cachet: 'NDJ' },
  { titre: 'L’injection SQL', texte: 'Comprendre une faille web très connue, et comment les développeurs s’en protègent.', couleur: '#e8743b', cachet: 'SAF' },
  { titre: 'Le quiz en direct', texte: 'Mon application de quiz utilisée en classe, avec un QR code pour rejoindre.', couleur: '#5c8f3e', cachet: 'EST' },
  { titre: 'Travail en équipe', texte: 'Exposé sur React à l’École Supérieure de Technologie de Safi et dépôt GitHub partagé pour une équipe de cinq.', couleur: '#8a5a2b', cachet: 'GIT' },
]

// Mon CV en bref (section du site, avant le contact)
export const FORMATION = [
  { titre: "Bachelor Ingénierie des Systèmes d'Information et Réseaux", lieu: 'École Supérieure de Technologie de Safi, Université Cadi Ayyad', dates: '2026 · 2027', enCours: true },
  { titre: 'Diplôme Universitaire de Technologie, option Sécurité des Systèmes et Réseaux', lieu: 'École Supérieure de Technologie de Safi, Université Cadi Ayyad', dates: '2024 · 2026' },
  { titre: 'Baccalauréat', lieu: "Lycée Porte d'Avenir, N'Djaména", dates: '2022 · 2023' },
]

export const EXPERIENCES = [
  { titre: 'Stage technique', lieu: 'GITECH Solutions', dates: 'Avril · Juin 2026', texte: 'Suivi des présences étudiantes par carte RFID et reconnaissance faciale.' },
  { titre: "Projet de fin d'études", lieu: 'GraphSense', dates: 'Déc. 2025 · Avril 2026', texte: "Repérer les comptes suspects d'un réseau grâce à l'analyse de graphes." },
  { titre: "Stage d'initiation", lieu: 'Ciments du Maroc', dates: 'Juillet 2025', texte: "Outil de gestion des billets du restaurant d'entreprise, de l'analyse à la livraison." },
  { titre: 'Responsable et caissier', lieu: 'Boulangerie HYBAH', dates: '2024', texte: "Clients, commandes et coordination d'équipe." },
]

export const COMPETENCES = [
  { groupe: 'Sécurité', liste: 'pfSense · Suricata · Nmap · Wireshark · OpenSSL · Kali Linux' },
  { groupe: 'Réseaux et systèmes', liste: 'Cisco CCNA · routage · VLAN · Linux · Docker · Kubernetes' },
  { groupe: 'Développement', liste: 'React · Express · Node.js · Python · Java · PHP' },
  { groupe: 'Données', liste: 'PostgreSQL · MySQL · Neo4j · Pentaho · Power BI' },
  { groupe: 'Langues', liste: 'Français · Arabe · Anglais' },
]

// Tous les petits textes du site (titres, boutons, intros), modifiables dans l'administration, onglet Textes
export const TEXTES = {
  accueilNote: "Salut, moi c'est",
  boutonProjets: 'Voir mes projets',
  boutonCv: 'Télécharger mon CV',
  disponible: 'Disponible pour un stage de trois mois',
  badgeTitre: 'Ouvert aux stages',
  badgeTexte: '3 mois · cybersécurité',
  parcoursNote: 'Mon itinéraire',
  parcoursTitre: 'Du Tchad au Maroc',
  valiseTitre: 'Ce que je sais faire',
  valiseAide: 'Glisse ou tape sur une touche',
  projetsNote: 'Mes projets',
  projetsTitre: 'Rapporté du voyage',
  projetsIntro: 'projets publics, du réseau au web.',
  cvNote: "En un coup d'œil",
  cvTitre: 'Mon CV en bref',
  cvBouton: 'Télécharger le CV en PDF',
  yummaNote: 'En dehors des cours',
  yummaTitre: 'YümmaDev',
  yummaIntro: "Ma marque de vidéos courtes : j'explique la cybersécurité et le développement web simplement, pour que chacun sache se protéger en ligne.",
  yummaBouton: 'Voir les vidéos @yummadev',
  contactNote: 'Prochaine destination',
  contactTitre: 'Ton équipe ?',
  contactTexte: 'Je cherche un stage de trois mois en cybersécurité, en réseaux ou en développement web sécurisé. Écris-moi, je réponds vite.',
  formulaireTitre: 'Laisse-moi un message',
  piedDePage: 'Conçu et développé par YümmaDev',
}

export const LIENS = [
  { icone: 'fa-github', texte: 'GitHub · SALEH9833', url: 'https://github.com/SALEH9833' },
  { icone: 'fa-linkedin', texte: 'LinkedIn · Saleh Mahamat Saleh', url: 'https://www.linkedin.com/in/saleh-mahamat-saleh-1bb8632b0/' },
  { icone: 'fa-tiktok', texte: 'TikTok · @yummadev', url: 'https://www.tiktok.com/@yummadev' },
  { icone: 'fa-instagram', texte: 'Instagram · @yummadev', url: 'https://www.instagram.com/yummadev' },
]
