# Space Corp Website

A small static Next.js website built with styled-components for Space Corp.

## Local development

Use the Node.js version in `.nvmrc` (`nvm use`) and pnpm.

1. Install dependencies:
   ```bash
   pnpm install
   ```
2. Run the site locally:
   ```bash
   pnpm dev
   ```
3. Check the code:
   ```bash
   pnpm lint
   pnpm typecheck
   ```

## Build and export

```bash
pnpm build
```

Static files are exported to the `out` folder.

## Deploy

Every push to `main` builds the site and publishes the `out` folder to the `gh-pages` branch with GitHub Actions (`.github/workflows/deploy.yml`). Releases are also tagged `vX.Y.Z` to match the version in `package.json`.

> If you want to deploy to `https://spacecorp.github.io`, make sure this repository is the `spacecorp.github.io` repo or set the correct GitHub Pages source in the repository settings.
