الخطوات:
1) console.firebase.google.com > أنشئ مشروع
2) Build > Authentication > Get started > فعّل Email/Password
3) Build > Firestore Database > Create (production mode)
4) Firestore > Rules > الصق محتوى firestore.rules (بعد تغيير الايميل) > Publish
5) Project settings > Your apps > Web (</>) > انسخ الإعدادات للملف firebase-config.js وغيّر ADMIN_EMAIL والرقم
6) Hosting: npm i -g firebase-tools ; firebase login ; firebase init hosting (public dir = هاد المجلد) ; firebase deploy
   (أو ارفع الملفات على GitHub Pages، وأضف الدومين بـ Authentication > Settings > Authorized domains)
7) افتح index.html وسجّل بإيميل الأدمن بعد عمل حساب = بتروح تلقائياً لـ admin.html

8) مهم جداً: سجّل حساب بإيميل الأدمن أول شي قبل ما تنشر الرابط لأي حدا. وخلي الايميل بأحرف صغيرة.
