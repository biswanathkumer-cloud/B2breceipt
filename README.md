# B2BStudio AI CSC Manager — Cloudflare static deployment

## Deploy
- Upload these files at the Git repository root (do not keep an extra enclosing folder).
- Build command: leave empty.
- Deploy command: `npx wrangler deploy`.
- Static asset directory: `./public` (configured in `wrangler.toml`).

## Included
- Electricity payment text extraction, saving, editing, deleting, and 2-inch receipt printing.
- Money-transfer receipt records and configurable 2-inch / 4x6 printing.
- CSC customer/family records with short customer IDs and name/mobile/ID lookup.
- Service entries by family member, previous vs. requested details, document received/returned/kept, document return date, amount/charge, paid amount, due calculation, payment mode/stamp, edit/reprint.
- Family profile service/paid/due summary.
- Separate receipt branding settings and encrypted local backup/restore.

## Data and password
Records are encrypted in local browser storage using Web Crypto AES-GCM. They are not cloud-synced. Use the same browser/device and HTTPS deployment; export backups often. Password reset cannot decrypt data stored with a forgotten password.

## Checks completed in this package
- JavaScript parser check (`node --check`) passed.
- Duplicate HTML IDs check passed.
- ZIP integrity check passed.

## Not physically tested
A live Cloudflare deployment and real thermal printer/driver behavior were not run from this environment. In Chrome print dialog set the appropriate paper width, scale 100%, margins None, and disable headers/footers.
