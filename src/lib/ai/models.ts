/*
  مدل‌های Cloudflare Workers AI — ارائه‌دهنده‌ی دوم زنجیره.

  ترتیب کلی ارائه‌دهنده‌ها در src/lib/ai/config.ts است. این فهرست فقط
  مدل‌های داخل خود کلادفلر را نشان می‌دهد: اگر یک مدل ظرفیت نداشت،
  مدل بعدی همان ارائه‌دهنده امتحان می‌شود. GLM تا وقتی آزمون امنیتی
  پرامپت را پاس نکند خاموش می‌ماند.
*/

export type ModelConfig = {
  /** شناسه‌ی کامل مدل در Workers AI. */
  id: string;
  /** نام کوتاه برای لاگ سرور. */
  label: string;
  /** اگر false باشد، در هیچ fallback‌ای صدا زده نمی‌شود. */
  enabled: boolean;
  maxTokens: number;
  timeoutMs: number;
  /** تنظیم‌های اضافی همین مدل در بدنه‌ی درخواست. */
  inputs?: Record<string, unknown>;
  /** دلیل خاموش بودن؛ فقط برای مستندسازی و لاگ. */
  disabledReason?: string;
};

export const MODEL_CHAIN: readonly ModelConfig[] = [
  {
    id: "@cf/meta/llama-3.3-70b-instruct-fp8-fast",
    label: "llama-3.3-70b",
    enabled: true,
    /* همان تنظیم نسخه‌ی قدیمی که درست کار می‌کرد. */
    maxTokens: 800,
    timeoutMs: 16000,
  },
  {
    id: "@cf/meta/llama-4-scout-17b-16e-instruct",
    label: "llama-4-scout",
    enabled: true,
    maxTokens: 800,
    timeoutMs: 16000,
  },
  {
    id: "@cf/zai-org/glm-4.7-flash",
    label: "glm-4.7-flash",
    enabled: false,
    maxTokens: 1400,
    timeoutMs: 11000,
    /* glm مدل استدلالی است؛ استدلال پنهان سهم زیادی از سقف توکن می‌گیرد. */
    inputs: { chat_template_kwargs: { enable_thinking: false } },
    disabledReason:
      "آزمون امنیتی نشان داد دستورهای سیستمی را بازگو می‌کند؛ تا رفع کامل خاموش است.",
  },
];

/** مدل‌هایی که واقعاً در تولید صدا زده می‌شوند، به همین ترتیب. */
export const ENABLED_MODELS: readonly ModelConfig[] = MODEL_CHAIN.filter(
  (model) => model.enabled
);

export const PRIMARY_MODEL: ModelConfig = MODEL_CHAIN[0];

export function findModel(id: string): ModelConfig | undefined {
  return MODEL_CHAIN.find((model) => model.id === id);
}
