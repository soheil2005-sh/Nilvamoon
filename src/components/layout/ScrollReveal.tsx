"use client";

import { useEffect } from "react";

/*
  ظاهر شدن نرم المان‌ها هنگام اسکرول.

  استفاده:
  - data-reveal                → خود المان ظاهر می‌شود
  - data-reveal-delay="120"    → تأخیر دلخواه (میلی‌ثانیه)
  - data-reveal-stagger        → فرزندان مستقیم، یکی‌یکی و پشت‌سرهم ظاهر می‌شوند
  - data-reveal-from="left|right|up|down|none"  → جهت ورود (پیش‌فرض: up)

  استایل‌ها مستقیم روی المان می‌نشینند و بعد از پایان پاک می‌شوند،
  پس هاور و ترنزیشن‌های خود CSS کارتی خراب نمی‌شود.
*/

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const DURATION = 800; // میلی‌ثانیه
const STAGGER_STEP = 110; // فاصله‌ی بین فرزندان

function hiddenTransform(from: string | undefined) {
  switch (from) {
    case "left":
      return "translate3d(-40px, 0, 0)";
    case "right":
      return "translate3d(40px, 0, 0)";
    case "down":
      return "translate3d(0, -32px, 0)";
    case "none":
      return "scale(0.97)";
    default:
      return "translate3d(0, 36px, 0) scale(0.98)";
  }
}

export default function ScrollReveal() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timers = new Set<number>();
    const touched = new Set<HTMLElement>();

    function reset(el: HTMLElement) {
      el.style.opacity = "";
      el.style.transform = "";
      el.style.transition = "";
      el.style.willChange = "";
    }

    function hide(el: HTMLElement, from: string | undefined) {
      el.style.opacity = "0";
      el.style.transform = hiddenTransform(from);
      el.style.willChange = "opacity, transform";
      touched.add(el);
    }

    function show(el: HTMLElement, delay: number) {
      el.style.transition = `opacity ${DURATION}ms ${EASE} ${delay}ms, transform ${DURATION}ms ${EASE} ${delay}ms`;
      el.style.opacity = "1";
      el.style.transform = "none";

      const timer = window.setTimeout(() => {
        reset(el);
        touched.delete(el);
        timers.delete(timer);
      }, delay + DURATION + 100);
      timers.add(timer);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;

          const target = entry.target as HTMLElement;
          observer.unobserve(target);

          const baseDelay = Number(target.dataset.revealDelay ?? 0);

          if (target.hasAttribute("data-reveal-stagger")) {
            Array.from(target.children).forEach((child, i) => {
              show(child as HTMLElement, baseDelay + i * STAGGER_STEP);
            });
          } else {
            show(target, baseDelay);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    const viewportHeight = window.innerHeight;

    document
      .querySelectorAll<HTMLElement>("[data-reveal], [data-reveal-stagger]")
      .forEach((el) => {
        // اگر از اول در صفحه است، دست نمی‌زنیم (تا چشمک نزند)
        if (el.getBoundingClientRect().top < viewportHeight * 0.9) return;

        if (el.hasAttribute("data-reveal-stagger")) {
          Array.from(el.children).forEach((child) =>
            hide(child as HTMLElement, el.dataset.revealFrom)
          );
        } else {
          hide(el, el.dataset.revealFrom);
        }
        observer.observe(el);
      });

    return () => {
      observer.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
      touched.forEach(reset);
    };
  }, []);

  return null;
}