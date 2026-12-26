/*
  سهمیه‌ی پیام روزانه‌ی همراه هوشمند نیلوا‌مون — فقط سمت سرور.

  قاعده: هر هویت (کاربر ناشناس دارای کوکی امضاشده، یا شناسه‌ی حساب)
  در هر ۲۴ ساعت غلتان حداکثر دو پاسخ موفق می‌تواند داشته باشد. سقف
  از DREAM_DAILY_LIMIT در src/lib/dream-ai.ts خوانده می‌شود.

  ذخیره‌سازی معتبر:
    ۱. Cloudflare D1 از طریق REST API  (متغیر CLOUDFLARE_D1_DATABASE_ID)
    ۲. فایل SQLite با node:sqlite       (فقط توسعه‌ی محلی و آزمون؛ هرگز روی Vercel)

  در محیط تولید (NODE_ENV=production یا هر استقرار Vercel) اگر ذخیره‌سازی
  پایدار در دسترس نباشد، سهمیه «fail-closed» است: درخواست با ۵۰۳ رد
  می‌شود و هیچ مدلی صدا زده نمی‌شود. SQLite در تولید فقط با اجازه‌ی صریح
  QUOTA_SQLITE_ALLOW=1 و بیرون از Vercel قابل استفاده است.

  رزرو پیام با یک INSERT شرطی انجام می‌شود؛ همان دستور هم بررسی و هم
  ثبت را انجام می‌دهد، پس دو درخواست هم‌زمان نمی‌توانند از سقف بگذرند.
*/

import { createHmac, randomUUID, timingSafeEqual } from "node:crypto";

import { DREAM_DAILY_LIMIT } from "@/lib/dream-ai";

export const QUOTA_LIMIT = DREAM_DAILY_LIMIT;
export const QUOTA_WINDOW_MS = 24 * 60 * 60 * 1000;
export const QUOTA_IP_LIMIT = 20;
const QUOTA_COOKIE = "nv_uid";
const QUOTA_COOKIE_MAX_AGE = 400 * 24 * 60 * 60;
const STORE_TIMEOUT_MS = 5000;

export type QuotaSnapshot = {
  /** آیا سهمیه واقعاً و به‌صورت پایدار اعمال می‌شود؟ */
  enforced: boolean;
  limit: number;
  remaining: number;
  resetAt: string | null;
};

type StoreStatus = { used: number; resetAt: number | null };

type ReserveResult = { remaining: number; resetAt: number | null };

type QuotaStore = {
  name: string;
  reserve: (
    identity: string,
    messageId: string,
    now: number
  ) => Promise<ReserveResult | null>;
  release: (identity: string, messageId: string) => Promise<void>;
  status: (identity: string, now: number) => Promise<StoreStatus>;
  allowIp: (ipHash: string, now: number) => Promise<boolean>;
};

/* ---------------- امضای کوکی هویت ---------------- */

/* راز فقط برای توسعه‌ی محلی؛ در تولید هرگز استفاده نمی‌شود. */
const DEV_ONLY_SECRET = "nilvamoon-quota-local-development-only";
const MIN_PRODUCTION_SECRET_LENGTH = 32;

export type QuotaSecretStatus =
  | { ok: true; secret: string }
  | { ok: false; reason: "missing" | "weak" };

/**
 * وضعیت راز امضای کوکی سهمیه.
 * - در تولید (NODE_ENV=production یا استقرار میزبان‌شده): QUOTA_COOKIE_SECRET
 *   الزامی است و باید دست‌کم ۳۲ نویسه باشد.
 * - در توسعه‌ی محلی: اگر راز اختصاصی (دست‌کم ۱۶ نویسه) نباشد، یک راز
 *   ثابت و صرفاً محلی استفاده می‌شود تا کوکی‌ها بین درخواست‌ها معتبر بمانند.
 */
export function quotaSecretStatus(
  env: NodeJS.ProcessEnv = process.env
): QuotaSecretStatus {
  const dedicated = env.QUOTA_COOKIE_SECRET?.trim() ?? "";
  const production = isProductionRuntime(env);

  if (production) {
    if (!dedicated) return { ok: false, reason: "missing" };
    if (dedicated.length < MIN_PRODUCTION_SECRET_LENGTH) {
      return { ok: false, reason: "weak" };
    }
    return { ok: true, secret: dedicated };
  }

  if (dedicated.length >= 16) return { ok: true, secret: dedicated };
  return { ok: true, secret: DEV_ONLY_SECRET };
}

/**
 * اگر راز سهمیه در تولید درست تنظیم نشده باشد، پیام قابل‌نمایش (بدون هیچ
 * مقدار محرمانه‌ای) برمی‌گرداند؛ وگرنه null.
 */
export function quotaConfigError(
  env: NodeJS.ProcessEnv = process.env
): string | null {
  const status = quotaSecretStatus(env);

  if (status.ok) return null;

  return status.reason === "weak"
    ? `QUOTA_COOKIE_SECRET is too short. Production requires at least ${MIN_PRODUCTION_SECRET_LENGTH} characters.`
    : "QUOTA_COOKIE_SECRET is not set. Production requires it to sign quota cookies.";
}

function getSecret(): string {
  const status = quotaSecretStatus();

  if (!status.ok) {
    /* هیچ‌وقت راز را لاگ نمی‌کنیم؛ فقط علت پیکربندی را می‌گوییم. */
    throw new Error("quota cookie secret is not configured for production");
  }

  return status.secret;
}

function sign(payload: string): string {
  return createHmac("sha256", getSecret()).update(payload).digest("base64url");
}

function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);

  return left.length === right.length && timingSafeEqual(left, right);
}

export function newIdentity(): string {
  return randomUUID().replace(/-/g, "") + randomUUID().replace(/-/g, "");
}

export function identityCookie(identity: string): string {
  const exp = Date.now() + QUOTA_COOKIE_MAX_AGE * 1000;
  const payload = `${identity}.${exp}`;
  const value = `${payload}.${sign(payload)}`;
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";

  return `${QUOTA_COOKIE}=${value}; Path=/; Max-Age=${QUOTA_COOKIE_MAX_AGE}; HttpOnly; SameSite=Lax${secure}`;
}

/* هویت فقط از کوکی امضاشده خوانده می‌شود؛ شناسه‌ی ارسالی کلاینت پذیرفته نمی‌شود. */
function readIdentity(request: Request): string | null {
  const header = request.headers.get("cookie");
  if (!header) return null;

  const raw = header
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${QUOTA_COOKIE}=`))
    ?.slice(QUOTA_COOKIE.length + 1);

  if (!raw) return null;

  const parts = raw.split(".");
  if (parts.length !== 3) return null;

  const [identity, expText, signature] = parts;
  const exp = Number(expText);

  if (!/^[a-f0-9]{32,}$/.test(identity)) return null;
  if (!Number.isFinite(exp) || exp < Date.now()) return null;
  if (!safeEqual(signature, sign(`${identity}.${expText}`))) return null;

  return identity;
}

function clientIp(request: Request): string {
  return (
    request.headers.get("cf-connecting-ip")?.trim() ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip")?.trim() ||
    "unknown"
  );
}

function hashIp(ip: string): string {
  return createHmac("sha256", getSecret()).update(`ip:${ip}`).digest("hex");
}

/* ---------------- ذخیره‌سازی D1 ---------------- */

const SCHEMA_STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS quota_usage (
     identity TEXT NOT NULL,
     message_id TEXT NOT NULL,
     created_at INTEGER NOT NULL,
     expires_at INTEGER NOT NULL,
     PRIMARY KEY (identity, message_id)
   )`,
  `CREATE INDEX IF NOT EXISTS quota_usage_identity_expiry
     ON quota_usage (identity, expires_at)`,
  `CREATE TABLE IF NOT EXISTS quota_ip (
     ip_hash TEXT PRIMARY KEY,
     window_start INTEGER NOT NULL,
     count INTEGER NOT NULL
   )`,
];

type D1Row = Record<string, unknown>;

async function d1Query(
  databaseId: string,
  sql: string,
  params: unknown[]
): Promise<{ rows: D1Row[]; changes: number }> {
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
  const token =
    process.env.CLOUDFLARE_D1_API_TOKEN ?? process.env.CLOUDFLARE_API_TOKEN;

  if (!accountId || !token) throw new Error("D1 credentials missing");

  const response = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${accountId}/d1/database/${databaseId}/query`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ sql, params }),
      signal: AbortSignal.timeout(STORE_TIMEOUT_MS),
    }
  );

  const payload: unknown = await response
    .json()
    .catch(() => null as unknown);

  if (!response.ok) {
    throw new Error(`D1 HTTP ${response.status}`);
  }

  const result = (payload as { result?: unknown })?.result;
  const first = Array.isArray(result) ? result[0] : null;
  const rows = (first as { results?: D1Row[] })?.results ?? [];
  const changes = Number((first as { meta?: { changes?: number } })?.meta?.changes ?? 0);

  return { rows, changes };
}

function createD1Store(databaseId: string): QuotaStore {
  let schemaReady: Promise<void> | null = null;

  function ensureSchema() {
    if (!schemaReady) {
      schemaReady = (async () => {
        for (const statement of SCHEMA_STATEMENTS) {
          await d1Query(databaseId, statement, []);
        }
      })().catch((error) => {
        schemaReady = null;
        throw error;
      });
    }

    return schemaReady;
  }

  async function readStatus(identity: string, now: number) {
    const { rows } = await d1Query(
      databaseId,
      `SELECT COUNT(*) AS c, MIN(expires_at) AS r
         FROM quota_usage
        WHERE identity = ? AND expires_at > ?`,
      [identity, now]
    );

    const used = Number(rows[0]?.c ?? 0);
    const resetAt = rows[0]?.r == null ? null : Number(rows[0].r);

    return { used, resetAt };
  }

  return {
    name: "d1",
    async reserve(identity, messageId, now) {
      await ensureSchema();

      const { changes } = await d1Query(
        databaseId,
        `INSERT INTO quota_usage (identity, message_id, created_at, expires_at)
         SELECT ?, ?, ?, ?
          WHERE (SELECT COUNT(*) FROM quota_usage
                  WHERE identity = ? AND expires_at > ?) < ?`,
        [
          identity,
          messageId,
          now,
          now + QUOTA_WINDOW_MS,
          identity,
          now,
          QUOTA_LIMIT,
        ]
      );

      if (changes < 1) return null;

      const status = await readStatus(identity, now);

      return {
        remaining: Math.max(0, QUOTA_LIMIT - status.used),
        resetAt: status.resetAt,
      };
    },
    async release(identity, messageId) {
      await d1Query(
        databaseId,
        `DELETE FROM quota_usage WHERE identity = ? AND message_id = ?`,
        [identity, messageId]
      );
    },
    async status(identity, now) {
      await ensureSchema();
      return readStatus(identity, now);
    },
    async allowIp(ipHash, now) {
      await ensureSchema();

      const windowStart = Math.floor(now / QUOTA_WINDOW_MS) * QUOTA_WINDOW_MS;

      const { changes } = await d1Query(
        databaseId,
        `INSERT INTO quota_ip (ip_hash, window_start, count) VALUES (?, ?, 1)
         ON CONFLICT(ip_hash) DO UPDATE SET
           count = CASE WHEN quota_ip.window_start = ? THEN quota_ip.count + 1 ELSE 1 END,
           window_start = ?
         WHERE quota_ip.window_start <> ? OR quota_ip.count < ?`,
        [ipHash, windowStart, windowStart, windowStart, windowStart, QUOTA_IP_LIMIT]
      );

      return changes > 0;
    },
  };
}

/* ---------------- ذخیره‌سازی SQLite (محلی / سرور تک‌نمونه) ---------------- */

type SqliteDb = {
  exec: (sql: string) => void;
  prepare: (sql: string) => {
    run: (...params: unknown[]) => { changes: number | bigint };
    get: (...params: unknown[]) => Record<string, unknown> | undefined;
  };
};

function createSqliteStore(path: string): QuotaStore {
  let database: SqliteDb | null = null;
  let loading: Promise<SqliteDb> | null = null;

  async function db(): Promise<SqliteDb> {
    if (database) return database;
    if (loading) return loading;

    loading = (async () => {
      /*
        node:sqlite در تایپ‌های Node 20 نیست و باندلر هم آن را نمی‌شناسد؛
        از getBuiltinModule خود Node استفاده می‌کنیم (Node 22.3+).
      */
      const getBuiltin = (
        process as unknown as {
          getBuiltinModule?: (id: string) => unknown;
        }
      ).getBuiltinModule;

      const sqlite = getBuiltin?.("node:sqlite") as
        | { DatabaseSync: new (file: string) => SqliteDb }
        | undefined;

      if (!sqlite) throw new Error("node:sqlite unavailable");
      const instance = new sqlite.DatabaseSync(path);

      instance.exec("PRAGMA journal_mode = WAL;");
      for (const statement of SCHEMA_STATEMENTS) instance.exec(statement);

      database = instance;
      return instance;
    })();

    return loading;
  }

  async function readStatus(identity: string, now: number) {
    const instance = await db();
    const row = instance
      .prepare(
        `SELECT COUNT(*) AS c, MIN(expires_at) AS r
           FROM quota_usage WHERE identity = ? AND expires_at > ?`
      )
      .get(identity, now);

    return {
      used: Number(row?.c ?? 0),
      resetAt: row?.r == null ? null : Number(row.r),
    };
  }

  return {
    name: "sqlite",
    async reserve(identity, messageId, now) {
      const instance = await db();
      const insert = instance.prepare(
        `INSERT INTO quota_usage (identity, message_id, created_at, expires_at)
         SELECT ?, ?, ?, ?
          WHERE (SELECT COUNT(*) FROM quota_usage
                  WHERE identity = ? AND expires_at > ?) < ?`
      );

      instance.exec("BEGIN IMMEDIATE");

      try {
        const { changes } = insert.run(
          identity,
          messageId,
          now,
          now + QUOTA_WINDOW_MS,
          identity,
          now,
          QUOTA_LIMIT
        );

        if (Number(changes) < 1) {
          instance.exec("ROLLBACK");
          return null;
        }

        instance.exec("COMMIT");
      } catch (error) {
        instance.exec("ROLLBACK");
        throw error;
      }

      const status = await readStatus(identity, now);

      return {
        remaining: Math.max(0, QUOTA_LIMIT - status.used),
        resetAt: status.resetAt,
      };
    },
    async release(identity, messageId) {
      const instance = await db();
      instance
        .prepare(`DELETE FROM quota_usage WHERE identity = ? AND message_id = ?`)
        .run(identity, messageId);
    },
    async status(identity, now) {
      return readStatus(identity, now);
    },
    async allowIp(ipHash, now) {
      const instance = await db();
      const windowStart = Math.floor(now / QUOTA_WINDOW_MS) * QUOTA_WINDOW_MS;

      const { changes } = instance
        .prepare(
          `INSERT INTO quota_ip (ip_hash, window_start, count) VALUES (?, ?, 1)
           ON CONFLICT(ip_hash) DO UPDATE SET
             count = CASE WHEN quota_ip.window_start = ? THEN quota_ip.count + 1 ELSE 1 END,
             window_start = ?
           WHERE quota_ip.window_start <> ? OR quota_ip.count < ?`
        )
        .run(ipHash, windowStart, windowStart, windowStart, windowStart, QUOTA_IP_LIMIT);

      return Number(changes) > 0;
    },
  };
}

/* ---------------- انتخاب ذخیره‌سازی ---------------- */

export type QuotaStorageKind = "d1" | "sqlite" | "none";

/** هر استقرار Vercel، حتی preview، محیط میزبان‌شده حساب می‌شود. */
function isHostedRuntime(env: NodeJS.ProcessEnv): boolean {
  return env.VERCEL === "1" || Boolean(env.VERCEL_ENV);
}

/** تولید یعنی build تولیدی یا هر استقرار Vercel. */
export function isProductionRuntime(
  env: NodeJS.ProcessEnv = process.env
): boolean {
  return env.NODE_ENV === "production" || isHostedRuntime(env);
}

/*
  SQLite فقط بیرون از Vercel و فقط در توسعه یا با اجازه‌ی صریح آزمون
  مجاز است؛ پس تولید هیچ‌وقت بی‌صدا به SQLite برنمی‌گردد.
*/
function sqliteAllowed(env: NodeJS.ProcessEnv): boolean {
  if (!env.QUOTA_SQLITE_PATH?.trim()) return false;
  if (isHostedRuntime(env)) return false;
  return env.NODE_ENV !== "production" || env.QUOTA_SQLITE_ALLOW === "1";
}

/** تنها منبع حقیقت برای انتخاب ذخیره‌سازی سهمیه. */
export function quotaStorageKind(
  env: NodeJS.ProcessEnv = process.env
): QuotaStorageKind {
  if (env.CLOUDFLARE_D1_DATABASE_ID?.trim() && env.CLOUDFLARE_ACCOUNT_ID) {
    return "d1";
  }

  if (sqliteAllowed(env)) return "sqlite";
  return "none";
}

let cachedStore: { key: string; store: QuotaStore } | null = null;
let warned = false;

function getStore(): QuotaStore | null {
  const databaseId = process.env.CLOUDFLARE_D1_DATABASE_ID?.trim();
  const sqlitePath = process.env.QUOTA_SQLITE_PATH?.trim();
  const kind = quotaStorageKind();

  let store: QuotaStore | null = null;

  if (kind === "d1" && databaseId) {
    store = createD1Store(databaseId);
  } else if (kind === "sqlite" && sqlitePath) {
    store = createSqliteStore(sqlitePath);
  }

  if (!store) {
    if (!warned) {
      warned = true;
      console.warn(
        isProductionRuntime()
          ? "Quota storage is not available in production: requests will be rejected with 503 (fail-closed). Set CLOUDFLARE_D1_DATABASE_ID and CLOUDFLARE_ACCOUNT_ID."
          : "Quota store is not configured: set CLOUDFLARE_D1_DATABASE_ID (recommended) or QUOTA_SQLITE_PATH for local development. Daily message quota is NOT enforced in this mode."
      );
    }
    return null;
  }

  const key = `${store.name}:${databaseId ?? sqlitePath}`;

  if (cachedStore?.key !== key) cachedStore = { key, store };

  return cachedStore.store;
}

export type QuotaContext = {
  enforced: boolean;
  storage: QuotaStorageKind;
  identity: string;
  setCookie: string | null;
  ipHash: string | null;
};

/** هویت سرورساخته را برمی‌گرداند و در صورت نیاز کوکی تازه می‌سازد. */
export function createQuotaContext(request: Request): QuotaContext {
  const kind = quotaStorageKind();

  /*
    بدون راز معتبر هیچ کوکی‌ای امضا نمی‌شود تا هویت قابل جعل نباشد؛
    reserveQuota در تولید با همین وضعیت fail-closed پاسخ می‌دهد.
  */
  if (!quotaSecretStatus().ok) {
    return {
      enforced: false,
      storage: kind,
      identity: newIdentity(),
      setCookie: null,
      ipHash: null,
    };
  }

  const existing = readIdentity(request);
  const identity = existing ?? newIdentity();

  return {
    enforced: kind !== "none",
    storage: kind,
    identity,
    setCookie: existing ? null : identityCookie(identity),
    ipHash: kind !== "none" ? hashIp(clientIp(request)) : null,
  };
}

function snapshot(remaining: number, resetAt: number | null): QuotaSnapshot {
  return {
    enforced: true,
    limit: QUOTA_LIMIT,
    remaining: Math.max(0, Math.min(QUOTA_LIMIT, remaining)),
    resetAt: resetAt ? new Date(resetAt).toISOString() : null,
  };
}

export type ReserveQuotaResult =
  | { ok: true; quota: QuotaSnapshot; messageId: string }
  | {
      ok: false;
      reason: "limit" | "abuse" | "unavailable";
      quota: QuotaSnapshot;
    };

/** یک پیام کاربر را پیش از فراخوانی مدل رزرو می‌کند. */
export async function reserveQuota(
  context: QuotaContext
): Promise<ReserveQuotaResult> {
  const now = Date.now();
  const production = isProductionRuntime();

  /*
    در تولید اگر راز امضای کوکی معتبر نباشد، هیچ مدلی صدا زده نمی‌شود تا
    کاربر نتواند با جعل هویت، سهمیه را دور بزند.
  */
  if (production && !quotaSecretStatus().ok) {
    return {
      ok: false,
      reason: "unavailable",
      quota: {
        enforced: false,
        limit: QUOTA_LIMIT,
        remaining: QUOTA_LIMIT,
        resetAt: null,
      },
    };
  }

  const store = getStore();

  function notEnforced(label: string): ReserveQuotaResult {
    /*
      در تولید هرگز بی‌صدا ادامه نمی‌دهیم: بدون ذخیره‌سازی پایدار،
      هیچ مدلی صدا زده نمی‌شود.
    */
    if (production) {
      return {
        ok: false,
        reason: "unavailable",
        quota: {
          enforced: false,
          limit: QUOTA_LIMIT,
          remaining: QUOTA_LIMIT,
          resetAt: null,
        },
      };
    }

    console.warn(`Quota not enforced (${label}); development only.`);

    return {
      ok: true,
      messageId: randomUUID(),
      quota: { enforced: false, limit: QUOTA_LIMIT, remaining: QUOTA_LIMIT, resetAt: null },
    };
  }

  if (!store) {
    return notEnforced("no store configured");
  }

  try {
    if (context.ipHash && !(await store.allowIp(context.ipHash, now))) {
      const status = await store.status(context.identity, now);

      return {
        ok: false,
        reason: "abuse",
        quota: snapshot(QUOTA_LIMIT - status.used, status.resetAt),
      };
    }

    const messageId = randomUUID();
    const result = await store.reserve(context.identity, messageId, now);

    if (!result) {
      const status = await store.status(context.identity, now);

      return {
        ok: false,
        reason: "limit",
        quota: snapshot(0, status.resetAt),
      };
    }

    return { ok: true, messageId, quota: snapshot(result.remaining, result.resetAt) };
  } catch (error) {
    console.error(
      "Quota reserve failed:",
      error instanceof Error ? error.message : "unknown"
    );

    return notEnforced("store error");
  }
}

/** اگر فراخوانی مدل شکست بخورد، پیام مصرف‌شده آزاد می‌شود. */
export async function releaseQuota(
  context: QuotaContext,
  messageId: string
): Promise<void> {
  const store = getStore();
  if (!store) return;

  try {
    await store.release(context.identity, messageId);
  } catch (error) {
    console.error(
      "Quota release failed:",
      error instanceof Error ? error.message : "unknown"
    );
  }
}

/** وضعیت فعلی سهمیه برای نمایش در رابط کاربری. */
export async function readQuota(context: QuotaContext): Promise<QuotaSnapshot> {
  const store = getStore();

  if (!store) {
    return { enforced: false, limit: QUOTA_LIMIT, remaining: QUOTA_LIMIT, resetAt: null };
  }

  try {
    const status = await store.status(context.identity, Date.now());

    return snapshot(QUOTA_LIMIT - status.used, status.resetAt);
  } catch (error) {
    console.error(
      "Quota status failed:",
      error instanceof Error ? error.message : "unknown"
    );

    return { enforced: false, limit: QUOTA_LIMIT, remaining: QUOTA_LIMIT, resetAt: null };
  }
}

/** اتصال هویت حساب کاربری (وقتی احراز هویت اضافه شود) به سهمیه. */
export function accountIdentity(userId: string): string {
  return `acct-${createHmac("sha256", getSecret()).update(userId).digest("hex")}`;
}
