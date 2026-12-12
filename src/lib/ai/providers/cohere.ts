/*
  Cohere — Chat API نسخه‌ی ۲.

  endpoint: POST https://api.cohere.com/v2/chat
  احراز هویت: Authorization: Bearer
  مدل: command-a-03-2025 (روی کلید Trial قابل استفاده است)

  ساختار پاسخ Cohere با OpenAI یکی نیست: متن در message.content است و
  آن هم فهرستی از بلوک‌ها با type های "text" و "thinking". فقط بلوک‌های
  text خوانده می‌شوند و استدلال پنهان هرگز برگردانده نمی‌شود.
*/

import type { ProviderAttempt } from "../fallback";
import { providerBaseUrl, readProviderSecret } from "../config";
import { classifyHttpError, errorDetail } from "../errors";
import { postJson } from "../http";

import type { AdapterInput } from "./types";

type ContentBlock = { type?: unknown; text?: unknown };

export async function callCohere(
  input: AdapterInput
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
  };

  const result = await postJson({
    url: `${providerBaseUrl(config)}/chat`,
    headers: { Authorization: `Bearer ${apiKey}` },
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

  const payload = result.body as
    | {
        message?: { content?: unknown };
        finish_reason?: unknown;
      }
    | null;

  const content = payload?.message?.content;
  const text = Array.isArray(content)
    ? content
        .filter((block) => (block as ContentBlock)?.type === "text")
        .map((block) => (block as ContentBlock).text)
        .filter((value): value is string => typeof value === "string")
        .join("")
        .trim()
    : typeof content === "string"
      ? content.trim()
      : "";

  if (!text) {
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
    text,
    model: config.model,
    truncated: payload?.finish_reason === "MAX_TOKENS",
  };
}
