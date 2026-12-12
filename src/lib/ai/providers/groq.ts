/*
  Groq — API سازگار با OpenAI.

  endpoint: POST https://api.groq.com/openai/v1/chat/completions
  مدل: openai/gpt-oss-120b (سطح رایگان Groq)
*/

import type { ProviderAttempt } from "../fallback";

import { callOpenAICompatible } from "./openai-compatible";
import type { AdapterInput } from "./types";

export function callGroq(input: AdapterInput): Promise<ProviderAttempt> {
  return callOpenAICompatible(input);
}
