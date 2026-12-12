/*
  دسته‌بندی خطای هر ارائه‌دهنده.

  قواعد کلی مشترک‌اند، ولی هر ارائه‌دهنده شکل خطای خودش را دارد.
  نتیجه‌ی این تابع فقط برای لاگ و تصمیم «تلاش دوباره یا ارائه‌دهنده‌ی
  بعدی» است؛ هیچ خطایی کل زنجیره را متوقف نمی‌کند.
*/

import type { ProviderId } from "./config";
import type { FailureKind } from "./fallback";

import { briefBody } from "./http";

const QUOTA_RE =
  /quota|exceed|exhaust|allocation|insufficient|credit|billing|daily limit|rate limit|too many requests|neurons/i;
const MODEL_RE =
  /model|endpoint|not found|no endpoints|unsupported|decommission|deprecat|does not exist|invalid model/i;
const CAPACITY_RE =
  /capacity|overload|temporarily unavailable|try again later|busy|server is overloaded/i;

export function classifyHttpError(
  provider: ProviderId,
  status: number,
  body: unknown
): FailureKind {
  const message = briefBody(body);
  const text = `${message} ${asText(body)}`.toLowerCase();

  if (provider === "cloudflare") {
    const codes = cloudflareCodes(body);

    /* سهمیه‌ی روزانه‌ی Neuron حساب: فقط کلادفلر را از دور خارج می‌کند. */
    if (codes.includes(4006) || codes.includes(3036)) return "provider_quota";
    if (codes.includes(3040)) return "capacity";
  }

  if (status === 402) return "provider_quota";
  if (status === 401 || status === 403) return "auth";
  if (status === 408 || status === 504) return "network";

  if (status === 429) {
    return QUOTA_RE.test(text) ? "provider_quota" : "rate_limit";
  }

  if (status === 404) {
    return MODEL_RE.test(text) ? "invalid_model" : "invalid_request";
  }

  if (status === 400 || status === 422 || status === 413) {
    return MODEL_RE.test(text) ? "invalid_model" : "invalid_request";
  }

  if (status === 529) return "capacity";
  if (status === 503 && CAPACITY_RE.test(text)) return "capacity";
  if (status >= 500) return "server";

  if (status >= 400) return "invalid_request";

  return "unknown";
}

function asText(body: unknown): string {
  if (!body || typeof body !== "object") return "";

  const record = body as Record<string, unknown>;
  const code = record.code ?? record.type ?? "";
  return String(code).slice(0, 60);
}

function cloudflareCodes(body: unknown): number[] {
  if (!body || typeof body !== "object") return [];

  const errors = (body as { errors?: unknown }).errors;
  if (!Array.isArray(errors)) return [];

  const codes: number[] = [];

  for (const item of errors) {
    const code = (item as { code?: unknown })?.code;

    if (typeof code === "number") codes.push(code);
    else if (typeof code === "string" && /^\d+$/.test(code)) codes.push(Number(code));
  }

  return codes;
}

/** متن کوتاه خطا برای لاگ سرور؛ هرگز به کلاینت نمی‌رسد. */
export function errorDetail(provider: ProviderId, status: number, body: unknown) {
  const message = briefBody(body);
  return `${provider}: HTTP ${status}${message ? ` - ${message}` : ""}`.slice(0, 220);
}
