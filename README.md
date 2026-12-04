# B2BStudio AI — Cloudflare D1 Shared Edition

এই build-এ browser-local vault-এর বদলে Cloudflare Worker API + আপনার Cloudflare D1 database-এ shared account data রাখা হয়। একই deployed URL এবং একই password দিয়ে একাধিক computer/mobile থেকে login করলে Company Settings, logo, Electricity, Money Transfer, CSC customer, payment history ও statement একই database থেকে লোড হবে। নতুন save সঙ্গে সঙ্গে server-এ যায়; অন্য device সর্বোচ্চ প্রায় ৫ সেকেন্ডের মধ্যে refresh/poll-এ update পায়। প্রতিটি পুরনো computer-এর local record আলাদাভাবে একবার merge করার migration flag রাখা হয়।

## গুরুত্বপূর্ণ: deploy করার আগে পুরনো data backup নিন

পুরনো website-এ যে computer-এ আসল customer data আছে, সেখানে login করে **Backup / Restore → Export Backup** চাপুন। JSON backup নিরাপদে রাখুন। Browser data clear করবেন না। একই domain-এ যে যে computer-এ পুরনো local vault আছে, প্রতিটি computer-এ প্রথম shared login-এর সময় একই password দিলে সেই device-এর পুরনো আলাদা Record-গুলো ID অনুযায়ী Shared D1-এ merge হবে। নতুন domain-এ গেলে Backup / Restore থেকে JSON import করুন।

## Step-by-step Cloudflare setup (আপনার D1 আগে থেকেই আছে)

### 1. ZIP extract করুন

ZIP-টি computer-এ extract করুন। ভিতরে `public`, `worker.js`, `wrangler.toml`, `migrations` এবং `package.json` থাকবে। Command Prompt / PowerShell এই folder-এ খুলুন।

### 2. Cloudflare login

```bash
npm install
npx wrangler login
```

Browser খুললে আপনার Cloudflare account authorize করুন।

### 3. আপনার existing D1 database-এর নাম ও ID দেখুন

```bash
npx wrangler d1 list
```

আপনার দেওয়া D1 Database ID `3507b25a-7a12-41b6-90b4-184acb76ed8c` ইতিমধ্যে `wrangler.toml`-এ বসানো আছে। `npx wrangler d1 list` চালিয়ে ওই ID-র সঙ্গে মেলা **সঠিক Database Name** দেখে `database_name = "YOUR_EXISTING_D1_DATABASE_NAME"`-এর জায়গায় সেটি বসান:

```toml
[[d1_databases]]
binding = "DB"
database_name = "আপনার-আসল-D1-নাম"
database_id = "3507b25a-7a12-41b6-90b4-184acb76ed8c"
migrations_dir = "migrations"
```

`YOUR_EXISTING_D1_DATABASE_NAME` রেখে deploy করবেন না। Database Name-টি আপনার দেওয়া ID-র সঙ্গে মেলা আসল D1 নাম হতে হবে। ID ইতিমধ্যে বসানো আছে।

### 4. D1 table তৈরি করুন

```bash
npx wrangler d1 migrations apply YOUR_EXISTING_D1_DATABASE_NAME --remote
```

Confirmation চাইলে `yes` দিন। এটি `app_auth` এবং `app_state` table তৈরি করবে। আপনার D1-এর অন্য table মুছে দেবে না।

### 5. Session security secret সেট করুন

নতুন terminal-এ random secret তৈরি করুন:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

যে ৬৪-character value দেখাবে সেটি কপি করে চালান:

```bash
npx wrangler secret put SESSION_SECRET
```

Prompt এ secret paste করে Enter দিন। Secret কাউকে দেবেন না এবং HTML/JavaScript-এ লিখবেন না।

### 6. Website deploy করুন

```bash
npx wrangler deploy
```

Deploy সফল হলে Cloudflare যে `https://...workers.dev` URL দেখাবে সেটি খুলুন। নিজের custom domain থাকলে সেটিও Worker route / custom domain হিসেবে যোগ করতে পারবেন।

## প্রথম Login ও সব device connect

1. নতুন deployed URL খুলুন। প্রথমবার একটি password তৈরি করুন (কমপক্ষে ৪ অক্ষর; শক্তিশালী password ব্যবহার করুন)।
2. একই password দিয়ে দ্বিতীয়, তৃতীয় ও চতুর্থ computer/mobile-এ একই URL খুলে login করুন। প্রথম setup-এর পরে অন্য device-এ Confirm Password লাগবে না।
3. যে পুরনো computer-এ আলাদা local record আছে, প্রতিটি computer-এ প্রথম login-এ সেই পুরনো vault password ব্যবহার করুন। ঐ device-এর নতুন/অন্য Customer ও Receipt record shared D1-এ merge হবে; একই ID থাকলে cloud record duplicate হবে না।
4. অন্য domain-এ গেলে বা auto-import না হলে পুরনো website থেকে Export Backup নিয়ে নতুন website-এর **Backup / Restore → Import Backup** ব্যবহার করুন।
5. Settings-এ Company Name, Address, Mobile, Main Logo, Electricity Logo ও Money Transfer / CSC DigiPay Logo দিন। Save করলে সেগুলো D1-এ থাকবে এবং সব device-এ দেখা যাবে।

## কী কী যুক্ত হয়েছে

- Cloudflare Worker API, D1 shared account, password hash (PBKDF2), signed HttpOnly session cookie.
- Shared data snapshot with revision checks; conflict হলে আলাদা customer/receipt record merge করার চেষ্টা করে, যাতে অন্য device-এর নতুন record হারিয়ে না যায়.
- Focus/visibility sync এবং ৫ সেকেন্ডের background refresh.
- Reports / Excel: Electricity, Money Transfer, CSC service এবং payment rows; date/search filter; daily, monthly, yearly ও lifetime collection; Excel-compatible CSV export.
- Electricity receipt: `Inst. No.` label, `AKL` format fallback, SBI / PREPAID / E-Payment receipt rows.
- Main logo, Electricity logo, Money Transfer / CSC DigiPay logo D1-তে save.
- Money Transfer IFSC দিলে Bank ও Branch lookup (internet required).
- Backup JSON export/import.

## Data safety notes

- D1 database-এ সব device একই shared account ব্যবহার করে। একই সময়ে একই customer record দুই device-এ edit করলে conflict notification আসতে পারে; refresh করে আবার edit করুন।
- নিয়মিত Backup / Restore থেকে JSON export করে আলাদা নিরাপদ জায়গায় রাখুন। D1 backup/PITR আপনার Cloudflare plan ও database settings অনুযায়ী আলাদাভাবে enable করুন।
- Website-এর password reset বা D1 database restore করার আগে backup রাখুন। Session cookie browser logout করলে clear হয়; database data মুছে যায় না।
- IFSC lookup-এর জন্য browser internet এবং Worker outbound fetch দরকার। IFSC directory service unavailable হলে Bank/Branch হাতে লিখুন।
- Print layout browser ও printer driver-নির্ভর। 2-inch / 4×6 / A4 সঠিক paper size নির্বাচন করুন, browser headers/footers বন্ধ রাখুন এবং physical printer-এ test print করুন।

## Verification performed in this package

- Worker JavaScript syntax check: passed.
- Frontend JavaScript syntax check: passed.
- D1 SQL schema executed against a local SQLite test database: passed.
- ZIP integrity check: passed.

**Not claimed as tested:** actual Cloudflare account deployment, live D1 credentials, multiple physical devices, external IFSC provider uptime, and physical printer alignment. এগুলো আপনার Cloudflare account ও printer-এ deployment-এর পরে যাচাই করতে হবে।
