# Audit responsive et accessibilité · mdl-vld.fr

Date : 5 novembre 2026
Branche auditée : `polish-accueil` (l'accueil inclut déjà le polish ; les autres pages sont identiques à `master`)
Statut : audit seulement, aucune correction appliquée en dehors de l'accueil

## Résumé

- **2 560 combinaisons testées** : 20 pages × 16 formats d'écran × 8 modes d'affichage.
- **Ce qui fonctionne partout** : le menu burger s'ouvre, défile et ne coupe aucun lien ; la barre de navigation tient sur une ligne de 1280 à 2560px ; aucun texte de bouton n'est rogné ; le mode dyslexie + grand texte bascule bien en menu burger.
- **4 problèmes prioritaires** : images absentes du dossier local, encadré illisible en mode sombre (Événements), boutons de l'agenda hors écran sur téléphone, panneau d'accessibilité coupé sur téléphone en paysage.
- **La plupart des autres défauts viennent de 5 causes communes** (voir « Plan de correction ») : quelques corrections partagées suffisent à en régler la majorité.

## Méthode

Chrome headless piloté par script (protocole DevTools), avec pour chaque combinaison :

| Vérification | Seuil |
|---|---|
| Débordement horizontal | élément qui sort de l'écran sans conteneur qui le masque |
| Mot coupé | un mot de 4 lettres ou plus réparti sur deux lignes (titres, liens, boutons) |
| Texte rogné | contenu plus large ou plus haut que sa boîte masquée |
| Texte trop petit | taille effective < 11px |
| Contraste | < 4,5:1 (texte normal) ou < 3:1 (texte ≥ 24px ou gras ≥ 18,66px), WCAG AA |
| Zone tactile | < 24 × 24px sur écran < 820px (liens dans un paragraphe exclus) |
| Barre de navigation | liens sur plusieurs lignes, logo qui chevauche les liens |
| Menu burger | ouverture, débordement, items rognés |
| Panneau d'accessibilité | entièrement visible à l'écran |
| Images | image cassée |

**Formats (px)** : 320×568 (iPhone SE 1re gén.), 360×800 (Android), 375×667 (iPhone SE), 390×844 (iPhone 14), 430×932 (iPhone Pro Max), 844×390 (téléphone en paysage), 600×960 (petite tablette), 768×1024 (iPad portrait), 820×1180 (iPad Air), 1024×768 et 1180×820 (tablettes en paysage), 1280×800 et 1366×768 (portables), 1440×900 (MacBook), 1920×1080 et 2560×1440 (écrans de bureau).

**Modes** : clair, sombre, dyslexie, grand texte, contraste renforcé, dyslexie + grand texte, sombre + contraste, TOUT (sombre + dyslexie + grand texte + contraste).

**Faux positifs écartés** (vérifiés à l'œil sur captures ou dans Chrome) :
- « liens de nav sur plusieurs lignes » de 1280 à 2560px : les liens n'ont simplement pas la même hauteur, la barre est correcte ;
- débordement du footer en mode grand texte à 320 et 360px : artefact du zoom CSS, le footer s'affiche correctement ;
- contraste des titres posés sur une photo (bandeaux en téléphone paysage et en 1920px) : texte blanc sur photo assombrie, lisible ;
- champ anti-spam caché du formulaire de contact.

**Limites** : Chrome uniquement (Safari iPhone et Firefox non testés) ; le contraste du texte sur photo n'est pas mesuré ; les pages ont été testées avec les données Supabase réelles du 5 novembre 2026.

## 1. Priorité haute

### 1.1 Dossier local incomplet par rapport à la production

Ces images sont référencées par la base Supabase, servies par mdl-vld.fr (vérifié : réponse `image/jpeg`), mais **absentes du dossier local** :

- `assets/affiche-octobrose.jpg` (Actualités)
- `assets/concours-logo-01.jpg` à `concours-logo-07.jpg` (Concours de logos)
- `assets/photo-course-banniere.jpg`, `assets/photo-course-tshirt.jpg` (Galerie)

**Risque** : si le site est redéployé depuis ce dossier, ces images disparaissent de la production. À vérifier sur GitHub avant toute fusion dans `main`.

### 1.2 Mode sombre : encadré « Une idée d'événement ? » illisible

- Page : `evenements.html` (styles ligne 180)
- Texte blanc sur fond gris clair, contraste **1,22:1**, sur tous les formats, dès que le mode sombre est actif.
- Cause : `.ideabox{background:var(--prune)}`, or le mode sombre redéfinit `--prune` en `#ece7ea` (clair). Tout bloc qui utilise `--prune` comme couleur de fond devient clair en mode sombre.

### 1.3 Agenda : boutons hors écran sur téléphone

- Page : `planning.html`
- De 320 à 600px, dans tous les modes, les boutons « ↓ Télécharger » et « S'abonner (auto) » sortent à droite de l'écran. Le défilement horizontal étant bloqué, ils sont **inaccessibles**.
- En mode dyslexie, la grille du calendrier déborde aussi à droite (la colonne du dimanche est coupée) à 320, 768, 820 et 844px. Les colonnes prennent des largeurs inégales selon leur contenu.

### 1.4 Panneau d'accessibilité coupé sur téléphone en paysage

- Toutes les pages, en 844×390 avec la dyslexie active (seule ou combinée) : le haut du panneau dépasse de 64px au-dessus de l'écran, les premières options ne sont pas atteignables.
- Même défaut sur l'agenda en 600 et 768px.

## 2. Priorité moyenne

### 2.1 Magenta utilisé comme texte en mode sombre

Le magenta `#7d0f64` posé sur fond sombre donne un contraste de 1,8:1 environ. L'accueil est déjà corrigé avec une variable dédiée (`--accent-txt`). Pages restantes :

| Page | Éléments |
|---|---|
| apropos | numéros 01 à 03, étiquettes « Instance 1 à 3 », « association loi 1901 », mots en italique (Présidence, Trésorerie), « Objet officiel de l'association » |
| bureau | rôles (Président, Co-Président, Trésorière, Secrétaire Générale, Vice-Trésorier) |
| evenements | étiquette « À toi de jouer » (1,34:1) |
| faq, contact, cgu, cgv, mentions-legales | liens « Voir la FAQ complète », « nous écrire », « contact@mdl-vld.fr », liens vers les pages légales |
| actu, adherer, partenaires, 404 | « Lire → », « Ouvre-le sur HelloAsso », « Voir → », « Erreur 404 », « Voir l'agenda » |

### 2.2 Mots coupés en deux sur téléphone

- **Titres de bandeau** (taille ~34px à 360px) : « Événements » et « Documents » (dernière lettre seule à la ligne), « Questions fréquentes », « Politique de confidentialité », « Conditions générales d'utilisation / de vente », et en grand texte « Actualités », « Partenaires », « Mentions légales ».
- **Cartes d'événements en 2 colonnes** (`evenements.html`, 320 à 430px) : « Terminales », « Halloween », « l'Élégance », « Carnaval », « Journée ».
- **Documents** : « Statuts de l'association », « Règlement intérieur ».
- **Contact** : l'adresse « contact@mdl-vld.fr » en dyslexie ou grand texte.
- **Pages légales** en dyslexie + grand texte à 320px : plusieurs titres de section.

### 2.3 Cartes qui débordent en mode dyslexie sur téléphone

- `apropos.html` : les 3 cartes d'instances, de 320 à 375px.
- `partenaires.html` : les cartes partenaires, de 320 à 375px (dyslexie et/ou grand texte).
- `bureau.html` : les cartes membres à 320px (dyslexie + grand texte).

### 2.4 Footer peu lisible (toutes les pages)

- Ligne du bas (©, « Fait par les lycéens », liens légaux) : **3,79:1**.
- Titres de colonnes « Le site / Participer / Ressources » : **4,47:1** (juste sous le seuil).
- Bouton « ★ Laisser un avis Google », blanc sur doré `#c9a84c` : **2,29:1**.

### 2.5 Texte trop petit

- « MAISON DES LYCÉENS » sous le logo : 8,5 à 9,8px, sur toutes les pages.
- `evenements.html` : étiquettes des cartes (Soirée, Festif…) 10,5px, « TERMINÉ » 10px.
- `planning.html` : libellés dans le calendrier (« Vacances de la Toussaint », « 11 novembre ») 10,5px.

### 2.6 Zones tactiles trop petites sur téléphone (< 24px)

- Toutes les pages : liens légaux du footer, « Espace membres », icônes sociales du footer (YouTube), lien « Site du lycée ».
- Fil d'Ariane « Accueil » (17 pages).
- `partenaires.html` : liens Instagram (@cvl.vld, @ambassadeurs_vld…) et « Voir → ».
- `bureau.html` : icônes de réseaux sociaux des membres.
- `index.html` : « Tous les événements → ».

## 3. Priorité basse

- **Bouton d'accessibilité flottant** : il recouvre parfois du contenu sur téléphone (ex. bouton « Ouvrir » de Documents à 375px).
- **Alignement des pages intérieures** à 1280px : le titre du bandeau est à 40px du bord, le logo à 78px et le texte à 72px.
- **Admin** à 320px en grand texte : page 14px plus large que l'écran.

## 4. Plan de correction proposé

Cinq corrections communes règlent la majorité des points :

1. **Variable de fond dédiée au mode sombre** au lieu de `--prune` pour les blocs foncés (1.2) ; vérifier les autres blocs qui utilisent `--prune` en fond.
2. **Variable de texte d'accent** (`--accent-txt`, déjà créée sur l'accueil) appliquée à toutes les pages (2.1).
3. **Taille des titres de bandeau sur téléphone** réduite pour que le mot le plus long tienne, et titres de cartes en 1 colonne sous 430px (2.2, 2.3).
4. **Agenda** : boutons qui passent à la ligne sous 600px, colonnes du calendrier de largeur égale (`minmax(0,1fr)`) (1.3).
5. **Panneau d'accessibilité** avec une hauteur maximale et un défilement interne (1.4), **footer** plus contrasté avec des liens plus grands (2.4, 2.6), sous-titre du logo à 11px minimum (2.5).

Rappel des règles du projet : pas de tiret long, pas d'emoji dans l'admin, incrémenter la version du cache dans `sw.js` si des fichiers en cache changent, vérifier le JavaScript de chaque page avant de livrer.

## Annexe · détail par page

Problèmes réels uniquement (faux positifs retirés). « tous » = les 16 formats ou les 8 modes. Les valeurs sont des ratios de contraste ou des tailles de police.

### Commun à presque toutes les pages (footer, en-tête, panneau)

| Type | Élément | Valeur | Pages | Formats (px) | Modes |
|---|---|---|---|---|---|
| Texte < 11px | small « MAISON DES LYCÉENS » | 8.5px / 9.5px / 9.8px | 19 | tous | tous |
| Contraste insuffisant | a « ★ Laisser un avis Google » | 2.29:1 | 12 | tous | tous |
| Contraste insuffisant | h4 « LE SITE » | 4.47:1 | 19 | tous | clair, dyslexie, grand, contraste, dys+grand |
| Contraste insuffisant | h4 « PARTICIPER » | 4.47:1 | 19 | tous | clair, dyslexie, grand, contraste, dys+grand |
| Contraste insuffisant | h4 « RESSOURCES » | 4.47:1 | 19 | tous | clair, dyslexie, grand, contraste, dys+grand |
| Contraste insuffisant | span.nb « © 2026 MDL Viollet-le-Duc » | 3.79:1 | 19 | tous | tous |
| Contraste insuffisant | span.nb « Fait par les lycéens » | 3.79:1 | 19 | tous | tous |
| Contraste insuffisant | span.nb « Tous droits réservés » | 3.79:1 | 19 | tous | tous |
| Contraste insuffisant | a « Mentions légales » | 3.79:1 | 19 | tous | tous |
| Contraste insuffisant | a « Confidentialité » | 3.79:1 | 19 | tous | tous |
| Contraste insuffisant | a « CGU » | 3.79:1 | 19 | tous | tous |
| Contraste insuffisant | a « CGV » | 3.79:1 | 12 | tous | tous |
| Zone tactile < 24px | a |  | 12 | 320, 360, 375, 390, 430, 600, 768 | clair, sombre, dyslexie, contraste, sombre+contraste |
| Zone tactile < 24px | a.js-yt |  | 12 | 320, 360, 375, 390, 430, 600, 768 | clair, sombre, dyslexie, contraste, sombre+contraste |
| Zone tactile < 24px | a « Mentions légales » |  | 19 | 320, 360, 375, 390, 430, 600, 768 | clair, sombre, dyslexie, grand, contraste, sombre+contraste |
| Zone tactile < 24px | a « Confidentialité » |  | 19 | 320, 360, 375, 390, 430, 600, 768 | clair, sombre, dyslexie, grand, contraste, sombre+contraste |
| Zone tactile < 24px | a « CGU » |  | 19 | 320, 360, 375, 390, 430, 600, 768 | clair, sombre, dyslexie, grand, contraste, sombre+contraste |
| Zone tactile < 24px | a « CGV » |  | 19 | 320, 360, 375, 390, 430, 600, 768 | clair, sombre, dyslexie, grand, contraste, sombre+contraste |
| Zone tactile < 24px | a.foot-lycee « Site du lycée Viollet-le-Duc » |  | 12 | 360, 375, 390, 430, 600, 768 | clair, sombre, contraste, sombre+contraste, dyslexie |
| Zone tactile < 24px | a « Espace membres » |  | 19 | 320, 360, 375, 390, 430, 600, 768 | grand, clair, sombre, dyslexie, contraste, sombre+contraste |
| Zone tactile < 24px | a « Accueil » |  | 17 | 320, 360, 375, 390, 430, 600, 768 | clair, sombre, dyslexie, contraste, sombre+contraste |
| Panneau accessibilité hors écran | panneau hors écran (haut coupé) |  | 20 | 600, 768, 844 | dyslexie, dys+grand, TOUT |

### 404.html

| Type | Élément | Valeur | Formats (px) | Modes |
|---|---|---|---|---|
| Contraste insuffisant | div.eyebrow « ERREUR 404 » | 1.90:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | a « Voir l'agenda » | 1.90:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | a « Espace membres » | 3.79:1 | tous | sombre, sombre+contraste, TOUT |

### actu.html

| Type | Élément | Valeur | Formats (px) | Modes |
|---|---|---|---|---|
| Mot coupé | Actualités dans h1.rv.in « Actualités » |  | 320 | grand |
| Contraste insuffisant | span.atag « Vie de la MDL » | 1.80:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | span.lire « Lire → » | 1.76:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | span.atag « Événement » | 1.80:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | span.atag « Solidarité » | 1.80:1 | tous | sombre, sombre+contraste, TOUT |
| Image absente en local | assets/affiche-octobrose.jpg |  | tous | tous |

### adherer.html

| Type | Élément | Valeur | Formats (px) | Modes |
|---|---|---|---|---|
| Contraste insuffisant | a.hello « Ouvre-le sur HelloAsso ↗ » | 1.90:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | a « Voir la FAQ complète » | 1.90:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | a « nous écrire » | 1.90:1 | tous | sombre, sombre+contraste, TOUT |

### apropos.html

| Type | Élément | Valeur | Formats (px) | Modes |
|---|---|---|---|---|
| Débordement horizontal | div.gov-card.rv « INSTANCE 1 L'Assemblée Générale Elle réu » |  | 320, 360, 375 | dyslexie, dys+grand, TOUT |
| Débordement horizontal | div.gov-card.rv « INSTANCE 2 Le Conseil d'Administration C » |  | 320, 360, 375 | dyslexie, dys+grand, TOUT |
| Débordement horizontal | div.gov-card.rv « INSTANCE 3 Le Bureau Les responsables ex » |  | 320, 360, 375 | dyslexie, dys+grand, TOUT |
| Contraste insuffisant | b « association loi 1901 » | 1.90:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | span « OBJET OFFICIEL DE L'ASSOCIATION » | 1.80:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | div.num « 01 » | 1.76:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | div.num « 02 » | 1.76:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | div.num « 03 » | 1.76:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | div.tag « INSTANCE 1 » | 1.76:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | div.tag « INSTANCE 2 » | 1.76:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | div.tag « INSTANCE 3 » | 1.76:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | em « Présidence » | 1.76:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | em « Trésorerie » | 1.76:1 | tous | sombre, sombre+contraste, TOUT |

### bureau.html

| Type | Élément | Valeur | Formats (px) | Modes |
|---|---|---|---|---|
| Débordement horizontal | div.pcard « EF Ewan FOUCAUD Co-Président Etudiant ·  » |  | 320 | dys+grand, TOUT |
| Débordement horizontal | div.pcard « SB Sélène BEAUFOUR Secrétaire Générale E » |  | 320 | dys+grand, TOUT |
| Débordement horizontal | div.pcard « JG Jarod GUIRAL Vice-Trésorier Etudiant  » |  | 320 | dys+grand, TOUT |
| Contraste insuffisant | p « Co-Président » | 1.76:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | p « Secrétaire Générale » | 1.76:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | p « Vice-Trésorier » | 1.76:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | p « Président » | 1.76:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | p « Trésorière » | 1.76:1 | tous | sombre, sombre+contraste, TOUT |
| Zone tactile < 24px | a.psoc |  | 320, 360, 375, 390, 430, 600, 768 | tous |

### cgu.html

| Type | Élément | Valeur | Formats (px) | Modes |
|---|---|---|---|---|
| Mot coupé | d'utilisation dans h1 « Conditions générales d'utilisation » |  | 320, 360, 375, 390 | tous |
| Mot coupé | Conditions dans h1 « Conditions générales d'utilisation » |  | 320, 360, 375, 390 | grand, dys+grand, TOUT |
| Mot coupé | générales dans h1 « Conditions générales d'utilisation » |  | 320, 360, 375, 390 | grand |
| Mot coupé | Responsabilité dans h2 « Responsabilité » |  | 320, 360 | dyslexie, dys+grand, TOUT |
| Mot coupé | participants dans h2 « Concours et créations des participants » |  | 320 | dys+grand, TOUT |
| Contraste insuffisant | div.eyebrow « LE CADRE » | 1.90:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | a « mentions légales » | 1.76:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | a « conditions générales de vente » | 1.76:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | a « contact@mdl-vld.fr » | 1.76:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | a « politique de confidentialité » | 1.76:1 | tous | sombre, sombre+contraste, TOUT |

### cgv.html

| Type | Élément | Valeur | Formats (px) | Modes |
|---|---|---|---|---|
| Mot coupé | Conditions dans h1 « Conditions générales de vente » |  | 320, 360, 375, 390 | grand, dys+grand, TOUT |
| Mot coupé | générales dans h1 « Conditions générales de vente » |  | 320, 360, 375, 390 | grand |
| Mot coupé | remboursement dans h2 « Échange et remboursement » |  | 320, 360, 375 | dyslexie, grand, dys+grand, TOUT |
| Mot coupé | Réclamations dans h2 « Réclamations et contact » |  | 320 | dys+grand, TOUT |
| Contraste insuffisant | div.eyebrow « LES VENTES » | 1.90:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | a « mentions légales » | 1.76:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | a « conditions générales d'utilisation » | 1.76:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | a « Adhérer » | 1.76:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | a « contact@mdl-vld.fr » | 1.76:1 | tous | sombre, sombre+contraste, TOUT |

### concours-logos.html

| Type | Élément | Valeur | Formats (px) | Modes |
|---|---|---|---|---|
| Contraste insuffisant | a « Voir la FAQ complète » | 1.81:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | a « nous écrire » | 1.81:1 | tous | sombre, sombre+contraste, TOUT |
| Image absente en local | assets/concours-logo-07.jpg |  | tous | tous |
| Image absente en local | assets/concours-logo-01.jpg |  | tous | tous |
| Image absente en local | assets/concours-logo-02.jpg |  | tous | tous |
| Image absente en local | assets/concours-logo-03.jpg |  | tous | tous |
| Image absente en local | assets/concours-logo-04.jpg |  | tous | tous |

### confidentialite.html

| Type | Élément | Valeur | Formats (px) | Modes |
|---|---|---|---|---|
| Mot coupé | confidentialité dans h1 « Politique de confidentialité » |  | 320, 360, 375, 390, 430 | tous |
| Mot coupé | Responsable dans h2 « Responsable du traitement » |  | 320 | dys+grand, TOUT |
| Contraste insuffisant | div.eyebrow « VOS DONNÉES » | 1.90:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | a « contact@mdl-vld.fr » | 1.76:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | a « cnil.fr » | 1.76:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | a « Espace membres » | 3.79:1 | 1366 | sombre, sombre+contraste |

### contact.html

| Type | Élément | Valeur | Formats (px) | Modes |
|---|---|---|---|---|
| Mot coupé | vld.fr dans a.mail « contact@mdl-vld.fr » |  | 320, 360, 375 | dyslexie, grand, dys+grand, TOUT |
| Contraste insuffisant | a.cta « ★ Laisser un avis Google » | 2.29:1 | tous | tous |
| Contraste insuffisant | div.k « ÉCRIS-NOUS » | 1.76:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | div.k « AUTREMENT » | 1.76:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | div.k « OÙ NOUS TROUVER » | 1.76:1 | tous | sombre, sombre+contraste, TOUT |
| Zone tactile < 24px | input |  | 320, 360, 375, 390, 430, 600, 768 | clair, sombre, contraste, sombre+contraste |

### documents.html

| Type | Élément | Valeur | Formats (px) | Modes |
|---|---|---|---|---|
| Mot coupé | Documents dans h1.rv.in « Documents » |  | 320, 360, 375, 390, 430, 1180 | clair, sombre, grand, contraste, dys+grand, sombre+contraste, TOUT |
| Mot coupé | l'association dans h3 « Statuts de l'association » |  | 320, 360, 375, 390, 430 | tous |
| Mot coupé | Règlement dans h3 « Règlement intérieur » |  | 320, 360, 375, 390, 430 | tous |
| Mot coupé | intérieur dans h3 « Règlement intérieur » |  | 320, 360, 375, 390 | tous |
| Mot coupé | Statuts dans h3 « Statuts de l'association » |  | 320, 360, 375, 390 | dyslexie, grand, dys+grand, TOUT |
| Contraste insuffisant | a « Espace membres » | 3.79:1 | tous | sombre, sombre+contraste, TOUT |

### evenements.html

| Type | Élément | Valeur | Formats (px) | Modes |
|---|---|---|---|---|
| Mot coupé | Événements dans h1.rv.in « Événements » |  | 320, 360, 375, 390, 430, 1180 | clair, sombre, grand, contraste, dys+grand, sombre+contraste, TOUT |
| Mot coupé | Terminales dans button.card.rv « Soirée Bal des Terminales Juillet TERMIN » |  | 320, 360, 375, 390, 430 | tous |
| Mot coupé | Terminales dans h3 « Bal des Terminales » |  | 320, 360, 375, 390, 430 | tous |
| Mot coupé | l'Élégance dans button.card.rv « Thème Journée de l'Élégance Printemps TE » |  | 320, 360, 375, 390, 430 | tous |
| Mot coupé | l'Élégance dans h3 « Journée de l'Élégance » |  | 320, 360, 375, 390, 430 | tous |
| Mot coupé | d'événement dans h2 « Une idée d'événement ? » |  | 320, 360, 375, 390, 430 | clair, sombre, dyslexie, contraste, grand, sombre+contraste |
| Mot coupé | Halloween dans button.card.rv « Festif Soirée Halloween Octobre TERMINÉ » |  | 320, 360, 375, 430 | tous |
| Mot coupé | Halloween dans h3 « Soirée Halloween » |  | 320, 360, 375, 430 | tous |
| Mot coupé | Carnaval dans button.card.rv « Festif Carnaval du lycée Mars TERMINÉ » |  | 320, 360, 375, 390 | dyslexie, grand, dys+grand, TOUT |
| Mot coupé | Carnaval dans h3 « Carnaval du lycée » |  | 320, 360, 375, 390 | dyslexie, grand, dys+grand, TOUT |
| Mot coupé | Journée dans button.card.rv « Thème Journée de l'Élégance Printemps TE » |  | 320, 360, 375 | dyslexie, grand, dys+grand, TOUT |
| Mot coupé | Journée dans h3 « Journée de l'Élégance » |  | 320, 360, 375 | dyslexie, grand, dys+grand, TOUT |
| Mot coupé | Course dans button.card.rv « Solidarité Course contre la Faim Printem » |  | 320 | dys+grand, TOUT |
| Mot coupé | contre dans button.card.rv « Solidarité Course contre la Faim Printem » |  | 320 | dys+grand, TOUT |
| Mot coupé | Course dans h3 « Course contre la Faim » |  | 320 | dys+grand, TOUT |
| Mot coupé | Journées dans button.card.rv « Portes ouvertes MDL VIOLLET-LE-DUC Journ » |  | 390 | dys+grand, TOUT |
| Texte < 11px | span.card-tag « Soirée » | 10.5px | tous | clair, sombre, dyslexie, contraste, sombre+contraste |
| Texte < 11px | span « TERMINÉ » | 10.0px | tous | clair, sombre, dyslexie, contraste, sombre+contraste |
| Texte < 11px | span.card-tag « Festif » | 10.5px | tous | clair, sombre, dyslexie, contraste, sombre+contraste |
| Texte < 11px | span.card-tag « Solidarité » | 10.5px | tous | clair, sombre, dyslexie, contraste, sombre+contraste |
| Texte < 11px | span.card-tag « Thème » | 10.5px | tous | clair, sombre, dyslexie, contraste, sombre+contraste |
| Texte < 11px | span.card-tag « Portes ouvertes » | 10.5px | tous | clair, sombre, dyslexie, contraste, sombre+contraste |
| Texte < 11px | span.ph-eyebrow « MDL VIOLLET-LE-DUC » | 10.5px | tous | clair, sombre, dyslexie, contraste, sombre+contraste |
| Contraste insuffisant | div.eyebrow « À TOI DE JOUER » | 1.34:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | h2 « Une idée d'événement ? » | 1.22:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | p.ib-lead « Propose ton idée au bureau de la MDL : u » | 1.18:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | a « Voir la FAQ complète » | 1.81:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | a « nous écrire » | 1.81:1 | tous | sombre, sombre+contraste, TOUT |

### faq.html

| Type | Élément | Valeur | Formats (px) | Modes |
|---|---|---|---|---|
| Mot coupé | fréquentes dans h1 « Questions fréquentes » |  | 320, 360, 375, 390 | clair, sombre, grand, contraste, dys+grand, sombre+contraste, TOUT |
| Mot coupé | Questions dans h1 « Questions fréquentes » |  | 320, 360, 375, 390 | grand |
| Contraste insuffisant | div.eyebrow « BESOIN D'AIDE ? » | 1.90:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | a « contact@mdl-vld.fr » | 1.76:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | a « Contact » | 1.76:1 | tous | sombre, sombre+contraste, TOUT |

### galerie.html

| Type | Élément | Valeur | Formats (px) | Modes |
|---|---|---|---|---|
| Contraste insuffisant | a « Voir la FAQ complète » | 1.81:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | a « nous écrire » | 1.81:1 | tous | sombre, sombre+contraste, TOUT |
| Image absente en local | assets/photo-course-banniere.jpg |  | tous | tous |
| Image absente en local | assets/photo-course-tshirt.jpg |  | tous | tous |

### index.html

| Type | Élément | Valeur | Formats (px) | Modes |
|---|---|---|---|---|
| Contraste insuffisant | a « Espace membres » | 3.79:1 | tous | sombre, sombre+contraste, TOUT |
| Zone tactile < 24px | a.sec-link « Tous les événements → » |  | 320, 360, 375, 390, 430, 600, 768 | clair, sombre, dyslexie, contraste, dys+grand, sombre+contraste, TOUT |
| Zone tactile < 24px | a.btn-txt « Comment ça marche → » |  | 600, 768 | clair, sombre, dyslexie, contraste, sombre+contraste |

### mentions-legales.html

| Type | Élément | Valeur | Formats (px) | Modes |
|---|---|---|---|---|
| Mot coupé | Mentions dans h1 « Mentions légales » |  | 320 | grand |
| Mot coupé | Hébergement dans h2 « Hébergement » |  | 320 | dys+grand, TOUT |
| Mot coupé | intellectuelle dans h2 « Propriété intellectuelle » |  | 320 | dys+grand, TOUT |
| Mot coupé | personnelles dans h2 « Données personnelles » |  | 320 | dys+grand, TOUT |
| Contraste insuffisant | div.eyebrow « INFORMATIONS LÉGALES » | 1.90:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | a « contact@mdl-vld.fr » | 1.80:1 / 1.76:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | a « cloudflare.com » | 1.80:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | a « politique de confidentialité » | 1.76:1 | tous | sombre, sombre+contraste, TOUT |

### merch.html

| Type | Élément | Valeur | Formats (px) | Modes |
|---|---|---|---|---|
| Contraste insuffisant | a « Voir la FAQ complète » | 1.81:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | a « nous écrire » | 1.81:1 | tous | sombre, sombre+contraste, TOUT |

### partenaires.html

| Type | Élément | Valeur | Formats (px) | Modes |
|---|---|---|---|---|
| Débordement horizontal | div.pcard « Conseil de la Vie Lycéenne (CVL) Le CVL  » |  | 320, 360, 375 | dyslexie, grand, dys+grand, TOUT |
| Débordement horizontal | div.pcard « Ambassadeurs anti-harcèlement Représenta » |  | 320, 360, 375 | dyslexie, grand, dys+grand, TOUT |
| Débordement horizontal | div.pcard « Web radio & magazine Le magazine et la w » |  | 320, 360, 375 | dyslexie, grand, dys+grand, TOUT |
| Débordement horizontal | div.pcard « CC Compte communautaire des lycéens Comp » |  | 320, 360, 375 | dyslexie, grand, dys+grand, TOUT |
| Débordement horizontal | div.pcard « FD Filière décoration Le compte de la fi » |  | 320, 360, 375 | dyslexie, grand, dys+grand, TOUT |
| Débordement horizontal | div.pcard « SA Section arts appliqués La section art » |  | 320, 360, 375 | dyslexie, grand, dys+grand, TOUT |
| Débordement horizontal | div.pcard « AS Association sportive (AS) L'associati » |  | 320 | dys+grand, TOUT |
| Débordement horizontal | div.pcard « RP Référents Pass Culture Les référents  » |  | 320 | dys+grand, TOUT |
| Mot coupé | Partenaires dans h1.rv.in « Partenaires » |  | 320, 360, 375, 390, 430, 1180 | grand, dys+grand, TOUT |
| Mot coupé | L'établissement dans h2.catt « L'établissement. » |  | 320 | grand |
| Contraste insuffisant | a.lnk « Voir → » | 1.76:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | a.lnk.iglnk « @cvl.vld » | 1.76:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | a.lnk.iglnk « @ambassadeurs_vld » | 1.76:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | a.lnk.iglnk « @as.vld » | 1.76:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | a.lnk.iglnk « @culture.vld » | 1.76:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | a.lnk.iglnk « @vlmag_lemagdevld » | 1.76:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | a.lnk.iglnk « @crush_.vld » | 1.76:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | a.lnk.iglnk « @formation.deco.vld » | 1.76:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | a.lnk.iglnk « @arts_appliques_vld » | 1.76:1 | tous | sombre, sombre+contraste, TOUT |
| Zone tactile < 24px | a.lnk « Voir → » |  | 320, 360, 375, 390, 430, 600, 768 | clair, sombre, dyslexie, contraste, sombre+contraste |
| Zone tactile < 24px | a.lnk.iglnk « @cvl.vld » |  | 320, 360, 375, 390, 430, 600, 768 | clair, sombre, dyslexie, contraste, sombre+contraste |
| Zone tactile < 24px | a.lnk.iglnk « @ambassadeurs_vld » |  | 320, 360, 375, 390, 430, 600, 768 | clair, sombre, dyslexie, contraste, sombre+contraste |
| Zone tactile < 24px | a.lnk.iglnk « @as.vld » |  | 320, 360, 375, 390, 430, 600, 768 | clair, sombre, dyslexie, contraste, sombre+contraste |
| Zone tactile < 24px | a.lnk.iglnk « @culture.vld » |  | 320, 360, 375, 390, 430, 600, 768 | clair, sombre, dyslexie, contraste, sombre+contraste |
| Zone tactile < 24px | a.lnk.iglnk « @vlmag_lemagdevld » |  | 320, 360, 375, 390, 430, 600, 768 | clair, sombre, dyslexie, contraste, sombre+contraste |
| Zone tactile < 24px | a.lnk.iglnk « @crush_.vld » |  | 320, 360, 375, 390, 430, 600, 768 | clair, sombre, dyslexie, contraste, sombre+contraste |

### planning.html

| Type | Élément | Valeur | Formats (px) | Modes |
|---|---|---|---|---|
| Débordement horizontal | a#btn-sub.ag-tab « S'abonner (auto) » |  | 320, 360, 375, 390, 430, 600 | tous |
| Débordement horizontal | button#btn-ics.ag-tab « ↓ Télécharger » |  | 320, 360, 375, 390, 430 | tous |
| Débordement horizontal | div.cal-dow « DIM » |  | 320, 768, 820, 844 | dys+grand, TOUT, dyslexie |
| Débordement horizontal | div.cal-cell.has « 1 Vacances de la Toussaint » |  | 320, 768, 820, 844 | dys+grand, TOUT, dyslexie |
| Débordement horizontal | div.cal-cell « 8 » |  | 320, 768, 820, 844 | dys+grand, TOUT, dyslexie |
| Débordement horizontal | div.cal-cell « 15 » |  | 320, 768, 820, 844 | dys+grand, TOUT, dyslexie |
| Débordement horizontal | div.cal-cell « 22 » |  | 320, 768, 820, 844 | dys+grand, TOUT, dyslexie |
| Débordement horizontal | div.cal-cell « 29 » |  | 768, 820, 844 | dys+grand, dyslexie, TOUT |
| Débordement horizontal | button#a11yBtn.a11y-btn |  | 600, 768 | dys+grand, TOUT |
| Débordement horizontal | button#btn-list.ag-tab « Planning » |  | 320 | dys+grand, TOUT |
| Texte < 11px | div.cal-ev.t-vacances « Vacances de la Toussaint » | 10.5px | 768, 820, 844, 1024, 1180, 1280, 1366, 1440, 1920, 2560 | clair, sombre, dyslexie, contraste, sombre+contraste |
| Texte < 11px | div.cal-ev.t-ferie « 11 novembre » | 10.5px | 768, 820, 844, 1024, 1180, 1280, 1366, 1440, 1920, 2560 | clair, sombre, dyslexie, contraste, sombre+contraste |
| Contraste insuffisant | a « Espace membres » | 3.79:1 | tous | sombre, sombre+contraste, TOUT |
| Contraste insuffisant | div.cal-ev.t-ferie « 11 novembre » | 4.42:1 | 768, 820, 844, 1024, 1180, 1280, 1366, 1440, 1920, 2560 | tous |
