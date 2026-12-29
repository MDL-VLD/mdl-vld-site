# Site de la Maison des Lycéens · Lycée Viollet-le-Duc

Site officiel de la MDL du lycée Viollet-le-Duc (Villiers-Saint-Frédéric), association loi 1901.
En ligne : [mdl-vld.fr](https://mdl-vld.fr)

Tout le contenu (événements, articles, photos, agenda, bureau, réglages) se gère depuis une page d'administration, **sans toucher au code**. Hébergement 100 % gratuit.

## Stack

- **Front** : pages HTML/CSS/JS statiques (vanilla, pas de framework, pas de build).
- **Base de données** : Supabase (PostgreSQL). Lecture publique via la clé publishable ; sécurité par règles RLS. La clé `service_role` n'est jamais dans le site.
- **Hébergement** : Cloudflare Pages, connecté à ce dépôt. Un `push` sur `main` déploie en production ; toute autre branche crée une preview.
- **Fonctions serveur** : Edge Functions Supabase (Deno) pour l'e-mail de contact et l'export agenda `.ics`.
- **PWA** : `manifest.json` + `sw.js` (service worker réseau d'abord), installable sur mobile.

## Structure

Pages publiques : accueil, à propos, bureau, événements, agenda, actualités, galerie, documents, partenaires, merch, concours de logos, adhérer (HelloAsso), contact, FAQ, pages légales. Plus une page d'admin cachée et protégée.

Dossiers : `assets/` (styles, script commun, images, logos), `.github/workflows/` (maintien de la base Supabase active).

## Déploiement

1. Travailler sur une branche dédiée, jamais directement sur `main`.
2. Pousser la branche → Cloudflare crée une URL de preview automatique.
3. Vérifier, puis fusionner dans `main` → déploiement en production.

## Conventions

- Pas de tirets longs (— ou –) : utiliser le point médian ·, des virgules ou des traits courts.
- Pas d'emoji dans l'admin (icônes SVG).
- Toute nouvelle table Supabase : activer RLS + poser les GRANTs.
- Après modification d'un fichier mis en cache, incrémenter la version du cache dans `sw.js`.

## Documentation

- `roadmap-mdl-vld.md` · documentation complète (fonctionnement, base de données, admin, sécurité, maintenance, dépannage).
- `CLAUDE.md` · contexte projet et priorités en cours.
- `refonte/` · direction artistique et brief de la refonte en cours.
