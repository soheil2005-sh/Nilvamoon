/*
  آزمون خودکار زنجیره‌ی هفت‌ارائه‌دهنده‌ای و سهمیه‌ی یک‌پرسشی.

  اجرا:
    node scripts/ai-fallback-test.mjs

  اسکریپت خودش یک سرور Next (حالت dev) با ارائه‌دهنده‌های جعلی محلی
  بالا می‌آورد و همه‌ی سناریوها را روی مسیر واقعی /api/tabir-khab
  اجرا می‌کند. هیچ درخواست واقعی به Gemini، Cloudflare، OpenRouter،
  Z.ai، Groq، SambaNova یا Cohere نمی‌رود و هیچ سهمیه‌ی رایگانی مصرف
  نمی‌شود. سهمیه در یک فایل SQLite موقت ذخیره می‌شود.
*/

import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

import {
  ENGLISH_TEXT,
  OK_TEXT,
  cloudflareError,
  cloudflareOK,
  cohereError,
  cohereOK,
  geminiError,
  geminiOK,
  openAIError,
  openAI_OK,
  startMultiProviderMock,
} from "./mock-providers.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const MAIN_PORT = 3197;
const MISSING_KEY_PORT = 3196;

const GEMINI = "gemini-3.8-flash";
const LLAMA = "@cf/meta/llama-3.3-70b-instruct-fp8-fast";
const SCOUT = "@cf/meta/llama-4-scout-17b-16e-instruct";
const OPENROUTER = "openrouter/free";
const ZAI = "glm-4.7-flash";
const GROQ = "openai/gpt-oss-120b";
const SAMBANOVA = "gpt-oss-120b";
const COHERE = "command-a-03-2025";

const key = (provider, model) => `${provider}:${model}`;

const results = [];
let ipSeq = 0;

function record(name, pass, detail) {
  results.push({ name, pass, detail });
  console.log(`${pass ? "PASS" : "FAIL"} - ${name}: ${detail}`);
}

function nextIp() {
  ipSeq += 1;
  return `10.40.${Math.floor(ipSeq / 250)}.${(ipSeq % 250) + 1}`;
}

function cookieFrom(response) {
  const set = response.headers.getSetCookie?.() ?? [];
  const uid = set.find((item) => item.startsWith("nv_uid="));
  return uid ? uid.split(";")[0] : null;
}

function tempDir() {
  return fs.mkdtempSync(path.join(os.tmpdir(), "nilva-ai-test-"));
}

function stopProcess(child) {
  if (!child || child.exitCode !== null) return;

  if (process.platform === "win32") {
    spawnSync("taskkill", ["/pid", String(child.pid), "/T", "/F"], {
      stdio: "ignore",
    });
    return;
  }

  child.kill("SIGKILL");
}

async function waitForServer(base, timeoutMs = 180000) {
  const started = Date.now();

  while (Date.now() - started < timeoutMs) {
    try {
      const response = await fetch(`${base}/api/tabir-khab/quota`, {
        cache: "no-store",
      });
      if (response.ok) return;
    } catch {
      /* سرور هنوز بالا نیامده است. */
    }

    await new Promise((resolve) => setTimeout(resolve, 1000));
  }

  throw new Error(`server did not start: ${base}`);
}

async function startApp({ port, mock, extraEnv = {}, sqliteDir }) {
  const distDir = `.next-ai-test-${port}`;
  const env = {
    ...process.env,
    ...mock.baseUrls,
    NEXT_TELEMETRY_DISABLED: "1",
    /* پوشه‌ی ساخت جدا تا با dev server در حال اجرا تداخل نکند. */
    NEXT_DIST_DIR: distDir,
    /* سهمیه در آزمون از SQLite موقت خوانده شود، نه D1 واقعی. */
    CLOUDFLARE_D1_DATABASE_ID: "",
    QUOTA_SQLITE_PATH: path.join(sqliteDir, `quota-${port}.sqlite`),
    /* کلیدهای آزمون؛ مقدار واقعی در mock استفاده نمی‌شود. */
    GEMINI_API_KEY: "test-gemini",
    OPENROUTER_API_KEY: "test-openrouter",
    ZAI_API_KEY: "test-zai",
    GROQ_API_KEY: "test-groq",
    SAMBANOVA_API_KEY: "test-sambanova",
    COHERE_API_KEY: "test-cohere",
    ...extraEnv,
  };

  const child = spawn(
    process.execPath,
    ["node_modules/next/dist/bin/next", "dev", "-p", String(port)],
    {
      cwd: ROOT,
      env,
      stdio: ["ignore", "pipe", "pipe"],
      windowsHide: true,
    }
  );

  let log = "";
  child.stdout.on("data", (chunk) => {
    log += String(chunk);
  });
  child.stderr.on("data", (chunk) => {
    log += String(chunk);
  });

  const base = `http://127.0.0.1:${port}`;

  try {
    await waitForServer(base);
  } catch (error) {
    stopProcess(child);
    console.error(log.slice(-3000));
    throw error;
  }

  return { base, child, distDir, log: () => log };
}

function makeClient(base) {
  async function send(cookie, text = "سلام، یک جمله کوتاه بگو.", ip = nextIp()) {
    const started = Date.now();
    const response = await fetch(`${base}/api/tabir-khab`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": ip,
        ...(cookie ? { Cookie: cookie } : {}),
      },
      body: JSON.stringify({ messages: [{ role: "user", content: text }] }),
    });
    const data = await response.json().catch(() => ({}));

    return { status: response.status, data, ms: Date.now() - started };
  }

  async function quotaOf(cookie) {
    const response = await fetch(`${base}/api/tabir-khab/quota`, {
      cache: "no-store",
      headers: cookie ? { Cookie: cookie } : {},
    });
    const data = await response.json().catch(() => ({}));

    return { quota: data.quota, setCookie: cookieFrom(response) };
  }

  async function freshIdentity() {
    const result = await quotaOf(null);

    if (!result.setCookie) throw new Error("identity cookie was not issued");

    return { cookie: result.setCookie, quota: result.quota };
  }

  return { send, quotaOf, freshIdentity };
}

async function main() {
  const sqliteDir = tempDir();
  /*
    Next در حالت dev ممکن است مسیرهای پوشه‌ی ساخت آزمون را به tsconfig.json
    اضافه کند. فایل پیش از آزمون نگه داشته می‌شود و در پایان دقیقاً همان
    محتوا برمی‌گردد تا مخزن دست‌نخورده بماند.
  */
  const tsconfigPath = path.join(ROOT, "tsconfig.json");
  const tsconfigOriginal = fs.readFileSync(tsconfigPath);
  const mock = await startMultiProviderMock(4198);
  const servers = [];

  try {
    const main = await startApp({ port: MAIN_PORT, mock, sqliteDir });
    servers.push(main);

    const { send, quotaOf, freshIdentity } = makeClient(main.base);

    /* ۱ و ۱۲: Gemini پاسخ می‌دهد؛ فقط یک فراخوانی و یک واحد سهمیه. */
    {
      mock.setRoutes({ [key("gemini", GEMINI)]: [geminiOK()] });

      const identity = await freshIdentity();
      const response = await send(identity.cookie);

      record(
        "۱. Gemini موفق: هیچ ارائه‌دهنده‌ی دیگری صدا زده نشد",
        response.status === 200 &&
          response.data.provider === "gemini" &&
          response.data.model === GEMINI &&
          mock.calls.length === 1,
        `status=${response.status} provider=${response.data.provider} model=${response.data.model} calls=${mock.calls.length}`
      );
      record(
        "۱۲. زنجیره‌ی موفق دقیقاً یک واحد سهمیه مصرف کرد",
        response.data.quota?.limit === 1 && response.data.quota?.remaining === 0,
        `limit=${response.data.quota?.limit} remaining=${response.data.quota?.remaining}`
      );

      /* ۱۵ و ۱۶: پرسش دوم در همان ۲۴ ساعت، رفرش، و گفت‌وگوی تازه. */
      const callsBefore = mock.calls.length;
      const second = await send(identity.cookie, "یک پرسش دوم.");

      record(
        "۱۵. پرسش موفق دوم در ۲۴ ساعت رد می‌شود",
        second.status === 429 &&
          second.data.code === "quota_exceeded" &&
          mock.calls.length === callsBefore,
        `status=${second.status} code=${second.data.code} calls=${mock.calls.length - callsBefore}`
      );

      const refreshed = await quotaOf(identity.cookie);
      record(
        "۱۶. رفرش صفحه و گفت‌وگوی تازه سهمیه را برنمی‌گرداند",
        refreshed.quota?.remaining === 0 && refreshed.quota?.limit === 1,
        `remaining=${refreshed.quota?.remaining}`
      );
    }

    /* ۲: سهمیه‌ی Gemini تمام شده؛ Cloudflare پاسخ می‌دهد. */
    {
      mock.setRoutes({
        [key("gemini", GEMINI)]: [geminiError()],
        [key("cloudflare", LLAMA)]: [cloudflareOK()],
      });

      const identity = await freshIdentity();
      const response = await send(identity.cookie, "خواب دیدم در دریا شنا می‌کردم.");

      record(
        "۲. سهمیه‌ی Gemini تمام: Cloudflare پاسخ داد",
        response.status === 200 &&
          response.data.provider === "cloudflare" &&
          response.data.model === LLAMA,
        `status=${response.status} provider=${response.data.provider} model=${response.data.model} calls=${mock.calls.map((c) => c.provider).join(",")}`
      );
    }

    /* ۳: سهمیه‌ی Neuron کلادفلر تمام شده؛ OpenRouter پاسخ می‌دهد. */
    {
      mock.setRoutes({
        [key("gemini", GEMINI)]: [geminiError()],
        [key("cloudflare", LLAMA)]: [
          cloudflareError(429, 4006, "you have used up your daily free allocation of neurons"),
        ],
        [key("openrouter", OPENROUTER)]: [openAI_OK()],
      });

      const identity = await freshIdentity();
      const response = await send(identity.cookie);

      record(
        "۳. پایان Neuron کلادفلر: OpenRouter پاسخ داد و کل زنجیره متوقف نشد",
        response.status === 200 &&
          response.data.provider === "openrouter" &&
          mock.callsFor("cloudflare").length === 1 &&
          !mock.calls.some((call) => call.model === SCOUT),
        `provider=${response.data.provider} cloudflareCalls=${mock.callsFor("cloudflare").length}`
      );
    }

    /* ۴: OpenRouter محدود شده؛ Z.ai پاسخ می‌دهد. */
    {
      mock.setRoutes({
        [key("gemini", GEMINI)]: [geminiError()],
        [key("cloudflare", LLAMA)]: [cloudflareError(429, 4006, "daily neurons exhausted")],
        [key("openrouter", OPENROUTER)]: [openAIError(429, "Rate limit exceeded")],
        [key("zai", ZAI)]: [openAI_OK()],
      });

      const identity = await freshIdentity();
      const response = await send(identity.cookie);

      record(
        "۴. سقف OpenRouter: Z.ai پاسخ داد",
        response.status === 200 && response.data.provider === "zai",
        `provider=${response.data.provider} model=${response.data.model}`
      );
    }

    /* ۵: احراز هویت Z.ai ناموفق؛ Groq پاسخ می‌دهد. */
    {
      mock.setRoutes({
        [key("gemini", GEMINI)]: [geminiError()],
        [key("cloudflare", LLAMA)]: [cloudflareError(429, 4006, "daily neurons exhausted")],
        [key("openrouter", OPENROUTER)]: [openAIError(429, "Rate limit exceeded")],
        [key("zai", ZAI)]: [openAIError(401, "invalid api key")],
        [key("groq", GROQ)]: [openAI_OK()],
      });

      const identity = await freshIdentity();
      const response = await send(identity.cookie);

      record(
        "۵. خطای احراز هویت Z.ai: Groq پاسخ داد",
        response.status === 200 &&
          response.data.provider === "groq" &&
          mock.callsFor("zai").length === 1 &&
          mock.callsFor("cohere").length === 0,
        `provider=${response.data.provider} zaiCalls=${mock.callsFor("zai").length}`
      );
    }

    /* ۶: خطای سرور Groq: یک تلاش دوباره، بعد SambaNova. */
    {
      mock.setRoutes({
        [key("gemini", GEMINI)]: [geminiError()],
        [key("cloudflare", LLAMA)]: [cloudflareError(429, 4006, "daily neurons exhausted")],
        [key("openrouter", OPENROUTER)]: [openAIError(429, "Rate limit exceeded")],
        [key("zai", ZAI)]: [openAIError(401, "invalid api key")],
        [key("groq", GROQ)]: [openAIError(500, "internal server error"), openAIError(500, "internal server error")],
        [key("sambanova", SAMBANOVA)]: [openAI_OK()],
      });

      const identity = await freshIdentity();
      const response = await send(identity.cookie);

      record(
        "۶. خطای سرور Groq: یک تلاش دوباره، بعد SambaNova",
        response.status === 200 &&
          response.data.provider === "sambanova" &&
          mock.callsFor("groq").length === 2,
        `provider=${response.data.provider} groqCalls=${mock.callsFor("groq").length}`
      );
    }

    /* ۷ و ۸: SambaNova شکست، Cohere پاسخ نهایی را می‌دهد. */
    {
      mock.setRoutes({
        [key("gemini", GEMINI)]: [geminiError()],
        [key("cloudflare", LLAMA)]: [cloudflareError(429, 4006, "daily neurons exhausted")],
        [key("openrouter", OPENROUTER)]: [openAIError(429, "Rate limit exceeded")],
        [key("zai", ZAI)]: [openAIError(401, "invalid api key")],
        [key("groq", GROQ)]: [openAIError(429, "rate limit reached")],
        [key("sambanova", SAMBANOVA)]: [openAIError(400, "invalid model")],
        [key("cohere", COHERE)]: [cohereOK()],
      });

      const identity = await freshIdentity();
      const response = await send(identity.cookie);

      record(
        "۷ و ۸. SambaNova شکست: Cohere پاسخ نهایی را داد",
        response.status === 200 &&
          response.data.provider === "cohere" &&
          response.data.model === COHERE &&
          response.data.text === OK_TEXT,
        `provider=${response.data.provider} model=${response.data.model} text=${JSON.stringify(response.data.text)}`
      );
      record(
        "۸ب. واحدهای Cohere فقط بلوک text خوانده شد",
        !String(response.data.text).includes("hidden reasoning"),
        `text=${JSON.stringify(response.data.text)}`
      );
    }

    /* ۹، ۱۳ و ۱۴: همه شکست می‌خورند، رزرو آزاد می‌شود، تلاش دوباره ممکن است. */
    {
      mock.setRoutes({
        [key("gemini", GEMINI)]: [geminiError()],
        [key("cloudflare", LLAMA)]: [cloudflareError(429, 4006, "daily neurons exhausted")],
        [key("openrouter", OPENROUTER)]: [openAIError(429, "Rate limit exceeded")],
        [key("zai", ZAI)]: [openAIError(401, "invalid api key")],
        [key("groq", GROQ)]: [openAIError(429, "rate limit reached")],
        [key("sambanova", SAMBANOVA)]: [openAIError(400, "invalid model")],
        [key("cohere", COHERE)]: [cohereError(429, "rate limit reached")],
      });

      const identity = await freshIdentity();
      const response = await send(identity.cookie);

      record(
        "۹. شکست همه‌ی ارائه‌دهنده‌ها: خطای تمیز بدون متن",
        (response.status === 503 || response.status === 502) &&
          typeof response.data.error === "string" &&
          response.data.text === undefined &&
          !JSON.stringify(response.data).includes("test-"),
        `status=${response.status} code=${response.data.code} text=${response.data.text}`
      );

      const afterFailure = await quotaOf(identity.cookie);
      record(
        "۱۳. زنجیره‌ی کاملاً ناموفق رزرو را آزاد کرد",
        afterFailure.quota?.remaining === 1,
        `remaining=${afterFailure.quota?.remaining}`
      );

      mock.setRoutes({ [key("gemini", GEMINI)]: [geminiOK()] });
      const retry = await send(identity.cookie);

      record(
        "۱۴. تلاش دوباره پس از شکست، سهمیه مصرف نمی‌کند و موفق می‌شود",
        retry.status === 200 && retry.data.text === OK_TEXT,
        `status=${retry.status} provider=${retry.data.provider}`
      );
    }

    /* ۱۱: خروجی انگلیسی رد می‌شود و زنجیره ادامه می‌یابد. */
    {
      mock.setRoutes({
        [key("gemini", GEMINI)]: [geminiOK(ENGLISH_TEXT), geminiOK(ENGLISH_TEXT)],
        [key("cloudflare", LLAMA)]: [cloudflareOK()],
      });

      const identity = await freshIdentity();
      const response = await send(identity.cookie);

      record(
        "۱۱. خروجی غیرفارسی رد شد و ارائه‌دهنده‌ی بعدی پاسخ داد",
        response.status === 200 &&
          response.data.provider === "cloudflare" &&
          response.data.text === OK_TEXT &&
          mock.callsFor("gemini").length === 2,
        `provider=${response.data.provider} geminiCalls=${mock.callsFor("gemini").length}`
      );
    }

    /* ۱۷: درخواست‌های هم‌زمان از سهمیه‌ی یک‌پرسشی نمی‌گذرند. */
    {
      mock.setRoutes({ [key("gemini", GEMINI)]: [geminiOK()] });

      const identity = await freshIdentity();
      const ip = nextIp();
      const responses = await Promise.all(
        Array.from({ length: 6 }, (_, index) =>
          send(identity.cookie, `درخواست هم‌زمان ${index + 1}: یک جمله بگو.`, ip)
        )
      );

      const accepted = responses.filter((item) => item.status === 200).length;
      const rejected = responses.filter(
        (item) => item.status === 429 && item.data.code === "quota_exceeded"
      ).length;

      record(
        "۱۷. درخواست‌های هم‌زمان فقط یک پرسش را مصرف می‌کنند",
        accepted === 1 && rejected === 5 && mock.calls.length === 1,
        `accepted=${accepted} rejected=${rejected} calls=${mock.calls.length}`
      );
    }

    /* ۱۰: نبود کلید یک ارائه‌دهنده، بقیه را خاموش نمی‌کند. */
    {
      const missing = await startApp({
        port: MISSING_KEY_PORT,
        mock,
        sqliteDir,
        extraEnv: { OPENROUTER_API_KEY: "" },
      });
      servers.push(missing);

      const client = makeClient(missing.base);

      mock.setRoutes({
        [key("gemini", GEMINI)]: [geminiError()],
        [key("cloudflare", LLAMA)]: [cloudflareError(429, 4006, "daily neurons exhausted")],
        [key("openrouter", OPENROUTER)]: [openAI_OK()],
        [key("zai", ZAI)]: [openAI_OK()],
      });

      const identity = await client.freshIdentity();
      const response = await client.send(identity.cookie);

      record(
        "۱۰. کلید نبود OpenRouter: Z.ai پاسخ داد و OpenRouter صدا زده نشد",
        response.status === 200 &&
          response.data.provider === "zai" &&
          mock.callsFor("openrouter").length === 0,
        `provider=${response.data.provider} openrouterCalls=${mock.callsFor("openrouter").length}`
      );
    }
  } finally {
    for (const server of servers) {
      stopProcess(server.child);
      fs.rmSync(path.join(ROOT, server.distDir), { recursive: true, force: true });
    }

    await mock.close();
    fs.rmSync(sqliteDir, { recursive: true, force: true });

    if (!fs.readFileSync(tsconfigPath).equals(tsconfigOriginal)) {
      fs.writeFileSync(tsconfigPath, tsconfigOriginal);
    }
  }

  const failed = results.filter((item) => !item.pass);
  console.log(`\n${results.length - failed.length}/${results.length} tests passed`);
  process.exit(failed.length ? 1 : 0);
}

main().catch((error) => {
  console.error(error);
  process.exit(2);
});
