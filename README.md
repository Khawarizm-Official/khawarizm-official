# خوارزم | Khawarizm

**خوارزم مجتمع تقني واستوديو رقمي**؛ بنشارك المعرفة التقنية، ونتعلم بالتطبيق، ونصمم ونطور المواقع والتطبيقات والحلول الرقمية.

المستودع ده يحتوي على كود موقع خوارزم: واجهة عربية RTL مبنية بـ React وTypeScript وVite، ومتوافقة مع الشاشات المختلفة.

## روابط خوارزم

- **رابط Vercel الحالي:** https://khawarizm-launch-nxvn.vercel.app (إعدادات الحماية تتطلب تسجيل الدخول حاليًا)
- **Instagram:** https://instagram.com/khawarizm_official
- **TikTok:** https://www.tiktok.com/@khawarizm.official
- **Facebook:** https://facebook.com/khawarizm.official
- **LinkedIn:** https://linkedin.com/company/khawarizm-tech
- **YouTube:** https://www.youtube.com/@KhawarizmOfficial
- **Linktree:** https://linktr.ee/khawarizm.official
- **WhatsApp Channel:** https://whatsapp.com/channel/0029Vb8JAoYJZg48Aczxuf1R
- **WhatsApp Community:** https://chat.whatsapp.com/B9aemG6ShXf4VFEleGg9HA

## نماذج من الأعمال

- **مدار ERP:** https://modar-erp.vercel.app/
- **Coffee Wizard:** https://coffee-wizard-one.vercel.app/
- **ملوك التحليل:** https://molouk-alta7leel.vercel.app/
- **Mr. Mahmoud El-Gendy:** https://mr-mahmoud-elgendy.vercel.app/

## صفحات الموقع

- الرئيسية، من نحن، الخدمات، الأعمال، الدورات، وتفاصيل المشروعات.
- تواصل معنا، سياسة الخصوصية، الشروط والأحكام، وصفحة 404.

## التقنيات المستخدمة

- React 19 وTypeScript وVite 8.
- React Router وTailwind CSS v4.
- Motion للانتقالات والحركة، وLucide React للأيقونات.
- React Helmet Async لإدارة SEO.
- Resend لإرسال رسائل نموذج التواصل.
- YouTube Data API لقراءة بيانات قائمة الدورات عند إعداد المفتاح.

## تشغيل المشروع محليًا

المتطلبات: Bun 1.2 أو أحدث. افتح الطرفية داخل مجلد المشروع ونفّذ:

~~~bash
git clone https://github.com/Khawarizm-Official/khawarizm-official.git
cd khawarizm-official/frontend
bun install
cp .env.example .env
bun run dev
~~~

أوامر الفحص والبناء:

~~~bash
bun run typecheck  # فحص TypeScript
bun run lint       # فحص ESLint
bun run build      # توليد sitemap ثم بناء نسخة الإنتاج
bun run preview    # معاينة نسخة الإنتاج محليًا
~~~

## متغيرات البيئة

أنشئ ملف .env داخل frontend/ باستخدام .env.example كنموذج:

| المتغير | الاستخدام |
| --- | --- |
| YOUTUBE_API_KEY | تكامل بيانات قائمة YouTube |
| RESEND_API_KEY | إرسال رسائل نموذج التواصل عبر Resend |
| CONTACT_TO_EMAIL | تغيير البريد المستقبِل (اختياري) |
| RESEND_FROM_EMAIL | تغيير عنوان الإرسال الموثق (اختياري) |

لا ترفع ملف .env أو أي API key إلى GitHub. أضف القيم السرية في Environment Variables داخل Vercel، مع اختيار بيئات Preview وProduction حسب الحاجة.

## بنية المشروع

~~~text
frontend/
├── api/                 # وظائف Vercel API مثل نموذج التواصل
├── public/              # الصور والأيقونات وملفات robots وsitemap
├── scripts/             # سكربتات التوليد قبل البناء
└── src/
    ├── components/      # المكونات المشتركة
    ├── constants/       # بيانات الموقع والروابط والمشروعات
    ├── layouts/         # تخطيطات الصفحات
    ├── pages/           # صفحات الموقع
    ├── router/          # تعريف المسارات
    └── seo/             # Metadata وCanonical وStructured Data
~~~

## ملاحظات قبل النشر

- روابط السوشيال ميديا معرفة في frontend/src/constants/contact.ts.
- بيانات الهاتف والبريد موجودة في الملف نفسه؛ راجعها قبل تغييرها.
- اسم الموقع ووصفه والعنوان الأساسي موجودة في frontend/src/seo/siteConfig.ts.
- بيانات المشروعات والدورات موجودة في frontend/src/constants/home.ts.
- ملف Sitemap يتولد تلقائيًا أثناء bun run build.
- نموذج التواصل يحتاج RESEND_API_KEY مضبوطًا في بيئة النشر.
- عدد فيديوهات دورة Go يعتمد على تكامل YouTube عند توفر مفتاح API.

## المساهمة والتواصل

قبل إرسال أي تعديل، شغّل typecheck وlint وbuild من مجلد frontend/، واختبر الصفحات على الهاتف وسطح المكتب.

للاستفسارات أو التعاون، استخدم روابط التواصل الرسمية الموجودة أعلى الملف.