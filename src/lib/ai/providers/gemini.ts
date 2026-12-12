/*
  Google Gemini — Gemini Developer API.

  endpoint: POST {base}/models/{model}:generateContent
  هدر احراز هویت: x-goog-api-key (کلید در URL نمی‌رود و در لاگ نمی‌افتد)

  دستور سیستمی در systemInstruction و گفت‌وگو در contents می‌رود.
  نقش دستیار در Gemini «model» است.
*/

import type { ProviderAttempt } from "../fallback";
import { providerBaseUrl, readProviderSecret } from "../config";
import { classifyHttpError, errorDetail } from "../errors";
import { postJson } from "../http";

import type { AdapterInput } from "./types";

type GeminiPart = { text?: unknown; thought?: unknown };
type GeminiCandidate = {
  content?: { parts?: unknown };
  finishReason?: unknown;
};

function readText(value: unknown): string {
  if (!value || typeof value !== "object") return "";

  const candidate = value as GeminiCandidate;
  const parts = candidate.content?.parts;

  if (!Array.isArray(parts)) return "";

  return parts
    .filter((part) => {
      const item = part as GeminiPart;
      return typeof item?.text === "string" && item.thought !== true;
    })
    .map((part) => (part as GeminiPart).text as string)
    .join("")
    .trim();
}

export async function callGemini(input: AdapterInput): Promise<ProviderAttempt> {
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
    systemInstruction: { parts: [{ text: systemContent }] },
    contents: messages.map((message) => ({
      role: message.role === "assistant" ? "model" : "user",
      parts: [{ text: message.content }],
    })),
    generationConfig: {
      temperature,
      maxOutputTokens: config.maxOutputTokens,
      candidateCount: 1,
    },
  };

  const result = await postJson({
    url: `${providerBaseUrl(config)}/models/${config.model}:generateContent`,
    headers: { "x-goog-api-key": apiKey },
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
        candidates?: unknown;
        promptFeedback?: { blockReason?: unknown };
      }
    | null;

  const candidates = payload?.candidates;

  if (!Array.isArray(candidates) || !candidates[0]) {
    return {
      ok: false,
      kind: "malformed",
      status: result.status,
      model: config.model,
      detail: `${config.label}: no candidate${
        payload?.promptFeedback?.blockReason ? " (blocked)" : ""
      }`,
    };
  }

  const text = readText(candidates[0]);

  if (!text) {
    return {
      ok: false,
      kind: "malformed",
      status: result.status,
      model: config.model,
      detail: `${config.label}: empty candidate text`,
    };
  }

  const finishReason = (candidates[0] as GeminiCandidate).finishReason;

  return {
    ok: true,
    text,
    model: config.model,
    truncated: finishReason === "MAX_TOKENS",
  };
}
