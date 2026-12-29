# Tuto · activer le captcha Turnstile sur le formulaire de contact

But : passer des clés de **test** (actuellement en place, le widget affiche « à des fins de test ») aux **vraies clés** Cloudflare Turnstile.

Il y a 2 clés :
- **Site key** (publique) → va dans `contact.html`.
- **Secret key** (privée) → va dans Supabase, jamais dans le site.

Les deux forment une **paire**. Tant que tu n'as pas changé les deux, laisse les clés de test (ça marche déjà). Ne mélange jamais une vraie clé avec une de test, sinon la validation échoue.

---

## Étape 1 · créer le widget sur Cloudflare (gratuit)

1. Va sur **https://dash.cloudflare.com** et connecte-toi (le même compte que pour Cloudflare Pages).
2. Dans le menu de gauche, clique sur **Turnstile**.
   - Si tu ne le vois pas, clique d'abord sur ton compte / « Account Home », Turnstile est dans la liste des produits.
3. Clique sur **Add widget** (ou « Ajouter un widget »).
4. Remplis :
   - **Widget name** (nom libre, ex. `MDL contact`).
   - **Hostnames** (domaines autorisés) · ajoute-les un par un :
     - `mdl-vld.fr`
     - `www.mdl-vld.fr`
     - `localhost` (pour pouvoir tester en local)
     - si tu testes sur les previews Cloudflare : `mdl-vld-site.pages.dev` (ou le nom exact de ton projet Pages)
   - **Widget Mode** : choisis **Managed** (recommandé · n'affiche un défi que si besoin, invisible le plus souvent).
5. Clique **Create**.
6. Cloudflare affiche alors les deux clés :
   - **Site Key** → commence souvent par `0x4AAAAAAA...`
   - **Secret Key** → commence souvent par `0x4AAAAAAA...` aussi
   - Copie-les quelque part de sûr. La Secret Key est privée (ne la mets jamais dans le code du site ni sur GitHub).

> Astuce : tu peux revenir sur le widget plus tard pour revoir la Site Key et régénérer la Secret Key.

---

## Étape 2 · mettre la Site Key dans `contact.html`

1. Ouvre le fichier **`contact.html`** (dans le dossier du site).
2. Cherche cette ligne (vers le milieu, dans le formulaire) :

   ```html
   <div id="cf-ts" class="cf-turnstile" data-sitekey="1x00000000000000000000AA" data-action="contact" ...>
   ```

3. Remplace **uniquement** la valeur `1x00000000000000000000AA` par ta **Site Key** réelle. Exemple :

   ```html
   <div id="cf-ts" class="cf-turnstile" data-sitekey="0x4AAAAAAA_ta_vraie_site_key" data-action="contact" ...>
   ```

4. Enregistre le fichier. (Ne touche à rien d'autre.)

> La Site Key est publique, c'est normal qu'elle soit visible dans le code source du site.

---

## Étape 3 · mettre la Secret Key dans Supabase

La Secret Key doit vivre côté serveur, dans la fonction `submit-contact`, sous le nom **`TURNSTILE_SECRET`**.

1. Va sur **https://supabase.com/dashboard** et ouvre le projet **ksvqjbcnqphnyxfpjhvz** (le projet MDL).
2. Dans le menu de gauche, clique sur **Edge Functions**.
3. En haut, clique sur l'onglet **Secrets** (gestion des variables secrètes).
   - Chemin alternatif si tu ne le trouves pas : **Project Settings** (roue crantée en bas à gauche) → **Edge Functions** → section **Secrets**.
4. Clique **Add new secret** et renseigne :
   - **Name** : `TURNSTILE_SECRET` (exactement, en majuscules)
   - **Value** : ta **Secret Key** Cloudflare
5. Clique **Save** (ou « Add secret »).

C'est tout : la fonction lit ce secret à chaque appel, pas besoin de la redéployer.

---

## Étape 4 · mettre le site en ligne, puis me prévenir

1. Dépose le nouveau **`contact.html`** dans ton dépôt comme d'habitude (le déploiement Cloudflare Pages se fait tout seul).
2. **Dis-le-moi** une fois en ligne : je verrouille alors l'insertion anonyme directe dans Supabase (je supprime la règle `messages_anon_insert`). C'est ça qui rend le captcha réellement incontournable.
   - Je ne le fais pas avant, sinon le formulaire actuellement en production casserait tant que le nouveau fichier n'est pas déployé.

---

## Étape 5 · tester

1. Ouvre **https://mdl-vld.fr/contact.html** (ou la preview).
2. Remplis email + message, le widget Turnstile doit s'afficher **sans** le texte « à des fins de test ».
3. Envoie : tu dois voir « Merci ! Ton message a bien été envoyé », et l'email doit arriver sur **contact@mdl-vld.fr**.

### Si ça ne marche pas
- **« Le test anti-robot n'a pas été validé »** à chaque fois → la Site Key (dans `contact.html`) et la Secret Key (dans Supabase) ne forment pas une paire, ou le domaine n'est pas dans la liste des hostnames du widget. Revérifie les deux clés et ajoute le bon domaine dans Turnstile.
- **Le widget ne s'affiche pas** → vérifie que la Site Key est bien collée (pas d'espace en trop) et que le domaine testé est dans les hostnames.
- **Rien n'arrive par email** mais le message dit « envoyé » → c'est côté email (Resend), pas côté captcha ; préviens-moi, je regarde la fonction `notify-contact`.

---

## Rappel des noms exacts
- Variable Supabase : **`TURNSTILE_SECRET`**
- Attribut dans `contact.html` : **`data-sitekey`**
- Clés de test Cloudflare (valeur actuelle, à remplacer) : site `1x00000000000000000000AA`, secret `1x0000000000000000000000000000000AA`
