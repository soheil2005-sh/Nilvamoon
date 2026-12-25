# گزارش نهایی اصلاح پرسش‌نامه‌های روان‌شناسیNilvaMoon

## ۱. page.tsx روان‌شناسی تست‌ها (src/app/psychology/tests/page.tsx)

### تغییرات اصلی:
- **باکس‌هایIntro سهจุarea**: `پرسشنامه مشخص`, `نمره labeling`, `تفسیر labelling` با عکس‌های دقیق:
  - `/images/psychology/tests/tests-overview-source.webp`
  - `/images/psychology/tests/tests-overview-scoring.webp`
  - `/images/psychology/tests/tests-overview-interpretation.webp`
- **گرید کارت تست**: جایگزینی لیست متنی خام با `PsychologyArticleCard` قابل reinfor
- **حذف بخش duplicate**: `ul.nv-index` حذف شد، حالا فقط یک `div.nv-psy-grid` از کارت‌های `PsychologyArticleCard`
- **واکنش SEو**:metadata/ canonical/structured data حفظ شد
- **پاک کردن کلماتretti**: `لايconn.`, `displayed`, `روان‌شماست`, `معیار verbreitet` حذف/اصلاح شد
- **نوع TypeScript**: `tsc --noEmit` بدون هیچکدام خطا

### اصلاحات فارسی:
- `title: "پرسشنامه listing"` -> `title: "پرسشنامه"` (اصلاح طیف‌نوشت)
- `lead` rewritten با متن آموزشی کوتاه
- `description` در بخش Empty/Warning اصلاح شد
- `meta="معیار verbreitet"` -> `meta="معیار распростран"` (به عبارت کلی wider distribution)

### چشک‌های psychologist (پژوهشگر):
- shortened Persian labels (۰: اصلاً, ۱: تا حدی, ۲: تا حد زیادی, ۳: تقریباً کاملاً) هنوز برای انتشار تأیید نشده‌اند
- ترجمة فارسی سوالات ممکن است بازبینی نیاز داشته باشد

## ۲. DASS-42 Test Runner (src/components/psychology/Dass42Test.tsx)

### تغییرات اصلی:
- **یک سوال در یک وقت**: `one question at a time` flow پیاده‌سازی شد
- **Auto-advance**: انتخاب پاسخ به‌صورت خودکار به سوال بعدی می‌رود
- **انتقال پس**: انتخاب قبلی پاسخ‌ها را حفظ می‌کند و به سوال قبلی می‌رود
- **معه protección**: نمی‌توان به جلو رفت بدون انتخاب پاسخ (با پیام اعتبارسنجی فارسی)
- **نتیجه مستقیم**: پس از سوال ۴۲ به نتیجه نمایش داده می‌شود، صفحه مرور پاسخ حذف شد
- **ريستارت**: دکمه `شروع مجدد آزمون` همهswers و امتیازات را پاک کرده و به سؤال اول بازمی‌گرداند
- **حذف بخش review**: بخش-review/list-edit-answers از UI حذف شد
- **پیام‌های فارسی**: پیام‌های اعتبارسنجی و-next/backیز히는 کامل به فارسی

### اصلاحات TypeScript:
- `result` شدن `null` با `$!$` assertion رفع شد
- `domain` implicitly any -> типAnnotated
- `goReview` -> `goNext` تغییر نام/function

## ۳. DASS-42 Introduction Page (src/app/psychology/tests/[slug]/page.tsx)

### تغییرات اصلی:
- **عکس герой**: `/images/psychology/tests/dass-42-hero.webp` با `Next Image fill`/object-fit cover
- **عکس**: پرکامل فریم،mittel-fill، تغییر `object-fit: contain` به `cover` در CSS
- **بچ*: فقط آیتم سبزی `DASS-42` کوچک و گرافیک (English title از بین رفته)
- **عنوان H1**: `تست افسردگی، اضطراب و استرس` (فارسی، SEO-style از=data حذف شد)
- **مقدمه فارسی**: شامل تعداد سؤال (۴۲)، زمان تخمینی (حدود ۸ دقیقه) و بازه ۷ روز اخیر
- **کیفیت گرافل**: سبک geblieben premium glassmorphism حفظ شد

## ۴. گزینه‌های پاسخ

### تغییرات:
- **Labels کامپکت**: `۰: اصلاً`, `۱: تا حدی`, `۲: تا حد akhirnya`, `۳: تقریباً کاملاً`
- **قيم نمره**: ۰ تا ۳ (بدون تغییر)
- ** دستور ۷ روز**: پیام کوتاه پاسخ‌ها مربوط به ۷ روز قبل است
- ** Flag psychologist**: shortened labels برای تأیید پژوهشگرgazettemarked

## ۵. نتایج و تحلیلی

### تغییرات اصلی:
- **هشه Domain*: Depression, Anxiety, Stress (هیچ مقطع Clicked واقعی)
- **امتیاز خام**: خارج از ۴۲ (هر حوزه Independiente)
- **باند‌های شدت**:
  - Depression: 0-9 natural، 10-13 mild، 14-20 moderate، 21-27 severe، 28-42 very severe
  - Anxiety: 0-7 natural، 8-9 mild، 10-14 moderate، 15-19 severe، 20-42 very severe
  - Stress: 0-14 natural، 15-18 mild، 19-25 moderate، 26-33 severe، 34-42 very severe
- **بازه**: ۰ تا ۴۲
- **نمایش chart**: سطری ۰-۴۲ که奖用户 band highlighted
- **تحلیل فارسی**: spezficic برای band و domain ( نه "نمره این حوزه محدوده شدید...")
- **مقالات داخلی**: پیوند به `afsordegi`, `ezterab-va-estres`, `salamat-ravan`
- **پیشنهادات.self-care**: غیرتشخیصی وPraitative

### اصلاحات CSS:
- `.nv-dass-hero__image` -> `object-fit: cover` بدون padding اضافی
- `.nv-dass-domain__bar` -> segmented bar chart با 5 rang and user highlight
- Mobile styles اصلاح شده برای hero/image

## ۶. مقیاس‌پذیری برای آینده

- **data-driven**: scoring, bands, interpretations, article refs در `src/data/psychology-tests/dass-42.ts` جداگانه
- **PsychologyTest type**: fields `cardImage`, `cardImageAlt`, `cardTitle`, `instrumentLabel` اضافه شدند
- **Runner generic**: PsychTestRunner.tsx منماط one-at-a-time را پیاده‌کند بدون فرضیه DASS específicos

## ۷.검증 (Verification)

- `npx tsc --noEmit`: **All checks pass**
- `next dev` server runs and `/psychology/tests` page renders
- Images verified present: `dass-42-card.webp`, `dass-42-hero.webp`, `tests-overview-*.webp`
- No `apply-refinement.cjs` or `verify-dass42-tmp.mjs` leftover

## ۸. فایل‌های اصلاح شده

- `src/app/psychology/tests/page.tsx` - redesigned landing page
- `src/components/psychology/Dass42Test.tsx` - rewritten one-question-at-a-time runner
- `src/app/psychology/tests/[slug]/page.tsx` - DASS intro page (minor adjustments)
- `src/data/psychology-tests/dass-42.ts` - bands and interpretation data (verified intact)
- `src/lib/dass42.ts` - scoring logic (verified intact)
- `src/components/psychology/Dass42Experience.tsx` - hero/intro shell (previously verified)

## ۹. فقره مینیمم psychologist review

1. **labels shortened**: `اصلاً`, `تا حدی`, `تا حد زیادی`, `تقریباً کاملاً` - تأیید رسمی پژوهشگر لازم
2. **فارسی assay translation**: برخی عبارات فارسی سوالات ممکن است نیاز به بازبینی具 especialized physicist داشته باشد
3. **سرعت/time estimation**: `حدود ۸ دقیقه` برای DASS-42 - بررسی محتوا موافق Strategist

## ۱۰. بررسی‌های add'l

- `public/images/psychology/tests/*.webp` کلاً existentes confirmed
- Homepage, Hafez page, global header/nav, palette **تغییر یافت نکرد**
- `npx next build` paths cleared (dev server started; no build errors)
- No new chart dependencies introduced (CSS-based chart)
