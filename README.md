# B2B RECEIPT PRINT — Cloudflare D1 Shared Edition

This package is configured for the existing Cloudflare D1 database:
- Database name: `B2BReceipt`
- Database ID: `3507b25a-7a12-41b6-90b4-184acb76ed8c`
- Worker name: `b2b-receipt-print`
- D1 binding: `DB`

## Important before deployment

1. Export a JSON backup from every old browser/device that contains customer or receipt records.
2. Do not delete the old Worker, old website, D1 database, or any D1 tables.
3. This package uses the existing `app_auth` and `app_state` tables. If both already exist in D1, do not run the migration again. If either is missing, inspect the D1 schema first and only then apply `migrations/0001_initial.sql`.
4. `SESSION_SECRET` must be added as a Worker Secret in Cloudflare before using the login API. Do not put it in this repository or in `index.html`.

## Browser-only deployment using GitHub and Cloudflare

No software needs to be installed on the user's computer. Cloudflare's hosted build environment installs and runs Wrangler.

### A. Upload this folder to GitHub

Create a **Private** repository named `B2B-RECEIPT-PRINT`. Upload the *contents* of this `b2b` folder to the repository root, so `wrangler.toml` is at the root (not inside another `b2b` folder). Commit the files to the `main` branch.

### B. Connect GitHub to Cloudflare Workers Builds

In Cloudflare Dashboard, open **Workers & Pages → Create application → Workers Builds / Connect to Git** (the exact label can vary). Authorize GitHub and select `B2B-RECEIPT-PRINT`.

Use:
- Production branch: `main`
- Root directory: `/` or blank (repository root)
- Build command: leave blank if the dashboard supports direct Wrangler deploy; otherwise use `npx wrangler deploy`
- Deploy command: `npx wrangler deploy` (if a separate deploy-command field is shown)

The Cloudflare hosted build environment runs the deploy; do not install Node.js, npm, or Wrangler on the local computer.

### C. Verify D1 binding

The `wrangler.toml` in this package already contains the exact D1 binding:

```toml
[[d1_databases]]
binding = "DB"
database_name = "B2BReceipt"
database_id = "3507b25a-7a12-41b6-90b4-184acb76ed8c"
migrations_dir = "migrations"
```

After deployment, open the Worker **Settings → Bindings**. Verify a D1 binding named `DB` points to database `B2BReceipt` with the ID above. If it is already present, do not add a duplicate binding.

### D. Add SESSION_SECRET

Open Worker **Settings → Variables and Secrets → Add**. Choose **Secret** (not Plaintext).

Name:

`SESSION_SECRET`

Value: generate a unique, long random secret with a password manager. Use at least 32 random bytes / 64 hexadecimal characters. Save and redeploy if Cloudflare requests it. Never commit this value to GitHub, paste it into chat, or place it in frontend code.

The Worker returns a clear setup error from `/api/*` if this Secret or the `DB` binding is missing. Existing accounts must use their existing shared password/MPIN; the app cannot reveal or recover it. If `LOGIN_MPIN` or `LOGIN_PASSWORD` is configured in Worker variables, that is the active login credential.

### E. Confirm the D1 tables

In **Storage & Databases → D1 → B2BReceipt → Tables**, verify `app_auth` and `app_state` exist. If both exist, do not run SQL again. If they do not exist, use the D1 Console to apply the SQL in `migrations/0001_initial.sql` once. Do not drop or overwrite existing tables.

### F. First login and devices

Open the deployed `workers.dev` URL. On first use, create the shared password. Then use the same URL and same password on each computer/mobile. The app stores shared records in D1 and polls for changes approximately every five seconds.

Use a strong, unique password. The current app accepts a minimum of four characters for compatibility, but a longer password is strongly recommended. The server stores a PBKDF2 password hash and issues a signed, HttpOnly, Secure session cookie.

### G. Legacy data migration

Export a JSON backup from each old device before changing anything. The app attempts to merge that browser's legacy local vault on first login when the correct legacy password is supplied. If a device's old vault uses a different password or the merge does not occur, stop and preserve the JSON backup; do not repeatedly import/restore blindly because restore may replace shared application state.

## What this package contains / verification boundary

Included: Worker API, D1 shared state, password hashing, signed session cookies, revision conflict detection, periodic refresh, IFSC lookup, Excel-compatible CSV report export, JSON backup/restore, receipt printing UI, customer search/profile editing, CSC service billing, payment history, and lifetime reports.

This revision specifically corrects:
- Transfer Entry and Transfer History as two separate side-by-side desktop panels.
- Loan Payment Details and Loan Payment History as two separate side-by-side desktop panels.
- A JavaScript report-rendering defect: the filter function previously returned a Promise while the report renderer/export expected an array. This could stop initial refresh and make multiple screens appear non-functional.
- CSC customer mobile search digit normalization.
- CSC customer save and Save & Print now wait for the Cloudflare save to complete before reporting success or clearing the form.
- CSC service-linked payment entries are included in the lifetime report.
- Dashboard totals tolerate older customer records with missing optional nested arrays.

The report export is an Excel-compatible CSV file (opens in Excel); it is not a native .xlsx workbook.

Verification boundary: local JavaScript syntax checks, HTML layout structure checks, duplicate-ID checks, and ZIP integrity checks are performed before packaging. This offline environment cannot log into the user's Cloudflare account, deploy the Worker, verify live D1 credentials/data, test multiple devices, or physically print on the user's 2-inch / 4×6 printer. Those require the deployed account and actual printer/browser. Do not describe those live tests as completed until they are run there.

## Local static checks performed

- Worker JavaScript syntax check: passed.
- Frontend inline JavaScript syntax check: passed.
- Transfer and Loan outer grids each contain two direct sibling panels in the correct order: passed.
- HTML IDs are unique: passed.
- Report filter is synchronous and compatible with renderer/export: checked.
- CSC mobile search uses non-digit normalization: checked.
- D1 migration SQL is present.
- ZIP integrity check: performed after packaging.
