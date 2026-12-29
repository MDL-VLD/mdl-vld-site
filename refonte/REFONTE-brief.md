# MDL Viollet-le-Duc · brief de refonte

Objectif : garder l'âme magenta/prune (+ Syne), mais l'exécuter avec la **rigueur d'un vrai système**, rendu agence, sans travers « fait par IA ». Refonte de l'architecture (CSS partagé, nav/footer uniques, tokens), sans rien casser côté Supabase ni admin.

Maquettes de référence (ouvrir dans un navigateur pour voir polices + photos) :
- **`refonte/accueil-v3.html`** · l'accueil (corrigé après audit, voir `AUDIT-accueil-v3.md`).
- **`refonte/evenements-v1.html`** · le gabarit « liste » (fil d'Ariane, filtres en chips qui passent à la ligne, carte en vedette + grille, placeholder typographique pour les événements sans affiche).

La `accueil-v2.html` est une première version à NE PAS suivre (elle contient les travers corrigés ci-dessous).

---

## 1. Les skills à utiliser (comme sur Action Dem)

La refonte doit s'appuyer sur ces skills à chaque étape, pas seulement au début :

- **site-vitrine-agence** · la référence maîtresse (structure, typo, rythme, photos, mobile, contrôles).
- **impeccable** · la finition et les règles anti « fait par IA » (craft floor, triage polish).
- **emil-design-eng** · les animations (courbe unique, feedback au clic, survols, reduced-motion).
- **web-design-guidelines** · la relecture technique (accessibilité, focus, formulaires, images, typo française).
- **design-critique** · l'audit de chaque page et du rendu mobile.
- **docx** · pour un éventuel livrable Word (compte rendu d'intégration).
- **chrome-browser** · pour consulter le site en ligne et des références.
- **figma** (figma-use / library) · si on monte la DA dans Figma avec variables et composants.

---

## 2. Ce qui faisait « IA / débutant » (corrigé en v3)

À bannir partout :
- **Surtitre / eyebrow** au-dessus des titres (petit texte en capitales magenta). Aucun. Le titre se suffit.
- **Numéros de section** (01 · / 02 ·). Aucun, sauf si une séquence porte une vraie information.
- **Bandeau de 4 chiffres** type « gros chiffre + petit label » aligné en pastilles.
- **Coins très arrondis** (12-16px) et **ombres molles** décoratives.
- **Verre/flou** comme décoration, **texte en dégradé**, **barre colorée sur un seul côté** d'une carte.
- **Police système** comme voix d'affichage : on auto-héberge Syne.

À la place (rendu agence) :
- Titres **grands mais légers** (Syne poids 400-500), interlettrage serré (-.025em), **un seul mot accentué** par titre en **serif italique de la marque (Fraunces italique, magenta)**.
- **Angles nets** (0-2px), **filets 1px** pour séparer, **pas d'ombre** décorative.
- **Un seul accent magenta**, réservé aux boutons, filets et chiffres. **Une seule bande sombre** presque noire pour rythmer (hero, pied de page) + **un seul aplat magenta** pour l'appel final.
- Chiffres clés **vérifiés uniquement**, en **très grand serif italique** avec un filet fin dessous et une légende courte (pas de pastilles).

---

## 3. Tokens (repris de accueil-v3.html)

### Couleur (mode clair)
```
--paper:#f6f3f1;   --surface:#ffffff;
--ink:#1a1016;     --muted:#6f6069;  --faint:#9b8d94;
--line:#e2d9dd;    /* filet 1px */
--night:#160f14;   --night-2:#241720;          /* bande sombre + cartes sombres */
--accent:#930f7c;  --accent-deep:#73105b;       /* magenta, parcimonie */
--on-night:#efe6ec; --on-night-muted:#b4a3ae;
```

### Couleur (mode sombre) · corrige le bug `--prune`
Règle d'or : **jamais une couleur de texte réutilisée comme fond.** Fond sombre dédié, distinct du magenta. Magenta éclairci pour le contraste (viser >= 4,5:1).
```
--paper:#141014;   --surface:#1c1624;
--ink:#ece7ea;     --muted:#b9adb4;  --faint:#8a7d84;
--line:#3a2c35;
--accent:#e86fcf;  --accent-deep:#f3b9e2;
```
Tout bloc qui était en fond `--prune` passe en `--surface` ou `--paper`.

### Typographie
```
--display:'Syne' (400-600) ;  --serif:'Fraunces' italique (accent) ;  --body:'DM Sans'
```
Titres : Syne 400-500, line-height 1.06, tracking -.025em, `text-wrap:balance`. Un mot par titre en Fraunces italique magenta. Corps : DM Sans 16-18px, interligne 1.65, colonne 60-75 caractères, `text-wrap:pretty`. Chiffres de données en chiffres tabulaires. Auto-héberger Syne + DM Sans + Fraunces (woff2, `font-display:swap`), retirer les liens Google Fonts.

### Espacement · échelle Fibonacci
```
5 · 8 · 13 · 21 · 34 · 55 · 89 · 144 · 233 (px)
```
Tout padding/margin/gap tombe sur un pas. Rythme fixe : titre→texte 21, paragraphe→paragraphe 21, sous-titre→texte 8, texte→bouton 34 ; toujours plus d'air au-dessus d'un titre qu'en dessous. Marges latérales mobiles 21px mini, identiques en-tête/contenu/barres fixes.

---

## 4. Structure de l'accueil (ordre agence, voir v3)

1. **Bande sombre** : titre centré, une phrase qui dit qui/où/quoi (mots-clés : Maison des Lycéens, lycée Viollet-le-Duc, Villiers-Saint-Frédéric), bouton principal (Adhérer) + secondaire. 
2. **Grande photo réelle** du lycée qui **déborde** vers le haut dans la bande sombre.
3. **Bande de confiance** : depuis 2014, CVL, Ambassadeurs, Web radio (libellés gris, couleur au survol).
4. **Présentation + chiffres clés vérifiés** (depuis 2014 · 5 € · 8 au bureau), grand serif italique + filet.
5. **Parcours guidé** : « Je suis élève et je veux… » → Participer / Adhérer / Proposer / Rejoindre.
6. **Événements** : une grande carte pleine largeur + une grille de deux. Ligne méta « Type · état », titre en phrase, lien souligné à flèche.
7. **Déclaration centrée** (une phrase forte, un mot en serif italique).
8. **Bandeau d'appel** pleine couleur magenta (adhésion) → le seul aplat d'accent.
9. **Pied de page** sombre, colonnes + réseaux.

---

## 5. Interactions et animations (emil)

- Une seule courbe : `--ease:cubic-bezier(.23,1,.32,1)`. Durées courtes (150-250ms), modals/drawers jusqu'à 500ms.
- Boutons et puces : enfoncement au clic `scale(.97)` 160ms. Bouton contour qui se remplit au survol.
- Liens à flèche : la flèche avance de 3px au survol. Léger zoom image des cartes au survol.
- Survols **conditionnés** : `@media (hover:hover) and (pointer:fine)` (pas de survol au tap).
- N'animer que `transform` et `opacity`, jamais `transition:all`. `prefers-reduced-motion` : garder les fondus, couper les mouvements.
- Menu mobile : plein écran, léger glissement, lignes en cascade (30-60ms).

---

## 6. Refonte de l'architecture

Site vanilla sans build, on garde ça. Deux changements :

**a) Un seul CSS partagé.** Créer `assets/site.css` : tokens (`:root` clair + `:root[data-theme="dark"]`), base (reset, typo, échelle, `.wrap`), et tous les composants communs (en-tête, pied, boutons, cartes, hero, sections). Chaque page le charge par `<link>`. Retirer le `<style>` inline de chaque page.

**b) Nav + footer générés une seule fois.** Les ajouter dans `site.js` (déjà chargé partout), insérés dans `<header id="nav"></header>` et `<footer id="footer"></footer>`. Garder le skip-link et les ARIA. (Alternative sans JS : petit script de build à partir de `partials/nav.html` + `partials/footer.html`.)

---

## 7. Déroulé pour Claude Code (branche `refonte`, preview Cloudflare, valider, fusionner)

1. **Fondations** : `assets/site.css` (tokens clair + sombre qui corrigent le bug, échelle typo, Fibonacci, reset). Auto-héberger Syne + DM Sans + Fraunces.
2. **Composants** : porter en-tête, pied, boutons, cartes, hero, sections depuis `accueil-v3.html`. Générer nav+footer via `site.js`.
3. **Accueil** : refaire `index.html` sur le système (réf. v3), branché sur les vraies données Supabase.
4. **Pages de contenu** : evenements, actu, planning, galerie, bureau, apropos, partenaires, documents, faq, merch, concours, adherer, contact.
5. **Pages légales + 404**.
6. **Mode sombre** : vérifier chaque page (le bug doit disparaître partout).
7. **Contrôles** (site-vitrine-agence §12 + web-design-guidelines + design-critique) : captures 1440px et 390px de chaque gabarit, 0 débordement horizontal à 320/360/390/768/1024/1280/1440, axe 0 violation en clair ET sombre, contrastes AA, `prefers-reduced-motion`, JS sans erreur par page, incrémenter le cache `sw.js` (`mdl-rt-v5` -> `v6`), ne pas toucher l'admin.

### Prompt prêt à coller dans Claude Code
> Lis `refonte/REFONTE-brief.md` et `refonte/accueil-v3.html`, et utilise les skills site-vitrine-agence, impeccable et emil-design-eng. On refait le site sur ce système, branche `refonte`, sans toucher à l'admin ni à Supabase. Étape 1 seulement : crée `assets/site.css` avec les tokens (clair ET sombre comme dans le brief, le sombre corrige le bug `--prune`), l'échelle typo, l'échelle Fibonacci, le reset et la base ; auto-héberge Syne, DM Sans et Fraunces en woff2 (`@font-face`, `font-display:swap`) et retire les liens Google Fonts. Respecte les conventions (pas de tiret long, point médian ·, pas d'emoji admin). Montre-moi le fichier et attends ma validation avant l'étape 2.

---

## 8. Conventions (ne pas enfreindre)

Pas de tiret long (— / –), point médian ·. Pas d'emoji dans l'admin (SVG). Clé `service_role` jamais dans le site. Images via admin en WebP. Pas de visage d'élève mineur reconnaissable en public. Vérifier le JS de chaque page. Incrémenter le cache `sw.js` après modif. Ne pas casser l'admin ni Supabase.

---

## 9. GitHub

- Description « About » : « Site de la Maison des Lycéens du lycée Viollet-le-Duc · statique, piloté depuis une admin, Supabase + Cloudflare Pages. »
- `README.md` fourni à la racine.
- Topics : `static-site`, `supabase`, `cloudflare-pages`, `pwa`, `association`, `lycee`.
