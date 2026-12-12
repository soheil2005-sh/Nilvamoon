/*
  Cloudflare Workers AI — پیاده‌سازی موجود، بدون تغییر در رفتار.

  مدل‌های زنجیره از src/lib/ai/models.ts می‌آید (شامل مدل‌های Llama).
  تفاوت مهم با نسخه‌ی قبل: پایان سهمیه‌ی Neuron حساب فقط همین ارائه‌دهنده
  را متوقف می‌کند و زنجیره‌ی چندارائه‌دهنده‌ای ادامه پیدا می‌کند.
*/

import { ENABLED_MODELS, type ModelConfig } from "../models";
import type { ProviderAttempt } from "../fallback";
import {
  providerBaseUrl,
  readProviderSecret,
} from "../config";
import { classifyHttpError, errorDetail } from "../errors";
import { postJson } from "../http";

import type { AdapterInput } from "./types";

function readText(value: unknown): string | null {
  return typeof value === "string" && value.trim() ? value : null;
}

type ExtractedAnswer = { text: string; truncated: boolean };

function extractAI(payload: unknown): ExtractedAnswer | null {
  if (!payload || typeof payload !== "object") return null;

  const record = payload as Record<string, unknown>;
  const result = record.result;

  const direct = readText(result);
  if (direct) return { text: direct, truncated: false };

  const containers: unknown[] = [result, record];

  for (const container of containers) {
    if (!container || typeof container !== "object") continue;

    const inner = container as Record<string, unknown>;
    const choices = inner.choices;
    if (!Array.isArray(choices) || !choices[0]) continue;

    const choice = choices[0];
    if (typeof choice !== "object") continue;

    const choiceRecord = choice as Record<string, unknown>;
    const message = choiceRecord.message;
    if (!message || typeof message !== "object") continue;

    const content = readText((message as Record<string, unknown>).content);
    if (content) {
      return {
        text: content,
        truncated: choiceRecord.finish_reason === "length",
      };
    }
  }

  for (const container of containers) {
    if (!container || typeof container !== "object") continue;

    const response = readText((container as Record<string, unknown>).response);
    if (response) return { text: response, truncated: false };
  }

  return null;
}

function requestBody(
  model: ModelConfig,
  systemContent: string,
  messages: AdapterInput["messages"],
  temperature: number
) {
  return {
    messages: [
      { role: "system", content: systemContent },
      ...messages.map((message) => ({
        role: message.role,
        content: message.content,
      })),
    ],
    max_tokens: model.maxTokens,
    temperature,
    ...model.inputs,
  };
}

export async function callCloudflare(
  input: AdapterInput
): Promise<ProviderAttempt> {
  const { config, systemContent, messages, temperature, timeoutMs } = input;

  let accountId: string;
  let apiToken: string;

  try {
    accountId = readProviderSecret("CLOUDFLARE_ACCOUNT_ID");
    apiToken = readProviderSecret(config.apiKeyEnv);
  } catch {
    return {
      ok: false,
      kind: "auth",
      model: config.model,
      detail: "cloudflare: missing account credentials",
    };
  }

  const models = ENABLED_MODELS.length > 0 ? ENABLED_MODELS : [null];
  const deadline = Date.now() + timeoutMs;
  let lastFailure: ProviderAttempt | null = null;

  for (const model of models) {
    const modelId = model?.id ?? config.model;
    const modelLabel = model?.label ?? config.label;
    const remaining = deadline - Date.now();

    if (remaining < 1500) break;

    const result = await postJson({
      url: `${providerBaseUrl(config)}/accounts/${accountId}/ai/run/${modelId}`,
      headers: { Authorization: `Bearer ${apiToken}` },
      body: requestBody(
        model ?? {
          id: modelId,
          label: modelLabel,
          enabled: true,
          maxTokens: config.maxOutputTokens,
          timeoutMs,
        },
        systemContent,
        messages,
        temperature
      ),
      timeoutMs: Math.max(1500, Math.min(model?.timeoutMs ?? timeoutMs, remaining)),
    });

    if (result.networkError) {
      lastFailure = {
        ok: false,
        kind: "network",
        model: modelId,
        detail: `cloudflare ${modelLabel}: ${result.networkError}`,
      };
      continue;
    }

    if (!result.ok) {
      const kind = classifyHttpError("cloudflare", result.status, result.body);

      lastFailure = {
        ok: false,
        kind,
        status: result.status,
        model: modelId,
        detail: errorDetail("cloudflare", result.status, result.body),
      };

      /*
        سهمیه‌ی روزانه‌ی حساب یا خطای احراز هویت با مدل دیگری درست
        نمی‌شود؛ همان‌جا کلادفلر را رها می‌کنیم.
      */
      if (kind === "provider_quota" || kind === "auth") break;

      continue;
    }

    const answer = extractAI(result.body);

    if (!answer || !answer.text.trim()) {
      lastFailure = {
        ok: false,
        kind: "malformed",
        status: result.status,
        model: modelId,
        detail: `cloudflare ${modelLabel}: empty response`,
      };
      continue;
    }

    return {
      ok: true,
      text: answer.text,
      model: modelId,
      truncated: answer.truncated,
    };
  }

  return (
    lastFailure ?? {
      ok: false,
      kind: "malformed",
      model: config.model,
      detail: "cloudflare: no model attempted",
    }
  );
}
