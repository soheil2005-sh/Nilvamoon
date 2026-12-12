"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

import {
  DREAM_GUIDE_STORAGE_KEY,
  DREAM_LIBRARY_PATH,
  DREAM_MESSAGE_LIMIT,
  DREAM_SUGGESTIONS,
  type DreamChatTurn,
} from "@/lib/dream-ai";
import DreamChatMessage from "./DreamChatMessage";
import DreamComposer from "./DreamComposer";
import DreamWelcomeModal from "./DreamWelcomeModal";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

type ApiResponse = {
  text?: string;
  error?: string;
  code?: string;
  quota?: Quota;
};

type Quota = {
  enforced: boolean;
  limit: number;
  remaining: number;
  resetAt: string | null;
};

const FALLBACK_ERRORS: Record<string, string> = {
  not_configured: "اتصال هوش مصنوعی هنوز تنظیم نشده است.",
  rate_limited: "درخواست‌ها زیاد شده است. چند لحظه صبر کن و دوباره امتحان کن.",
  ai_failed:
    "همراه هوشمند نیلوا‌مون فعلاً نتوانست پاسخت را آماده کند. سهمیه‌ات مصرف نشد؛ چند لحظه دیگر دوباره امتحان کن.",
  ai_unavailable:
    "سرویس هوش مصنوعی موقتاً در دسترس نیست. سهمیه‌ات مصرف نشد؛ چند دقیقه دیگر دوباره امتحان کن.",
  quota_unavailable:
    "سرویس موقتاً در دسترس نیست. چند دقیقه دیگر دوباره امتحان کن.",
  invalid_input: "متن پیام معتبر نیست. لطفاً دوباره بنویس.",
};

const DREAM_HINT_RE = /(?:خواب|دیشب|رؤیا|رویا|کابوس)/;

function persianNumber(value: number) {
  return value.toLocaleString("fa-IR");
}

/* زمان تازه‌شدن سهمیه را با زبان روزمره‌ی فارسی می‌نویسد. */
function formatReset(iso: string | null) {
  if (!iso) return null;

  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;

  const now = new Date();
  const time = date.toLocaleTimeString("fa-IR", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const startOfToday = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
  ).getTime();
  const targetDay = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate()
  ).getTime();
  const dayDiff = Math.round((targetDay - startOfToday) / 86400000);

  if (dayDiff <= 0) return `امروز ساعت ${time}`;
  if (dayDiff === 1) return `فردا ساعت ${time}`;

  return `${date.toLocaleDateString("fa-IR", {
    day: "numeric",
    month: "long",
  })} ساعت ${time}`;
}

let messageSeq = 0;

function nextId(prefix: string) {
  messageSeq += 1;
  return `${prefix}-${Date.now()}-${messageSeq}`;
}

/**
 * گفت‌وگوی واقعی با همراه هوشمند نیلوا‌مون.
 * هر درخواست کل تاریخچه‌ی گفت‌وگو را به مسیر سرور می‌فرستد تا مدل
 * پرسش‌های تکمیلی را به همان خواب وصل کند. هیچ چیزی در مرورگر
 * به‌صورت دائمی ذخیره نمی‌شود؛ فقط وضعیت راهنمای ورود.
 */
export default function DreamChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [thinking, setThinking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [guideOpen, setGuideOpen] = useState(false);
  /* "initial" یعنی راهنما خودکار باز شده و باید تأیید شود؛ "manual" یعنی
     کاربر خودش دکمه‌ی راهنما را زده است. */
  const [guideMode, setGuideMode] = useState<"initial" | "manual" | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);
  const [quota, setQuota] = useState<Quota | null>(null);

  const streamRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const stickToBottom = useRef(true);

  /* راهنمای ورود: فقط در نخستین بازدید خودکار باز می‌شود. */
  useEffect(() => {
    let seen = false;

    try {
      seen = window.localStorage.getItem(DREAM_GUIDE_STORAGE_KEY) === "seen";
    } catch {
      seen = true;
    }

    if (seen) return;

    /* در تیک بعدی باز می‌شود تا انیمیشن ورود بدون تأخیر محسوس اجرا شود. */
    const timer = setTimeout(() => {
      setGuideMode("initial");
      setGuideOpen(true);
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  /* سهمیه از سرور خوانده می‌شود، نه از حافظه‌ی مرورگر. */
  useEffect(() => {
    let alive = true;

    fetch("/api/tabir-khab/quota", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : null))
      .then((data: { quota?: Quota } | null) => {
        if (alive && data?.quota) setQuota(data.quota);
      })
      .catch(() => {
        /* اگر وضعیت سهمیه در دسترس نبود، چت بدون شمارنده کار می‌کند. */
      });

    return () => {
      alive = false;
    };
  }, []);

  const closeGuide = useCallback(() => {
    setGuideOpen(false);
    setGuideMode(null);

    try {
      window.localStorage.setItem(DREAM_GUIDE_STORAGE_KEY, "seen");
    } catch {
      /* اگر حافظه‌ی مرورگر در دسترس نبود، فقط بستن کافی است. */
    }
  }, []);

  /* اسکرول آرام فقط وقتی کاربر پایین گفت‌وگو است. */
  useEffect(() => {
    const node = streamRef.current;
    if (!node || !stickToBottom.current) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    node.scrollTo({
      top: node.scrollHeight,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [messages, thinking, error]);

  function handleScroll() {
    const node = streamRef.current;
    if (!node) return;

    const distance =
      node.scrollHeight - node.scrollTop - node.clientHeight;

    stickToBottom.current = distance < 120;
  }

  function toPayload(list: Message[]): DreamChatTurn[] {
    return list.map(({ role, content }) => ({ role, content }));
  }

  async function request(list: Message[]) {
    setThinking(true);
    setError(null);

    try {
      const response = await fetch("/api/tabir-khab", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: toPayload(list) }),
      });

      const data = (await response.json()) as ApiResponse;

      if (data.quota) setQuota(data.quota);

      if (!response.ok || !data.text) {
        const code = data.code ?? "";

        /* سهمیه‌ی تمام‌شده خطا نیست؛ کارت سهمیه نشان داده می‌شود. */
        if (code === "quota_exceeded") {
          setError(null);
          return;
        }

        setError(
          FALLBACK_ERRORS[code] ??
            data.error ??
            FALLBACK_ERRORS.ai_failed
        );
        return;
      }

      setMessages((current) => [
        ...current,
        { id: nextId("ai"), role: "assistant", content: data.text! },
      ]);
    } catch {
      setError("ارتباط با سرور برقرار نشد. اتصال اینترنت را بررسی کن.");
    } finally {
      setThinking(false);
    }
  }

  function submit() {
    const text = draft.trim();

    if (!text || thinking || quotaExhausted) return;

    if ([...text].length > DREAM_MESSAGE_LIMIT) {
      setError("متن پیام طولانی است. لطفاً آن را کوتاه‌تر کن.");
      return;
    }

    const userMessage: Message = {
      id: nextId("user"),
      role: "user",
      content: text,
    };

    const nextMessages = [...messages, userMessage];

    stickToBottom.current = true;
    setMessages(nextMessages);
    setDraft("");
    void request(nextMessages);
  }

  function retry() {
    if (thinking) return;

    const lastUser = [...messages]
      .reverse()
      .find((message) => message.role === "user");

    if (!lastUser) return;

    const withoutLast = messages.slice(
      0,
      messages.lastIndexOf(lastUser)
    );

    void request([...withoutLast, lastUser]);
  }

  function startNewConversation() {
    if (thinking) return;

    setMessages([]);
    setDraft("");
    setError(null);
    setConfirmClear(false);
    stickToBottom.current = true;
    inputRef.current?.focus();
  }

  const hasMessages = messages.length > 0;
  const quotaExhausted = Boolean(quota?.enforced && quota.remaining <= 0);
  const resetLabel = formatReset(quota?.resetAt ?? null);
  const lastUserText =
    [...messages].reverse().find((message) => message.role === "user")
      ?.content ?? "";
  const thinkingLabel = DREAM_HINT_RE.test(lastUserText)
    ? "نیلوامون داره خوابت رو بررسی می‌کنه..."
    : "نیلوامون داره به حرف‌هات فکر می‌کنه...";

  return (
    <div className="nv-dc">
      <header className="nv-dc-head">
        <div className="nv-dc-ident">
          <span className="nv-dc-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="26" height="26" fill="none">
              <path
                d="M20.3 14.6A8.4 8.4 0 0 1 9.4 3.7 8.5 8.5 0 1 0 20.3 14.6Z"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="m16.5 4 .6 2 2 .6-2 .6-.6 2-.6-2-2-.6 2-.6Z"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>

          <div className="nv-dc-ident__text">
            <p className="nv-dc-kicker">
              <span className="nv-dc-dot" aria-hidden="true" />
              تعبیر خواب با هوش مصنوعی
            </p>
            <h1 className="nv-dc-title">همراه هوشمند نیلوا‌مون</h1>
            <p className="nv-dc-sub">
              همراه تو برای گفت‌وگو، بررسی خواب‌ها و کشف معناهای پنهان در
              تجربه‌های روزمره
            </p>
          </div>
        </div>

        <div className="nv-dc-tools" role="group" aria-label="کنترل‌های گفت‌وگو">
          <button
            type="button"
            className="nv-dc-tool"
            onClick={() => {
              setGuideMode("manual");
              setGuideOpen(true);
            }}
          >
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" aria-hidden="true">
              <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.5" />
              <path
                d="M9.7 9.3a2.4 2.4 0 1 1 3.4 2.2c-.7.4-1.1.9-1.1 1.6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path d="M12 16.4h.01" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            راهنما
          </button>

          <button
            type="button"
            className="nv-dc-tool"
            onClick={() => setConfirmClear(true)}
            disabled={!hasMessages || thinking}
          >
            گفت‌وگوی تازه
          </button>

          <Link className="nv-dc-tool" href={DREAM_LIBRARY_PATH}>
            کتابخانه
          </Link>

          <Link className="nv-dc-tool nv-dc-tool--back" href="/tabir-khab">
            بازگشت
          </Link>
        </div>
      </header>

      {confirmClear && (
        <div className="nv-dc-confirm" role="alertdialog" aria-labelledby="nv-dc-confirm-text">
          <p id="nv-dc-confirm-text">
            گفت‌وگوی فعلی پاک شود؟ این گفت‌وگو جایی ذخیره نمی‌شود و بازگرداندنش
            ممکن نیست.
          </p>
          <div className="nv-dc-confirm__actions">
            <button type="button" className="nv-dc-confirm__yes" onClick={startNewConversation}>
              پاک کن و شروع کن
            </button>
            <button
              type="button"
              className="nv-dc-confirm__no"
              onClick={() => setConfirmClear(false)}
            >
              نگه دار
            </button>
          </div>
        </div>
      )}

      <section
        className="nv-dc-chat"
        aria-label="گفت‌وگو با همراه هوشمند نیلوا‌مون"
      >
        <div
          className="nv-dc-stream"
          ref={streamRef}
          onScroll={handleScroll}
          aria-live="polite"
          aria-busy={thinking}
        >
          {!hasMessages && !thinking ? (
            <div className="nv-dc-empty">
              <div
                className="nv-dc-chips"
                role="group"
                aria-label="پیشنهادهای شروع"
              >
                {DREAM_SUGGESTIONS.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    className="nv-dc-chip"
                    onClick={() => {
                      setDraft(suggestion);
                      setError(null);
                      inputRef.current?.focus();
                    }}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {messages.map((message, index) => (
                <DreamChatMessage
                  key={message.id}
                  role={message.role}
                  content={message.content}
                  index={index}
                />
              ))}

              {thinking && (
                <div className="nv-dc-thinking" role="status">
                  <span className="nv-dc-thinking__avatar" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                      <path
                        d="M20.3 14.6A8.4 8.4 0 0 1 9.4 3.7 8.5 8.5 0 1 0 20.3 14.6Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <div className="nv-dc-thinking__bubble">
                    <span className="nv-dc-thinking__dots" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="nv-dc-thinking__text">{thinkingLabel}</span>
                  </div>
                </div>
              )}

              {error && (
                <div className="nv-dc-error" role="alert">
                  <p>{error}</p>
                  <div className="nv-dc-error__actions">
                    <button type="button" onClick={retry} disabled={thinking}>
                      تلاش دوباره
                    </button>
                    <button
                      type="button"
                      onClick={() => setError(null)}
                      className="nv-dc-error__dismiss"
                    >
                      بستن
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {quota?.enforced && !quotaExhausted && (
          <div className="nv-dc-quota" aria-live="polite">
            <span className="nv-dc-quota__pill">
              {persianNumber(quota.remaining)} از {persianNumber(quota.limit)}{" "}
              پرسش رایگان باقی مانده
            </span>
            {resetLabel && (
              <span className="nv-dc-quota__hint">
                سهمیه‌ات {resetLabel} دوباره باز می‌شود.
              </span>
            )}
          </div>
        )}

        {quotaExhausted && (
          <div className="nv-dc-quota-panel" role="status">
            <p className="nv-dc-quota-panel__title">
              پرسش‌های رایگان امروزت مصرف شد
            </p>
            <p className="nv-dc-quota-panel__text">
              برای هر کاربر در هر ۲۴ ساعت دو پاسخ هوش مصنوعی رایگان در نظر
              گرفته شده است. این عدد برای همه یکسان است و ساخت حساب کاربری آن
              را بیشتر نمی‌کند.
            </p>
            <p className="nv-dc-quota-panel__text">
              گفت‌وگوی تازه یا رفرش صفحه سهمیه را برنمی‌گرداند. با ثبت‌نام در
              نیلوا‌مون، تاریخچه‌ی گفت‌وگوها ذخیره می‌شود و از هر دستگاهی به
              همان گفت‌وگو دسترسی داری. این قابلیت در حال آماده‌سازی است.
            </p>
            {resetLabel && (
              <p className="nv-dc-quota-panel__reset">
                سهمیه‌ات {resetLabel} دوباره باز می‌شود.
              </p>
            )}
          </div>
        )}

        <DreamComposer
          value={draft}
          onChange={setDraft}
          onSubmit={submit}
          thinking={thinking}
          locked={quotaExhausted || guideMode === "initial"}
          lockedPlaceholder={
            guideMode === "initial"
              ? "برای شروع، راهنما را ببند"
              : "سهمیه‌ی امروز تمام شده است"
          }
          inputRef={inputRef}
        />

        <p className="nv-dc-disclaimer">
          © ۲۰۲۶ نیلوا‌مون | تمامی حقوق طراحی و محتوای اختصاصی این وب‌سایت
          محفوظ است.
        </p>
      </section>

      <div className="nv-dc-trails">
        <Link href="/tabir-khab/library" className="nv-dc-trail">
          <span className="nv-dc-trail__label">کتابخانه</span>
          <span className="nv-dc-trail__title">نمادهای خواب را بخوان</span>
          <span className="nv-dc-trail__arrow" aria-hidden="true">←</span>
        </Link>

        <Link href="/psychology" className="nv-dc-trail">
          <span className="nv-dc-trail__label">خواب و ذهن</span>
          <span className="nv-dc-trail__title">مقاله‌های روان‌شناسی</span>
          <span className="nv-dc-trail__arrow" aria-hidden="true">←</span>
        </Link>
      </div>

      <DreamWelcomeModal open={guideOpen} onClose={closeGuide} />
    </div>
  );
}
