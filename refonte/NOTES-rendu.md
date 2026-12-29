# Notes de rendu · refonte MDL

Journal des vérifications visuelles (Chrome) : ce qui va, ce qui ne va pas, et la fidélité au site Action Dem (la référence). Mis à jour à chaque passe.

## Objectif de rendu
- Ressembler à un site pro type WordPress / agence (comme Action Dem).
- Marges gauche-droite **constantes** sur toute la page, rien qui dépasse.
- Chaque section distincte : fond alterné (clair / teinté / sombre) + filet de séparation.
- Bandeau photo en haut de chaque page (fil d'Ariane + titre + description sur la photo).
- Une seule police (Syne titres, DM Sans texte), accent en couleur seulement.
- Animations au scroll cohérentes (pas « parfois oui parfois non »).
- Contrastes AA en clair ET en sombre.

## Problèmes signalés par Ewan (à corriger)
1. Marges incohérentes : accueil (« À la une », stats ≈12 / 100 %) pas margées ; titre hero margé mais pas l'annonce. Idem à propos.
2. Bandeau « photo » = juste des bandes de couleur, pas de vraie image. → CORRIGÉ : passage à une vraie balise `<img class="lhead-bg">` (la variable CSS ne chargeait pas).
3. Événements : titre + 1re section pas margés avec le reste.
4. FAQ : le « + » devient « - » sans animation ; manque d'animation d'ouverture.
5. Animations au scroll buggées (parfois présentes, parfois non) sur à propos.
6. « Envie d'en faire partie » : section blanche puis carré bizarre façon faux mode sombre.
7. FAQ collée à gauche, espacement bizarre.
8. Contraste à revoir, clair et sombre.

## Corrigé (cette passe)
- Bandeau photo via vraie `<img>` (18 pages).
- nav/footer en vrais éléments `<nav>`/`<footer>` (footer n'était plus blanc sur blanc).
- Fil d'Ariane : sélecteur nav scopé en `.sitenav`, séparateur `.sep` renommé.
- Accent Fraunces supprimé (une seule police).
- À propos : sections en bandes alternées + séparateurs ; boîtes aplaties.
- FAQ : animation d'ouverture ajoutée.
- Cache `sw.js` v6.

## Vérifié en Chrome le 29/12 (serveur MDL sur :8081)
À propos (clair ET sombre) :
- BIEN : bandeau photo s'affiche (vraie image) ; marges gauche alignées (nav / titre / contenu) ; sections séparées (fond alterné subtil + filets) ; CTA « Envie d'en faire partie » en vraie bande pleine largeur magenta + logo filigrane (plus de carré flottant) ; pied de page sombre lisible (plus de blanc sur blanc) ; une seule police ; FAQ accordéon avec rotation + fondu.
- BUG CORRIGÉ : impossible d'éteindre le mode sombre quand le système est en sombre (le clic ne basculait pas). → corrigé (toggle basé sur l'état réel).
- BUG CORRIGÉ : animations reveal parfois bloquées en estompé (seuil trop haut). → seuil abaissé + filet de sécurité 1,6 s.

Accueil (index, CSS hérité, PAS encore sur le système partagé) :
- Hero plein cadre OK. Bande « À la une » légèrement désalignée vs le contenu du hero (marges incohérentes car l'accueil tourne encore sur son ancien CSS).
- À FAIRE : basculer l'accueil sur site-ui.css + ui.js + structure .sec, comme les autres, pour une cohérence totale des marges.

## Vérifié en Chrome (suite, 29/12)
- CONTRASTE CORRIGÉ : sur le bandeau sombre, le mot accentué du titre était en magenta foncé (illisible) → passé en magenta clair (#f3b9e2). Vérifié sur Événements (« Nos événements » lisible).
- Bandeau photo trop sombre → éclairci (image opacité .75, dégradé plus léger). Vérifié : photo du lycée bien visible, texte lisible.
- Événements : bandeau OK, section « Tous nos événements » + cartes OK, marges alignées.
- Agenda : calendrier propre et lisible, événements colorés, aujourd'hui entouré, légende, pied sombre. OK.

## Vérifié OK en Chrome (clair)
- Actualités : bandeau + accent lisible, recherche + filtres, cartes articles (image, tag, date, Lire). OK.
- Galerie : bandeau, filtres, grille photos. OK.
- Contact : bandeau, 2 panneaux (formulaire + infos/carte), email en magenta lisible. OK.

## Marges — diagnostic précis (mesuré en JS, 29/12)
- À propos : toutes les sections à gauche=393, largeur 1120 → PARFAITEMENT aligné.
- Accueil (avant) : conteneur 1200 (≠ 1120 des autres) ET bande « À la une » sans padding latéral (padding:16px 0) → annonce à 353 vs sections à 385. CORRIGÉ : accueil passé en 1120 + annonce en padding 16px 34px (et 24px 18px en mobile). Mesuré après : hero/annonce/stats/about tous à 427. Cohérent accueil ↔ reste.

## Direction visée (Be API / Infographiks — type WordPress agence)
À soigner dans une passe dédiée : boutons (sobres, cohérents, carrés/pilule unifiés), sections (rythme et séparation réguliers), zones de texte et cartes (moins de boîtes, plus d'air). S'inspirer de beapi.fr et des réalisations type Infographiks.

## Reste
- Passe de finition « agence » (boutons / sections / cartes) sur l'ensemble.
- Spot-check mode sombre + merch/concours/adhérer/légales.

## Référence Action Dem (observé en Chrome le 29/12)
- Conteneur centré avec **grandes marges latérales** (pas bord à bord) ; largeur de contenu ~1100px.
- Sections surtout **blanches**, séparées par des **filets fins** + beaucoup d'air vertical. Peu d'aplats de couleur : seulement quelques **bandes sombres / photo** pour rythmer (hero, pied). Pas de cartes teintées flottantes.
- **Bande de confiance** : logos partenaires en gris, une ligne de texte chacun.
- Hero sombre, grand titre, **un seul mot accentué en italique/gras de la même police** (pas une 2e police).
- CTA final = bande pleine largeur, pas un carré flottant.
- Boutons carrés/pilule sobres, un seul accent (rouge chez eux, magenta chez nous).

## À appliquer à la MDL d'après ça
- Réduire la largeur de conteneur, garder de vraies marges latérales constantes.
- Alléger les fonds teintés : privilégier filets + air ; garder bandes sombres/photo + 1 bande d'accent pour le CTA, en **pleine largeur** (pas un carré).
- Bande de confiance en logos gris (page partenaires / accueil).

## Passe du 29/12 · boutons agence + captcha contact
- Boutons rendus rectangulaires (border-radius 3px) partout : système partagé (.cta/.btn) + inline accueil (.cta, .foot-adh, .btn-txt, .card-tag). Vérifié Chrome : nav « Adhérer », hero « Adhérer à la MDL » (plein) + « Voir les événements » (contour), bandeau annonce, et contact (« Envoyer le message », « Ouvrir dans Google Maps »). OK, look agence.
- Captcha contact : Cloudflare Turnstile + Edge Function submit-contact (vérifie le jeton serveur, puis insert via service_role ; l'email part toujours via le webhook notify-contact, non modifié). contact.html réécrit pour passer par la fonction. Testé bout en bout en local (cle de TEST Cloudflare) : « Merci ! Ton message a bien été envoyé » -> OK. Ligne de test supprimée en base.
- RESTE : clés Turnstile réelles d'Ewan (site + secret) ; puis verrouiller l'insertion anonyme (drop policy messages_anon_insert) une fois le nouveau contact.html en ligne. SW bumpé v6 -> v7.

## Audit du 29/12 (clair/sombre + responsive mobile/tablette/desktop)
- Boutons : tous les éléments encore en pilule (radius 100px) passés en net 3px dans site-ui.css d'un coup (a11y-opt, chip, ag-tab, ysel, links-list, search, share-btn, cal-nav, badges card-tag/new/ag-type/win). Vérifié Chrome + navigateur intégré : actu « Plus récents », agenda « Calendrier/Planning/Télécharger/S'abonner » = nets. OK.
- Responsive testé au navigateur intégré :
  - Mobile 375 : agenda -> la rangée de boutons passe à la ligne (ancien débordement CORRIGÉ), calendrier lisible ; panneau accessibilité -> tient entièrement (ancien débordement CORRIGÉ) ; partenaires -> cartes OK.
  - Tablette 768 : accueil, actu, agenda -> marges alignées, grille calendrier complète, aucun débordement.
- Mode sombre : événements (encadré « Voir l'agenda » désormais fond sombre, plus de bug prune-clair), agenda, a11y -> OK.
- Console : 0 erreur JS sur accueil + agenda.
- RESTE (optionnel, non bloquant pour le commit) : bande presque-noire de respiration + mur de logos gris au survol (plan agence). Les pages lisent déjà « agence », donc à faire seulement si Ewan le souhaite.

## Retours Ewan du 29/12 (2e passe) · corrigés
- MARGES (bug principal) : `.content{padding:var(--s55) 0 var(--s89)}` écrasait le padding horizontal de `.wrap` -> contenu à 393 au lieu de 427, donc décalé de 34px sous le titre du bandeau. Corrigé en `padding-top/padding-bottom` seulement. Réaligne événements, actu, galerie, documents, partenaires, etc. (tout à 427). Contact : le formulaire est dans une carte `.cpanel` (bord à 427, texte en retrait normal = voulu).
- FAQ : animation de hauteur (glissement) via `::details-content` + `interpolate-size`, icône « + » qui pivote (fini le +→- « tac tac »), espacement des questions resserré (21->16px).
- Événements : gros encadré « Voir l'agenda » retiré du haut ; remplacé par une section CTA compacte pleine largeur teintée, placée juste avant la FAQ.
- Adhérer : découpé en 4 sections à fonds alternés (clair / teinté / BANDE MAGENTA solide / clair) ; dégradé « Prêt à nous rejoindre » remplacé par la bande magenta plein `.join-band`.
- Nav : lien « Espace membres » (icône cadenas) remis dans la barre du haut (ui.js), label visible en menu mobile.
- Agenda : ligne d'explication ajoutée sous les boutons (différence Télécharger / S'abonner).
- Boutons : tout en net 3px (passe précédente). Console : 0 erreur JS. 
- RESTE : panneau admin à retravailler (à cadrer avec Ewan) ; logos partenaires en gris au survol (optionnel).

## Retours Ewan du 29/12 (3e passe) · corrigés
- Événements : gros écart en haut supprimé (la zone "prochain RDV" vide ne laisse plus de blanc ; marge conditionnelle via #avenir-zone:not(:empty)).
- Menu (toutes pages) : "MDL Viollet-le-Duc" passait sur 2 lignes quand la place manquait (depuis l'ajout du cadenas) -> faisait grossir le menu. Forcé sur une ligne (white-space:nowrap sur .brand-name) + espacement du menu resserré (s34->s21). Cohérent partout, comme l'accueil.
- Admin (Ewan m'a connecté pour tester) :
  - Page de connexion refaite : logo MDL, angles nets, champs/boutons alignés au site.
  - Harmonisation visuelle de tout l'admin : boutons/champs/cartes en angles nets (radius 3-6px au lieu d'arrondis), onglets, viewlinks.
  - Tableau de bord : cartes de stats désormais CLIQUABLES (mènent à leur section : Articles->articles, Événements->evenements, Photos->galerie, Messages->messages), avec survol + focus clavier.
  - Vérifié en direct : dashboard, Articles (liste + éditeur + modale de publication), Agenda, Messages, Événements (toggles épingle/accueil) -> tout fonctionne, 0 erreur console.
  - Note : les "messages reçus" visibles sont du spam de démarchage (liens douteux) -> le captcha Turnstile va les couper.

## Audit final du 29/12 (accessibilité axe-core + responsive/sombre)
- Accessibilité : axe-core 4.10 passé sur toutes les pages. Résultat final = 0 violation partout (public + admin connecté), après corrections :
  - Footer : titres h4 -> h2 (ordre des titres) + contraste renforcé (.45/.62 -> .72).
  - Accueil : contenu enveloppé dans <main> (règle region).
  - actu / galerie / événements : h2 ajouté avant les cartes (fini le saut h1->h3). Galerie : alt d'image rendus non redondants.
  - Admin : <header> pour la barre du haut, <h1> (login + app, sr-only), <main> sur l'écran de connexion -> region + page-has-heading-one réglés.
  - Seul le contraste (critère WCAG AA) comptait pour le score ; il était déjà propre (les alertes "banner" venaient de la photo en cours de chargement). heading-order/region/redundant-alt sont "best practice" (non comptés par Lighthouse) mais corrigés quand même.
- Responsive + sombre revérifiés mobile (375) sur événements et adhérer : OK.
- LIGHTHOUSE : impossible à lancer depuis le bac à sable (pas de Chrome + googleapis bloqué + pas d'accès au localhost d'Ewan). À lancer par Ewan dans son Chrome (DevTools > Lighthouse) sur la preview/prod.
