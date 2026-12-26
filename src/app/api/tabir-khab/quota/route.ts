/*
  وضعیت سهمیه‌ی روزانه برای رابط کاربری.
  هویت اینجا سرورساخته است؛ هیچ شناسه‌ای از کلاینت خوانده نمی‌شود.
*/

import { createQuotaContext, quotaConfigError, readQuota } from "@/lib/quota";

export async function GET(request: Request) {
  const quotaConfigIssue = quotaConfigError();

  if (quotaConfigIssue) {
    console.error(`[quota] configuration error: ${quotaConfigIssue}`);

    return Response.json(
      {
        error:
          "سرویس موقتاً در دسترس نیست. چند دقیقه دیگر دوباره امتحان کن.",
        code: "quota_unavailable",
      },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }

  const context = createQuotaContext(request);
  const quota = await readQuota(context);

  const response = Response.json(
    { quota },
    { headers: { "Cache-Control": "no-store" } }
  );

  if (context.setCookie) {
    response.headers.append("Set-Cookie", context.setCookie);
  }

  return response;
}
