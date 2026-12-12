/*
  OpenRouter — مسیریاب مدل‌های رایگان.

  endpoint: POST {base}/chat/completions
  مدل: openrouter/free (انتخاب تصادفی از مدل‌های رایگان موجود)
*/

import type { ProviderAttempt } from "../fallback";
import { providerBaseUrl, readProviderSecret } from "../config";

import { callOpenAICompatible } from "./openai-compatible";
import type { AdapterInput } from "./types";

export async function callOpenRouter(
  input: AdapterInput
): Promise<ProviderAttempt> {
  const { config } = input;

  try {
    readProviderSecret(config.apiKeyEnv);
  } catch {
    return {
      ok: false,
      kind: "auth",
      model: config.model,
      detail: `${config.label}: missing ${config.apiKeyEnv}`,
    };
  }

  if (!providerBaseUrl(config)) {
    return {
      ok: false,
      kind: "auth",
      model: config.model,
      detail: `${config.label}: no base url`,
    };
  }

  return callOpenAICompatible(input, {
    "HTTP-Referer": "https://nilvamoon.com",
    "X-Title": "NilvaMoon Dream Guide",
  });
}
