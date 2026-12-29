# Plan de finition « agence » (inspiré Be API)

Objectif : que le site ait le rendu d'un site d'agence type WordPress (Be API, Infographiks). Observé sur beapi.fr le 29/12 et comparé à Action Dem.

## Ce qui fait le rendu « agence » (observé sur Be API)
- Titres **grands et légers**, un mot accentué (italique chez eux) · on garde Syne léger + accent magenta.
- **Un seul accent** de couleur, très parcimonieux (jaune chez eux → magenta chez nous) : boutons, filets, chiffres.
- **Boutons rectangulaires** (angles quasi nets), pleins pour le principal, contour pour le secondaire · PAS de pilules.
- **Bandes pleine largeur alternées** : blanc / presque-noir, pour un vrai rythme (pas juste un gris très léger).
- **Chiffres clés** en très grand, filet fin dessous + légende courte.
- **Logos partenaires en gris**, couleur au survol.
- Filets fins (1px) pour séparer, beaucoup de blanc, zéro ombre décorative.

## Plan d'exécution (chaque étape vérifiée dans Chrome, clair + sombre)

1. **Boutons** (le plus visible)
   - Passer `.cta` / `.btn` de pilule (radius 100px) à **rectangle** (radius 3px).
   - Deux styles unifiés : primaire (plein magenta, texte blanc), secondaire (contour 1,5px qui se remplit au survol). Mêmes hauteurs/paddings partout.
   - Enfoncement au clic (scale .98), survol sobre, survol conditionné souris.
   - Harmoniser le CTA de la nav, les boutons de page, les chips de filtres (chips : garder arrondi léger pour les distinguer des boutons d'action, ou rectangles fins · à trancher à l'écran).

2. **Sections / rythme**
   - Convertir les pages dynamiques (événements, actu, agenda, galerie, merch, concours, contact, adhérer) au gabarit `.sec` (pleine largeur + `.wrap` interne), comme À propos, pour un rythme identique partout.
   - Alternance : blanc → une **bande presque-noire** (pas juste teintée) pour les respirations fortes (ex. une section « temps forts » ou le pied), + filets entre sections.

3. **Chiffres clés**
   - Style éditorial (déjà sur l'accueil) : grand chiffre + filet magenta + légende. L'étendre là où c'est pertinent.

4. **Cartes & zones de texte**
   - Moins de bordures, plus d'air ; images nettes, filets fins. Éviter l'empilement de boîtes.

5. **Logos partenaires**
   - Page Partenaires + bande de confiance : logos en gris, couleur au survol.

6. **Contraste (AA) clair ET sombre**
   - Passe de vérification sur chaque page : texte secondaire, accents sur fond sombre (magenta clair), boutons, filets.

7. **Accueil**
   - Marges déjà alignées (1120). Option : le basculer entièrement sur le système partagé (`site-ui.css` + `ui.js`) pour une cohérence totale nav/footer. À décider.

8. **Contrôles finaux**
   - Chrome page par page (clair + sombre), 0 débordement, JS sans erreur, cache `sw.js` incrémenté, notes à jour dans `NOTES-rendu.md`.

## Ordre proposé
Boutons (global, impact immédiat) → gabarit `.sec` sur les pages dynamiques → une bande sombre de rythme → logos gris → passe contraste → accueil (option) → contrôles.
