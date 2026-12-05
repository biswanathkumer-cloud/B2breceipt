B2B RECEIPT PRINT — LOGIN PASSWORD SECRET FIX

আপনার বর্তমান Cloudflare Worker ও D1 Database-ই ব্যবহার করুন। নতুন Database তৈরি করবেন না।

Cloudflare Worker: b2breceipt
D1 Database: b2breceipt
D1 ID: 3507b25a-7a12-41b6-90b4-184acb76ed8c
D1 Binding: DB

Cloudflare Dashboard > Workers & Pages > b2breceipt > Settings > Variables and Secrets > Runtime variables and secrets

দুটি Secret থাকতে হবে:
1) SESSION_SECRET — দীর্ঘ random secret; এটি session signing-এর জন্য। Website login password নয়।
2) LOGIN_PASSWORD — এটিই আপনার সব Computer/Mobile-এর shared website login password।

LOGIN_PASSWORD যোগ করার নিয়ম:
- Add > Secret নির্বাচন করুন
- Name: LOGIN_PASSWORD
- Value: নিজের পছন্দের শক্তিশালী shared password দিন (কমপক্ষে 12 অক্ষর)
- Save করুন এবং Worker Deploy/Deployments থেকে সর্বশেষ version Deploy হয়েছে নিশ্চিত করুন।

এরপর GitHub repository biswanathkumer-cloud/B2breceipt-এ এই ZIP-এর b2b ফোল্ডারের ফাইলগুলো upload/replace করে Commit করুন। Root directory-তে wrangler.toml, worker.js, public/index.html এবং migrations ফোল্ডার থাকতে হবে। Cloudflare Git integration build/deploy শেষ হওয়া পর্যন্ত অপেক্ষা করুন।

Login: Website URL খুলে শুধু LOGIN_PASSWORD-এ দেওয়া password লিখুন। Confirm field স্বয়ংক্রিয়ভাবে লুকানো থাকবে, কারণ Secret-based login সক্রিয়। একই password সব device-এ চলবে।

D1 Tables: app_auth এবং app_state থাকতে হবে। LOGIN_PASSWORD Secret সক্রিয় থাকলে app_auth-এ নতুন password hash লেখা বাধ্যতামূলক নয়; app_state-এ app data save হবে। app_auth টেবিল delete করবেন না।

Troubleshooting: Website URL-এর শেষে /api/status খুলুন। Expected fields: ok=true, databaseReady=true, secretReady=true, loginPasswordReady=true, configured=true. যদি secretReady=false হয়, SESSION_SECRET যোগ করুন। যদি loginPasswordReady=false হয়, LOGIN_PASSWORD যোগ করে Worker redeploy করুন।

Security: কোনো Secret Value GitHub-এ commit করবেন না; ChatGPT-তে বা কারও কাছে পাঠাবেন না। LOGIN_PASSWORD পরিবর্তন করলে পরের Login-এ নতুন password ব্যবহার করতে হবে।

Verification performed on package: JavaScript syntax check (node --check), JSON/package parse, ZIP integrity test. Live Cloudflare deployment, real multi-device sync and physical printer alignment cannot be verified from this workspace.
