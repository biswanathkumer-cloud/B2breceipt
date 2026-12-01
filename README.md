# B2BStudio AI CSC Center Manager (updated)

Cloudflare static deployment package. No local server application is required at runtime.

## Updated in this build
- Electricity receipt label: **Appl. No./ Inst. No.**; auto-generated number series begins `AKL0050000` when the field is blank.
- 2-inch receipt print style uses compact margins, bold text, and no page/side outline. Amount box remains intentionally emphasized.
- Money-transfer bank datalist expanded with major Indian banks plus an Other/manual option.
- CSC Family Billing adds family discount, additional payment history, automatic service total/net/paid/due summary, a family ledger report, report/family delete controls, and A4/4x6/2-inch bill options.
- Submitting a family saves its record and clears the active entry form. Electric and transfer forms also clear after saving.
- Logout/lock now asks for confirmation.

## Deploy
1. Extract the ZIP.
2. In Cloudflare, use the project directory with `public/` static assets and `wrangler.toml`.
3. Run `npx wrangler deploy`.

## Notes / verification
- JavaScript syntax check passed (`node --check`).
- Duplicate static HTML IDs check passed (none found).
- ZIP integrity check passed.
- Browser interaction and physical printer tests could not be completed in this environment; test print dialogs and real thermal printer output before production use.
- Data remains encrypted in the local browser vault. Export a backup regularly.
