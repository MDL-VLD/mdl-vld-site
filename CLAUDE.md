# MDL Viollet-le-Duc · contexte projet (pour Claude Code)

Ce fichier donne le contexte du projet. Lis-le avant toute modification.

## Ce qu'est le projet
Site web de la Maison des Lycéens du Lycée Viollet-le-Duc (association loi 1901, Villiers-Saint-Frédéric). Domaine : mdl-vld.fr. Tout le contenu est géré par le bureau depuis une page d'admin, sans toucher au code. Hébergement 100 % gratuit.

## Stack
- Pages HTML/CSS/JS statiques (vanilla, pas de framework, pas de build).
- Base de données : Supabase (projet ksvqjbcnqphnyxfpjhvz.supabase.co). Lecture publique via la cle PUBLISHABLE (deja dans le code, c'est normal : elle est publique par conception, la securite vient des regles RLS). NE JAMAIS mettre la cle service_role dans le site.
- Script commun : assets/site.js (recherche, PWA, correctifs responsive globaux) charge sur toutes les pages.
- Hebergement : Cloudflare Pages, connecte au depot GitHub. Un push sur la branche main declenche le deploiement en production.
- PWA : manifest.json + sw.js (service worker "reseau d'abord"). Si tu modifies des fichiers mis en cache, incremente la version du cache dans sw.js (ex. mdl-rt-v3 -> v4).
- Emails du formulaire de contact + agenda .ics : Edge Functions Supabase (Deno), secrets cote serveur uniquement.

## Pages principales
index (accueil), apropos, bureau, evenements, planning (agenda), actu (articles), galerie, documents, partenaires, merch, concours-logos, adherer (HelloAsso), contact, faq, admin (cachee), + pages legales.

## Conventions (IMPORTANTES, a respecter partout)
- JAMAIS de tirets longs (— ou –) dans le contenu ni les commits. Utiliser le point median (·), des virgules, ou des traits d'union courts (-).
- Pas d'emojis dans l'admin (icones SVG a la place).
- Images ajoutees via l'admin : converties en WebP a l'upload. Garder ce comportement.
- Pas de visage d'eleve mineur reconnaissable sur les parties publiques (droit a l'image).
- Toute nouvelle table Supabase : activer RLS + ajouter les GRANTs (anon lecture ; authenticated/service_role ecriture) sinon l'API ne la voit pas (regle du 30/10/2025).
- Verifier le JavaScript de chaque page avant de livrer (une erreur de syntaxe casse tout le script de la page).

## Design (objectif actuel)
Palette magenta/prune sur-mesure, polices Syne (titres) + DM Sans (texte). Le site est deja soigne (vraies photos du lycee, accessibilite, mode sombre). On est en mode POLISH, pas refonte : micro-animations sobres, raffinage couleurs/typo, retrait des eventuels tics d'IA. Ne pas casser l'identite ni le fonctionnement de l'admin/Supabase.

## Deploiement
- Travailler sur une branche dediee (ex. refonte-accueil), jamais directement sur main.
- Cloudflare Pages cree une preview automatique pour chaque branche poussee (URL de previsualisation), sans toucher a la production.
- Quand c'est valide : fusionner la branche dans main -> deploiement en production.

## Historique
Le site a ete construit et ameliore par etapes (voir roadmap-mdl-vld.md si present dans le depot). Demander un recapitulatif avant de commencer si besoin.

## État actuel et priorités (audit responsive du 5 nov 2026)

Un audit responsive complet a été fait (20 pages × 16 formats × 8 modes). Détail dans audit-responsive.md s'il est présent. À corriger PAR ORDRE, sur une branche dédiée, sans rien pousser avant validation :

1. BUG MODE SOMBRE (priorité absolue) : en mode sombre, la variable --prune devient claire, donc tout bloc qui l'utilise comme FOND devient clair avec du texte blanc dessus (illisible). Cas le plus visible : l'encadré « Une idée d'événement ? » (evenements.html). Correction : créer une variable de fond dédiée au sombre, distincte de --prune, et l'utiliser pour ces fonds. Même défaut quand --prune sert de couleur de TEXTE en sombre (magenta à 1,2:1) sur FAQ, Contact, CGU, À propos, Bureau, Événements.
2. Agenda sur téléphone (320-600px) : la rangée de boutons (dont « S'abonner ») déborde hors de l'écran. Les faire passer à la ligne. En mode dyslexie, le calendrier déborde aussi à droite jusqu'en 820px.
3. Panneau d'accessibilité (téléphone paysage + dyslexie, et agenda 600-768px) : le haut sort de l'écran, options inaccessibles. Lui donner une hauteur max + défilement interne.
4. Footer (toutes pages) : contrastes sous le seuil (ligne légale 3,8:1, titres de colonnes 4,47:1, bouton doré « Avis Google »), zones tactiles < 24px. Et textes < 11px : « MAISON DES LYCÉENS » sous le logo (8,5-9,5px), étiquettes et « TERMINÉ » des cartes (10px), libellés agenda (10,5px).
5. Titres coupés sur mobile (ex. le « s » d'« Événements » à 360px) : réduire la taille des titres de bandeau sur téléphone.
6. Cartes qui débordent en dyslexie sur téléphone (320-375px) : gouvernance (À propos), partenaires, bureau.

Rappels : ne pas casser Supabase ni l'admin, garder l'identité magenta/prune et Syne + DM Sans, pas de tirets longs, pas d'emojis. La nav et le footer sont copiés sur toutes les pages : les corriger partout de façon identique.
