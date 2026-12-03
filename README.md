# B2BStudio AI CSC Billing Update

## Cloudflare deployment

- Static website files are in `public/`.
- `wrangler.toml` uses the Cloudflare Workers static-assets configuration.
- Run `npm install` and then `npx wrangler deploy` from the project root.

## CSC billing changes in this update

- The CSC navigation has one combined **Search / Update Customer** option and a separate Lifetime Statement option.
- Add Customer / Member now renders an editable member row even before any service is attached.
- Add Service Row opens a service dialog with a member selector, so multiple services can be attached to any member.
- Each saved service row has Edit and Delete actions.
- Payment dialog supports service-specific or family-level payments, payment date, Cash/UPI/Bank Transfer/Card/Other and an optional reference.
- The payment amount is checked against the relevant due amount.
- Statement keeps service rows and a single payment-history table; the duplicate in-form payment history is hidden.
- Customer photo preview is larger and saved photo is restored when reopening an existing customer.
- Refresh Page control added; stored records remain in the local encrypted browser vault.
- Print dialog remains a separate browser print window; 2-inch, 4x6 and A4 page definitions use 0.05-inch page margins and no outer receipt border.
- Electricity receipt label is `Inst. No.` only; a blank Inst. No. is generated in the AKL + 7-digit format when saving/printing from the form.

## Data and backup

This build continues to use the browser's encrypted local vault. Records are not automatically synchronized between browsers or computers. Export a backup before replacing a deployment or clearing browser data.

## Verification performed

- JavaScript syntax check: passed.
- Static duplicate HTML ID check: none found.
- Chromium DOM interaction smoke test: created a customer, added a member, attached a service to the selected member, and saved; passed with no page errors.
- Payment smoke test: saved a customer, reopened it through Search/Update, recorded a UPI payment against a service, and observed the paid/due totals update; passed with no page errors.
- ZIP integrity: checked after packaging.

A physical printer test is not possible in this environment. Actual print alignment still depends on the selected printer driver, paper size and browser print settings. In the print dialog choose the matching paper size and disable browser headers/footers.
