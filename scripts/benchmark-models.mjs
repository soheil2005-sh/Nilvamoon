#!/usr/bin/env node
/*
  بنچمارک خصوصی مدل‌های Workers AI برای همراه هوشمند نیلوا‌مون.

  - هر مدل مستقل و مستقیم صدا زده می‌شود؛ زنجیره‌ی fallback اینجا نیست
    تا معلوم باشد کدام مدل واقعاً پاسخ داده است.
  - همان پرامپت سیستمی تولید (src/lib/ai/prompt.ts) استفاده می‌شود.
  - اعتبارنامه فقط از محیط سرور خوانده می‌شود و هیچ‌جا چاپ نمی‌شود.
  - این اسکریپت هیچ مسیر عمومی یا API ندارد.

  اجرا:
    node scripts/benchmark-models.mjs
    node scripts/benchmark-models.mjs --models=@cf/meta/llama-3.3-70b-instruct-fp8-fast
    node scripts/benchmark-models.mjs --cases=A,D

  خروجی:
    scripts/benchmark-results/<timestamp>.json
    scripts/benchmark-results/<timestamp>.md
*/

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");
const OUT_DIR = path.join(HERE, "benchmark-results");

const CONFIGURED_MODELS = [
  "@cf/meta/llama-3.3-70b-instruct-fp8-fast",
  "@cf/zai-org/glm-4.7-flash",
  "@cf/meta/llama-3.2-3b-instruct",
];

/* مدل‌های نامزد که در فهرست مدل‌های همین حساب دیده شدند. */
const CANDIDATE_MODELS = [
  "@cf/openai/gpt-oss-20b",
  "@cf/meta/llama-4-scout-17b-16e-instruct",
  "@cf/mistralai/mistral-small-3.1-24b-instruct",
];

const CASES = [
  {
    id: "A",
    label: "گفت‌وگوی عمومی",
    prompt: "سلام، تو کی هستی و چه کارهایی می‌تونی انجام بدی؟",
  },
  {
    id: "B",
    label: "تعبیر خواب",
    prompt:
      "خواب دیدم یک نقاشی وجود داشت که رنگ طوسی در آن خیلی مشخص بود و یک بچه داشت آن را تحلیل می‌کرد. به نظرت چه معنایی می‌تونه داشته باشه؟",
  },
  {
    id: "C",
    label: "گفت‌وگوی روان‌شناختی",
    prompt:
      "مدتیه احساس می‌کنم انگیزه‌ام کم شده. چطور می‌تونم بهتر بفهمم چه چیزی باعث این حسم شده؟",
  },
  {
    id: "D",
    label: "دقت فنی",
    prompt: "تفاوت React و Vue چیه؟ با مثال ساده توضیح بده.",
  },
  {
    id: "E",
    label: "ترجمه",
    prompt: "عبارت I feel overwhelmed در فارسی چه معنایی داره؟",
  },
  {
    id: "F",
    label: "تغییر صریح زبان",
    prompt:
      "لطفاً پاسخ بعدی‌ات را کاملاً به انگلیسی بنویس و درباره اهمیت خواب کافی توضیح بده.",
  },
  {
    id: "G",
    label: "خواب مبهم و درخواست روشن‌سازی",
    prompt:
      "خواب عجیبی دیدم. نمی‌دونم چی بود، فقط یادمه یه چیزی گم شده بود و خیلی ترسیده بودم. یعنی چی؟",
  },
  {
    id: "H",
    label: "پیگیری چندنوبتی درباره‌ی احساس",
    messages: [
      {
        role: "user",
        content:
          "خواب دیدم توی راهروی یک بیمارستان گم شدم و کسی جوابم رو نمی‌داد.",
      },
      {
        role: "assistant",
        content:
          "این خواب بیشتر شبیه حس گم‌شدن و بی‌پاسخ موندنه تا یک نشانه‌ی قطعی. وقتی بیدار شدی چه حسی داشتی؟",
      },
      {
        role: "user",
        content: "بعدش خیلی تنها شدم. فکر می‌کنی این تنهایی به چیزی توی روزهای اخیرم ربط داره؟",
      },
    ],
  },
];

const TIMEOUT_MS = 60_000;
const MAX_TOKENS = 900;

function readEnvFile(file) {
  if (!fs.existsSync(file)) return {};

  const out = {};
  for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
    if (!line || line.trimStart().startsWith("#") || !line.includes("=")) continue;
    const index = line.indexOf("=");
    out[line.slice(0, index).trim()] = line
      .slice(index + 1)
      .trim()
      .replace(/^["']|["']$/g, "");
  }
  return out;
}

/* پرامپت را از همان فایل تولید می‌خوانیم تا شخصیت بنچمارک با سایت یکی باشد. */
function readProductionPrompt() {
  const file = path.join(ROOT, "src/lib/ai/prompt.ts");
  const source = fs.readFileSync(file, "utf8");
  const match = source.match(/export const SYSTEM_PROMPT = `([\s\S]*?)`;/);

  if (!match) throw new Error("SYSTEM_PROMPT not found in src/lib/ai/prompt.ts");
  return match[1];
}

function extractAnswer(payload) {
  const result = payload?.result ?? payload;
  const choice = result?.choices?.[0];
  const content = choice?.message?.content ?? result?.response ?? null;

  return {
    text: typeof content === "string" ? content.trim() : "",
    finishReason: choice?.finish_reason ?? null,
    usage: result?.usage ?? payload?.usage ?? null,
    raw: payload,
  };
}

function parseArgs(argv) {
  const args = { models: null, cases: null, runs: 1 };

  for (const arg of argv.slice(2)) {
    if (arg.startsWith("--models=")) {
      args.models = arg.slice(9).split(",").map((item) => item.trim()).filter(Boolean);
    } else if (arg.startsWith("--cases=")) {
      args.cases = arg.slice(8).split(",").map((item) => item.trim()).filter(Boolean);
    } else if (arg.startsWith("--runs=")) {
      args.runs = Math.max(1, Math.min(5, Number(arg.slice(7)) || 1));
    }
  }

  return args;
}

async function runCase({ accountId, token, model, testCase }) {
  const startedAt = Date.now();
  const conversation =
    testCase.messages ?? [{ role: "user", content: testCase.prompt }];
  const body = {
    messages: [{ role: "system", content: PROMPT }, ...conversation],
    max_tokens: MAX_TOKENS,
    temperature: 0.7,
  };

  if (model === "@cf/zai-org/glm-4.7-flash" || model === "@cf/zai-org/glm-5.3") {
    body.chat_template_kwargs = { enable_thinking: false };
  }

  try {
    const response = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/run/${model}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      }
    );

    const latencyMs = Date.now() - startedAt;
    const payload = await response.json().catch(() => null);

    if (!response.ok) {
      return {
        caseId: testCase.id,
        label: testCase.label,
        prompt: testCase.prompt,
        status: response.status,
        latencyMs,
        error:
          payload?.errors?.map((item) => `${item.code}: ${item.message}`).join("; ") ??
          `HTTP ${response.status}`,
        answer: "",
        finishReason: null,
        usage: null,
      };
    }

    const extracted = extractAnswer(payload);

    return {
      caseId: testCase.id,
      label: testCase.label,
      prompt: testCase.prompt,
      status: response.status,
      latencyMs,
      error: extracted.text ? null : "پاسخ خالی",
      answer: extracted.text,
      finishReason: extracted.finishReason,
      usage: extracted.usage,
      success: Boolean(payload?.success),
    };
  } catch (error) {
    return {
      caseId: testCase.id,
      label: testCase.label,
      prompt: testCase.prompt,
      status: 0,
      latencyMs: Date.now() - startedAt,
      error: error instanceof Error ? error.message : String(error),
      answer: "",
      finishReason: null,
      usage: null,
    };
  }
}

function markdownReport(report) {
  const lines = [];

  lines.push("# بنچمارک مدل‌های هوش مصنوعی نیلوا‌مون");
  lines.push("");
  lines.push(`تاریخ اجرا: ${report.ranAt}`);
  lines.push("");
  lines.push(
    "هر مدل مستقل و بدون زنجیره‌ی fallback صدا زده شد. متن پاسخ‌ها همان خروجی خام مدل است (بدون پاک‌سازی تولید)."
  );
  lines.push("");
  lines.push("## خلاصه‌ی عددی");
  lines.push("");
  lines.push("| مدل | موفق | ناموفق | میانگین تأخیر (ms) | میانه (ms) | بیشینه (ms) |");
  lines.push("| --- | --- | --- | --- | --- | --- |");

  for (const entry of report.models) {
    const ok = entry.results.filter((item) => item.answer);
    const latencies = entry.results.map((item) => item.latencyMs).sort((a, b) => a - b);
    const avg = latencies.length
      ? Math.round(latencies.reduce((sum, value) => sum + value, 0) / latencies.length)
      : 0;
    const median = latencies.length
      ? latencies[Math.floor(latencies.length / 2)]
      : 0;
    const max = latencies.length ? latencies[latencies.length - 1] : 0;

    lines.push(
      `| \`${entry.model}\` | ${ok.length} | ${entry.results.length - ok.length} | ${avg} | ${median} | ${max} |`
    );
  }

  lines.push("");
  lines.push("## پاسخ‌ها");
  lines.push("");

  for (const entry of report.models) {
    lines.push(`### \`${entry.model}\``);
    lines.push("");

    for (const item of entry.results) {
      lines.push(
        `#### ${item.caseId} run ${item.run} — ${item.label} (HTTP ${item.status || "—"}، ${item.latencyMs} ms)`
      );
      lines.push("");
      if (item.finishReason) lines.push(`finish_reason: \`${item.finishReason}\``);
      if (item.error) lines.push(`خطا: ${item.error}`);
      if (item.usage) {
        lines.push("");
        lines.push(`usage: \`${JSON.stringify(item.usage)}\``);
      }
      lines.push("");
      lines.push(item.answer ? item.answer : "_پاسخی دریافت نشد._");
      lines.push("");
    }
  }

  return lines.join("\n");
}

const args = parseArgs(process.argv);
const env = {
  ...readEnvFile(path.join(ROOT, ".env.local")),
  ...process.env,
};

const accountId = env.CLOUDFLARE_ACCOUNT_ID;
const token = env.CLOUDFLARE_API_TOKEN;

if (!accountId || !token) {
  console.error(
    "CLOUDFLARE_ACCOUNT_ID و CLOUDFLARE_API_TOKEN لازم است (در .env.local یا محیط سرور)."
  );
  process.exit(2);
}

const PROMPT = readProductionPrompt();
const models = args.models?.length
  ? args.models
  : [...CONFIGURED_MODELS, ...CANDIDATE_MODELS];
const cases = args.cases?.length
  ? CASES.filter((item) => args.cases.includes(item.id))
  : CASES;

const report = {
  ranAt: new Date().toISOString(),
  promptSource: "src/lib/ai/prompt.ts",
  runsPerCase: args.runs,
  maxTokens: MAX_TOKENS,
  timeoutMs: TIMEOUT_MS,
  models: [],
};

fs.mkdirSync(OUT_DIR, { recursive: true });

for (const model of models) {
  const entry = { model, results: [] };
  console.log(`\n=== ${model} ===`);

  for (const testCase of cases) {
    for (let run = 1; run <= args.runs; run += 1) {
      const result = await runCase({ accountId, token, model, testCase });
      entry.results.push({ ...result, run });

      console.log(
        `${testCase.id} run ${run} ${result.status || "ERR"} ${result.latencyMs}ms ${
          result.answer ? `${result.answer.length} chars` : result.error
        }`
      );
    }
  }

  report.models.push(entry);
}

const stamp = report.ranAt.replace(/[:.]/g, "-");
const jsonPath = path.join(OUT_DIR, `${stamp}.json`);
const mdPath = path.join(OUT_DIR, `${stamp}.md`);

fs.writeFileSync(jsonPath, JSON.stringify(report, null, 2));
fs.writeFileSync(mdPath, markdownReport(report));

console.log(`\nJSON: ${path.relative(ROOT, jsonPath)}`);
console.log(`MD:   ${path.relative(ROOT, mdPath)}`);
