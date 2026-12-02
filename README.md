# B2BStudio AI CSC Center Manager

Static browser app for Cloudflare Pages/Workers assets.

## Deploy
- Keep `public/index.html`, `wrangler.toml`, and `package.json` together.
- Run `npm install` then `npx wrangler deploy` (or use the configured Cloudflare deployment command).
- `wrangler.toml` uses `./public` as static assets directory.

## Updated in this build
- CSC section uses option-wise New Customer, Customer Update, Statement, and Search actions; search supports name, mobile, address, and Customer ID.
- New customer and service entry use dialog forms; saved customer records stay in the lifetime ledger until explicitly deleted.
- Payment history supports service-targeted receipts and family-level payments; calculations update in the statement.
- Electricity receipt field label is `Inst. No.` only.
- Receipt printing uses an isolated print window and separate page dimensions for 50mm, 4x6 inch, and A4, with zero CSS page margins and no outer border.

## Important
Data remains in the browser's encrypted local vault. Export a backup before replacing a deployed build or changing browser/device. Real printer alignment depends on the printer driver and paper profile; select the matching paper size and disable browser headers/footers in the print dialog. Browser and physical-printer testing must be completed on the target device before production use.
