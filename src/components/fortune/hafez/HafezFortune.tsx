"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

import {
  drawHafezGhazal,
  type HafezGhazal,
} from "@/data/hafez";

import HafezPoem from "./HafezPoem";
import HafezMeaning from "./HafezMeaning";
import HafezInterpretation from "./HafezInterpretation";

type HafezFortuneProps = {
  fontClassName: string;
};

export default function HafezFortune({ fontClassName }: HafezFortuneProps) {
  const [selected, setSelected] = useState<HafezGhazal | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const hasDrawn = selected !== null;

  useEffect(() => {
    if (!selected) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    resultRef.current?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  }, [selected]);

  function handleDraw() {
    setSelected((previous) => drawHafezGhazal(previous?.number));
  }

  return (
    <section
      id="hafez-fortune"
      className="mx-auto mt-10 w-full max-w-4xl scroll-mt-24 sm:mt-14"
      aria-labelledby="hafez-fortune-title"
    >
      {/* کل باکس همان عکس است؛ از بالا به پایین تارتر و تیره‌تر می‌شود */}
      <div
        className="relative isolate flex min-h-[460px] items-center justify-center overflow-hidden rounded-[1.8rem] border sm:min-h-[500px] sm:rounded-[2.25rem]"
        style={{
          borderColor: "var(--glass-border)",
          boxShadow: "var(--glass-shadow)",
        }}
      >
        <Image
          src="/images/hafez/hafez-3.jpg"
          alt="نگاره‌ای ایرانی از باغ و فضای شعر حافظ"
          fill
          quality={85}
          sizes="(max-width: 896px) 100vw, 896px"
          className="scale-[1.05] object-cover"
          style={{
            objectPosition: "center 45%",
            filter: "brightness(0.9) saturate(0.95)",
          }}
        />

        {/* تیره شدن تدریجی */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(20,13,27,0.14) 0%, rgba(20,13,27,0.46) 40%, rgba(20,13,27,0.78) 72%, rgba(20,13,27,0.9) 100%)",
          }}
          aria-hidden="true"
        />

        {/* تار شدن تدریجی: بالا واضح، پایین تار */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backdropFilter: "blur(16px) saturate(125%)",
            WebkitBackdropFilter: "blur(16px) saturate(125%)",
            maskImage:
              "linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.45) 32%, #000 70%)",
            WebkitMaskImage:
              "linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.45) 32%, #000 70%)",
          }}
          aria-hidden="true"
        />

        {/* خط نازک و براق دور باکس */}
        <div
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
          style={{
            boxShadow:
              "inset 0 1px 0 rgba(255,255,255,0.35), inset 0 0 0 1px rgba(255,255,255,0.08)",
          }}
          aria-hidden="true"
        />

        {/* متن‌ها: وسط باکس */}
        <div className="relative z-10 flex w-full max-w-xl flex-col items-center px-6 py-12 text-center sm:px-10 sm:py-14">
          <span
            className="rounded-full border px-4 py-2 text-[10px] font-medium text-white sm:text-xs"
            style={{
              borderColor: "rgba(255,255,255,0.38)",
              background: "rgba(30,20,35,0.34)",
              backdropFilter: "blur(14px)",
              WebkitBackdropFilter: "blur(14px)",
            }}
          >
            ✦ لحظه‌ای برای نیت کردن ✦
          </span>

          <h2
            id="hafez-fortune-title"
            className="mt-5 text-2xl font-bold leading-relaxed text-white sm:text-4xl"
            style={{ textShadow: "0 2px 20px rgba(0,0,0,0.4)" }}
          >
            {hasDrawn ? "فال حافظ تو" : "مکث کن، نیت کن"}
          </h2>

          <p
            className="mx-auto mt-3 max-w-md text-xs leading-8 text-white/90 sm:mt-4 sm:text-sm sm:leading-9"
            style={{ textShadow: "0 1px 12px rgba(0,0,0,0.35)" }}
          >
            {hasDrawn
              ? "غزل را با حوصله بخوان و بعد تعبیر و معنی آن را دنبال کن."
              : "چند نفس عمیق بکش و موضوعی را که در دلت داری مرور کن. وقتی آماده شدی و نیت کردی، دکمه را بزن تا غزلی از دیوان حافظ برایت گشوده شود."}
          </p>

          <button
            type="button"
            onClick={handleDraw}
            className="group relative isolate mt-7 inline-flex min-h-12 items-center justify-center gap-2 overflow-hidden rounded-full border px-7 py-3 text-xs font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:scale-[1.025] hover:shadow-[0_14px_34px_rgba(0,0,0,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 sm:px-8 sm:text-sm"
            style={{
              borderColor: "rgba(255,255,255,0.55)",
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.26), rgba(212,154,176,0.3) 52%, rgba(125,58,96,0.34))",
              boxShadow:
                "inset 0 1px 0 rgba(255,255,255,0.55), 0 10px 30px rgba(0,0,0,0.25)",
              backdropFilter: "blur(20px) saturate(155%)",
              WebkitBackdropFilter: "blur(20px) saturate(155%)",
            }}
          >
            <span className="pointer-events-none absolute inset-0 -z-10 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

            <span
              aria-hidden="true"
              className="text-sm"
              style={{ color: "#f0c46c" }}
            >
              ✦
            </span>

            {hasDrawn ? "نیت تازه کردم، فال بگیر" : "نیت کردم، فال حافظ بگیر"}
          </button>

          {/* راهنمای کوتاه: همیشه زیر دکمهٔ اصلی و کم‌رنگ‌تر از آن */}
          <a
            href="#hafez-howto-guide"
            onClick={(event) => {
              const target = document.getElementById("hafez-howto-guide");
              if (!target) return;

              event.preventDefault();

              const prefersReducedMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)",
              ).matches;

              target.scrollIntoView({
                behavior: prefersReducedMotion ? "auto" : "smooth",
                block: "start",
              });
              window.history.replaceState(null, "", "#hafez-howto-guide");
            }}
            className="mt-3 inline-flex min-h-9 items-center justify-center gap-1.5 rounded-full border px-5 py-1.5 text-[11px] font-semibold text-white/90 transition-colors duration-300 hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            style={{
              borderColor: "rgba(255,255,255,0.32)",
              background: "rgba(30,20,35,0.24)",
              backdropFilter: "blur(14px)",
              WebkitBackdropFilter: "blur(14px)",
            }}
          >
            <span aria-hidden="true" className="text-[10px]" style={{ color: "#f0c46c" }}>
              ✧
            </span>
            راهنما
          </a>
        </div>
      </div>

      <div ref={resultRef} className="scroll-mt-24" aria-live="polite">
        {selected && (
          <div className="mt-10 space-y-7 sm:mt-12 sm:space-y-8">
            <HafezPoem
              number={selected.number}
              couplets={selected.couplets}
              fontClassName={fontClassName}
              imageUrl={selected.imageUrl}
            />

            <HafezInterpretation interpretation={selected.interpretation} />

            <HafezMeaning meaning={selected.meaning} />

            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={handleDraw}
                className="inline-flex min-h-11 items-center justify-center rounded-full border px-6 py-2.5 text-xs font-semibold transition hover:-translate-y-0.5 sm:px-7 sm:text-sm"
                style={{
                  borderColor: "var(--glass-border)",
                  color: "var(--plum)",
                  background: "var(--glass-bg)",
                  boxShadow: "var(--glass-shadow)",
                  backdropFilter: "blur(16px)",
                  WebkitBackdropFilter: "blur(16px)",
                }}
              >
                گرفتن فال تازه
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}