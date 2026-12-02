# B2BStudio AI CSC Center Manager

## Deploy to Cloudflare
1. Extract this ZIP.
2. In the project directory run `npm install`.
3. Run `npx wrangler deploy`.
4. The static site is served from `public/` using the included `wrangler.toml` assets configuration.

## CSC customer billing changes in this build
- Classic desktop / Visual FoxPro-inspired data-entry layout.
- Family/customer and member records with multiple service entries.
- Each service records date, service type, New/Correction, charge, old details, corrected details, required/received/returned documents and delivery date.
- Payment dialog lets the operator allocate a payment to a particular service or enter a family-level/unallocated payment.
- Service payments are recorded with date and payment mode/reference; the customer payment history can be reviewed and individual payment entries deleted.
- Customer statement shows service date, member, service, charge, service-paid and service-due, old/corrected details, delivery date, plus family totals.
- Totals are calculated from service charges, family discount, service-specific payments and family-level payments.
- Save/Update saves the customer record and clears the entry form; saved records remain searchable.
- Print options: 2-inch, 4x6 and A4. Receipt text uses a consistent bold size; amount is slightly larger without a surrounding display box.

## Data and verification notes
- Records remain in this browser's local encrypted vault. Export a backup before changing browser/device or clearing site data.
- ZIP integrity, JavaScript syntax, and duplicate HTML IDs were checked.
- Real browser interaction, Cloudflare deployment, and physical printer output were not available for testing in this environment. Printer driver paper size and non-printable hardware margins may still affect the final paper output.
