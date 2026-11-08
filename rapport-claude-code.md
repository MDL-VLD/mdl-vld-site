# Rapport Claude Code · sauvegarde de contexte

Dernière mise à jour : 8 novembre 2026

## Dépôt local

- Dépôt git LOCAL (sans remote), copie complète du site mdl-vld.fr.
- `main` : état initial (commit 4a76374).
- `correctifs-responsive` : tous les correctifs de l'audit responsive (19 commits, vérifiés dans Chrome, NON déployés).
- `design-polish` : créée le 8 nov 2026 à partir de `correctifs-responsive`. Branche de travail pour l'amélioration de la direction artistique. Rien n'est poussé.
- Mise en ligne prévue plus tard : reporter les fichiers modifiés dans le vrai dépôt GitHub (Cloudflare Pages déploie `main`).

## Déjà fait sur correctifs-responsive

1. Mode sombre : variables dédiées `--prune-bg` (fond prune, #1b1426 en sombre) et `--accent-txt` (texte d'accent, #f3b9e2 en sombre), utilisées à la place de `--prune` partout où il servait de fond ou de texte d'accent.
2. Agenda mobile : boutons qui passent à la ligne, colonnes du calendrier égales, plus de débordement en dyslexie.
3. Panneau d'accessibilité : hauteur max + défilement interne (téléphone paysage, dyslexie).
4. Footer : contrastes >= 4,5:1, zones tactiles >= 24px, textes >= 11px.
5. Titres de bandeau : taille ajustée pour qu'aucun mot ne soit coupé sur téléphone.
6. Cartes en dyslexie sur téléphone : plus de débordement ; cartes d'événements en 1 colonne sous 430px.
7. Divers : lien « Aller au contenu » en double supprimé, alignements à 1280px, admin lisible à 320px, boutons flottants plus discrets sur téléphone, étiquette « Terminé » et signature du témoignage au-dessus de 4,5:1, pas de coupure dans « 2025-2026 » ni « Envoie-nous ».
8. Service worker : cache `mdl-rt-v4`.

## Points de vigilance connus

- Images référencées par Supabase mais à vérifier sur GitHub avant fusion (voir audit-responsive.md, section 1.1). Elles sont désormais présentes dans `assets/` en local.
- Tester localement : `python -m http.server 8765` à la racine, puis http://127.0.0.1:8765/. Le thème se force via `localStorage['mdl-a11y']` (`{"dark":true}` ou `{"dark":false}`).

## Design polish (en cours)

- Étape 1 : audit design fait le 8 nov 2026 (skills unslop + design-taste-frontend), accueil, Événements, À propos, en clair et en sombre.
- Étape 2 : direction artistique proposée. Décision du 8 nov : on fait d'abord les corrections concrètes du site, la direction artistique plus large (étiquette de date façon billet, etc.) viendra ensuite.
- Étape 3 (faite le 8 nov, non poussée) : nouvelle feuille commune `assets/polish.css`, chargée dans le <head> de toutes les pages sauf admin (règles préfixées par `html` pour passer devant les styles de page sans !important). Contenu :
  - Fraunces retirée (lien Google Fonts + `--serif` redirigé vers DM Sans) ; mots d'accent des titres en Syne, couleur conservée, sans italique.
  - Titres en Syne 700 au lieu de 800 ; plus de point final coloré (`<span class="dot">`) ; « Nos événements » en casse normale.
  - Petits libellés en casse normale (plus de MAJUSCULES espacées), y compris titres de colonnes du footer et « Terminé ».
  - Plus d'apparition au défilement (.rv neutralisé) ni de compteur animé ; une seule entrée douce du bandeau au chargement (désactivée si « réduire les animations »).
  - Micro-interactions : bouton qui s'enfonce au clic, carte qui monte de 2px, affiche qui zoome à 1,03.
  - Footer : bouton « Laisser un avis Google » en contour clair (classe `.foot-avis`) au lieu du doré.
  - Accueil : 2 boutons dans le bandeau (« Découvrir la MDL » retiré, le lien « Comment ça marche » reste plus bas).
  - Tutoiement partout : « Fais vivre ton lycée », « On te répond » (articles d'actu inchangés).
  - Cache du service worker : mdl-rt-v5.
- Étape 4 (8 nov) : revue page par page des 19 pages publiques, en clair et en sombre, à 1280 et 375px. Contrôle automatique : contraste, texte < 11px, MAJUSCULES, italique, graisse 800, points finaux, tirets longs, images sans alt, débordement. Tout passe. Corrigé : photo `assets/lycee-4.jpg` enregistrée couchée (aussi de travers en production, à reporter dans GitHub), libellés des bandeaux photo en blanc (le rose descendait vers 3,5:1 sur les zones claires), « ★ Vainqueur » devenu « Vainqueur ».
- Étape 5 (8 nov) : admin, lien « Retour au site » sous le formulaire de connexion. Contact, bouton « Laisser un avis Google » doré passé en bouton à contour (`.cta-ghost` dans polish.css). À propos : missions en rangées (plus de cartes 01 02 03), gouvernance en chaîne de trois instances (AG > CA > Bureau, verticale sur téléphone ; les puces de rôles sont intégrées au schéma), grande photo `lycee-facade.jpg` entre l'intro et les missions. Citation du professeur gardée sur À propos seulement (retirée de l'accueil).
- Gouvernance corrigée le 8 nov d'après le bureau : l'AG élit le bureau ; les membres du bureau sont membres de droit du CA ; le CA = bureau + adhérents responsables de pôles (communication, matériel...). Flèches retirées du schéma pour ne pas suggérer une chaîne d'élection.
- Responsables de pôles : désignés au cas par cas par l'AG, le CA ou le bureau (texte À propos mis à jour).
- Séparation des sections (8 nov) : en sombre, --paper2 passe à #241c2e (avant #1c1524, invisible), blocs « Rejoins » et annonce teintés #2a1630 ; en clair, trait fin entre « Envie d'en faire partie » et la FAQ (À propos) et avant la FAQ d'Adhérer (classe .sep). Contrôle automatique : plus aucune paire de sections voisines indiscernable.
- Le texte de l'annonce « Les adhésions 2026-2027 sont ouvertes ! » vient de l'admin (table parametres), à modifier depuis l'admin si on veut retirer le point d'exclamation. Les chiffres de l'accueil aussi.
- Skills globales installées : frontend-design, unslop, design-taste-frontend, animate.
- Skills supplémentaires proposées (non installées) : webapp-testing (officielle Anthropic). Pas de skill de mémoire dans awesome-claude-skills ; la mémoire passe par ce fichier + CLAUDE.md + la mémoire native de Claude Code.

## Rappels

Garder magenta/prune, Syne + DM Sans. Pas de tirets longs, pas d'emojis. Ne casser ni Supabase ni l'admin. Incrémenter le cache de sw.js si des fichiers mis en cache changent. Vérifier le JS de chaque page avant de livrer.

## Direction artistique · fichier Figma (8 nov 2026)

Fichier : https://www.figma.com/design/FZ5H3Fr6QlwtoKeQvpxKVE (« Maison des Lycéens du Lycée Viollet-le-Duc (MDL VLD) · BRAND IDENTITY », équipe étudiante de ewan.foucaud). Organisation et nomenclature reprises du fichier AE3IS / BDE Solaris.

- Pages 00 · COVER à 10 · SIGNAGE. 01 · BRAND GUIDELINES : 20 planches 842 x 595 (« NN · Titre »).
- Variables : collection Primitives (17 couleurs) + collection Couleurs (modes Clair / Sombre, mêmes valeurs que le site, syntaxe web var(--paper), var(--mg)...). Styles de texte Texte/Display XXL à Texte/Micro (Syne + DM Sans).
- Logo : le logo actuel reste officiel (planche 04). Proposé : logo redessiné en vectoriel (même maison, MDL dans le toit, porte entrouverte à la place des personnages) + pistes A Pignon, B Cadre, C Pastille (avatar et icône). Décision à prendre par le bureau.
- Concept : la maison (toit à 45°, cadre photo pignon), le billet (étiquette de date, composant Billet / Date), le lycée réel (photos du site, pas de visage d'élève).
- Supports : cartes de visite, flyers A5, programme A3 plié, 5 systèmes de posts/story, 6 mockups, merch, captures du site, icônes, signature e-mail, affiche A3, kakemono, plaque de porte, fléchage.
- Aucune image générée par IA : toutes les photos et affiches viennent du site.
- À compléter : emplacement du local MDL (fléchage), dates exactes de l'année (programme indicatif), choix du logo.

## Logo et mockups · révision (8 nov 2026, suite)

- Décision : on garde le logo actuel. Il est vectorisé fidèlement (tracé vtracer de l'image d'origine, couleur unique #7D0F64) en trois versions : complet, sans le nom du lycée (maison + personnages), maison seule. Fichiers : assets/logo/*.svg + variantes (noir, blanc, magenta) + jeu d'icônes web dans assets/logo/maison/ (favicon.ico, icon-192/512, apple-touch-icon, site.webmanifest). Pas encore branchés sur le site.
- Figma : composants refaits (Logo / Complet, Sans nom du lycée, Maison seule, Horizontal, Empilé, Négatif, Complet · Négatif, Pastille, Tampon, Icône d'application). Pistes A et B supprimées. Planches 04 (logo principal), 05 (vectorisation avant/après), 07 (déclinaisons), 09 mises à jour.
- Mockups : six rendus matière (cartes, affiche au mur, tote bag, t-shirt, badges, téléphones) faits en HTML/SVG rendu par Chrome, sans IA ; sources hors dépôt (scratchpad), images dans Figma 07 · MOCKUPS.
- Skills installées le 8 nov : logo-design (kaankiziltug), brand-ideation, creative-direction, brand-identity, brand-style-guide, art-direction (rampstackco), impeccable (fichiers seuls, sans hook ni moteur). Aucune skill de mockup fiable trouvée.
- Reste à faire : brancher les nouvelles icônes sur le site si validé, revoir les autres planches qui citent encore des éléments à vérifier, mockups flyers/programme à refaire dans le même style.
