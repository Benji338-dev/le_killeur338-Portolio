# Portfolio Roblox Studio

Portfolio Astro de **le_killeur338**.

## Modifier le contenu

Modifie `src/portfolio.ts` avec ton pseudo, ta présentation et tes projets. Pour ajouter une vidéo YouTube à une fiche, utilise son identifiant dans `youtubeId`.

Dépose les images et vidéos dans `public/media/`, puis renseigne un chemin comme `media/mon-projet.webp`. Le champ `robloxUrl` ajoute un bouton pour jouer. Le champ `contact` accepte par exemple une URL Discord ou une adresse sous la forme `mailto:nom@exemple.fr`.

## Prévisualiser

Avec Node.js 24 et pnpm 11, lance `pnpm install --frozen-lockfile` puis `pnpm dev`. Pour compiler localement, utilise `pnpm build`.

## GitHub Pages

Dans **Settings → Pages**, choisis **GitHub Actions** comme source. Le workflow `.github/workflows/pages.yml` publie sur chaque push vers `main`. Il peut aussi être lancé depuis **Actions → Publier sur GitHub Pages**.
