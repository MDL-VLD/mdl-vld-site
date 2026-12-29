# Audit · accueil-v3.html

Date : 28 décembre 2026. Cible : `refonte/accueil-v3.html` (maquette de référence). Audit via skills `web-design-guidelines` (technique) et `design-critique` (UX/heuristiques). Rappel : c'est une maquette, certains points (skip-link, états de chargement) sont normalement gérés par `site.js` et Supabase sur le site réel · ils sont listés pour le déroulé Claude Code.

> STATUT (28/12) : corrections appliquées à `accueil-v3.html` · contraste des gris (méta/logo/confiance passés en `--muted`), `width`/`height` + `fetchpriority`/`lazy` sur les images, `:focus-visible`, `meta theme-color` + `color-scheme`, skip-link, `touch-action`/tap-highlight, reduced-motion affiné, apostrophes typographiques, nbsp avant `:`. Contenu calé sur les vraies données (événements réels, chiffres 2014 / 5 € / 12 événements, formulation de la bande de confiance adoucie). Reste à faire côté site réel (Claude Code) : auto-héberger les polices, états Supabase vide/chargement/erreur, et confirmer le chiffre du bureau si on veut l'afficher.

## À corriger (important)

- **Images sans `width`/`height`** (hero + cartes événements) → décalage de mise en page au chargement (CLS). Ajouter dimensions explicites.
- **Chargement des images non priorisé** : la photo du hero (au-dessus de la ligne de flottaison) doit être en `fetchpriority="high"` (+ préchargée) ; les images d'événements en `loading="lazy"`.
- **Contraste insuffisant du gris clair `--faint` (#9b8d94) sur fond clair** (~2,8:1, < 4,5:1 requis). Touché : lignes méta des cartes (« Soirée · … »), légendes des chiffres, sous-titre « Viollet-le-Duc » du logo, libellés gris de la bande de confiance. Corriger : utiliser `--muted` (#6f6069, ~5:1) pour ces textes, et réserver `--faint` au décoratif/non essentiel.
- **Polices chargées depuis Google Fonts** (Syne/DM Sans/Fraunces) → à auto-héberger en woff2 `font-display:swap` (déjà dans le brief). Ajouter `rel="preload"` sur la police du titre.
- **Apostrophes droites** (`'`) dans le texte → passer en apostrophe typographique `’` (« d'élèves » → « d’élèves »). Règle typo française du projet.

## À corriger (moyen)

- **Pas de `:focus-visible`** stylé sur liens/boutons. L'outline par défaut subsiste (pas de `outline:none`, c'est bien) mais ajouter un anneau de focus visible et cohérent avec l'accent.
- **`<meta name="theme-color">` absent** → l'ajouter (fond sombre du hero / `#160f14`, et variante claire). Cohérent avec le manifest.
- **`color-scheme` à prévoir** sur `<html>` pour le vrai mode sombre (corrige scrollbars et champs natifs).
- **Skip-link manquant** dans la maquette (normalement injecté par `site.js`) · à garder sur le site réel.
- **États Supabase** : sur le site réel, prévoir les états vide (aucun événement), chargement et erreur pour la section événements. Krug / H1 / H9.

## À corriger (mineur / confort)

- `touch-action:manipulation` et `-webkit-tap-highlight-color` non définis sur les éléments tactiles.
- `prefers-reduced-motion` coupe actuellement **toutes** les transitions (`*{transition:none}`). Acceptable, mais on peut garder les fondus d'opacité qui aident la compréhension et ne couper que les mouvements.
- Cibles tactiles : vérifier que les liens à flèche (« En savoir plus ») font 44px de haut en zone cliquable sur mobile.
- Chiffres de données (tableaux à venir sur d'autres pages) : `font-variant-numeric:tabular-nums`.

## À vérifier côté contenu (agence : rien d'inventé)

- **« 8 élèves au bureau »** : la table `membres` compte 8 lignes, mais elle inclut peut-être d'anciens membres. Vérifier le nombre du bureau **actuel** avant publication, ou retirer le chiffre.
- **« depuis 2014 »** : cohérent avec l'historique de la page bureau, à confirmer.
- **Bande de confiance** (« en lien avec le CVL, les Ambassadeurs, la Web radio ») : formuler juste selon la vraie nature du lien (partenariat ? club interne ?). Ne pas surévaluer la relation.
- **Déclaration « Un lycée, ça se vit ensemble »** : ok (pas une promesse invérifiable), à garder si elle te parle.

## Ce qui est déjà bon (conforme)

- `lang="fr"` présent ; hiérarchie des titres h1 → h2 → h3 correcte.
- Animations : `transform`/`opacity` uniquement, pas de `transition:all`, survols conditionnés `@media (hover:hover)`, enfoncement au clic, `prefers-reduced-motion` géré.
- Navigation par `<a>`, actions par `<button>` ; burger avec `aria-label`.
- Hiérarchie visuelle nette (test des 5 secondes : on comprend l'asso + action principale « Adhérer »). Hick's : 6 entrées de menu + 1 action. Parcours guidé à 4 choix.
- `::selection` thématisé, un seul accent, angles nets, filets 1px, une bande sombre, un seul aplat magenta. Pas de surtitre, pas de numéro de section, pas d'ombre décorative.

## Bilan

Rien de bloquant sur la direction : elle tient. Les corrections sont des finitions (contraste des gris clairs, dimensions d'images, polices auto-hébergées, apostrophes, focus visible) · toutes à intégrer directement dans `assets/site.css` au moment du déroulé Claude Code, pas des reprises de concept.
