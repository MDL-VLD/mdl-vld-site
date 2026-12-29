# MDL Viollet-le-Duc · documentation complète du site

Ce document explique **ce qu'est le site, comment il est construit, et comment il fonctionne**, de A à Z. Il sert de mémoire du projet : pour toi, pour un futur membre du bureau, ou pour toute personne (humaine ou IA) qui reprend le site plus tard. Il se lit sans connaissances techniques pour la première moitié, et donne les détails précis ensuite.

Dernière mise à jour : décembre 2026.

---

## 1. En une phrase

Le site de la Maison des Lycéens du lycée Viollet-le-Duc (`mdl-vld.fr`) est un site **entièrement pilotable par le bureau depuis une page d'admin**, sans jamais toucher au code, et **hébergé gratuitement**. Le contenu (événements, articles, photos, agenda, membres du bureau, paramètres) vit dans une base de données en ligne ; le site va le chercher à chaque visite et l'affiche.

---

## 2. Le principe fondamental (à comprendre avant tout le reste)

Le site repose sur une séparation nette entre **trois couches** :

**a) L'affichage (les pages web).** Ce sont des fichiers HTML/CSS/JS « statiques ». Ils ne contiennent presque aucun texte en dur : ce sont des gabarits. Quand un visiteur ouvre une page, un petit script va chercher les données dans la base et remplit la page.

**b) Les données (la base Supabase).** C'est là que vit le vrai contenu : la liste des événements, les articles, les photos, les membres du bureau, les réglages du site, etc. C'est une base de données PostgreSQL en ligne.

**c) Le pilotage (la page admin).** Une page cachée (`admin.html`), protégée par mot de passe, qui permet au bureau de modifier les données sans écrire une ligne de code. On y ajoute un événement, on change une photo, on publie un article · le site public se met à jour tout seul.

Conséquence importante : **pour changer le contenu du site, on ne retouche jamais le code.** On passe par l'admin. On ne retouche le code que pour changer l'apparence ou le fonctionnement (design, nouvelle fonctionnalité, correction de bug).

---

## 3. La stack technique (chaque brique, expliquée simplement)

| Brique | Rôle | Pourquoi ce choix |
|---|---|---|
| **HTML / CSS / JS « vanilla »** | Les pages du site, sans framework ni étape de compilation. | Simple, durable, aucune dépendance à maintenir, lisible par n'importe qui. |
| **Supabase** | La base de données en ligne + l'authentification admin + les fonctions serveur. | Offre gratuite généreuse, API automatique, règles de sécurité intégrées (RLS). |
| **Cloudflare Pages** | L'hébergeur. Sert les pages aux visiteurs. | Gratuit, rapide (réseau mondial), déploiement automatique depuis GitHub. |
| **GitHub** | Le dépôt de code. Source de vérité des fichiers. | Un `push` déclenche le déploiement Cloudflare. Historique des versions. |
| **HelloAsso** | Les adhésions et paiements. | Gratuit pour les associations, conforme, encaissement sécurisé. Intégré via iframe. |
| **PWA (manifest + service worker)** | Rend le site installable sur téléphone et consultable hors-ligne. | Expérience « appli » sans développer d'appli. |

Aucune de ces briques ne coûte d'argent. C'est un objectif du projet : hébergement 100 % gratuit.

---

## 4. Les pages du site

Toutes les pages publiques partagent la même barre de navigation et le même pied de page (copiés à l'identique sur chaque fichier), et chargent toutes `assets/site.js`.

**Pages de contenu (alimentées par la base) :**

- `index.html` · l'accueil. Bandeau « À la une », annonce active, compte à rebours éventuel, mise en avant des sections.
- `evenements.html` · la liste des événements (table `evenements`).
- `actu.html` · les articles / actualités (table `articles`), avec compteur de vues.
- `planning.html` · l'agenda (table `agenda`), avec bouton « S'abonner » au calendrier (.ics).
- `galerie.html` · les photos (tables `photos` et `collections`).
- `bureau.html` · les membres du bureau (table `membres`), avec historique par année.
- `partenaires.html` · les clubs et partenaires (table `partenaires`).
- `documents.html` · les documents téléchargeables (table `documents`) et liens utiles (table `liens_utiles`).
- `faq.html` · la foire aux questions (table `faq`).
- `merch.html` · la boutique / collection de merch.
- `concours-logos.html` · le concours de logos (propositions + gagnant désigné via un paramètre).
- `apropos.html` · présentation de l'association et gouvernance.

**Pages fonctionnelles :**

- `adherer.html` · l'adhésion, avec le formulaire HelloAsso intégré.
- `contact.html` · le formulaire de contact (écrit dans la table `messages`, déclenche un e-mail) + carte Google.

**Pages légales :**

- `mentions-legales.html`, `confidentialite.html`, `cgu.html`, `cgv.html`.

**Pages spéciales :**

- `admin.html` · le panneau d'administration (cachée, protégée, non indexée).
- `404.html` · la page d'erreur.

---

## 5. La base de données Supabase (les tables)

Projet Supabase : `ksvqjbcnqphnyxfpjhvz`. Toutes les tables ont **RLS activé** (voir section sécurité). Voici à quoi sert chacune :

| Table | Contenu | Alimente |
|---|---|---|
| `articles` | Les actualités / articles, avec compteur de vues. | `actu.html` |
| `evenements` | Les événements (affiches, dates, descriptions). | `evenements.html`, accueil |
| `agenda` | Les entrées du calendrier (dates, horaires). | `planning.html`, export .ics |
| `photos` | Les photos de la galerie. | `galerie.html` |
| `collections` | Les regroupements de photos (albums). | `galerie.html` |
| `membres` | Les membres du bureau (nom, rôle, année, réseau). | `bureau.html` |
| `partenaires` | Les clubs et partenaires. | `partenaires.html` |
| `documents` | Les documents téléchargeables. | `documents.html` |
| `liens_utiles` | Les liens externes utiles. | `documents.html` |
| `faq` | Les questions / réponses. | `faq.html` |
| `messages` | Les messages reçus via le formulaire de contact. | admin (lecture) |
| `suggestions` | Les idées / suggestions déposées par les élèves. | admin (lecture) |
| `parametres` | Les réglages du site (voir section suivante). | toutes les pages |

Note : le code fait référence à une table `medias` qui n'existe plus côté base · c'est une référence héritée, sans effet (le fichier concerné retombe sur une liste vide). À nettoyer un jour, non urgent.

---

## 6. La table `parametres` (le cerveau des réglages)

C'est une table clé/valeur : chaque ligne est un réglage (`cle` + `valeur`). Le script `applyGlobalParams()` de `site.js` les lit et les applique partout (liens réseaux sociaux, annonce, etc.). Modifiables depuis l'admin, section « Réglages ». Les principaux :

- **Annonce d'accueil** : `annonce_active`, `annonce_titre`, `annonce_texte`, `annonce_lien`, `annonce_lien_label`.
- **Compte à rebours** : `countdown_actif`, `countdown_date`, `countdown_label`, `countdown_lien`, `countdown_btn_label`.
- **Adhésion** : `annee_adhesion`, `prix_adhesion`, `helloasso_url`.
- **Concours de logos** : `concours_actif`, `concours_intro`, `concours_gagnant` (l'identifiant de la proposition gagnante).
- **Merch** : `merch_actif`, `merch_collection`, `merch_intro`, `merch_boutique_url`.
- **Identité / contacts** : `email_contact`, `lycee_url`, `president_nom`, `dir_pub_nom`, `dir_pub_annee`, `credit_technique`.
- **Réseaux sociaux** : `social_instagram`, `social_tiktok`, `social_youtube`.

Pour « allumer » ou « éteindre » un bloc du site (annonce, compte à rebours, concours, merch), il suffit de passer le paramètre `_actif` correspondant à `true` ou `false` depuis l'admin.

---

## 7. Le panneau d'administration (`admin.html`)

Accès par `mdl-vld.fr/admin.html`, connexion par e-mail + mot de passe (compte Supabase Auth : `contact@mdl-vld.fr`). La page est organisée en **une barre latérale regroupée en 4 familles**, pour s'y retrouver vite :

**Tableau de bord** (en haut)
- `dash` · vue d'ensemble, raccourcis, dernières activités.

**Contenu du site**
- `annonce` · l'annonce et le compte à rebours de l'accueil.
- `articles` · les actualités.
- `evenements` · les événements.
- `agenda` · le calendrier.
- `galerie` · les photos et collections.
- `bureau` · les membres du bureau.

**L'association**
- `partenaires` · les clubs et partenaires.
- `documents` · documents et liens utiles.
- `adhesion` · les réglages d'adhésion.
- `faq` · la foire aux questions.
- `merch` · la boutique.
- `concours` · le concours de logos.

**Communication**
- `messages` · les messages reçus (contact). Pastille de nouveaux messages.
- `idees` · les suggestions des élèves. Pastille de nouvelles idées.

**Réglages et outils**
- `infos` · les paramètres généraux du site.
- `corbeille` · les éléments supprimés (récupérables).
- `sauvegarde` · export / sauvegarde des données.
- `aide` · le mode d'emploi intégré.

Règle de design de l'admin : **pas d'emojis**, uniquement des icônes SVG. La logique de navigation est générique (elle lit l'attribut `data-nav`), donc l'ordre des boutons peut changer sans rien casser.

---

## 8. Les fonctions serveur (Edge Functions Supabase)

Deux petites fonctions tournent côté serveur (en Deno/TypeScript), avec leurs secrets gardés côté serveur, jamais dans le site :

- **`notify-contact`** · quand quelqu'un envoie le formulaire de contact, le message est enregistré dans la table `messages` et cette fonction envoie un e-mail de notification au bureau.
- **`agenda-ics`** · génère le fichier `.ics` du calendrier (le bouton « S'abonner » de la page planning), pour que les élèves ajoutent l'agenda de la MDL à leur propre appli calendrier.

---

## 9. Le fichier commun `assets/site.js`

Chargé sur **toutes** les pages, il apporte les fonctions transversales :

- **Recherche globale** (la loupe) : un index de recherche sur tout le contenu.
- **Pastille de nouveautés** : signale les nouveaux contenus.
- **Application des paramètres** (`applyGlobalParams`) : injecte les liens réseaux sociaux, l'annonce, etc. depuis la table `parametres`.
- **Correctifs responsive globaux** : hauteur uniforme des bannières, réduction automatique des grands titres qui se couperaient sur téléphone (`fitTitles`), bascule en menu burger quand dyslexie + grand texte sont activés ensemble.
- **Accessibilité** : lien « Aller au contenu » (skip-link).
- **PWA** : enregistrement du service worker (`registerSW`).

Il parle à Supabase en lecture seule via la clé publishable (lecture publique autorisée par les règles RLS).

---

## 10. PWA et mode hors-ligne

- `manifest.json` décrit l'appli installable (nom, icônes, couleurs : fond `#141014`, thème magenta `#930f7c`).
- `sw.js` est le service worker, en stratégie **« réseau d'abord »** : il sert toujours la version en ligne la plus fraîche, et ne se rabat sur le cache qu'en cas de coupure réseau. Les appels à Supabase et aux CDN passent toujours directement au réseau (jamais mis en cache).
- **Règle importante** : si tu modifies des fichiers mis en cache, incrémente la version du cache dans `sw.js` (`mdl-rt-v5` -> `v6`), sinon les visiteurs pourraient garder une vieille version.

---

## 11. Sécurité

Le modèle de sécurité ne repose **pas** sur le secret du code (le dépôt peut être public sans danger). Il repose sur :

- **RLS (Row Level Security)** sur toutes les tables : le public peut **lire** le contenu, et **écrire uniquement** dans `messages` et `suggestions` (formulaire de contact et idées). Tout le reste (modification, suppression) exige la connexion admin.
- **Les clés** : seule la clé **publishable** (publique par conception) est dans le site. La clé `service_role` n'est **jamais** exposée · c'est la règle absolue à ne jamais enfreindre.
- **Les secrets** (e-mail, etc.) restent côté serveur dans les Edge Functions.
- **Les en-têtes HTTP** (`_headers`) : HSTS, anti-sniffing, anti-clickjacking, et une politique CSP stricte qui limite les scripts au seul CDN jsdelivr.
- **`robots.txt`** bloque l'indexation de l'admin.

Règle de développement : toute nouvelle table Supabase doit activer RLS **et** poser les GRANTs (anon en lecture ; authenticated/service_role en écriture), sinon l'API ne la voit pas.

Recommandation ouverte (optionnelle) : activer la protection « mots de passe compromis » côté Supabase Auth.

---

## 12. Hébergement et déploiement

**Le circuit :**

1. Le code vit dans le dépôt GitHub.
2. Un `push` sur la branche `main` déclenche automatiquement le déploiement **en production** par Cloudflare Pages.
3. Un `push` sur une **autre branche** crée une **URL de prévisualisation** Cloudflare, sans toucher à la production. C'est le filet de sécurité pour vérifier avant de publier.

**Méthode de travail recommandée :** travailler sur une branche dédiée (ex. `design-polish`), vérifier sur la preview, puis fusionner dans `main` quand c'est validé.

**Fichiers de config déploiement :**
- `wrangler.jsonc` · config Cloudflare (sert le dossier, renvoie `404.html` sur page inconnue).
- `_headers` · les en-têtes de sécurité.
- `_redirects` · les redirections 301 des anciennes adresses (ex. `/adhesion` -> `/adherer`), pour ne pas casser les vieux liens ni le référencement.
- `.assetsignore` · fichiers à ne pas déployer (`.git`, `.github`, config, zip...).

**Maintien de la base active :** l'offre gratuite Supabase met la base en pause après inactivité. Le workflow GitHub `.github/workflows/keep-supabase-alive.yml` fait un petit ping automatique **lundi et jeudi à 8h (UTC)** pour la garder active. Il tourne tout seul, gratuitement, sur les serveurs de GitHub.

---

## 13. Design et identité

- **Palette** : magenta / prune sur-mesure (thème `#930f7c`, fond sombre `#141014`).
- **Polices** : Syne pour les titres, DM Sans pour le texte.
- **Mode sombre** pris en charge, vraies photos du lycée, souci d'accessibilité (panneau d'options : dyslexie, grand texte, etc.).
- Fichier `assets/polish.css` : la passe de raffinage visuel (micro-animations sobres, couleurs, typo).
- État d'esprit actuel : **polish, pas refonte**. On raffine sans casser l'identité ni le fonctionnement de l'admin/Supabase.

---

## 14. Conventions à respecter (partout)

- **Jamais de tirets longs** (— ou –) dans le contenu ni les commits. Utiliser le point médian (·), des virgules, ou des traits d'union courts (-).
- **Pas d'emojis dans l'admin** (icônes SVG à la place).
- Images ajoutées via l'admin : **converties en WebP** à l'upload. Garder ce comportement.
- **Pas de visage d'élève mineur reconnaissable** sur les parties publiques (droit à l'image).
- Toute nouvelle table : **RLS + GRANTs** (sinon invisible à l'API).
- **Vérifier le JavaScript de chaque page** avant de livrer (une erreur de syntaxe casse tout le script de la page).
- La nav et le footer sont **copiés à l'identique** sur toutes les pages : les corriger partout de la même façon.

---

## 15. Entretien récurrent (checklist)

- **Chaque rentrée** : mettre à jour `annee_adhesion`, `prix_adhesion`, les membres du bureau (table `membres`), `president_nom`, `dir_pub_nom`/`dir_pub_annee`.
- **Au fil de l'eau** : publier événements, articles, photos, agenda depuis l'admin ; activer/désactiver annonce, compte à rebours, concours, merch via leurs paramètres `_actif`.
- **Régulièrement** : relever les `messages` et `suggestions` dans l'admin.
- **Après toute modif de fichier mis en cache** : incrémenter la version dans `sw.js`.
- **Vérifier de temps en temps** que le workflow keep-alive tourne bien (onglet Actions de GitHub) · si la base s'endort, le site n'affiche plus de contenu.

---

## 16. État actuel et priorités (audit responsive du 5 nov 2026)

À corriger par ordre, sur une branche dédiée, sans pousser avant validation. Détail complet dans `audit-responsive.md` si présent.

1. **Bug mode sombre (priorité absolue)** : en mode sombre, la variable `--prune` devient claire · tout bloc qui l'utilise comme **fond** devient clair avec texte blanc dessus (illisible). Cas visible : l'encadré « Une idée d'événement ? » (evenements). Correction : créer une variable de fond dédiée au sombre, distincte de `--prune`. Même défaut quand `--prune` sert de couleur de **texte** en sombre (magenta à 1,2:1) sur FAQ, Contact, CGU, À propos, Bureau, Événements.
2. **Agenda sur téléphone (320-600px)** : la rangée de boutons (dont « S'abonner ») déborde. Les faire passer à la ligne. En mode dyslexie, le calendrier déborde aussi jusqu'en 820px.
3. **Panneau d'accessibilité** (téléphone paysage + dyslexie, agenda 600-768px) : le haut sort de l'écran. Lui donner une hauteur max + défilement interne.
4. **Footer (toutes pages)** : contrastes sous le seuil (ligne légale, titres de colonnes, bouton doré « Avis Google »), zones tactiles < 24px, textes < 11px (« MAISON DES LYCÉENS », étiquettes, libellés agenda).
5. **Titres coupés sur mobile** (ex. le « s » d'« Événements » à 360px) : réduire la taille des titres de bandeau sur téléphone.
6. **Cartes qui débordent en dyslexie sur téléphone (320-375px)** : gouvernance (À propos), partenaires, bureau.

---

## 17. Pistes d'évolution (roadmap future, non engagées)

Idées possibles, à prioriser selon l'envie et le temps :

- **Finir la passe design** (polish) commencée avec les skills de design, puis fusionner en production.
- **Figer la version de supabase-js** (ex. 2.58.0) plutôt que la branche « 2 » ouverte, si on veut un contrôle total des mises à jour (compromis : on perd les correctifs automatiques).
- **Nettoyer la référence morte à la table `medias`** dans le code.
- **Durcir `increment_article_views`** (fixer son `search_path`), propreté, faible priorité.
- **Remplir `liens_utiles`** (table vide) si la page documents en a besoin.
- **Activer la protection « mots de passe compromis »** côté Supabase.
- Envisager une **newsletter** ou des **notifications push PWA** pour les événements.

---

## 18. Glossaire des fichiers du dépôt

**Pages** : les `.html` listés en section 4.

**Scripts et styles** : `assets/site.js` (commun à tout le site), `assets/polish.css` (raffinage design).

**PWA** : `manifest.json`, `sw.js`.

**Config déploiement** : `wrangler.jsonc`, `_headers`, `_redirects`, `.assetsignore`, `.gitignore`.

**SEO** : `sitemap.xml` (18 pages publiques ; admin et 404 exclus à juste titre), `robots.txt`.

**Automatisation** : `.github/workflows/keep-supabase-alive.yml`.

**Médias** : dossier `assets/` (photos du lycée, affiches en WebP, logos dans `assets/logo/`, merch, concours...).

**Fichiers de travail (NE PAS déployer en production)** : `CLAUDE.md` (contexte projet pour l'IA), `roadmap-mdl-vld.md` (ce document), `audit-responsive.md`, `rapport-claude-code.md`. Ce ne sont pas des pages du site, juste des notes.

---

## 19. En cas de pépin (dépannage rapide)

- **Le site n'affiche plus de contenu / pages vides** : la base Supabase s'est probablement endormie. Vérifier dans Supabase qu'elle est active, et que le workflow keep-alive tourne.
- **Un nouveau contenu n'apparaît pas** : vérifier qu'il est bien publié (pas en brouillon) dans l'admin, et que son paramètre `_actif` est à `true` s'il s'agit d'un bloc à bascule.
- **Une page entière « ne marche plus » après une modif** : très probablement une erreur de syntaxe JavaScript sur cette page. Vérifier la console du navigateur.
- **Les visiteurs voient une vieille version** : la version du cache `sw.js` n'a pas été incrémentée après la modif.
- **Une nouvelle table renvoie du vide via l'API** : RLS activé mais GRANTs oubliés.
- **Impossible de se connecter à l'admin** : vérifier le compte Supabase Auth (`contact@mdl-vld.fr`) et son mot de passe.
- **Déploiement qui ne part pas** : vérifier le `push` sur `main` et le build Cloudflare Pages (onglet déploiements).
