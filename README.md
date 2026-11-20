# L'épifemme — Site vitrine

Site vitrine statique de l'institut de soin **L'épifemme** (Serris), conçu avec React, Vite et Tailwind CSS.

## Déploiement direct sur GitHub Pages

Le dépôt inclut déjà le workflow `.github/workflows/deploy.yml` ainsi que la gestion automatique des chemins relatifs (`vite.config.ts`).

1. Envoyez ce projet sur votre dépôt GitHub (branche `main` ou `master`).
2. Sur GitHub, ouvrez **Settings → Pages**.
3. Dans **Build and deployment → Source**, sélectionnez **GitHub Actions**.
4. À chaque `push` sur `main` (ou via **Actions → Déploiement GitHub Pages → Run workflow**), le site est compilé et mis en ligne automatiquement.

## Développement local

```bash
npm install
npm run dev
```

Pour générer les fichiers statiques dans `dist/` :

```bash
npm run build
```
