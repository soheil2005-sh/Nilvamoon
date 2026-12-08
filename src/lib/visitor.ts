/*
  شناسهٔ ناشناس بازدیدکننده برای شخصی‌سازی فال روزانه.
  فقط یک رشتهٔ تصادفی در همین مرورگر ذخیره می‌شود؛ هیچ اطلاعات
  شخصی، ورود یا ارسال به سرور در کار نیست.
*/

const STORAGE_KEY = "nilvamoon:visitor";

let memo: string | null = null;

function createId(): string {
  const cryptoApi = globalThis.crypto;

  if (cryptoApi && typeof cryptoApi.randomUUID === "function") {
    return cryptoApi.randomUUID();
  }

  if (cryptoApi && typeof cryptoApi.getRandomValues === "function") {
    const bytes = new Uint8Array(16);
    cryptoApi.getRandomValues(bytes);
    return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
  }

  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
}

export function getVisitorId(): string {
  if (memo) return memo;

  try {
    const existing = window.localStorage.getItem(STORAGE_KEY);

    if (existing && existing.length >= 8) {
      memo = existing;
      return existing;
    }

    const created = createId();
    window.localStorage.setItem(STORAGE_KEY, created);
    memo = created;
    return created;
  } catch {
    // اگر ذخیره‌سازی مرورگر در دسترس نباشد، شناسه در همین نشست ثابت می‌ماند.
    memo = createId();
    return memo;
  }
}
