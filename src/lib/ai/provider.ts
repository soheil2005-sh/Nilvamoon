/*
  فراخوانی یک ارائه‌دهنده‌ی مشخص.

  این فایل فقط مسیر‌دهی است؛ منطق هر ارائه‌دهنده در
  src/lib/ai/providers/ است. کلیدها فقط داخل آداپتورها و از محیط
  سمت سرور خوانده می‌شوند و هیچ‌وقت به مرورگر نمی‌رسند.
*/

import type { ProviderConfig } from "./config";
import type { ProviderAttempt } from "./fallback";

import { callCloudflare } from "./providers/cloudflare";
import { callCohere } from "./providers/cohere";
import { callGemini } from "./providers/gemini";
import { callGroq } from "./providers/groq";
import { callOpenRouter } from "./providers/openrouter";
import { callSambaNova } from "./providers/sambanova";
import type { AdapterInput } from "./providers/types";
import { callZai } from "./providers/zai";

export type CallProviderOptions = Omit<AdapterInput, "config">;

export function callProvider(
  config: ProviderConfig,
  options: CallProviderOptions
): Promise<ProviderAttempt> {
  const input: AdapterInput = { ...options, config };

  switch (config.id) {
    case "gemini":
      return callGemini(input);
    case "cloudflare":
      return callCloudflare(input);
    case "openrouter":
      return callOpenRouter(input);
    case "zai":
      return callZai(input);
    case "groq":
      return callGroq(input);
    case "sambanova":
      return callSambaNova(input);
    case "cohere":
      return callCohere(input);
  }
}
