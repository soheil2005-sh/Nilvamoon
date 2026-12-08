"use client";

import { useSyncExternalStore } from "react";

import type { GregorianDate } from "./calendar";

/*
  تاریخ امروزِ دستگاه، فقط روی کلاینت.
  با useSyncExternalStore خوانده می‌شود تا رندر سرور و هیدریشن اختلاف
  تاریخ (منطقه زمانی) نداشته باشند: سرور اسنپ‌شات خالی می‌دهد و
  کامپوننت حالت آماده‌سازی نشان می‌دهد، بعد از mount تاریخ محلی می‌آید.
*/
function getSnapshot() {
  const now = new Date();
  return `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
}

function getServerSnapshot() {
  return "";
}

function subscribe() {
  return () => {};
}

export function useToday(): GregorianDate | null {
  const key = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  if (!key) return null;

  const [year, month, day] = key.split("-").map(Number);
  return { year, month, day };
}
