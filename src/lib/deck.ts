/*
  ابزار مشترک بُر زدن دست کارت‌ها.
  - هر خوانش تازه، دست را کامل و تصادفی بُر می‌زند.
  - چیدمان تکراریِ پشت‌سرهم (بر اساس کارت‌های ابتدای دست) دوباره بُر می‌خورد.
  - ذخیره‌ی «چیدمان قبلی» فقط در sessionStorage است و روی رندر اثر ندارد.
*/

import { useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};

/** فقط بعد از نصب در مرورگر true می‌شود؛ بدون setState داخل effect. */
export function useIsClient() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}

function shuffle<T>(items: readonly T[]): T[] {
  const copy = [...items];

  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }

  return copy;
}

const STORAGE_PREFIX = "nilva:deal:";
const MAX_ATTEMPTS = 8;

/**
 * دست تازه می‌سازد و تلاش می‌کند چیدمانِ ابتدای دست با چیدمان قبلی
 * یکسان نباشد. اگر مجموعه کوچک باشد و تکرار اجتناب‌ناپذیر شود،
 * همان دست تصادفی برگردانده می‌شود.
 */
export function shuffleForNewReading<T>(
  items: readonly T[],
  keyOf: (item: T) => string,
  dealKey: string,
  take: number,
): T[] {
  const windowSize = Math.max(1, Math.min(take, items.length));
  const signatureOf = (list: readonly T[]) =>
    list.slice(0, windowSize).map(keyOf).join("|");

  let previous: string | null = null;

  if (typeof window !== "undefined") {
    try {
      previous = window.sessionStorage.getItem(STORAGE_PREFIX + dealKey);
    } catch {
      previous = null;
    }
  }

  let result = shuffle(items);

  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
    if (!previous || signatureOf(result) !== previous) break;
    result = shuffle(items);
  }

  if (typeof window !== "undefined") {
    try {
      window.sessionStorage.setItem(STORAGE_PREFIX + dealKey, signatureOf(result));
    } catch {}
  }

  return result;
}
