/*
  Z.ai (Zhipu GLM) — API استاندارد، نه Coding Plan.

  endpoint: POST https://api.z.ai/api/paas/v4/chat/completions
  احراز هویت: Authorization: Bearer
  مدل: glm-4.7-flash (روی حساب استاندارد قیمت صفر دارد)
*/

import type { ProviderAttempt } from "../fallback";

import { callOpenAICompatible } from "./openai-compatible";
import type { AdapterInput } from "./types";

export function callZai(input: AdapterInput): Promise<ProviderAttempt> {
  return callOpenAICompatible(input, { "Accept-Language": "fa-IR,fa,en" });
}
