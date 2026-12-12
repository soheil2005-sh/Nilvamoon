"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

type DreamWelcomeModalProps = {
  open: boolean;
  onClose: () => void;
};

const STEPS = [
  "خوابت را با زبان خودت تعریف کن.",
  "اگر یادت هست، احساسات، مکان و آدم‌های حاضر در خواب را هم بنویس.",
  "همراه هوشمند نیلوا‌مون نمادهای اصلی را بررسی می‌کند و برداشت خود را به شکلی منظم توضیح می‌دهد.",
];

const FOCUSABLE =
  'button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

/**
 * راهنمای ورود. فقط یک‌بار خودکار باز می‌شود و هر زمان از سربرگ چت هم
 * باز می‌شود. با پورتال در body رندر می‌شود تا هیچ والدِ overflow یا
 * transform آن را جابه‌جا نکند؛ اسکرول صفحه هم تا باز بودنش قفل است.
 */
export default function DreamWelcomeModal({
  open,
  onClose,
}: DreamWelcomeModalProps) {
  const [closing, setClosing] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const primaryRef = useRef<HTMLButtonElement>(null);
  const closingRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const close = useCallback(() => {
    if (closingRef.current) return;

    closingRef.current = true;
    setClosing(true);
    timerRef.current = setTimeout(() => {
      closingRef.current = false;
      setClosing(false);
      onClose();
    }, 180);
  }, [onClose]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  /*
    قفل اسکرول صفحه:
    فقط overflow روی body کافی نیست، چون در بعضی مرورگرها (اهمیت ویژه
    iOS) اسکرول روی html یا روی خود بدنه ادامه پیدا می‌کند. بدنه موقتاً
    fixed می‌شود تا صفحه‌ی پشتی کاملاً ثابت بماند؛ موقعیت اسکرول قبلی
    ذخیره و پس از بستن برگردانده می‌شود و همه‌ی استایل‌ها پاک می‌شوند.
  */
  useEffect(() => {
    if (!open) return;

    const body = document.body;
    const root = document.documentElement;
    const scrollY = window.scrollY;
    const previous = {
      bodyOverflow: body.style.overflow,
      bodyPosition: body.style.position,
      bodyTop: body.style.top,
      bodyWidth: body.style.width,
      bodyPadding: body.style.paddingInlineEnd,
      htmlOverflow: root.style.overflow,
      htmlOverscroll: root.style.overscrollBehavior,
    };
    const scrollbar = window.innerWidth - root.clientWidth;

    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.width = "100%";
    body.style.overflow = "hidden";
    root.style.overflow = "hidden";
    root.style.overscrollBehavior = "none";
    if (scrollbar > 0) body.style.paddingInlineEnd = `${scrollbar}px`;

    return () => {
      body.style.overflow = previous.bodyOverflow;
      body.style.position = previous.bodyPosition;
      body.style.top = previous.bodyTop;
      body.style.width = previous.bodyWidth;
      body.style.paddingInlineEnd = previous.bodyPadding;
      root.style.overflow = previous.htmlOverflow;
      root.style.overscrollBehavior = previous.htmlOverscroll;
      window.scrollTo(0, scrollY);
    };
  }, [open]);

  /* فوکوس اولیه، حبس فوکوس داخل دیالوگ و بازگرداندن فوکوس پس از بستن. */
  useEffect(() => {
    if (!open) return;

    const previouslyFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const focusTimer = setTimeout(() => primaryRef.current?.focus(), 30);

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }

      if (event.key !== "Tab") return;

      const card = cardRef.current;
      if (!card) return;

      const items = Array.from(
        card.querySelectorAll<HTMLElement>(FOCUSABLE)
      ).filter((item) => item.offsetParent !== null);

      if (items.length === 0) return;

      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || !card.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);

    return () => {
      clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [open, close]);

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div
      className={`nv-dc-modal${closing ? " is-closing" : ""}`}
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div
        ref={cardRef}
        className="nv-dc-modal__card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="nv-dc-guide-title"
        aria-describedby="nv-dc-guide-desc"
      >
        <span className="nv-dc-modal__glow" aria-hidden="true" />

        <div className="nv-dc-modal__head">
          <span className="nv-dc-modal__mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
              <path
                d="M20.3 14.6A8.4 8.4 0 0 1 9.4 3.7 8.5 8.5 0 1 0 20.3 14.6Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="m16.5 4 .6 2 2 .6-2 .6-.6 2-.6-2-2-.6 2-.6Z"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>

          <button
            type="button"
            className="nv-dc-modal__close"
            onClick={close}
            aria-label="بستن راهنما"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
              <path
                d="M6 6l12 12M18 6 6 18"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <h2 id="nv-dc-guide-title" className="nv-dc-modal__title">
          پیش از شروع، این راهنما را ببین
        </h2>

        <p id="nv-dc-guide-desc" className="nv-dc-modal__desc">
          خوابت را همان‌طور که به یاد داری بنویس. همراه هوشمند نیلوا‌مون به تو
          کمک می‌کند نمادهای اصلی آن را پیدا کنی و برداشت‌های احتمالی را بهتر
          بشناسی. همین گفت‌وگو برای پرسش‌های دیگرت هم باز است.
        </p>

        <ol className="nv-dc-modal__steps">
          {STEPS.map((step, index) => (
            <li key={step}>
              <span className="nv-dc-modal__num" aria-hidden="true">
                {(index + 1).toLocaleString("fa-IR")}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>

        <p className="nv-dc-modal__note">
          لازم نیست خوابت را کامل به یاد داشته باشی. همان جزئیاتی که در خاطرت
          مانده کافی است. برای هر کاربر در هر ۲۴ ساعت دو پاسخ رایگان در نظر
          گرفته شده است.
        </p>

        <div className="nv-dc-modal__actions">
          <button
            ref={primaryRef}
            type="button"
            className="nv-dc-modal__primary"
            onClick={close}
          >
            متوجه شدم، شروع کنیم
          </button>
          <button type="button" className="nv-dc-modal__ghost" onClick={close}>
            بعداً می‌خوانم
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
