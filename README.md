# B2BStudio AI CSC Manager (Cloudflare Pages/Workers Assets)

## Deploy
- Root: repository root
- Build command: leave empty
- Deploy command: `npx wrangler deploy`
- `wrangler.toml` uses `./public` static assets without an assets binding.

## Updated UI
- Electricity receipt: removed BP No. field and receipt disclaimer; added larger THANK YOU and CSC CENTER footer and cutting line.
- Print CSS tuned for 50mm narrow receipt, bold text, no borders/outlines.
- CSC service record includes family-member field and auto-suggest from saved family members when a saved customer name/mobile/customer ID is entered.

## Data/security
Data is encrypted in browser local storage with AES-GCM using Web Crypto. It remains local to this browser/device; this is not server/cloud sync. Make encrypted backup regularly.

## Printing
Choose 2-inch (50mm), borderless/zero margins, scale 100%, disable headers/footers. Printer darkness/heat settings depend on your device.
