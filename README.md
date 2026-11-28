# B2BStudio AI CSC Center Manager — Cloudflare Worker Assets

## Deploy
1. Upload/extract this folder into your GitHub repository (keep `public/index.html` and `wrangler.toml` at the repository root).
2. Cloudflare Workers Builds: set the deploy command to `npm run deploy` (or `npx wrangler deploy`). No build command is needed.
3. Root directory should be the repository root. Ensure the build environment installs dependencies from `package.json`.
4. Commit and push. Wrangler deploys the `public` static assets.

## Local preview
Run `npm install`, then `npm run preview`.


## Data/security notes
- Records are encrypted in the browser's local storage with Web Crypto AES-GCM and a key derived from the user's password.
- Records are stored per browser/device; they are not synced to other devices or browsers.
- Export backups regularly. If the password is forgotten, encrypted records cannot be recovered.
- The app is a record-keeping tool, not an official bank/WBSEDCL receipt generator.
- Deploy the app over HTTPS. Do not share public customer data or passwords.
