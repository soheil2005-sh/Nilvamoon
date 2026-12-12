/*
  موتور زنجیره‌ی ارائه‌دهنده‌ها.

  یک درخواست کاربر، یک زنجیره‌ی ترتیبی است: هر ارائه‌دهنده حداکثر یک بار
  (و برای خطای موقت شبکه/سرور یا پاسخ نامعتبر، حداکثر دو بار) امتحان
  می‌شود و بعد نوبت ارائه‌دهنده‌ی بعدی است. هیچ‌وقت موازی صدا زده نمی‌شود.

  شکست هر ارائه‌دهنده مستقل است: خطای سهمیه، احراز هویت یا مدل نامعتبر
  فقط همان ارائه‌دهنده را از دور خارج می‌کند، نه کل زنجیره را.

  این فایل هیچ محتوای خواب یا رازی لاگ نمی‌کند؛ فقط نام ارائه‌دهنده،
  نام مدل، دسته‌ی خطا و کد وضعیت.
*/

import type { ProviderConfig, ProviderId } from "./config";

export type FailureKind =
  /* سهمیه یا سقف درخواست همین ارائه‌دهنده. */
  | "rate_limit"
  | "provider_quota"
  /* ظرفیت موقت یا سرور شلوغ. */
  | "capacity"
  | "server"
  /* خطای پیکربندی یا درخواست. */
  | "auth"
  | "invalid_model"
  | "invalid_request"
  /* شبکه قطع شد یا زمان تمام شد. */
  | "network"
  /* پاسخ خالی، بریده یا ردشده. */
  | "malformed"
  | "rejected_output"
  /* دسته‌بندی‌نشده. */
  | "unknown"
  /* فقط در سطح زنجیره. */
  | "budget_exhausted"
  | "exhausted";

export type ProviderAttempt =
  | { ok: true; text: string; model?: string; truncated: boolean }
  | {
      ok: false;
      kind: FailureKind;
      status?: number;
      model?: string;
      detail: string;
    };

/** خطاهایی که یک تلاش دوباره با همان ارائه‌دهنده ارزش دارد. */
const RETRYABLE: ReadonlySet<FailureKind> = new Set<FailureKind>([
  "server",
  "network",
  "malformed",
  "rejected_output",
]);

export function isRetryable(kind: FailureKind): boolean {
  return RETRYABLE.has(kind);
}

export type AttemptRecord = {
  provider: ProviderId;
  model: string;
  attempt: number;
  kind: FailureKind;
  status?: number;
};

export type FallbackLogEntry =
  | {
      type: "success";
      provider: ProviderId;
      model: string;
      attempt: number;
      fallbackFrom: ProviderId | null;
    }
  | {
      type: "failure";
      provider: ProviderId;
      model: string;
      attempt: number;
      kind: FailureKind;
      status?: number;
      willTryNextProvider: boolean;
    };

export type ChainResult =
  | {
      ok: true;
      provider: ProviderId;
      model: string;
      text: string;
      attempts: AttemptRecord[];
      fallbackFrom: ProviderId | null;
    }
  | {
      ok: false;
      kind: FailureKind;
      attempts: AttemptRecord[];
      lastProvider: ProviderId | null;
    };

export type RunProviderChainOptions = {
  providers: readonly ProviderConfig[];
  /** حداکثر تلاش برای هر ارائه‌دهنده (شامل تلاش اول). */
  maxAttempts?: number;
  /** بودجه‌ی کل زنجیره بر حسب میلی‌ثانیه. */
  budgetMs: number;
  /** کمتر از این مقدار زمان باقی‌مانده، تلاش تازه شروع نمی‌شود. */
  minAttemptMs: number;
  call: (
    provider: ProviderConfig,
    attempt: number,
    timeoutMs: number
  ) => Promise<ProviderAttempt>;
  /** اعتبارسنجی خروجی؛ false یعنی پاسخ برای کاربر قابل برگشت نیست. */
  validate?: (text: string) => boolean;
  now?: () => number;
  log?: (entry: FallbackLogEntry) => void;
};

export async function runProviderChain(
  options: RunProviderChainOptions
): Promise<ChainResult> {
  const {
    providers,
    maxAttempts = 2,
    budgetMs,
    minAttemptMs,
    call,
    validate = () => true,
    now = Date.now,
    log = () => {},
  } = options;

  const started = now();
  const attempts: AttemptRecord[] = [];
  let fallbackFrom: ProviderId | null = null;
  let lastProvider: ProviderId | null = null;

  for (const provider of providers) {
    lastProvider = provider.id;

    for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
      const remaining = budgetMs - (now() - started);

      if (remaining < minAttemptMs) {
        return { ok: false, kind: "budget_exhausted", attempts, lastProvider };
      }

      const timeoutMs = Math.max(
        1500,
        Math.min(provider.timeoutMs, remaining - 500)
      );

      let result: ProviderAttempt;

      try {
        result = await call(provider, attempt, timeoutMs);
      } catch {
        result = {
          ok: false,
          kind: "network",
          detail: `${provider.label}: request threw`,
        };
      }

      const model = result.model ?? provider.model;

      if (result.ok) {
        if (!result.truncated && validate(result.text)) {
          log({
            type: "success",
            provider: provider.id,
            model,
            attempt,
            fallbackFrom,
          });

          return {
            ok: true,
            provider: provider.id,
            model,
            text: result.text,
            attempts,
            fallbackFrom,
          };
        }

        result = {
          ok: false,
          kind: "rejected_output",
          model,
          detail: result.truncated ? "truncated" : "validation failed",
        };
      }

      attempts.push({
        provider: provider.id,
        model,
        attempt,
        kind: result.kind,
        status: result.status,
      });

      const retry =
        isRetryable(result.kind) &&
        attempt + 1 < maxAttempts &&
        budgetMs - (now() - started) > minAttemptMs;

      log({
        type: "failure",
        provider: provider.id,
        model,
        attempt,
        kind: result.kind,
        status: result.status,
        willTryNextProvider: !retry,
      });

      if (!retry) break;
    }

    fallbackFrom = provider.id;
  }

  return { ok: false, kind: "exhausted", attempts, lastProvider };
}
