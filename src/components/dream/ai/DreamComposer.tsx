"use client";

import { useEffect, type KeyboardEvent } from "react";

import { DREAM_MESSAGE_LIMIT } from "@/lib/dream-ai";

type DreamComposerProps = {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  thinking: boolean;
  locked?: boolean;
  /** متن جای‌گزین وقتی نوشتن قفل است؛ پیش‌فرض همان پیام سهمیه است. */
  lockedPlaceholder?: string;
  inputRef: React.RefObject<HTMLTextAreaElement | null>;
};

const MAX_INPUT_HEIGHT = 160;
const COUNTER_VISIBLE_FROM = Math.round(DREAM_MESSAGE_LIMIT * 0.8);

/**
 * کادر نوشتن پیام.
 * یک خط شروع می‌شود، با متن بلندتر تا سقف مشخص بالا می‌آید و بعد
 * خودش اسکرول می‌شود. Enter می‌فرستد و Shift+Enter خط تازه می‌سازد.
 */
export default function DreamComposer({
  value,
  onChange,
  onSubmit,
  thinking,
  locked = false,
  lockedPlaceholder = "سهمیه‌ی امروز تمام شده است",
  inputRef,
}: DreamComposerProps) {
  const length = [...value].length;
  const isEmpty = value.trim().length === 0;
  const isOverLimit = length > DREAM_MESSAGE_LIMIT;
  const disabled = thinking || locked || isEmpty || isOverLimit;
  const showCounter = length >= COUNTER_VISIBLE_FROM;

  useEffect(() => {
    const node = inputRef.current;
    if (!node) return;

    node.style.height = "auto";

    const next = Math.min(node.scrollHeight, MAX_INPUT_HEIGHT);
    node.style.height = `${next}px`;
    node.style.overflowY = node.scrollHeight > MAX_INPUT_HEIGHT ? "auto" : "hidden";
  }, [value, inputRef]);

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key !== "Enter" || event.shiftKey) return;

    /* روی صفحه‌کلید لمسی، Enter نباید پیام نیمه‌کاره بفرستد. */
    if (event.nativeEvent.isComposing) return;

    if (window.matchMedia("(pointer: coarse)").matches) return;

    event.preventDefault();

    if (!disabled) onSubmit();
  }

  return (
    <div className="nv-dc-composer">
      <div className="nv-dc-composer__field">
        <textarea
          id="nv-dc-input"
          ref={inputRef}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={handleKeyDown}
          rows={1}
          maxLength={DREAM_MESSAGE_LIMIT}
          disabled={thinking || locked}
          placeholder={locked ? lockedPlaceholder : "پیامت را بنویس..."}
          className="nv-dc-composer__input"
          aria-label="پیام برای همراه هوشمند نیلوا‌مون"
          aria-describedby={showCounter ? "nv-dc-counter" : undefined}
        />

        {showCounter && (
          <div className="nv-dc-composer__foot">
            <span
              id="nv-dc-counter"
              className={`nv-dc-composer__count${isOverLimit ? " is-over" : ""}`}
            >
              {length.toLocaleString("fa-IR")} از{" "}
              {DREAM_MESSAGE_LIMIT.toLocaleString("fa-IR")} حرف
            </span>
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={onSubmit}
        disabled={disabled}
        className="nv-dc-send"
        aria-label="ارسال پیام"
      >
        {thinking ? (
          <span className="nv-dc-send__thinking" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        ) : (
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
            <path
              d="M20 12H5M11 6l-6 6 6 6"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </button>
    </div>
  );
}
