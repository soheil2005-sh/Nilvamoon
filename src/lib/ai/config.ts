/*
  پیکربندی متمرکز ارائه‌دهنده‌های هوش مصنوعی «همراه هوشمند نیلوا‌مون».

  ترتیب این فهرست همان ترتیب تلاش است. برای تغییر ترتیب، فقط مقدار
  priority را عوض کن؛ برای جایگزینی یک مدل، فقط model را. هیچ کلیدی
  اینجا نوشته نمی‌شود؛ کلیدها فقط در زمان اجرا از محیط سمت سرور خوانده
  می‌شوند.

  مدل‌های انتخاب‌شده در تاریخ ۲۰۲۶-۱۲-۱۲ با مستندات رسمی هر ارائه‌دهنده
  بررسی شده‌اند. جزئیات در docs/ai-reliability.md آمده است.
*/

export type ProviderId =
  | "gemini"
  | "cloudflare"
  | "openrouter"
  | "zai"
  | "groq"
  | "sambanova"
  | "cohere";

export type ProviderConfig = {
  id: ProviderId;
  /** نام کوتاه برای لاگ سرور. */
  label: string;
  /** متغیر محیطی کلید اصلی. */
  apiKeyEnv: string;
  /** متغیرهای محیطی اضافی لازم (مثلاً شناسه‌ی حساب کلادفلر). */
  extraEnvKeys?: readonly string[];
  /** شناسه‌ی مدل؛ برای عوض کردن مدل فقط همین مقدار را تغییر بده. */
  model: string;
  /** ترتیب تلاش؛ عدد کوچک‌تر زودتر امتحان می‌شود. */
  priority: number;
  enabled: boolean;
  timeoutMs: number;
  maxOutputTokens: number;
  temperature: number;
  /** آدرس پایه‌ی رسمی API. */
  defaultBaseUrl: string;
  /** متغیر محیطی اختیاری برای تغییر آدرس پایه (فقط آزمون خودکار). */
  baseUrlEnv: string;
  /** یادداشت کوتاه درباره‌ی وضعیت سهمیه‌ی رایگان. */
  note: string;
};

export const PROVIDER_CHAIN: readonly ProviderConfig[] = [
  {
    id: "gemini",
    label: "gemini",
    apiKeyEnv: "GEMINI_API_KEY",
    model: "gemini-3.8-flash",
    priority: 1,
    enabled: true,
    timeoutMs: 12000,
    maxOutputTokens: 900,
    temperature: 0.75,
    defaultBaseUrl: "https://generativelanguage.googleapis.com/v1beta",
    baseUrlEnv: "GEMINI_BASE_URL",
    note: "سطح رایگان Gemini Developer API برای مدل‌های Flash فعال است.",
  },
  {
    id: "cloudflare",
    label: "cloudflare",
    apiKeyEnv: "CLOUDFLARE_API_TOKEN",
    extraEnvKeys: ["CLOUDFLARE_ACCOUNT_ID"],
    model: "@cf/meta/llama-3.3-70b-instruct-fp8-fast",
    priority: 2,
    enabled: true,
    timeoutMs: 9000,
    maxOutputTokens: 800,
    temperature: 0.75,
    defaultBaseUrl: "https://api.cloudflare.com/client/v4",
    baseUrlEnv: "CLOUDFLARE_AI_BASE_URL",
    note: "سهمیه‌ی روزانه‌ی Neuron دارد؛ مدل‌های زنجیره در models.ts است.",
  },
  {
    id: "openrouter",
    label: "openrouter",
    apiKeyEnv: "OPENROUTER_API_KEY",
    model: "openrouter/free",
    priority: 3,
    enabled: true,
    timeoutMs: 9000,
    maxOutputTokens: 900,
    temperature: 0.75,
    defaultBaseUrl: "https://openrouter.ai/api/v1",
    baseUrlEnv: "OPENROUTER_BASE_URL",
    note: "مسیریاب مدل‌های رایگان؛ سقف رایگان روزانه دارد.",
  },
  {
    id: "zai",
    label: "zai",
    apiKeyEnv: "ZAI_API_KEY",
    model: "glm-4.7-flash",
    priority: 4,
    enabled: true,
    timeoutMs: 9000,
    maxOutputTokens: 900,
    temperature: 0.75,
    defaultBaseUrl: "https://api.z.ai/api/paas/v4",
    baseUrlEnv: "ZAI_BASE_URL",
    note: "مدل Flash روی حساب استاندارد رایگان است؛ کلید Coding Plan نباشد.",
  },
  {
    id: "groq",
    label: "groq",
    apiKeyEnv: "GROQ_API_KEY",
    model: "openai/gpt-oss-120b",
    priority: 5,
    enabled: true,
    timeoutMs: 9000,
    maxOutputTokens: 900,
    temperature: 0.75,
    defaultBaseUrl: "https://api.groq.com/openai/v1",
    baseUrlEnv: "GROQ_BASE_URL",
    note: "سطح رایگان با سقف درخواست روزانه؛ مدل‌های Llama قدیمی بازنشسته شده‌اند.",
  },
  {
    id: "sambanova",
    label: "sambanova",
    apiKeyEnv: "SAMBANOVA_API_KEY",
    model: "gpt-oss-120b",
    priority: 6,
    enabled: true,
    timeoutMs: 9000,
    maxOutputTokens: 900,
    temperature: 0.75,
    defaultBaseUrl: "https://api.sambanova.ai/v1",
    baseUrlEnv: "SAMBANOVA_BASE_URL",
    note: "سطح رایگان محدود (حدود ۲۰ درخواست در روز).",
  },
  {
    id: "cohere",
    label: "cohere",
    apiKeyEnv: "COHERE_API_KEY",
    model: "command-a-03-2025",
    priority: 7,
    enabled: true,
    timeoutMs: 9000,
    maxOutputTokens: 900,
    temperature: 0.75,
    defaultBaseUrl: "https://api.cohere.com/v2",
    baseUrlEnv: "COHERE_BASE_URL",
    note: "کلید Trial رایگان است (۱۰۰۰ فراخوانی در ماه).",
  },
];

/** همه‌ی نام‌های محیطی لازم برای ارائه‌دهنده‌های فعال؛ فقط نام، نه مقدار. */
export function providerEnvNames(config: ProviderConfig): string[] {
  return [config.apiKeyEnv, ...(config.extraEnvKeys ?? [])];
}

function envValue(name: string): string | null {
  const value = process.env[name];
  return value && value.trim() ? value.trim() : null;
}

/** یک ارائه‌دهنده فقط وقتی آماده است که همه‌ی متغیرهایش پر باشند. */
export function isProviderConfigured(config: ProviderConfig): boolean {
  return providerEnvNames(config).every((name) => envValue(name) !== null);
}

export function readProviderSecret(name: string): string {
  const value = envValue(name);

  if (!value) throw new Error(`missing env: ${name}`);

  return value;
}

export function providerBaseUrl(config: ProviderConfig): string {
  const override = config.baseUrlEnv ? process.env[config.baseUrlEnv] : undefined;
  return (override?.trim() || config.defaultBaseUrl).replace(/\/+$/, "");
}

/**
 * زنجیره‌ی قابل اجرا: ارائه‌دهنده‌های فعال که کلیدشان تنظیم شده است،
 * به ترتیب priority. ارائه‌دهنده‌ی بدون کلید بی‌صدا نادیده گرفته می‌شود.
 */
export function enabledProviders(): ProviderConfig[] {
  return PROVIDER_CHAIN.filter(
    (config) => config.enabled && isProviderConfigured(config)
  ).sort((a, b) => a.priority - b.priority);
}

/** نام ارائه‌دهنده‌های خاموش‌مانده، برای گزارش امن در سرور. */
export function disabledProviderLabels(): string[] {
  return PROVIDER_CHAIN.filter(
    (config) => !config.enabled || !isProviderConfigured(config)
  ).map((config) => config.label);
}

export function findProvider(id: ProviderId): ProviderConfig | undefined {
  return PROVIDER_CHAIN.find((config) => config.id === id);
}
