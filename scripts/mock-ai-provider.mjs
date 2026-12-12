/*
  ارائه‌دهنده‌ی جعلی Workers AI برای آزمون خودکار.

  فقط برای تست است: پاسخ‌های از پیش تعیین‌شده برمی‌گرداند تا رفتار
  fallback را بدون مصرف Neuron واقعی بسنجیم. هیچ مسیر عمومی ندارد و
  فقط روی 127.0.0.1 گوش می‌دهد.
*/

import http from "node:http";

const OK_TEXT = "سلام، خوبم. تو چطوری؟";

function readJson(request) {
  return new Promise((resolve, reject) => {
    let raw = "";
    request.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 100_000) reject(new Error("body too large"));
    });
    request.on("end", () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (error) {
        reject(error);
      }
    });
    request.on("error", reject);
  });
}

/**
 * @param {number} port
 * @returns {Promise<{ url: string, calls: object[], setRoutes: Function, reset: Function, close: Function }>}
 */
export async function startMockProvider(port = 4199) {
  /** @type {Map<string, Array<{status:number, body:unknown}>>} */
  let routes = new Map();
  /** @type {Array<Record<string, unknown>>} */
  const calls = [];

  const server = http.createServer(async (request, response) => {
    const url = new URL(request.url ?? "/", "http://127.0.0.1");

    if (request.method === "POST" && url.pathname === "/__scenario") {
      const body = await readJson(request);
      routes = new Map();

      for (const [model, list] of Object.entries(body.routes ?? {})) {
        routes.set(model, Array.isArray(list) ? [...list] : []);
      }

      response.writeHead(200, { "Content-Type": "application/json" });
      response.end(JSON.stringify({ ok: true, routes: [...routes.keys()] }));
      return;
    }

    if (request.method === "POST" && url.pathname === "/__reset") {
      routes = new Map();
      calls.length = 0;
      response.writeHead(200, { "Content-Type": "application/json" });
      response.end(JSON.stringify({ ok: true }));
      return;
    }

    if (request.method === "GET" && url.pathname === "/__calls") {
      response.writeHead(200, { "Content-Type": "application/json" });
      response.end(JSON.stringify({ calls }));
      return;
    }

    const marker = "/ai/run/";
    const index = url.pathname.indexOf(marker);

    if (request.method !== "POST" || index < 0) {
      response.writeHead(404, { "Content-Type": "application/json" });
      response.end(JSON.stringify({ success: false, errors: [{ code: 7003 }] }));
      return;
    }

    const model = decodeURIComponent(url.pathname.slice(index + marker.length));
    let payload = {};
    try {
      payload = await readJson(request);
    } catch {
      /* بدنه‌ی نامعتبر هم بخشی از سناریوست. */
    }

    calls.push({
      model,
      messages: payload.messages ?? null,
      max_tokens: payload.max_tokens ?? null,
      temperature: payload.temperature ?? null,
    });

    const queue = routes.get(model);

    if (!queue || queue.length === 0) {
      response.writeHead(404, { "Content-Type": "application/json" });
      response.end(
        JSON.stringify({
          success: false,
          errors: [{ code: 10000, message: "model not in scenario" }],
        })
      );
      return;
    }

    const next = queue.length > 1 ? queue.shift() : queue[0];
    const status = next.status ?? 200;
    const body =
      next.body ?? {
        result: { response: OK_TEXT, finish_reason: "stop" },
        success: true,
        errors: [],
      };

    response.writeHead(status, { "Content-Type": "application/json" });
    response.end(JSON.stringify(body));
  });

  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(port, "127.0.0.1", resolve);
  });

  return {
    url: `http://127.0.0.1:${port}`,
    calls,
    setRoutes(nextRoutes) {
      routes = new Map();
      for (const [model, list] of Object.entries(nextRoutes)) {
        routes.set(model, Array.isArray(list) ? [...list] : []);
      }
      calls.length = 0;
    },
    reset() {
      routes = new Map();
      calls.length = 0;
    },
    close() {
      return new Promise((resolve) => server.close(resolve));
    },
  };
}

export { OK_TEXT };
