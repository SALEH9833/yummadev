# YümmaDev, portfolio de Saleh Mahamat Saleh

Site personnel en ligne sur yummadev.com. Il présente mon parcours du Tchad au Maroc, ce que je sais faire, mes projets, mes vidéos YümmaDev et un moyen de me contacter.

Je suis étudiant en Bachelor Ingénierie des Systèmes d'Information et Réseaux à l'École Supérieure de Technologie de Safi (EST Safi), Université Cadi Ayyad.

## Technologies

React 19 et Vite pour le site.
Three.js pour les touches de clavier en 3D de la valise, chargé seulement quand la section arrive à l'écran. Inclinaison 3D des cartes en CSS.
Polices et icônes servies par le site lui même, sans appel à un service externe.
Hébergement sur Cloudflare Pages.

## Organisation

site : le portfolio public.
site/src/donnees.js : tout le contenu (étapes, projets, cartes postales, liens). Pour ajouter un projet, on modifie seulement ce fichier.
site/src/composants : une partie de la page par fichier.
site/public/_headers : les en têtes de sécurité envoyées par Cloudflare (CSP, HSTS, protection contre l'intégration dans un cadre).

functions : l'API (Cloudflare Pages Functions). /api/contenu donne le contenu public, /api/admin permet de le modifier.
lib : le code partagé par l'API et l'administration (règles de validation, base de données, vérification de la connexion).
site/admin.html et site/src/admin : la page d'administration, sur yummadev.com/admin.

## Administration

Le contenu modifié dans l'administration est enregistré dans une base Cloudflare D1 (une ligne par partie : projets, parcours, valise, expériences, formation, compétences, YümmaDev, chiffres, liens, profil, textes). L'onglet Textes permet de changer tous les titres, boutons et introductions du site. Si une partie n'a jamais été modifiée, le site affiche les valeurs de site/src/donnees.js.

La page /admin et l'API /api/admin sont protégées par Cloudflare Access : seule l'adresse e-mail autorisée reçoit un code de connexion. L'API revérifie en plus le jeton signé par Access (signature, audience, émetteur, expiration, e-mail) et refuse tout si la configuration est incomplète. Chaque modification est validée côté serveur (longueurs, adresses en https, formats) avant d'être enregistrée.

La photo et le CV envoyés depuis l'administration sont rangés dans la même base, et servis par /api/fichier/photo et /api/fichier/cv. Leur type est vérifié à partir des premiers octets du fichier, pas de son nom. Chaque projet peut aussi recevoir une capture d'écran depuis l'onglet Projets : elle est réduite et convertie en WebP dans le navigateur, puis servie par /api/fichier/projet-nom. Sans image, le dessin du téléphone reste affiché.

## Visiteurs et vie privée

L'onglet Visiteurs de l'administration montre l'audience par pays et par région. Le site ne garde qu'un compteur par jour, pays et région (fourni par Cloudflare au moment de la visite) : aucune adresse IP, aucun cookie, aucune empreinte. Les visites ne sont pas comptées quand le navigateur demande de ne pas être suivi (Do Not Track ou Global Privacy Control). Les compteurs sont effacés après 13 mois.

Une adresse e-mail n'est jamais déduite d'une visite. Elle n'arrive que si la personne remplit le formulaire de contact et coche la case d'accord. Les messages sont visibles dans le même onglet, avec un bouton pour répondre et un bouton pour les effacer. Ils sont effacés après 2 ans. Le formulaire a un champ piège et un délai minimum contre les robots, et une limite de 20 messages par heure.

L'onglet Trafic affiche les statistiques Cloudflare Web Analytics du portfolio et du quiz (pays, appareils, systèmes, navigateurs, sources, pages). Il lit l'API GraphQL de Cloudflare avec les variables CF_API_TOKEN (secret, droit Account Analytics Read), CF_ACCOUNT_ID, CF_SITE_PORTFOLIO et CF_SITE_QUIZ. Le jeton reste sur le serveur.

La page /confidentialite explique tout cela aux visiteurs (loi marocaine 09-08 et RGPD).

Variables à définir dans Cloudflare Pages : ACCES_EQUIPE (le domaine de l'équipe Zero Trust, par exemple nom.cloudflareaccess.com), ACCES_AUD (l'identifiant Audience de l'application Access) et ADMIN_EMAIL. Liaison D1 : DB.

Pour tester l'administration sur son ordinateur : créer un fichier .dev.vars avec MODE_LOCAL=oui, puis npm run dev:complet et ouvrir http://localhost:8788/admin. Ce mode ne marche que sur localhost et ce fichier n'est jamais envoyé sur GitHub.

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
v1.2.0 : administration sur yummadev.com/admin (projets, parcours, valise, YümmaDev, chiffres, liens, profil), base Cloudflare D1, connexion par Cloudflare Access.
v1.3.0 : la valise devient une valise d'autocollants, les panneaux de projets s'inclinent en 3D au survol, une section Mon CV en bref résume formation, expériences et compétences, la présentation sous le nom s'écrit toute seule, la barre du haut reste toujours visible et le CV à télécharger tient sur une page. Tout est modifiable dans l'administration. Three.js est retiré, le site est plus léger.
v1.3.1 : CV d'une page, barre du haut toujours visible, projets en grille avec inclinaison 3D.
v1.4.0 : retour des touches de clavier en 3D dans la valise, une par compétence, avec l'icône et la couleur choisies dans l'administration (jusqu'à 12). Les outils de chaque compétence s'affichent sous la touche. Les compétences du CV en bref sont rangées en cartes.
v1.5.0 : onglet Photo et CV dans l'administration pour remplacer la photo du site et le CV téléchargeable (vérification du vrai type de fichier, taille limitée, retour possible à l'original). Retour de la première photo par défaut.
v1.5.1 : vraie carte d'aperçu pour les partages de lien (og.jpg, 1200 x 630), photo par défaut en meilleure qualité.

v1.6.0 : logo YD, polices simples pour les grands titres, rôles en étiquettes fixes, cartes projets avec technologies et liens GitHub, En ligne et Partager en haut, tous les textes modifiables dans l'administration, onglet Visiteurs (audience anonyme par pays et région, messages laissés avec accord), formulaire de contact et page Confidentialité.

v1.6.1 : nom de la touche 3D affiché dans une étiquette sous les touches (plus de texte caché derrière), une seule touche à la fois sur téléphone, plus de points verts à côté de la disponibilité.

v1.7.0 : touches 3D plus grandes qui tournent en boucle (après la dernière on revient à la première), nom de la touche sans cadre, tableau de bord dans l'administration (visites, messages, tâches, raccourcis), menu rangé par groupes, recherche et filtres, drapeaux des pays, export des messages en CSV, et images des projets à ajouter depuis l'administration.

v1.8.0 : administration avec une vraie barre latérale (tiroir sur téléphone et tablette), fil d'Ariane, état des modifications, déconnexion automatique après 15 minutes sans activité avec une minute pour rester connecté, et en-tête du site corrigé sur téléphone.

v1.9.0 : onglet Trafic dans l'administration avec les statistiques Cloudflare Web Analytics du portfolio et du quiz : visites, pages vues, pays, appareils, systèmes, navigateurs, sources et pages. Styles des barres et des filtres rétablis.

v1.9.1 : la déconnexion (bouton ou délai de 15 minutes) ferme aussi la session Cloudflare Access de l'équipe, pour que le code soit redemandé à la reconnexion.
