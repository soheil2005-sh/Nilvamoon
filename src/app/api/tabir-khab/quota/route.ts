/*
  وضعیت سهمیه‌ی روزانه برای رابط کاربری.
  هویت اینجا سرورساخته است؛ هیچ شناسه‌ای از کلاینت خوانده نمی‌شود.
*/

import { createQuotaContext, readQuota } from "@/lib/quota";

export async function GET(request: Request) {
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
