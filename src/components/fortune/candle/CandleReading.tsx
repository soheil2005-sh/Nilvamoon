"use client";

import CardFortuneSpread from "@/components/fortune/ui/CardFortuneSpread";
import { candleSymbols } from "@/data/fortunes/candle";

export default function CandleReading() {
  return (
    <CardFortuneSpread
      variant="candle"
      title="کارت‌های شمع تو"
      description="هر کارت یکی از نشانه‌های شعله، دود و موم است؛ کنار هم، تصویری از حال و هوای نیتت می‌سازند."
      symbols={candleSymbols}
      noun="نشانه"
    />
  );
}
