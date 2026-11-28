# B2BStudio AI CSC Center Manager

Static Cloudflare Workers Assets website package.

## Deploy
- Upload the contents of this package to the repository root (keep `public/index.html` in the `public` folder).
- Deploy command: `npx wrangler deploy` (or `npm run deploy` if package dependencies are installed).
- Build command: leave empty.
- `wrangler.toml` serves the static files from `./public`.

## Notes
- Local encrypted storage is browser/device-specific. Use encrypted backup regularly.
- If an existing encrypted local store was created with a different password/key or is corrupted, this build cannot recover it. Do not clear browser storage before exporting/trying a known backup.
- Receipt print uses a separate popup window. Allow pop-ups for this site and set the printer driver to the intended paper width (2-inch/50 mm or 4x6).
- Actual printer output and Cloudflare live deployment require testing on your device/account.
