/*
  SambaNova Cloud — API سازگار با OpenAI.

  endpoint: POST https://api.sambanova.ai/v1/chat/completions
  مدل: gpt-oss-120b (در فهرست زنده‌ی مدل‌ها و در سطح رایگان)
*/

import type { ProviderAttempt } from "../fallback";

import { callOpenAICompatible } from "./openai-compatible";
import type { AdapterInput } from "./types";

export function callSambaNova(input: AdapterInput): Promise<ProviderAttempt> {
  return callOpenAICompatible(input);
}
