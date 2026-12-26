/*
  همراه هوشمند نیلوا‌مون — مسیر گفت‌وگوی هوش مصنوعی.

  یک درخواست کاربر، یک زنجیره‌ی ترتیبی از ارائه‌دهنده‌ها را اجرا می‌کند:
  Gemini → Cloudflare → OpenRouter → Z.ai → Groq → SambaNova → Cohere.
  ترتیب و مدل‌ها در src/lib/ai/config.ts متمرکز است. اولین پاسخ معتبر
  برگردانده می‌شود و بقیه صدا زده نمی‌شوند. هیچ پاسخ ساختگی تولید
  نمی‌شود: اگر هیچ ارائه‌دهنده‌ای تنظیم نشده باشد، مسیر با خطای مشخص
  ۵۰۳ پاسخ می‌دهد.

  ورودی:
    { messages: [{ role: "user" | "assistant", content: string }, ...] }
    یا فرم قدیمی { dream: string } برای سازگاری با نسخه‌ی قبلی.

  خروجی موفق: { text, model }
  خروجی خطا:  { error, code }

  متغیرهای محیطی (همه اختیاری؛ هر کدام نباشد، فقط همان ارائه‌دهنده
  خاموش می‌شود):
    GEMINI_API_KEY
    CLOUDFLARE_ACCOUNT_ID + CLOUDFLARE_API_TOKEN
    OPENROUTER_API_KEY
    ZAI_API_KEY
    GROQ_API_KEY
    SAMBANOVA_API_KEY
    COHERE_API_KEY
*/

import {
  DREAM_MAX_MESSAGES,
  DREAM_MESSAGE_LIMIT,
  DREAM_TOTAL_CHAR_LIMIT,
  type DreamChatRole,
  type DreamChatTurn,
} from "@/lib/dream-ai";
import {
  OTHER_LANGUAGE_RETRY_NOTE,
  PERSIAN_RETRY_NOTE,
  SYSTEM_PROMPT,
} from "@/lib/ai/prompt";
import {
  PROVIDER_CHAIN,
  enabledProviders,
  providerEnvNames,
} from "@/lib/ai/config";
import { runProviderChain } from "@/lib/ai/fallback";
import { callProvider } from "@/lib/ai/provider";
import {
  createQuotaContext,
  quotaConfigError,
  readQuota,
  releaseQuota,
  reserveQuota,
  type QuotaContext,
  type QuotaSnapshot,
} from "@/lib/quota";

/*
  ترتیب ارائه‌دهنده‌ها و مدل‌ها در src/lib/ai/config.ts است؛ این مسیر
  فقط زنجیره‌ی فعال را اجرا می‌کند و ترتیب را خودش تغییر نمی‌دهد.
*/

/*
  تمیز کردن خروجی.
  برچسب فکر پنهان و قالب‌بندی مارک‌داون حذف می‌شود، اما حروف فارسی،
  نیم‌فاصله، اعداد و علائم نگارشی دست‌نخورده می‌مانند. عمداً هیچ حرف
  خارجی حذف نمی‌شود؛ پاسخ مشکوک به‌جای خراب‌شدن، رد و دوباره تولید می‌شود.
*/
function cleanAnswer(text: string): string {
  return text
    .replace(/<think[^>]*>[\s\S]*?<\/think>/gi, "")
    .replace(/<\/?think[^>]*>/gi, "")
    .replace(/```[\s\S]*?```/g, (block) => block.replace(/```[a-z]*\n?/gi, ""))
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/__(.+?)__/g, "$1")
    .replace(/`([^`\n]+)`/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/\*([^*\n]+)\*/g, "$1")
    .replace(/^\s*[-–—•]\s+/gm, "")
    .replace(/[*`]/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .slice(0, 3400);
}

const PERSIAN_RE = /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/g;
const LATIN_RE = /[A-Za-z]/g;
const CYRILLIC_RE = /[\u0400-\u052F]/g;
const CJK_RE =
  /[\u1100-\u11FF\u3040-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uAC00-\uD7AF]/g;
const OTHER_SCRIPT_RE =
  /[\u0590-\u05FF\u0900-\u0DFF\u0E00-\u0EFF\u1000-\u109F\u1780-\u17FF]/g;
const ACCENTED_LATIN_RE =
  /[\u00C0-\u00FF\u0102\u0103\u0110\u0111\u01A0\u01A1\u01AF\u01B0\u1EA0-\u1EF9]/g;

type ResponseScript = "latin" | "cyrillic" | "cjk" | null;

type ResponseLanguage = { name: string; script: ResponseScript };

/* زبان‌هایی که می‌توانیم خطشان را جداگانه بررسی کنیم. */
const LANGUAGE_HINTS: { keywords: RegExp; name: string; script: ResponseScript }[] = [
  { keywords: /(?:انگلیسی|english)/i, name: "انگلیسی", script: "latin" },
  { keywords: /(?:فرانسوی|french)/i, name: "فرانسوی", script: "latin" },
  { keywords: /(?:آلمانی|german)/i, name: "آلمانی", script: "latin" },
  { keywords: /(?:اسپانیایی|spanish)/i, name: "اسپانیایی", script: "latin" },
  { keywords: /(?:ایتالیایی|italian)/i, name: "ایتالیایی", script: "latin" },
  { keywords: /(?:ترکی|turkish)/i, name: "ترکی", script: "latin" },
  { keywords: /(?:روسی|russian)/i, name: "روسی", script: "cyrillic" },
  { keywords: /(?:چینی|chinese)/i, name: "چینی", script: "cjk" },
  { keywords: /(?:ژاپنی|japanese)/i, name: "ژاپنی", script: "cjk" },
  { keywords: /(?:کره\s*ای|کره‌ای|korean)/i, name: "کره‌ای", script: "cjk" },
  { keywords: /(?:عربی|arabic)/i, name: "عربی", script: null },
];

const SWITCH_INTENT_RE =
  /(?:جواب|پاسخ|بنویس|حرف\s*بزن|بده|reply|answer|respond|write|speak|فقط|only)/i;

const TRANSLATION_REQUEST_RE =
  /(?:ترجمه|معنی|چی\s*(?:می\s*شه|میشه|است)|چطور\s*(?:می\s*گن|میگن|میگویند)|translate|meaning)/i;

function isTranslationRequest(messages: DreamChatTurn[]): boolean {
  const lastUser = [...messages].reverse().find((m) => m.role === "user");
  return lastUser ? TRANSLATION_REQUEST_RE.test(lastUser.content) : false;
}

/*
  تشخیص درخواست صریح زبان پاسخ.
  «به انگلیسی چی می‌شه؟» یک پرسش ترجمه است، نه درخواست پاسخ انگلیسی.
*/
function detectResponseLanguage(
  messages: DreamChatTurn[]
): ResponseLanguage | null {
  const lastUser = [...messages].reverse().find((m) => m.role === "user");
  if (!lastUser) return null;

  const text = lastUser.content;

  for (const hint of LANGUAGE_HINTS) {
    if (!hint.keywords.test(text)) continue;

    const sentence = text
      .split(/[.!?\n]/)
      .find((part) => hint.keywords.test(part));

    if (!sentence) continue;

    if (/(?:چی\s*(?:می\s*شه|میشه|است)|ترجمه|معنی|translate|meaning)/i.test(sentence)) {
      continue;
    }

    const explicitTail = /(?:به|in)\s+(?:زبان\s+)?(?:انگلیسی|english)\s*$/i.test(
      sentence.trim()
    );

    if (SWITCH_INTENT_RE.test(sentence) || explicitTail) {
      return { name: hint.name, script: hint.script };
    }
  }

  return null;
}

type AnswerCheck =
  | { ok: true }
  | {
      ok: false;
      reason: "empty" | "foreign_script" | "not_persian" | "wrong_language";
    };

function countMatches(text: string, re: RegExp): number {
  return text.match(re)?.length ?? 0;
}

/*
  واژه‌های پرتکرار انگلیسی که در پاسخ فارسی یعنی جمله‌ی انگلیسی جا خوش
  کرده است. این فهرست «واژه‌های مجاز» نیست؛ فقط دام‌های رایج را می‌گیرد.
*/
const ENGLISH_GLUE_WORDS = new Set([
  "the",
  "and",
  "is",
  "are",
  "was",
  "were",
  "been",
  "being",
  "this",
  "that",
  "these",
  "those",
  "you",
  "your",
  "yours",
  "they",
  "their",
  "them",
  "there",
  "what",
  "which",
  "when",
  "where",
  "who",
  "whom",
  "why",
  "how",
  "please",
  "passed",
  "would",
  "should",
  "could",
  "have",
  "has",
  "had",
  "does",
  "did",
  "will",
  "must",
  "because",
  "while",
  "into",
  "than",
]);

function hasForeignWords(text: string): boolean {
  const words = text.match(/[A-Za-z][A-Za-z'’-]*/g) ?? [];

  if (words.some((word) => ENGLISH_GLUE_WORDS.has(word.toLowerCase()))) {
    return true;
  }

  /* چهار واژه‌ی لاتین پشت سر هم یعنی یک عبارت انگلیسی، نه نام محصول. */
  return /(?:[A-Za-z][A-Za-z.'’-]*\s+){3,}[A-Za-z]/.test(text);
}

/*
  بازبینی زبان خروجی.
  چند نام لاتین در متن فارسی مجاز است؛ اما خط سیریلیک/چینی/ژاپنی/کره‌ای،
  حروف لاتین آکسان‌دار یا غلبه‌ی شدید لاتین نشانه‌ی خرابی است.
  اگر کاربر صریحاً زبان دیگری خواسته باشد، همان زبان پذیرفته می‌شود.
*/
function inspectAnswer(
  text: string,
  target: ResponseLanguage | null,
  allowLatinOnly = false
): AnswerCheck {
  const stripped = text.replace(/\s+/g, " ").trim();

  if (stripped.length < 2 || !/[A-Za-z\u0600-\u06FF]/.test(stripped)) {
    return { ok: false, reason: "empty" };
  }

  const persian = countMatches(stripped, PERSIAN_RE);
  const latin = countMatches(stripped, LATIN_RE);
  const cyrillic = countMatches(stripped, CYRILLIC_RE);
  const cjk = countMatches(stripped, CJK_RE);
  const otherScript = countMatches(stripped, OTHER_SCRIPT_RE);
  const accented = countMatches(stripped, ACCENTED_LATIN_RE);

  if (target?.script === "latin") {
    if (cyrillic + cjk > 0) return { ok: false, reason: "foreign_script" };
    return latin > 0 ? { ok: true } : { ok: false, reason: "wrong_language" };
  }

  if (target?.script === "cyrillic") {
    if (cjk > 0) return { ok: false, reason: "foreign_script" };
    return cyrillic > 0 ? { ok: true } : { ok: false, reason: "wrong_language" };
  }

  if (target?.script === "cjk") {
    if (cyrillic > 0) return { ok: false, reason: "foreign_script" };
    return cjk > 0 ? { ok: true } : { ok: false, reason: "wrong_language" };
  }

  if (cyrillic + cjk + otherScript + accented > 0) {
    return { ok: false, reason: "foreign_script" };
  }

  /* در پرسش ترجمه، خودِ عبارت انگلیسی می‌تواند پاسخ کامل باشد. */
  if (persian === 0) {
    return allowLatinOnly && latin > 0
      ? { ok: true }
      : { ok: false, reason: "not_persian" };
  }

  if (hasForeignWords(stripped)) {
    return { ok: false, reason: "not_persian" };
  }

  /* پاسخ فارسی ممکن است نام محصول یا اصطلاح فنی لاتین داشته باشد؛
     ولی اگر بخش بزرگی از متن لاتین باشد، زبان عوض شده است. */
  if (latin / (latin + persian) > 0.35) {
    return { ok: false, reason: "not_persian" };
  }

  return { ok: true };
}

/*
  محدودکننده‌ی ساده‌ی درخواست در حافظه.
  این یک نگهبان پایه است، نه محدودکننده‌ی تولیدی: روی سرور بی‌حالت
  (serverless) هر نمونه حافظه‌ی خودش را دارد. برای انتشار عمومی،
  محدودسازی سمت سرور در لبه یا یک سرویس اختصاصی لازم است.
*/
const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 15;
const rateBuckets = new Map<string, number[]>();

function isRateLimited(key: string) {
  const now = Date.now();
  const recent = (rateBuckets.get(key) ?? []).filter(
    (time) => now - time < RATE_WINDOW_MS
  );

  if (recent.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(key, recent);
    return true;
  }

  recent.push(now);
  rateBuckets.set(key, recent);

  if (rateBuckets.size > 500) {
    for (const [bucketKey, times] of rateBuckets) {
      if (times.every((time) => now - time >= RATE_WINDOW_MS)) {
        rateBuckets.delete(bucketKey);
      }
    }
  }

  return false;
}

type ParseResult =
  | { ok: true; messages: DreamChatTurn[] }
  | { ok: false; error: string };

function readRole(value: unknown): DreamChatRole | null {
  return value === "user" || value === "assistant" ? value : null;
}

function parseConversation(body: unknown): ParseResult {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "درخواست نامعتبر است." };
  }

  const record = body as Record<string, unknown>;

  /* سازگاری با فرم قدیمی: { dream: "..." } */
  if (typeof record.dream === "string") {
    const dream = record.dream.trim();

    if (!dream) {
      return { ok: false, error: "لطفاً پیامت را به‌صورت متن بنویس." };
    }

    if ([...dream].length > DREAM_MESSAGE_LIMIT) {
      return {
        ok: false,
        error: "متن پیام یک‌کم طولانی است. لطفاً کوتاه‌تر (زیر ۵۰۰ حرف) بنویس.",
      };
    }

    return { ok: true, messages: [{ role: "user", content: dream }] };
  }

  if (!Array.isArray(record.messages) || record.messages.length === 0) {
    return { ok: false, error: "لطفاً پیامت را بنویس." };
  }

  if (record.messages.length > DREAM_MAX_MESSAGES) {
    return {
      ok: false,
      error: "گفت‌وگو طولانی شده است. یک گفت‌وگوی تازه شروع کن.",
    };
  }

  const messages: DreamChatTurn[] = [];
  let totalChars = 0;

  for (const item of record.messages) {
    if (!item || typeof item !== "object") {
      return { ok: false, error: "درخواست نامعتبر است." };
    }

    const { role, content } = item as Record<string, unknown>;
    const safeRole = readRole(role);

    if (!safeRole) {
      return { ok: false, error: "نقش پیام در درخواست نامعتبر است." };
    }

    if (typeof content !== "string") {
      return { ok: false, error: "متن پیام نامعتبر است." };
    }

    const text = content.trim();

    if (!text) {
      return { ok: false, error: "پیام خالی است. لطفاً متنت را بنویس." };
    }

    if ([...text].length > DREAM_MESSAGE_LIMIT) {
      return {
        ok: false,
        error: "متن پیام طولانی است. لطفاً هر پیام را کوتاه‌تر (زیر ۵۰۰ حرف) بنویس.",
      };
    }

    totalChars += [...text].length;

    if (totalChars > DREAM_TOTAL_CHAR_LIMIT) {
      return {
        ok: false,
        error: "گفت‌وگو طولانی شده است. یک گفت‌وگوی تازه شروع کن.",
      };
    }

    messages.push({ role: safeRole, content: text });
  }

  const last = messages[messages.length - 1];
  if (last.role !== "user") {
    return { ok: false, error: "آخرین پیام باید از طرف تو باشد." };
  }

  if (!messages.some((message) => message.role === "user")) {
    return { ok: false, error: "لطفاً پیامت را بنویس." };
  }

  return { ok: true, messages };
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "درخواست نامعتبر است." }, { status: 400 });
  }

  const parsed = parseConversation(body);

  if (!parsed.ok) {
    return Response.json(
      { error: parsed.error, code: "invalid_input" },
      { status: 400 }
    );
  }

  /* زبان پاسخ فقط از آخرین پیام کاربر خوانده می‌شود. */
  const responseLanguage = detectResponseLanguage(parsed.messages);
  const translationRequest = isTranslationRequest(parsed.messages);

  const clientKey =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "anonymous";

  if (isRateLimited(clientKey)) {
    return Response.json(
      {
        error: "درخواست‌ها زیاد شده است. چند لحظه صبر کن و دوباره امتحان کن.",
        code: "rate_limited",
      },
      { status: 429 }
    );
  }

  /*
    فقط ارائه‌دهنده‌هایی که کلیدشان تنظیم شده است وارد زنجیره می‌شوند.
    نبود کلید یک ارائه‌دهنده‌ی اختیاری کل سیستم را خاموش نمی‌کند.
  */
  const providers = enabledProviders();

  if (providers.length === 0) {
    return Response.json(
      {
        error:
          "اتصال هوش مصنوعی هنوز تنظیم نشده است. برای فعال‌سازی، کلید یکی از ارائه‌دهنده‌ها را در محیط سرور بگذار.",
        code: "not_configured",
        requiredEnv: PROVIDER_CHAIN.flatMap(providerEnvNames).filter(
          (name, index, list) => list.indexOf(name) === index
        ),
      },
      { status: 503 }
    );
  }

  /*
    سهمیه پیش از فراخوانی مدل رزرو می‌شود. اگر هیچ مدلی پاسخ ندهد،
    همین رزرو آزاد می‌شود تا خطای سرویس، پیام کاربر را نسوزاند.
  */
  /*
    در تولید، اگر راز امضای کوکی سهمیه تنظیم نشده یا کوتاه باشد،
    سرویس به‌صورت fail-closed با ۵۰۳ پاسخ می‌دهد و هیچ مدلی صدا زده نمی‌شود.
  */
  const quotaConfigIssue = quotaConfigError();

  if (quotaConfigIssue) {
    console.error(`[ai] quota configuration error: ${quotaConfigIssue}`);

    return Response.json(
      {
        error:
          "سرویس موقتاً در دسترس نیست. چند دقیقه دیگر دوباره امتحان کن.",
        code: "quota_unavailable",
      },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }

  const quotaContext: QuotaContext = createQuotaContext(request);

  function reply(
    body: Record<string, unknown>,
    status: number,
    quota?: QuotaSnapshot
  ) {
    const response = Response.json(
      quota ? { ...body, quota } : body,
      { status }
    );

    if (quotaContext.setCookie) {
      response.headers.append("Set-Cookie", quotaContext.setCookie);
    }

    response.headers.set("Cache-Control", "no-store");

    return response;
  }

  const reservation = await reserveQuota(quotaContext);

  if (!reservation.ok) {
    if (reservation.reason === "unavailable") {
      return reply(
        {
          error:
            "سرویس موقتاً در دسترس نیست. چند دقیقه دیگر دوباره امتحان کن.",
          code: "quota_unavailable",
        },
        503,
        reservation.quota
      );
    }

    const exhausted = reservation.reason === "limit";

    return reply(
      {
        error: exhausted
          ? "سهمیه‌ی پرسش رایگان امروزت مصرف شده است. زمان تازه شدن سهمیه را ببین و بعد دوباره برگرد."
          : "درخواست‌های امروز از این دستگاه زیاد بوده است. کمی بعد دوباره امتحان کن.",
        code: exhausted ? "quota_exceeded" : "rate_limited",
      },
      429,
      reservation.quota
    );
  }

  /*
    بودجه‌ی کل زنجیره ۴۰ ثانیه است. هر ارائه‌دهنده حداکثر دو تلاش دارد:
    تلاش اول و، اگر خطای موقت شبکه/سرور یا پاسخ نامعتبر بود، یک تلاش
    اصلاحی. سهمیه‌ی تمام‌شده، احراز هویت ناموفق یا مدل نامعتبر مستقیم
    به ارائه‌دهنده‌ی بعدی می‌رود. هر تلاش فقط از زمان باقی‌مانده استفاده
    می‌کند، پس مجموع از بودجه بیرون نمی‌زند.
  */
  const started = Date.now();
  const languageNote = responseLanguage
    ? `\nزبان پاسخ: کاربر صریحاً پاسخ به زبان ${responseLanguage.name} خواسته است. کل پاسخ را به ${responseLanguage.name} روان و درست بنویس.`
    : "";

  const chain = await runProviderChain({
    providers,
    budgetMs: 40000,
    minAttemptMs: 3500,
    call: (provider, attempt, timeoutMs) =>
      callProvider(provider, {
        systemContent:
          attempt === 0
            ? `${SYSTEM_PROMPT}${languageNote}`
            : `${SYSTEM_PROMPT}${languageNote}\n\n${
                responseLanguage ? OTHER_LANGUAGE_RETRY_NOTE : PERSIAN_RETRY_NOTE
              }`,
        messages: parsed.messages,
        temperature: attempt === 0 ? provider.temperature : 0.35,
        timeoutMs,
      }),
    validate: (raw) =>
      inspectAnswer(cleanAnswer(raw), responseLanguage, translationRequest).ok,
    log: (entry) => {
      if (entry.type === "success") {
        if (entry.fallbackFrom) {
          console.info(
            `[ai] ${entry.provider}/${entry.model} answered after fallback from ${entry.fallbackFrom}`
          );
        }
        return;
      }

      console.warn(
        `[ai] ${entry.provider}/${entry.model} attempt ${entry.attempt + 1} failed: ${entry.kind}${
          entry.status ? ` HTTP ${entry.status}` : ""
        }${entry.willTryNextProvider ? " -> next provider" : ""}`
      );
    },
  });

  if (chain.ok) {
    return reply(
      {
        text: cleanAnswer(chain.text),
        model: chain.model,
        provider: chain.provider,
      },
      200,
      reservation.quota
    );
  }

  console.error(
    `[ai] all providers failed: ${chain.kind} after ${chain.attempts.length} attempt(s) in ${
      Date.now() - started
    }ms`
  );

  /* هیچ مدلی پاسخ نداد؛ این پیام سهمیه مصرف نمی‌کند. */
  await releaseQuota(quotaContext, reservation.messageId);
  const quotaAfterFailure = await readQuota(quotaContext);

  if (chain.kind === "exhausted" || chain.kind === "budget_exhausted") {
    return reply(
      {
        error:
          "سرویس هوش مصنوعی موقتاً در دسترس نیست. چند دقیقه دیگر دوباره امتحان کن.",
        code: "ai_unavailable",
      },
      503,
      quotaAfterFailure
    );
  }

  return reply(
    {
      error:
        "همراه هوشمند نیلوا‌مون فعلاً نتوانست پاسخت را آماده کند. چند لحظه دیگر دوباره امتحان کن.",
      code: "ai_failed",
    },
    502,
    quotaAfterFailure
  );
}
