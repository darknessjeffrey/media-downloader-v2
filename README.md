# VaultDL v2 – Free Multi-Platform Video Downloader

يدعم YouTube · TikTok · Instagram · Facebook — مجاناً بدون تسجيل.

## المنصات المدعومة

| المنصة     | ما يدعمه                                                |
|------------|----------------------------------------------------------|
| YouTube    | فيديوهات بكل الجودات (144p → 4K)، Shorts، MP3           |
| TikTok     | فيديوهات بدون علامة مائية (HD/SD)، صوت فقط             |
| Instagram  | Reels، Posts، Stories، Highlights، Albums (Carousel)   |
| Facebook   | فيديوهات عامة (HD/SD)، Reels، Stories العامة            |

## كيفية الرفع على Vercel (مجاناً)

### 1. رفع الكود على GitHub
1. أنشئ repo جديد على github.com
2. ارفع جميع الملفات فيه (أو استخدم GitHub Desktop)

### 2. Deploy على Vercel
1. اذهب إلى vercel.com وسجل دخولك بـ GitHub
2. اضغط **Add New Project**
3. اختر الـ repo اللي رفعته
4. Vercel سيكتشف تلقائياً إنه مشروع Next.js
5. اضغط **Deploy** — لا حاجة لأي إعدادات إضافية!

سيظهر رابطك الحي خلال دقيقة: `https://your-project.vercel.app`

## تشغيل محلي

```bash
npm install
npm run dev
```

افتح: http://localhost:3000

## هيكل المشروع

```
media-downloader/
├── pages/
│   ├── _app.js           # App wrapper
│   ├── _document.js      # HTML head + fonts
│   ├── index.js          # واجهة المستخدم الكاملة
│   └── api/
│       ├── resolve.js    # يستخدم cobalt.tools API لجلب الروابط
│       └── dl.js         # Proxy تحميل (يجبر المتصفح على التنزيل)
├── styles/globals.css    # كل الـ CSS
├── package.json
├── next.config.js
├── vercel.json
└── .gitignore
```

## كيف يعمل؟

- **resolve.js**: يرسل الرابط لـ cobalt.tools (مشروع مفتوح المصدر ومجاني) ويحصل على رابط التنزيل المباشر
- **dl.js**: Proxy يستقبل الرابط ويضيف header `Content-Disposition: attachment` لإجبار المتصفح على التنزيل بدل الفتح
- لا يمر أي فيديو عبر خوادمك — كل شيء يُحمَّل مباشرة من CDN المنصة

## ملاحظات

- المحتوى يجب أن يكون **عام** (Public)
- يُستخدم للأغراض الشخصية فقط
- احترم حقوق الملكية الفكرية وشروط استخدام كل منصة
