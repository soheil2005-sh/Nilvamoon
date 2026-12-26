# راهنمای نصب نیلوا‌مون روی هاست Node.js (cPanel / Passenger)

این راهنما برای هاست اشتراکی لینوکس با Node.js، Passenger و cPanel نوشته شده است.
همه‌ی دستورها در «ریشه‌ی برنامه» اجرا می‌شوند؛ یعنی پوشه‌ای که فایل `package.json` و `server.js` در آن است.

> مقدار `USERNAME` و مسیر واقعی پوشه را از پنل هاست خودت ببین. در این راهنما فقط نمونه آمده است.

---

## ۱. انتخاب نسخه‌ی Node.js در cPanel

- در cPanel وارد بخش **Setup Node.js App** (یا **Node.js Selector**) شو.
- نسخه‌ی **Node.js 22 LTS** (یا **24**) را انتخاب کن.
- از Node 20 یا قدیمی‌تر استفاده نکن. ذخیره‌سازی محلی سهمیه (SQLite) به Node 22.3 یا بالاتر نیاز دارد.
- نسخه‌ای که در هاست انتخاب می‌کنی باید همان نسخه‌ای باشد که با آن build می‌گیری.

---

## ۲. ریشه‌ی برنامه (Application root)

- ریشه‌ی برنامه همان پوشه‌ای است که کد پروژه را در آن گذاشته‌ای.
- نمونه: `/home/USERNAME/nilvamoon`
- داخل این پوشه باید این‌ها باشند: `package.json`، `server.js`، `next.config.ts`، `src/`، `public/`.
- در cPanel، فیلد **Application root** را روی همین پوشه بگذار.

---

## ۳. فایل شروع (Startup file)

- در cPanel، فیلد **Application startup file** را روی این بگذار:

```
server.js
```

- این فایل یک پوشش (wrapper) کوچک در ریشه‌ی پروژه است. چرا لازم است؟
  - cPanel معمولاً فایل شروع را در ریشه‌ی برنامه می‌خواهد.
  - این فایل، سرور آماده‌ی Next.js را از `.next/standalone/server.js` اجرا می‌کند.
  - آدرس گوش دادن را روی `127.0.0.1` می‌گذارد تا فقط Passenger از داخل سرور به برنامه وصل شود و پورت برنامه از بیرون باز نباشد. پورت را تغییر نمی‌دهد؛ Passenger خودش `PORT` را می‌دهد.
- اگر پنل تو مسیرهای تودرتو را قبول کند، `.next/standalone/server.js` هم فایل معتبری است. ولی استفاده از `server.js` ساده‌تر و مطمئن‌تر است.

---

## ۴. متغیرهای محیطی (Environment Variables)

دو دسته متغیر داریم:

### الف) متغیرهای زمان build (قبل از build در ترمینال ست کن)

| نام | مقدار | توضیح |
|---|---|---|
| `NEXT_PUBLIC_IS_LIVE` | `false` | پیش‌فرض: ایندکس گوگل خاموش است. بعد از تأیید، `true` کن و دوباره build بگیر. |
| `NEXT_PUBLIC_SITE_URL` | `https://nilvamoon.ir` | اختیاری؛ پیش‌فرض همین دامنه است. |

این دو مقدار داخل خروجی build نوشته می‌شوند. تغییر آن‌ها در پنل بعد از build اثری ندارد؛ باید دوباره build بگیری.

### ب) متغیرهای زمان اجرا (در بخش Environment Variables پنل cPanel)

| نام | الزامی؟ | توضیح |
|---|---|---|
| `NODE_ENV` | بله | `production` |
| `QUOTA_COOKIE_SECRET` | بله | رشته‌ی تصادفی با دست‌کم **۳۲ نویسه**. نمونه‌ی ساخت: `openssl rand -base64 48` |
| `CLOUDFLARE_D1_DATABASE_ID` و `CLOUDFLARE_ACCOUNT_ID` | یکی از دو روش ذخیره‌سازی | برای ذخیره‌ی سهمیه روی Cloudflare D1 |
| `CLOUDFLARE_D1_API_TOKEN` (یا `CLOUDFLARE_API_TOKEN`) | همراه D1 | کلید دسترسی D1 |
| `QUOTA_SQLITE_PATH` و `QUOTA_SQLITE_ALLOW=1` | یکی از دو روش ذخیره‌سازی | SQLite محلی روی همین سرور؛ فقط برای یک نمونه. نمونه: `/home/USERNAME/nilvamoon/quota.sqlite` |
| `GEMINI_API_KEY` | اختیاری (حداقل یکی از کلیدهای هوش مصنوعی توصیه می‌شود) | ارائه‌دهنده‌ی اول |
| `CLOUDFLARE_API_TOKEN` و `CLOUDFLARE_ACCOUNT_ID` | اختیاری | ارائه‌دهنده‌ی دوم (Workers AI) |
| `OPENROUTER_API_KEY` | اختیاری | ارائه‌دهنده‌ی سوم |
| `ZAI_API_KEY` | اختیاری | ارائه‌دهنده‌ی چهارم |
| `GROQ_API_KEY` | اختیاری | ارائه‌دهنده‌ی پنجم |
| `SAMBANOVA_API_KEY` | اختیاری | ارائه‌دهنده‌ی ششم |
| `COHERE_API_KEY` | اختیاری | ارائه‌دهنده‌ی هفتم |

- اگر هیچ کلید هوش مصنوعی نگذاری، بقیه‌ی سایت کار می‌کند ولی «همراه هوشمند» با خطای کنترل‌شده‌ی `503 not_configured` پاسخ می‌دهد.
- اگر `QUOTA_COOKIE_SECRET` نباشد یا کوتاه‌تر از ۳۲ نویسه باشد، مسیرهای هوش مصنوعی و سهمیه با `503 quota_unavailable` پاسخ می‌دهند (این رفتار عمدی و امن است).
- اگر نه D1 و نه SQLite تنظیم نشود، سهمیه در تولید اعمال نمی‌شود و مسیر هوش مصنوعی `503 quota_unavailable` می‌دهد.
- همه‌ی کلیدها فقط سمت سرور خوانده می‌شوند. هیچ کلیدی را در متغیر `NEXT_PUBLIC_*` نگذار.
- نمونه‌ی بدون مقدار در فایل `.env.example` پروژه هست.

---

## ۵. آماده‌سازی خروجی سازگار با لینوکس

**مهم:** خروجی build ویندوز را روی لینوکس استفاده نکن. پکیج‌های نیتیو مثل `sharp` (برای بهینه‌سازی تصویر) در ویندوز ساخته می‌شوند و روی لینوکس کار نمی‌کنند.

روش پیشنهادی: کد را روی هاست لینوکس بگذار و همان‌جا build بگیر.

در ترمینال هاست (یا SSH):

```bash
cd /home/USERNAME/nilvamoon
npm ci
NEXT_PUBLIC_IS_LIVE=false NEXT_PUBLIC_SITE_URL=https://nilvamoon.ir npm run prepare:deploy
```

دستور `npm run prepare:deploy` این کارها را انجام می‌دهد:

1. `npm run build` را اجرا می‌کند.
2. پوشه‌ی `public` را داخل `.next/standalone` کپی می‌کند.
3. پوشه‌ی `.next/static` را داخل `.next/standalone/.next/static` کپی می‌کند.
4. وجود `server.js` و `.next/standalone/server.js` را بررسی می‌کند.
5. حجم بسته‌ی نهایی `.next/standalone` را گزارش می‌کند.

اگر قبلاً build گرفته‌ای و فقط می‌خواهی کپی‌ها را انجام بدهی:

```bash
node scripts/prepare-deploy.mjs --skip-build
```

اگر روی لپ‌تاپ لینوکسی build می‌گیری، همان دستورها را با همان نسخه‌ی Node (22 یا 24) اجرا کن و بعد پوشه‌ی پروژه را آپلود کن. اگر روی ویندوز build گرفتی، حتماً روی هاست لینوکس دوباره `npm ci` و build بگیر.

---

## ۶. چه فایل‌ها و پوشه‌هایی باید آپلود شوند؟

اگر روی هاست build می‌گیری، این‌ها را از کامپیوتر خودت آپلود کن:

- `src/`
- `public/`
- `scripts/`
- `tests/` (اختیاری، برای تست)
- `docs/` (اختیاری)
- `package.json`
- `package-lock.json`
- `next.config.ts`
- `tsconfig.json`
- `eslint.config.mjs`
- `server.js`
- `.env.example` (فقط نمونه؛ مقدار واقعی ندارد)
- `DEPLOYMENT-GUIDE.md`
- `production-readiness-report.md` (اختیاری)

اگر روی کامپیوتر لینوکسی build گرفته‌ای و می‌خواهی خروجی آماده را آپلود کنی، این‌ها لازم‌اند:

- `.next/standalone/` (کل پوشه؛ شامل `server.js`، `public`، `node_modules` و `.next` ایستا)
- `server.js` (پوشش شروع در ریشه)
- `public/` (اختیاری، چون داخل standalone هم هست)
- `DEPLOYMENT-GUIDE.md`

---

## ۷. چه چیزهایی را هرگز آپلود نکن؟

- `.env.local` و هر فایل `.env` که کلید واقعی دارد
- `node_modules/` (اگر روی هاست `npm ci` می‌زنی)
- `.next/` که روی ویندوز ساخته شده است
- پوشه‌های موقت: `.tmp-atlas/`، `.tmp-ref/`، `freebuff-sites-build/`، `.cloud-attachments/`، `.freebuff/`، `.vscode/`
- فایل‌های `*.tsbuildinfo`
- فایل‌های دیتابیس محلی: `*.sqlite`، `*.db` و فایل‌های همراه آن‌ها
- پوشه‌ی `.next-live/` یا هر خروجی build آزمایشی
- پوشه‌ی `.git/` اگر نمی‌خواهی روی هاست تاریخچه‌ی گیت داشته باشی (برای به‌روزرسانی با git لازم است)

---

## ۸. نصب وابستگی‌های تولید

```bash
cd /home/USERNAME/nilvamoon
npm ci
```

- `npm ci` همه‌ی وابستگی‌ها از جمله ابزارهای build (TypeScript، Tailwind، ESLint) را نصب می‌کند؛ build به آن‌ها نیاز دارد.
- برای اجرای سایت فقط `node_modules` داخل `.next/standalone` لازم است. بعد از `npm run prepare:deploy` می‌توانی برای صرفه‌جویی در فضای هاست، `node_modules` اصلی را پاک کنی:

```bash
rm -rf node_modules
```

- اگر بعداً خواستی دوباره build بگیری، با `npm ci` نصبش کن.
- هیچ پکیج جدیدی لازم نیست. `sharp` همراه خود Next نصب می‌شود.

---

## ۹. اجرا و ری‌استارت برنامه

- در cPanel، در بخش **Setup Node.js App**، دکمه‌ی **Restart** را بزن.
- یا در ترمینال (روش استاندارد Passenger):

```bash
cd /home/USERNAME/nilvamoon
mkdir -p tmp
touch tmp/restart.txt
```

- بعد از هر تغییر در env یا هر build جدید، برنامه را ری‌استارت کن.
- پورت را دستی ست نکن. Passenger خودش پورت را از طریق `PORT` به برنامه می‌دهد.

---

## ۱۰. اتصال دامنه‌ی nilvamoon.ir و فعال‌سازی SSL

1. در پنل DNS دامنه، رکورد `A` دامنه‌ی `nilvamoon.ir` را به IP هاست وصل کن. اگر `www` می‌خواهی، آن را هم وصل کن (یا با ریدایرکت به دامنه‌ی اصلی).
2. در cPanel، در بخش **Domains**، دامنه‌ی `nilvamoon.ir` را به برنامه‌ی Node.js وصل کن.
3. در بخش **SSL/TLS Status**، گزینه‌ی **Run AutoSSL** را بزن تا گواهی Let's Encrypt نصب شود.
4. مطمئن شو سایت با `https://nilvamoon.ir` باز می‌شود. آدرس رسمی سایت در کد همین است.

نام دقیق این بخش‌ها در پنل‌های مختلف کمی فرق دارد؛ اگر پیدا نکردی، از پشتیبانی هاست بپرس.

---

## ۱۱. بررسی درست کار کردن سایت

پس از ری‌استارت، این دستورها را اجرا کن (در ترمینال هاست یا هر کامپیوتری):

```bash
curl -I https://nilvamoon.ir/
curl -s https://nilvamoon.ir/robots.txt
curl -s https://nilvamoon.ir/sitemap.xml
curl -s https://nilvamoon.ir/ | grep -o '<meta name="robots"[^>]*>'
curl -I https://nilvamoon.ir/og-image.jpg
curl -I https://nilvamoon.ir/fonts/IRANSansWeb.woff2
curl -I https://nilvamoon.ir/this-page-does-not-exist
curl -s -X POST https://nilvamoon.ir/api/tabir-khab -H 'Content-Type: application/json' -d '{"messages":[]}'
curl -s https://nilvamoon.ir/api/tabir-khab/quota
```

نتیجه‌ی درست در حالت پیش‌فرض (ایندکس خاموش):

- صفحه‌ی اصلی: کد `200`. متای robots باید `noindex, nofollow` باشد.
- `robots.txt`: شامل `Allow: /` و `Disallow: /api/`. نباید `Disallow: /` داشته باشد و نباید خط `Sitemap` داشته باشد.
- `sitemap.xml`: خالی است (بدون نشانی عمومی). این حالت اشکال نیست؛ چون ایندکس خاموش است.
- `og-image.jpg`: کد `200` و نوع `image/jpeg`.
- پوشه‌ی فونت: کد `200`.
- نشانی ناموجود: کد `404`.
- درخواست نامعتبر به API: کد `400` با `code: invalid_input`.
- `quota`: اگر `QUOTA_COOKIE_SECRET` و ذخیره‌سازی درست باشد، کد `200` و کوکی `nv_uid` می‌دهد. اگر راز یا ذخیره‌سازی نباشد، `503` با `code: quota_unavailable`.

صفحه‌های نمونه‌ای که باید باز شوند: `/`، `/fal/hafez`، `/fal/tarot`، `/fal/coffee`، `/tabir-khab`، `/tabir-khab/library`، یکی از مقاله‌های تعبیر خواب، `/atlas`، یک صفحه‌ی نماد، `/psychology`، `/psychology/tests/dass-42`، `/cooking`، `/calendar`.

---

## ۱۲. رفع اشکال‌های رایج Passenger و Next.js

| نشانه | علت احتمالی | راه‌حل |
|---|---|---|
| `503 quota_unavailable` در API | `QUOTA_COOKIE_SECRET` نیست یا کمتر از ۳۲ نویسه است | یک رشته‌ی تصادفی ۳۲+ نویسه‌ای در env پنل بگذار و ری‌استارت کن |
| `503 not_configured` در API | هیچ کلید هوش مصنوعی تنظیم نشده | دست‌کم یک کلید مثل `GEMINI_API_KEY` بگذار و ری‌استارت کن |
| `503 quota_unavailable` با اینکه راز ست است | ذخیره‌سازی سهمیه تنظیم نشده | یا متغیرهای D1 را بگذار، یا `QUOTA_SQLITE_PATH` و `QUOTA_SQLITE_ALLOW=1` |
| سایت بالا نمی‌آید یا `502` | نسخه‌ی Node اشتباه، یا فایل شروع اشتباه | Node 22/24 را انتخاب کن؛ Startup file را `server.js` بگذار |
| استایل‌ها، عکس‌ها یا JS بارگذاری نمی‌شود | `.next/static` داخل standalone کپی نشده | `node scripts/prepare-deploy.mjs --skip-build` را اجرا و برنامه را ری‌استارت کن |
| خطای `sharp` یا ماژول نیتیو | build ویندوز روی لینوکس استفاده شده | روی لینوکس `npm ci` و دوباره build بگیر |
| build وسط کار از حافظه بیرون می‌زند | رم محدود (حدود ۳ گیگ) | برنامه را موقتاً متوقف کن یا روی کامپیوتر لینوکسی build بگیر و خروجی را آپلود کن |
| پاسخ هوش مصنوعی خیلی دیر یا خطای `503 ai_unavailable` | یکی از سرویس‌های AI از هاست ایران در دسترس نیست | سایت و بخش‌های دیگر کار می‌کنند؛ کلید یا ارائه‌دهنده‌ی دیگری را تست کن. این خطا کنترل‌شده است |
| `/calendar/tabdil-tarikh` به `/calendar#date-converter` می‌رود | این یک ریدایرکت عمدی قدیمی است | اشکال نیست |

نکته: محدودکننده‌ی نرخ درخواست (۱۵ درخواست در دقیقه) در حافظه‌ی برنامه است. با ری‌استارت صفر می‌شود و بین چند نمونه مشترک نیست. روی یک نمونه‌ی Passenger کار می‌کند. برای چند نمونه، باید به یک ذخیره‌گاه مشترک مثل D1 منتقل شود.

---

## ۱۳. دیدن لاگ‌ها در cPanel

- در بخش **Setup Node.js App**، کنار برنامه‌ی ساخته‌شده، مسیر فایل‌های لاگ (خروجی و خطا) نشان داده می‌شود.
- در صفحه‌ی **Errors** در cPanel هم خطاهای PHP/سرور دیده می‌شود.
- در ترمینال، فایل لاگ را با `tail -f` نگاه کن؛ مسیر دقیق را از همان پنل بردار:

```bash
tail -f /home/USERNAME/logs/nilvamoon.log
```

پیام‌هایی مثل `[ai] quota configuration error` یا `[quota] configuration error` یعنی متغیر محیطی لازم ست نشده است. مقدار کلیدها هیچ‌وقت در لاگ نوشته نمی‌شود.

---

## ۱۴. به‌روزرسانی سایت بعد از تغییر محتوا

1. تغییرها را در کد اعمال کن (یا با git بکش).
2. اگر `package-lock.json` عوض شده:

```bash
npm ci
```

3. دوباره build و آماده‌سازی:

```bash
cd /home/USERNAME/nilvamoon
NEXT_PUBLIC_IS_LIVE=false NEXT_PUBLIC_SITE_URL=https://nilvamoon.ir npm run prepare:deploy
```

4. برنامه را ری‌استارت کن.
5. با دستورهای بخش ۱۱ بررسی کن.

اگر فقط یک مقاله یا متن عوض شده، همین مراحل لازم است؛ چون صفحه‌ها در زمان build ساخته می‌شوند.

---

## ۱۵. برگرداندن به نسخه‌ی قبلی Git (Rollback)

نسخه‌ی سالم قبل از پاک‌سازی با تگ مشخص شده است:

```
pre-production-cleanup-2026-12-26
```

کامیت نسخه‌ی آماده‌ی تولید فعلی: `597462e2ea4b9e67c34030c42a6fac0eb4c15feb` (کوتاه: `597462e`).

اگر پروژه روی هاست clone گیت است:

```bash
cd /home/USERNAME/nilvamoon
git log --oneline -5
git checkout pre-production-cleanup-2026-12-26
npm ci
NEXT_PUBLIC_IS_LIVE=false NEXT_PUBLIC_SITE_URL=https://nilvamoon.ir npm run prepare:deploy
```

بعد از بررسی، برنامه را ری‌استارت کن.

برای برگشتن به نسخه‌ی اصلی:

```bash
git checkout main
```

روش امن دیگر، برگرداندن یک commit بدون پاک کردن تاریخچه است:

```bash
git revert <commit-hash>
```

- از `git reset --hard` روی تغییرهای ذخیره‌نشده استفاده نکن.
- اگر پروژه clone گیت نیست، قبل از هر به‌روزرسانی از پوشه‌ی فعلی یک نسخه‌ی پشتیبان بگیر.

---

## ۱۶. فعال کردن ایندکس گوگل بعد از تأیید سایت

ایندکس به‌صورت پیش‌فرض خاموش است. برای روشن کردن آن، فقط این متغیر را در زمان build روی `true` بگذار و دوباره build بگیر:

```bash
cd /home/USERNAME/nilvamoon
NEXT_PUBLIC_IS_LIVE=true NEXT_PUBLIC_SITE_URL=https://nilvamoon.ir npm run prepare:deploy
```

سپس برنامه را ری‌استارت کن.

متغیر دقیق و مقدار لازم:

```
NEXT_PUBLIC_IS_LIVE=true
```

بررسی بعد از فعال‌سازی:

```bash
curl -s https://nilvamoon.ir/ | grep -o '<meta name="robots"[^>]*>'
curl -s https://nilvamoon.ir/robots.txt
curl -s https://nilvamoon.ir/sitemap.xml | grep -c '<loc>'
```

- متای robots باید `index, follow` باشد.
- `robots.txt` باید خط `Sitemap: https://nilvamoon.ir/sitemap.xml` داشته باشد.
- `sitemap.xml` باید نشانی‌های عمومی سایت را داشته باشد (حدود ۲۲۰ نشانی).
- مسیرهای API در sitemap نیستند و در robots بسته‌اند.

اگر بعداً خواستی دوباره خاموش کنی، همان دستور را با `NEXT_PUBLIC_IS_LIVE=false` اجرا کن و دوباره build بگیر.

بعد از فعال‌سازی، سایت را در Google Search Console ثبت کن و `https://nilvamoon.ir/sitemap.xml` را معرفی کن.
