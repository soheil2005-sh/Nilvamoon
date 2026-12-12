/*
  فراخوانی HTTP کوتاه با تایم‌اوت.

  هر خطای شبکه به نتیجه‌ی ok=false تبدیل می‌شود تا زنجیره‌ی fallback
  بتواند به ارائه‌دهنده‌ی بعدی برود. بدنه‌ی پاسخ فقط در سرور خوانده
  می‌شود و هیچ‌وقت به مرورگر نمی‌رود.
*/

export type HttpResult = {
  ok: boolean;
  status: number;
  body: unknown;
  /** متن کوتاه خطای شبکه؛ فقط برای لاگ سرور. */
  networkError?: string;
};

export type PostJsonInput = {
  url: string;
  headers: Record<string, string>;
  body: unknown;
  timeoutMs: number;
};

export async function postJson(input: PostJsonInput): Promise<HttpResult> {
  try {
    const response = await fetch(input.url, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...input.headers },
      body: JSON.stringify(input.body),
      signal: AbortSignal.timeout(input.timeoutMs),
    });

    const body: unknown = await response.json().catch(() => null);

    return { ok: response.ok, status: response.status, body };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);

    return {
      ok: false,
      status: 0,
      body: null,
      networkError: message.slice(0, 120),
    };
  }
}

/** متن پاسخ را برای لاگ کوتاه و امن می‌کند (بدون بدنه‌ی کامل). */
export function briefBody(body: unknown): string {
  if (!body || typeof body !== "object") return "";

  const record = body as Record<string, unknown>;
  const parts: string[] = [];

  const error = record.error;

  if (typeof error === "string") parts.push(error);
  if (error && typeof error === "object") {
    const message = (error as Record<string, unknown>).message;
    if (typeof message === "string") parts.push(message);
  }

  if (typeof record.message === "string") parts.push(record.message);

  const errors = record.errors;
  if (Array.isArray(errors)) {
    for (const item of errors) {
      const message = (item as { message?: unknown })?.message;
      if (typeof message === "string") parts.push(message);
    }
  }

  return parts.join(" | ").slice(0, 200);
}
