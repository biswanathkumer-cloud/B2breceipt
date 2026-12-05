B2B RECEIPT PRINT – REPORT / OCR / CSC IMPROVEMENTS

এই সংস্করণে:
- Electricity amount paid block মাঝখানে, bold এবং বড় অঙ্কসহ।
- Electricity, Transfer, Loan history Excel-style table; Edit, Reprint, Delete।
- Loan ও Transfer OCR image preview এবং Delete image control।
- Drag/drop event handling উন্নত করা হয়েছে; clipboard paste সমর্থন।
- Loan OCR-এ customer name, bank/finance fallback, account, amount, date/time, transaction reference extraction উন্নত।
- CSC receipt-এ transfer logo নয়, company logo ব্যবহার।
- CSC report এক Family Head row-তে aggregate; member/service count ও total দেখায়, profile খুলে বিস্তারিত দেখা যায়।

Deployment: public/index.html ও সংশ্লিষ্ট ফাইল GitHub-এ একই path-এ replace করে Commit করুন; Cloudflare Worker redeploy করুন। D1 binding, SESSION_SECRET, LOGIN_MPIN এবং database ID পরিবর্তন করবেন না।

নোট: OCR সব ছবিতে নির্ভুল হবে না; OCR-এর পর তথ্য যাচাই করুন। ZIP ও JavaScript syntax local-এ পরীক্ষা করা প্রয়োজন; বাস্তব Cloudflare deployment, OCR accuracy এবং physical printer test এখানে সম্ভব নয়।
