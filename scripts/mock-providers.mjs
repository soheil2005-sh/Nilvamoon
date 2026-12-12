/*
  ارائه‌دهنده‌های جعلی برای آزمون خودکار زنجیره‌ی چندارائه‌دهنده‌ای.

  یک سرور HTTP محلی که مسیر هر هفت ارائه‌دهنده را می‌شناسد و پاسخ‌های
  از پیش تعیین‌شده برمی‌گرداند. هیچ درخواست واقعی به سرویس‌های بیرونی
  نمی‌رود و هیچ سهمیه‌ی رایگانی مصرف نمی‌شود.

  فقط برای تست است و فقط روی 127.0.0.1 گوش می‌دهد.
*/

import http from "node:http";

export const OK_TEXT = "سلام، خوبم. تو چطوری؟";
export const ENGLISH_TEXT =
  "Hello, I am fine and this is an English answer written for you today.";

const PROVIDERS = new Set([
  "gemini",
  "cloudflare",
  "openrouter",
  "zai",
  "groq",
  "sambanova",
  "cohere",
]);

/* ---------------- پاسخ‌های آماده ---------------- */

export function geminiOK(text = OK_TEXT) {
  return {
    status: 200,
    body: {
      candidates: [
        { content: { parts: [{ text }] }, finishReason: "STOP" },
      ],
    },
  };
}

export function geminiError(
  status = 429,
  message = "You exceeded your current quota",
  reason = "RESOURCE_EXHAUSTED"
) {
  return { status, body: { error: { code: status, status: reason, message } } };
}

export function openAI_OK(text = OK_TEXT) {
  return {
    status: 200,
    body: {
      id: "mock",
      choices: [{ message: { role: "assistant", content: text }, finish_reason: "stop" }],
    },
  };
}

export function openAIError(status, message, code = status) {
  return { status, body: { error: { code, message, type: "mock_error" } } };
}

export function cloudflareOK(text = OK_TEXT) {
  return {
    status: 200,
    body: {
      result: { response: text, finish_reason: "stop" },
      success: true,
      errors: [],
    },
  };
}

export function cloudflareError(status, code, message) {
  return { status, body: { success: false, result: null, errors: [{ code, message }] } };
}

export function cohereOK(text = OK_TEXT) {
  return {
    status: 200,
    body: {
      id: "mock",
      message: {
        role: "assistant",
        content: [
          { type: "thinking", thinking: "hidden reasoning" },
          { type: "text", text },
        ],
      },
      finish_reason: "COMPLETE",
    },
  };
}

export function cohereError(status, message) {
  return { status, body: { message } };
}

/* ---------------- سرور ---------------- */

function readJson(request) {
  return new Promise((resolve) => {
    let raw = "";
    request.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 200_000) request.destroy();
    });
    request.on("end", () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        resolve({});
      }
    });
    request.on("error", () => resolve({}));
  });
}

function modelFromPath(provider, parts) {
  if (provider === "gemini") {
    const raw = parts[2] ?? "";
    return decodeURIComponent(raw).split(":")[0];
  }

  if (provider === "cloudflare") {
    /* شناسه‌ی مدل کلادفلر خودش اسلش دارد: @cf/... */
    return decodeURIComponent(parts.slice(5).join("/"));
  }

  return null;
}

function fallbackErrorBody(provider) {
  if (provider === "gemini") return geminiError(404, "model not found", "NOT_FOUND");
  if (provider === "cloudflare")
    return cloudflareError(404, 10000, "model not in scenario");
  if (provider === "cohere") return cohereError(404, "model not found");
  return openAIError(404, "model not found");
}

export async function startMultiProviderMock(port = 4198) {
  /** @type {Map<string, Array<{status:number, body:unknown}>>} */
  let routes = new Map();
  const calls = [];

  const server = http.createServer(async (request, response) => {
    const url = new URL(request.url ?? "/", "http://127.0.0.1");

    const send = (status, body) => {
      response.writeHead(status, { "Content-Type": "application/json" });
      response.end(JSON.stringify(body));
    };

    if (url.pathname === "/__scenario" && request.method === "POST") {
      const body = await readJson(request);
      routes = new Map();

      for (const [key, list] of Object.entries(body.routes ?? {})) {
        routes.set(key, Array.isArray(list) ? [...list] : []);
      }

      calls.length = 0;
      send(200, { ok: true });
      return;
    }

    if (url.pathname === "/__reset" && request.method === "POST") {
      routes = new Map();
      calls.length = 0;
      send(200, { ok: true });
      return;
    }

    if (url.pathname === "/__calls" && request.method === "GET") {
      send(200, { calls });
      return;
    }

    const parts = url.pathname.split("/").filter(Boolean);
    const provider = parts[0];

    if (request.method !== "POST" || !PROVIDERS.has(provider)) {
      send(404, { error: { message: "unknown mock route" } });
      return;
    }

    const payload = await readJson(request);
    const model = modelFromPath(provider, parts) ?? String(payload.model ?? "");
    const key = `${provider}:${model}`;

    calls.push({
      provider,
      model,
      messages: payload.messages ?? payload.contents ?? null,
      system:
        payload.system ??
        payload.systemInstruction ??
        payload.messages?.find?.((item) => item.role === "system") ??
        null,
      max_tokens: payload.max_tokens ?? payload.maxOutputTokens ?? null,
      temperature: payload.temperature ?? null,
    });

    const queue = routes.get(key);

    if (!queue || queue.length === 0) {
      const fallback = fallbackErrorBody(provider);
      send(fallback.status, fallback.body);
      return;
    }

    const next = queue.length > 1 ? queue.shift() : queue[0];
    send(next.status ?? 200, next.body ?? {});
  });

  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(port, "127.0.0.1", resolve);
  });

  return {
    url: `http://127.0.0.1:${port}`,
    calls,
    baseUrls: {
      GEMINI_BASE_URL: `http://127.0.0.1:${port}/gemini`,
      CLOUDFLARE_AI_BASE_URL: `http://127.0.0.1:${port}/cloudflare`,
      OPENROUTER_BASE_URL: `http://127.0.0.1:${port}/openrouter`,
      ZAI_BASE_URL: `http://127.0.0.1:${port}/zai`,
      GROQ_BASE_URL: `http://127.0.0.1:${port}/groq`,
      SAMBANOVA_BASE_URL: `http://127.0.0.1:${port}/sambanova`,
      COHERE_BASE_URL: `http://127.0.0.1:${port}/cohere`,
    },
    setRoutes(nextRoutes) {
      routes = new Map();

      for (const [key, list] of Object.entries(nextRoutes)) {
        routes.set(key, Array.isArray(list) ? [...list] : []);
      }

      calls.length = 0;
    },
    callsFor(provider) {
      return calls.filter((call) => call.provider === provider);
    },
    close() {
      return new Promise((resolve) => server.close(resolve));
    },
  };
}
