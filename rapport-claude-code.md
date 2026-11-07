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
- Étape 2 : direction artistique proposée, EN ATTENTE DE VALIDATION. Aucune modification de code tant que ce n'est pas validé.
- Skills globales installées : frontend-design, unslop, design-taste-frontend, animate.
- Skills supplémentaires proposées (non installées) : webapp-testing (officielle Anthropic). Pas de skill de mémoire dans awesome-claude-skills ; la mémoire passe par ce fichier + CLAUDE.md + la mémoire native de Claude Code.

## Rappels

Garder magenta/prune, Syne + DM Sans. Pas de tirets longs, pas d'emojis. Ne casser ni Supabase ni l'admin. Incrémenter le cache de sw.js si des fichiers mis en cache changent. Vérifier le JS de chaque page avant de livrer.
