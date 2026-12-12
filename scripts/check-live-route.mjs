/*
  آزمون یک درخواست واقعی روی سرور محلی با همان متغیرهای .env.local.
  هیچ محتوای خصوصی یا رازی چاپ نمی‌شود؛ فقط وضعیت، کد خطا و شمار سهمیه.
  اجرا: node scripts/check-live-route.mjs http://127.0.0.1:3107
*/

const BASE = process.argv[2] ?? "http://127.0.0.1:3107";

function uid(response) {
  const set = response.headers.getSetCookie?.() ?? [];
  const found = set.find((item) => item.startsWith("nv_uid="));
  return found ? found.split(";")[0] : null;
}

async function quota(cookie) {
  const response = await fetch(`${BASE}/api/tabir-khab/quota`, {
    headers: cookie ? { Cookie: cookie } : {},
  });
  const data = await response.json();
  return { data, cookie: uid(response) };
}

async function main() {
  const first = await quota(null);
  console.log(
    `quota: enforced=${first.data.quota?.enforced} remaining=${first.data.quota?.remaining} resetAt=${first.data.quota?.resetAt}`
  );

  const cookie = first.cookie;
  if (!cookie) throw new Error("no identity cookie");

  const started = Date.now();
  const response = await fetch(`${BASE}/api/tabir-khab`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Cookie: cookie },
    body: JSON.stringify({
      messages: [{ role: "user", content: "سلام، یک جمله کوتاه بگو." }],
    }),
  });
  const body = await response.json().catch(() => ({}));

  console.log(
    `POST: status=${response.status} code=${body.code ?? "-"} model=${body.model ?? "-"} in ${Date.now() - started}ms`
  );
  console.log(`POST quota: ${JSON.stringify(body.quota ?? null)}`);
  console.log(`POST text length: ${typeof body.text === "string" ? body.text.length : 0}`);

  const after = await quota(cookie);
  console.log(
    `quota after: enforced=${after.data.quota?.enforced} remaining=${after.data.quota?.remaining}`
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(2);
});
