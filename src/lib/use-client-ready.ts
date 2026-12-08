"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * تا زمانی که کامپوننت در مرورگر هیدریت نشده مقدار false برمی‌گرداند.
 * برای محاسبات وابسته به تاریخ/زمان استفاده می‌شود تا رندر سرور و
 * مرورگر با هم اختلاف پیدا نکنند.
 */
export function useClientReady(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
