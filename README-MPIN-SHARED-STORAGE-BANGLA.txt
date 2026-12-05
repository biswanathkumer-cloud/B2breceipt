B2B RECEIPT PRINT — SHARED STORAGE + MPIN SETUP (বাংলা)

১) আপনার Cloudflare D1 database b2breceipt এবং ID 3507b25a-7a12-41b6-90b4-184acb76ed8c অপরিবর্তিত রাখুন। DB binding name অবশ্যই DB।

২) Worker Settings > Variables and Secrets-এ Secret হিসেবে রাখুন:
   SESSION_SECRET = দীর্ঘ Random Secret (এটি Login PIN নয়)
   LOGIN_MPIN = আপনার নিজের ৬ সংখ্যার MPIN (৪–৬ সংখ্যাও গ্রহণ করবে)

৩) LOGIN_MPIN থাকলে Worker সেটিই Login হিসেবে ব্যবহার করবে। LOGIN_PASSWORD থাকলে সেটি fallback হিসেবে থাকবে; দুটো একসঙ্গে থাকলে LOGIN_MPIN অগ্রাধিকার পাবে।

৪) GitHub repository-তে এই ZIP-এর b2b ফোল্ডারের ভিতরের ফাইলগুলি upload/replace করে Commit করুন। Cloudflare Git integration deploy সম্পন্ন করবে।

৫) প্রথম সফল Login-এ app_state-এ একটি প্রাথমিক Shared State তৈরি হয়। পরে Save Receipt, Save Customer, Save Settings ইত্যাদি করলে app_state Cloudflare D1-তে update হবে। একই Worker URL ও MPIN দিয়ে অন্য computer/mobile-এ Login করলে একই shared data পাওয়া যাবে।

৬) Logout বা browser বদলালে D1-তে সংরক্ষিত তথ্য মুছে যায় না। Delete বোতাম দিয়ে record মুছলে অবশ্যই সেটি মুছবে। নিয়মিত Backup & Restore থেকে JSON backup download রাখুন।

নিরাপত্তা: ৬ সংখ্যার MPIN সহজ, তাই শুধু আপনার নিয়ন্ত্রণে থাকা ডিভাইসে ব্যবহার করুন। SESSION_SECRET কখনো MPIN হিসেবে দেবেন না। Secret value কাউকে পাঠাবেন না।

সীমাবদ্ধতা/পরীক্ষা: এই ফাইল local syntax ও ZIP integrity পরীক্ষার জন্য প্রস্তুত। আপনার Cloudflare account-এ deploy, বাস্তব login, multi-device conflict handling, backup restore এবং printer alignment এই পরিবেশ থেকে চালানো যায় না; deploy-এর পরে সেগুলো পরীক্ষা করতে হবে।
