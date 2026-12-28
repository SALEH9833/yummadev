# YümmaDev, portfolio de Saleh Mahamat Saleh

Site personnel en ligne sur yummadev.com. Il présente mon parcours du Tchad au Maroc, ce que je sais faire, mes projets, mes vidéos YümmaDev et un moyen de me contacter.

Je suis étudiant en Bachelor Ingénierie des Systèmes d'Information et Réseaux à l'École Supérieure de Technologie de Safi (EST Safi), Université Cadi Ayyad.

## Technologies

React 19 et Vite pour le site.
Three.js pour les touches de clavier en 3D, chargé seulement quand la section arrive à l'écran.
Polices et icônes servies par le site lui même, sans appel à un service externe.
Hébergement sur Cloudflare Pages.

## Organisation

site : le portfolio public.
site/src/donnees.js : tout le contenu (étapes, projets, cartes postales, liens). Pour ajouter un projet, on modifie seulement ce fichier.
site/src/composants : une partie de la page par fichier.
site/public/_headers : les en têtes de sécurité envoyées par Cloudflare (CSP, HSTS, protection contre l'intégration dans un cadre).

Un site d'administration viendra plus tard dans un dossier à part, pour gérer le contenu sans toucher au code.

## Lancer le projet

npm install
npm run dev

Le site s'ouvre sur http://localhost:5173.

## Vérifier avant de pousser

npm run lint
npm run build

## Déploiement

Cloudflare Pages construit le site à chaque push sur main.
Répertoire racine : laisser vide
Commande de build : npm run build
Dossier de sortie : site/dist

## Versions

v1.0.0 : première version du portfolio (accueil avec photo animée, itinéraire, valise en 3D, projets, YümmaDev, contact).
v1.0.1 : CV téléchargeable (version web sans numéro de téléphone) et vrai lien LinkedIn.
v1.1.0 : la page bouge davantage. Les chiffres comptent et brillent, l'itinéraire se trace avec un avion au fil du défilement, les titres manuscrits s'écrivent sous les yeux, et le contact devient un ciel de nuit avec un avion qui décolle de Safi, un bouton pour copier l'adresse et des boutons ronds pour les réseaux.
