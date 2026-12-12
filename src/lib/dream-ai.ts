/*
  تنظیمات مشترک تجربه‌ی «تعبیر خواب با هوش مصنوعی».
  این فایل هم در مرورگر و هم روی سرور استفاده می‌شود؛
  هیچ کلید یا مقدار حساسی اینجا نیست.
*/

/** حداکثر طول هر پیام (خواب یا پرسش) داخل گفت‌وگو. */
export const DREAM_MESSAGE_LIMIT = 500;

/**
 * سهمیه‌ی پاسخ موفق کاربر در هر ۲۴ ساعت غلتان؛ هم برای مهمان و هم
 * برای حساب. دو پاسخ، نه دو تلاش ارائه‌دهنده.
 */
export const DREAM_DAILY_LIMIT = 2;

/** حداکثر تعداد پیام‌هایی که در یک درخواست به مدل می‌رود (کاربر + دستیار). */
export const DREAM_MAX_MESSAGES = 12;

/** سقف مجموع حروف یک درخواست؛ برای کنترل هزینه و طول ورودی مدل. */
export const DREAM_TOTAL_CHAR_LIMIT = 3600;

/** کلید ذخیره‌ی وضعیت راهنمای ورود در مرورگر. */
export const DREAM_GUIDE_STORAGE_KEY = "nilva-dream-guide-v1";

export const DREAM_HUB_PATH = "/tabir-khab";
export const DREAM_AI_PATH = "/tabir-khab/ai";
export const DREAM_LIBRARY_PATH = "/tabir-khab/library";

/** پیشنهادهای شروع گفت‌وگو؛ فقط متن ورودی را پر می‌کنند و پیامی نمی‌فرستند. */
export const DREAM_SUGGESTIONS = [
  "خواب دیدم دریا بودم",
  "خواب دیدم ماری را دیدم",
  "خواب دیدم در حال پرواز بودم",
  "خواب دیدم یکی از عزیزانم را دیدم",
] as const;

export type DreamChatRole = "user" | "assistant";

export type DreamChatTurn = {
  role: DreamChatRole;
  content: string;
};
