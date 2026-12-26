export const SITE_NAME = "نیلوا‌مون";
export const SITE_NAME_EN = "NilvaMoon";

/*
  آدرس رسمی سایت. برای محیط تولید https://nilvamoon.ir است؛ اگر لازم شد
  می‌توان آن را با NEXT_PUBLIC_SITE_URL عوض کرد (مثلاً برای محیط تست).
*/
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://nilvamoon.ir"
).replace(/\/+$/, "");

/*
  تشخیص استقرار پیش‌نمایش (preview) در میزبان‌های مختلف:
  - Netlify: CONTEXT=production | deploy-preview | branch-deploy
  - Vercel: VERCEL_ENV=production | preview | development
  - میزبان دلخواه: DEPLOY_ENV=preview
*/
const DEPLOY_CONTEXT = (
  process.env.CONTEXT ??
  process.env.VERCEL_ENV ??
  process.env.DEPLOY_ENV ??
  ""
)
  .trim()
  .toLowerCase();

const PREVIEW_CONTEXTS = new Set([
  "deploy-preview",
  "branch-deploy",
  "preview",
  "development",
  "dev",
]);

export const IS_PREVIEW_DEPLOYMENT = PREVIEW_CONTEXTS.has(DEPLOY_CONTEXT);

/*
  کلید ایندکس شدن سایت:
  - پیش‌فرض خاموش است. فقط وقتی در ساخت تولیدی NEXT_PUBLIC_IS_LIVE=true باشد
    سایت ایندکس می‌شود؛ برای فعال‌سازی بعد از تأیید، همین متغیر را true کن و
    دوباره build بگیر.
  - در مرورگر/توسعه‌ی محلی (NODE_ENV=development): همیشه noindex، حتی اگر
    NEXT_PUBLIC_IS_LIVE=true باشد.
  - در استقرار preview: همیشه noindex، حتی اگر NEXT_PUBLIC_IS_LIVE=true باشد.
  - NEXT_PUBLIC_IS_LIVE در زمان build داخل خروجی نوشته می‌شود؛ تغییر آن در
    زمان اجرا اثر ندارد.
*/
const LIVE_FLAG = process.env.NEXT_PUBLIC_IS_LIVE?.trim().toLowerCase();

export const IS_LIVE =
  !IS_PREVIEW_DEPLOYMENT &&
  process.env.NODE_ENV === "production" &&
  LIVE_FLAG === "true";
