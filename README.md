# B2BStudio AI CSC Center Manager — Fresh Build

## Deploy
Upload `public/index.html`, `wrangler.toml`, and `package.json` to the repository root preserving the `public` folder.
- Build command: blank
- Deploy command: `npm run deploy` (or `npx wrangler deploy`)
- Static assets config intentionally has no binding; no Worker entry script is required.

## First use
Open over HTTPS. On first open, create a password and confirm it. Data is stored in an AES-GCM encrypted local vault in this browser profile. Unlock using the same password. Export backups regularly.

## Printing
Printing is initiated from the same tab (no popup) to avoid popup blockers. In Chrome print dialog, select printer and paper size. Electricity uses 2-inch layout; money transfer and CSC services offer 2-inch / 4x6.
