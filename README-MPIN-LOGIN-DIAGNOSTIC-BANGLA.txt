B2B RECEIPT PRINT — LOGIN DIAGNOSTIC + MPIN PATCH

IMPORTANT: This ZIP does not deploy itself. Upload the contents of the b2b folder to the ROOT of your existing GitHub repository and commit. Cloudflare must finish a new successful production deployment.

CLOUDFLARE PRODUCTION SETTINGS
Worker: b2breceipt
D1 binding variable: DB
D1 database: b2breceipt
D1 ID: 3507b25a-7a12-41b6-90b4-184acb76ed8c

Add Runtime Secret named LOGIN_MPIN with your own 4–6 digit MPIN. Keep SESSION_SECRET as a separate long random secret. Do NOT put the website MPIN into SESSION_SECRET. Save and deploy.

HOW TO CONFIRM THE NEW BUILD IS ACTIVE
Open https://YOUR-WORKER-DOMAIN/api/status. It should show "mpinReady":true and "loginMode":"LOGIN_MPIN". The website login heading should say MPIN Login, the confirm-password box should disappear, and the button should say Login to Shared Database. If it still says Create Shared Login Password, LOGIN_MPIN is missing from Production or the new GitHub deployment is not active.

This build adds explicit LOGIN_SETUP_FAILED error details to the login API. If a 500 remains, open /api/status and Worker Observability Logs. Never share secret values, cookies, or tokens.

D1 tables app_auth and app_state are preserved. Do not delete or recreate the database.
