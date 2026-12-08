"use client";

import CardFortuneSpread from "@/components/fortune/ui/CardFortuneSpread";
import { coffeeSymbols } from "@/data/fortunes/coffee";

export default function CoffeeReading() {
  return (
    <CardFortuneSpread
      variant="coffee"
      title="کارت‌های قهوه‌ی تو"
      description="هر کارت یکی از نمادهای شناخته‌شدهٔ فنجان قهوه است؛ کنار هم، تصویری از حال و هوای نیتت می‌سازند."
      symbols={coffeeSymbols}
      noun="نماد"
    />
  );
}
