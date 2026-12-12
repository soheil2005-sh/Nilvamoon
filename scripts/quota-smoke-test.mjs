/*
  تست محلی سهمیه‌ی روزانه روی سرور واقعی (next start).
  اجرا: node scripts/quota-smoke-test.mjs http://127.0.0.1:3103
  این فایل تست دستی است و هیچ مسیر عمومی نمی‌سازد.
*/

const BASE = process.argv[2] ?? "http://127.0.0.1:3103";
const results = [];

function record(name, pass, detail) {
  results.push({ name, pass, detail });
  console.log(`${pass ? "PASS" : "FAIL"} - ${name}: ${detail}`);
}

function cookieFrom(response) {
  const set = response.headers.getSetCookie?.() ?? [];
  const uid = set.find((item) => item.startsWith("nv_uid="));
  return uid ? uid.split(";")[0] : null;
}

/* هر هویت یک IP آزمون جدا می‌گیرد تا سقف ثانویه‌ی IP آزمون را خراب نکند. */
let ipSeq = 0;
function testIp(label) {
  ipSeq += 1;
  return { "x-forwarded-for": `10.30.${label % 250}.${(ipSeq % 250) + 1}` };
}

async function send(cookie, text, extraHeaders = {}) {
  const headers = { "Content-Type": "application/json", ...extraHeaders };
  if (cookie) headers.Cookie = cookie;

  const started = Date.now();
  const response = await fetch(`${BASE}/api/tabir-khab`, {
    method: "POST",
    headers,
    body: JSON.stringify({ messages: [{ role: "user", content: text }] }),
  });

  const data = await response.json().catch(() => ({}));

  return {
    status: response.status,
    data,
    ms: Date.now() - started,
    setCookie: cookieFrom(response),
  };
}

async function quotaOf(cookie) {
  const response = await fetch(`${BASE}/api/tabir-khab/quota`, {
    headers: cookie ? { Cookie: cookie } : {},
  });
  const data = await response.json();

  return { quota: data.quota, setCookie: cookieFrom(response) };
}

async function main() {
  /* ۱. سهمیه‌ی اولیه برای یک هویت تازه */
  const first = await quotaOf(null);
  const cookie = first.setCookie;
  record(
    "هویت تازه و سهمیه‌ی یک پرسش",
    first.quota?.remaining === 1 && first.quota?.limit === 1 && Boolean(cookie),
    `remaining=${first.quota?.remaining} limit=${first.quota?.limit} cookie=${cookie ? "issued" : "missing"}`
  );

  /* ۲. پرسش اول پذیرفته شود */
  const mainIp = testIp(1);
  const firstAnswer = await send(
    cookie,
    "سلام، این پرسش اول است. کوتاه جواب بده.",
    mainIp
  );
  record(
    "پرسش اول پذیرفته شد",
    firstAnswer.status === 200 && typeof firstAnswer.data.text === "string",
    `status=${firstAnswer.status} remaining=${firstAnswer.data.quota?.remaining} ${firstAnswer.ms}ms`
  );

  /* ۳. پرسش دوم رد شود، بدون فراخوانی مدل */
  const second = await send(cookie, "این پرسش دوم است و باید رد شود.", mainIp);
  record(
    "پرسش دوم رد شد",
    second.status === 429 && second.data.code === "quota_exceeded",
    `status=${second.status} code=${second.data.code} ${second.ms}ms`
  );
  record(
    "شماره‌ی سهمیه پس از رد شدن",
    second.data.quota?.remaining === 0,
    `remaining=${second.data.quota?.remaining}`
  );

  /* ۷. refresh: درخواست تازه‌ی وضعیت، سهمیه را عوض نمی‌کند */
  const refreshed = await quotaOf(cookie);
  record(
    "رفرش صفحه سهمیه را برنمی‌گرداند",
    refreshed.quota?.remaining === 0,
    `remaining=${refreshed.quota?.remaining} resetAt=${refreshed.quota?.resetAt}`
  );

  /* ۸. گفت‌وگوی تازه (تاریخچه‌ی تهی) سهمیه را برنمی‌گرداند */
  const freshConversation = await send(cookie, "گفت‌وگوی تازه: یک جمله بگو.", mainIp);
  record(
    "گفت‌وگوی تازه سهمیه را برنمی‌گرداند",
    freshConversation.status === 429,
    `status=${freshConversation.status}`
  );

  /* ۴. هویت دیگر سهمیه‌ی جدا دارد */
  const other = await quotaOf(null);
  record(
    "هویت دیگر سهمیه‌ی مستقل دارد",
    other.quota?.remaining === 1 && other.setCookie !== cookie,
    `remaining=${other.quota?.remaining}`
  );

  /* ۵. شش درخواست هم‌زمان از هویت تازه: بیش از یک پذیرفته نشود */
  const burstIdentity = await quotaOf(null);
  const burstIp = testIp(2);
  const burst = await Promise.all(
    Array.from({ length: 6 }, (_, index) =>
      send(
        burstIdentity.setCookie,
        `درخواست هم‌زمان ${index + 1}: یک جمله کوتاه بگو.`,
        burstIp
      )
    )
  );
  const accepted = burst.filter((item) => item.status === 200).length;
  const rejected = burst.filter(
    (item) => item.status === 429 && item.data.code === "quota_exceeded"
  ).length;
  record(
    "درخواست‌های هم‌زمان از سقف یک نمی‌گذرند",
    accepted === 1 && rejected === 5,
    `accepted=${accepted} rejected=${rejected}`
  );

  /* ۱۱. کوکی دستکاری‌شده به هویت تازه تبدیل می‌شود، نه هویت قربانی */
  const tampered = `${cookie}x`;
  const tamperedQuota = await quotaOf(tampered);
  record(
    "کوکی جعلی پذیرفته نمی‌شود",
    tamperedQuota.quota?.remaining === 1 && Boolean(tamperedQuota.setCookie),
    `remaining=${tamperedQuota.quota?.remaining}`
  );

  const failed = results.filter((item) => !item.pass);
  console.log(`\n${results.length - failed.length}/${results.length} tests passed`);
  process.exit(failed.length ? 1 : 0);
}

main().catch((error) => {
  console.error(error);
  process.exit(2);
});
