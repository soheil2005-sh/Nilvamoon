"use client";

import CardFortuneSpread from "@/components/fortune/ui/CardFortuneSpread";
import { teaSymbols } from "@/data/fortunes/tea";

export default function TeaReading() {
  return (
    <CardFortuneSpread
      variant="tea"
      title="کارت‌های چای تو"
      description="هر کارت یکی از نقش‌های فنجان چای است؛ کنار هم، تصویری از حال و هوای نیتت می‌سازند."
      symbols={teaSymbols}
      noun="نشانه"
    />
  );
}
