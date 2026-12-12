#!/usr/bin/env node
/*
  تشخیص مستقیم اتصال Workers AI بدون چاپ هیچ راز یا محتوای کاربر.
  اجرا: node scripts/diagnose-ai.mjs
*/

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function readEnvFile(file) {
  if (!fs.existsSync(file)) return {};
  const out = {};
  for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
    if (!line || line.trimStart().startsWith("#") || !line.includes("=")) continue;
    const i = line.indexOf("=");
    out[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^["']|["']$/g, "");
  }
  return out;
}

const env = { ...readEnvFile(path.join(ROOT, ".env.local")), ...process.env };
const accountId = env.CLOUDFLARE_ACCOUNT_ID;
const token = env.CLOUDFLARE_API_TOKEN;

if (!accountId || !token) {
  console.error("missing CLOUDFLARE_ACCOUNT_ID or CLOUDFLARE_API_TOKEN");
  process.exit(2);
}

function brief(payload) {
  if (!payload || typeof payload !== "object") return { raw: String(payload).slice(0, 300) };
  const errors = Array.isArray(payload.errors)
    ? payload.errors.map((e) => ({ code: e?.code, message: e?.message }))
    : payload.errors;
  const resultKeys =
    payload.result && typeof payload.result === "object" ? Object.keys(payload.result) : typeof payload.result;

  return { success: payload.success, errors, resultKeys };
}

async function main() {
  const models = [
    "@cf/meta/llama-3.3-70b-instruct-fp8-fast",
    "@cf/meta/llama-4-scout-17b-16e-instruct",
    "@cf/zai-org/glm-4.7-flash",
  ];

  for (const model of models) {
    const started = Date.now();
    const response = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/run/${model}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          messages: [
            { role: "system", content: "پاسخ کوتاه فارسی بده." },
            { role: "user", content: "سلام، یک جمله کوتاه بگو." },
          ],
          max_tokens: 200,
          temperature: 0.5,
        }),
        signal: AbortSignal.timeout(45000),
      }
    );
    const payload = await response.json().catch(() => null);
    console.log(
      `${model}\n  HTTP ${response.status} in ${Date.now() - started}ms  ${JSON.stringify(brief(payload))}`
    );
  }

  /* اعتبار توکن و دسترسی به حساب. */
  for (const pathName of ["/user/tokens/verify", `/accounts/${accountId}`]) {
    try {
      const response = await fetch(`https://api.cloudflare.com/client/v4${pathName}`, {
        headers: { Authorization: `Bearer ${token}` },
        signal: AbortSignal.timeout(15000),
      });
      const payload = await response.json().catch(() => null);
      console.log(`GET ${pathName}\n  HTTP ${response.status}  ${JSON.stringify(brief(payload))}`);
    } catch (error) {
      console.log(`GET ${pathName}\n  ${error.message}`);
    }
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(2);
});
