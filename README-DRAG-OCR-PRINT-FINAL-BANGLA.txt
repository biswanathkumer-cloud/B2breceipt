B2B RECEIPT PRINT – Drag, OCR Text Review & Electricity Print Update

Changes in this build:
- Electricity receipt print: centered AMOUNT PAID label, large bold centered amount, intentional spacing, THANK YOU, company name, then cutting line. Print-window CSS includes these styles (not just screen CSS).
- Loan and Money Transfer OCR: image preview, delete image, drag/drop, clipboard paste, editable OCR raw-text box, and explicit Extract Details action.
- OCR extraction maps likely customer/borrower name, bank/finance name, loan/account number, amount, date/time, transaction/UTR reference, mobile, and IFSC where recognized. Missing or ambiguous values must be checked manually before saving/printing.
- Money Transfer now has a payment date/time field which is included in save/edit/receipt flows.
- Existing D1 database and login secrets are retained. No migration is required for these UI-side additions.

Deployment:
Replace files in GitHub using the same folder structure, commit, and wait for Cloudflare production deployment. Keep SESSION_SECRET, LOGIN_MPIN, DB binding, and D1 ID unchanged. Do not reset/delete D1.

Verification limits:
Static JavaScript syntax and ZIP integrity should be checked after extraction. Real browser drag/drop, external image CORS, Tesseract CDN/language download, OCR quality across different bank/finance receipt layouts, live Cloudflare deployment, and physical printer output require live testing. OCR is probabilistic; verify extracted details before saving/printing.


এই Build-এ Electricity Receipt-এর AMOUNT PAID ও Amount value-তে সরাসরি inline center alignment দেওয়া হয়েছে, Print popup-এর CSS-এও center override আছে। Drag-and-Drop-এ File API ও DataTransfer items দুইভাবেই image file নেওয়া হয় এবং MIME type অনুপস্থিত থাকলেও image extension পরীক্ষা করা হয়। Browser থেকে সরাসরি remote image drag করলে CORS/permissions সীমাবদ্ধতা থাকতে পারে; local file drag বা file upload ব্যবহার করুন।
