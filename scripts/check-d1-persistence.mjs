/*
  آزمون پایداری سهمیه در D1 با ارائه‌دهنده‌ی جعلی.

  اجرا:
    node scripts/check-d1-persistence.mjs before  http://127.0.0.1:3108
    # سرور را ری‌استارت کن
    node scripts/check-d1-persistence.mjs after   http://127.0.0.1:3108
    node scripts/check-d1-persistence.mjs cleanup

  فقط برای آزمون است؛ در پایان ردیف‌های همین آزمون از D1 پاک می‌شوند.
*/

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createHmac } from "node:crypto";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const COOKIE_FILE = path.join(os.tmpdir(), "nv-d1-test-cookie.txt");
const TEST_IP = "10.99.0.1";
const MODE = process.argv[2] ?? "before";
const BASE = process.argv[3] ?? "http://127.0.0.1:3108";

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

function uid(response) {
  const set = response.headers.getSetCookie?.() ?? [];
  const found = set.find((item) => item.startsWith("nv_uid="));
  return found ? found.split(";")[0] : null;
}

async function quota(cookie) {
  const response = await fetch(`${BASE}/api/tabir-khab/quota`, {
    headers: cookie ? { Cookie: cookie } : {},
  });
  const data = await response.json();
  return { quota: data.quota, cookie: uid(response) };
}

async function send(cookie, text) {
  const response = await fetch(`${BASE}/api/tabir-khab`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-forwarded-for": TEST_IP,
      Cookie: cookie,
    },
    body: JSON.stringify({ messages: [{ role: "user", content: text }] }),
  });
  const data = await response.json().catch(() => ({}));
  return { status: response.status, code: data.code, quota: data.quota, model: data.model };
}

async function d1(sql, params) {
  const response = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${env.CLOUDFLARE_ACCOUNT_ID}/d1/database/${env.CLOUDFLARE_D1_DATABASE_ID}/query`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${env.CLOUDFLARE_D1_API_TOKEN ?? env.CLOUDFLARE_API_TOKEN}`,
      },
      body: JSON.stringify({ sql, params }),
    }
  );
  const payload = await response.json().catch(() => null);
  return { status: response.status, payload };
}

async function main() {
  if (MODE === "before") {
    const first = await quota(null);
    if (!first.cookie) throw new Error("no cookie");
    console.log(`before: remaining=${first.quota?.remaining} enforced=${first.quota?.enforced}`);

    const result = await send(first.cookie, "سلام، یک جمله کوتاه بگو.");
    console.log(
      `before: POST status=${result.status} model=${result.model ?? "-"} remaining=${result.quota?.remaining}`
    );

    fs.writeFileSync(COOKIE_FILE, first.cookie);
    return;
  }

  if (MODE === "after") {
    const cookie = fs.readFileSync(COOKIE_FILE, "utf8").trim();
    const restored = await quota(cookie);
    console.log(
      `after restart: remaining=${restored.quota?.remaining} enforced=${restored.quota?.enforced}`
    );

    let last = null;
    for (let i = 0; i < 4; i += 1) {
      last = await send(cookie, `پیام ${i + 2}: یک جمله کوتاه بگو.`);
      if (last.status !== 200) throw new Error(`message ${i + 2} failed ${last.status} ${last.code}`);
    }
    console.log(`after 5 successes: remaining=${last.quota?.remaining}`);

    const sixth = await send(cookie, "پیام ششم.");
    console.log(
      `sixth: status=${sixth.status} code=${sixth.code} remaining=${sixth.quota?.remaining}`
    );
    return;
  }

  if (MODE === "cleanup") {
    const cookie = fs.existsSync(COOKIE_FILE)
      ? fs.readFileSync(COOKIE_FILE, "utf8").trim()
      : "";
    const identity = cookie.split(".")[0];
    const ipHash = createHmac("sha256", env.QUOTA_COOKIE_SECRET)
      .update(`ip:${TEST_IP}`)
      .digest("hex");

    if (identity) {
      const usage = await d1("DELETE FROM quota_usage WHERE identity = ?", [identity]);
      console.log(`cleanup usage: HTTP ${usage.status}`);
    }
    const ip = await d1("DELETE FROM quota_ip WHERE ip_hash = ?", [ipHash]);
    console.log(`cleanup ip: HTTP ${ip.status}`);

    const left = await d1(
      "SELECT COUNT(*) AS c FROM quota_usage WHERE identity = ?",
      [identity]
    );
    console.log(`cleanup remaining rows: ${JSON.stringify(left.payload?.result?.[0]?.results)}`);
    return;
  }

  throw new Error(`unknown mode ${MODE}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(2);
});
