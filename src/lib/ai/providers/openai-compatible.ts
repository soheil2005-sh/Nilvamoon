/*
  آداپتور مشترک ارائه‌دهنده‌های سازگار با OpenAI:
  OpenRouter، Z.ai، Groq و SambaNova.

  قالب درخواست و پاسخ این چهار ارائه‌دهنده یکی است؛ تفاوت‌ها فقط در
  آدرس پایه و چند هدر اضافی است. کلید فقط از محیط سرور خوانده می‌شود.
*/

import type { ProviderAttempt } from "../fallback";
import { errorDetail, classifyHttpError } from "../errors";
import { postJson } from "../http";
import { providerBaseUrl, readProviderSecret } from "../config";

import type { AdapterInput } from "./types";

type OpenAIChoice = {
  message?: { content?: unknown };
  finish_reason?: unknown;
};

function firstChoice(body: unknown): OpenAIChoice | null {
  if (!body || typeof body !== "object") return null;

  const choices = (body as { choices?: unknown }).choices;
  if (!Array.isArray(choices) || !choices[0]) return null;

  const choice = choices[0];
  return typeof choice === "object" ? (choice as OpenAIChoice) : null;
}

export async function callOpenAICompatible(
  input: AdapterInput,
  extraHeaders: Record<string, string> = {}
): Promise<ProviderAttempt> {
  const { config, systemContent, messages, temperature, timeoutMs } = input;

  let apiKey: string;

  try {
    apiKey = readProviderSecret(config.apiKeyEnv);
  } catch {
    return {
      ok: false,
      kind: "auth",
      model: config.model,
      detail: `${config.label}: missing ${config.apiKeyEnv}`,
    };
  }

  const body = {
    model: config.model,
    messages: [
      { role: "system", content: systemContent },
      ...messages.map((message) => ({
        role: message.role,
        content: message.content,
      })),
    ],
    temperature,
    max_tokens: config.maxOutputTokens,
    stream: false,
  };

  const result = await postJson({
    url: `${providerBaseUrl(config)}/chat/completions`,
    headers: { Authorization: `Bearer ${apiKey}`, ...extraHeaders },
    body,
    timeoutMs,
  });

  if (result.networkError) {
    return {
      ok: false,
      kind: "network",
      model: config.model,
      detail: `${config.label}: ${result.networkError}`,
    };
  }

  if (!result.ok) {
    return {
      ok: false,
      kind: classifyHttpError(config.id, result.status, result.body),
      status: result.status,
      model: config.model,
      detail: errorDetail(config.id, result.status, result.body),
    };
  }

  const choice = firstChoice(result.body);
  const content = choice?.message?.content;

  if (typeof content !== "string" || !content.trim()) {
    return {
      ok: false,
      kind: "malformed",
      status: result.status,
      model: config.model,
      detail: `${config.label}: empty content`,
    };
  }

  return {
    ok: true,
    text: content,
    model: config.model,
    truncated: choice?.finish_reason === "length",
  };
}
