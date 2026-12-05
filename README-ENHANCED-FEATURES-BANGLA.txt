B2B RECEIPT PRINT - Enhanced Loan / OCR / Reports

1. Existing Cloudflare D1 database and ID অপরিবর্তিত রাখুন।
2. GitHub repository-র root-এ এই ZIP-এর b2b folder-এর contents upload/replace করুন।
3. Commit করুন এবং Cloudflare Production deployment সফল হওয়া পর্যন্ত অপেক্ষা করুন।
4. LOGIN_MPIN এবং SESSION_SECRET secrets আগের মতোই থাকবে; নতুন secret লাগবে না।
5. Loan Payment নতুন module; Loan, Electricity, Money Transfer এবং CSC reports shared D1 app_state payload-এ save হবে।
6. OCR browser-এ Tesseract.js CDN ব্যবহার করে; Internet দরকার। OCR-এর ফলাফল ভুল হতে পারে, তাই Save/Print-এর আগে যাচাই করুন।
7. এই build-এ local static checks করা যাবে; Live Cloudflare, multi-device concurrency এবং physical printer পরীক্ষা account access ছাড়া নিশ্চিত করা সম্ভব নয়।
8. পুরোনো Database / app_auth / app_state কখনো delete করবেন না।
