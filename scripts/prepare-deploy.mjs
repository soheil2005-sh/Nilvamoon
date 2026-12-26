/*
  آماده‌سازی بسته‌ی اجرا برای هاست Node.js (Passenger / cPanel) — NilvaMoon

  کارها:
    ۱. ساخت برنامه با «npm run build» (مگر با --skip-build رد شود)
    ۲. کپی public داخل .next/standalone
    ۳. کپی .next/static داخل .next/standalone/.next/static
    ۴. بررسی وجود فایل‌های شروع: server.js و .next/standalone/server.js
    ۵. گزارش حجم پوشه‌ی .next/standalone

  این اسکریپت هیچ فایلی را حذف نمی‌کند، فایل‌های منبع را تغییر نمی‌دهد و
  چیزی را آپلود نمی‌کند.

  اجرا: npm run prepare:deploy
         یا: node scripts/prepare-deploy.mjs --skip-build
*/

import { spawnSync } from "node:child_process";
import { cpSync, existsSync, readdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const skipBuild = process.argv.includes("--skip-build");

function fail(message) {
  console.error(`\n[prepare-deploy] ERROR: ${message}`);
  process.exit(1);
}

function dirSize(target) {
  let total = 0;

  for (const entry of readdirSync(target, { withFileTypes: true })) {
    const full = join(target, entry.name);

    if (entry.isDirectory()) total += dirSize(full);
    else if (entry.isFile()) total += statSync(full).size;
  }

  return total;
}

function formatSize(bytes) {
  return `${(bytes / 1024 / 1024).toFixed(2)} MiB (${bytes.toLocaleString("en-US")} bytes)`;
}

if (process.env.NEXT_DIST_DIR?.trim()) {
  fail(
    "NEXT_DIST_DIR is set. Unset it before preparing deployment, so the output is the standard .next folder."
  );
}

if (process.platform === "win32") {
  console.warn(
    "[prepare-deploy] WARNING: you are on Windows. Native modules (for example sharp) " +
      "built here may not run on Linux. Build again on the Linux host before upload."
  );
}

if (!skipBuild) {
  console.log("[prepare-deploy] Running npm run build ...");
  const npm = process.platform === "win32" ? "npm.cmd" : "npm";
  const result = spawnSync(npm, ["run", "build"], {
    cwd: root,
    stdio: "inherit",
    shell: process.platform === "win32",
    env: process.env,
  });

  if (result.error) fail(`build could not start: ${result.error.message}`);
  if (result.status !== 0) fail(`build failed with exit code ${result.status}`);
}

const nextDir = join(root, ".next");
const standaloneDir = join(nextDir, "standalone");
const standaloneServer = join(standaloneDir, "server.js");
const rootServer = join(root, "server.js");

if (!existsSync(standaloneDir)) {
  fail(
    ".next/standalone is missing. Run the build on the Linux host with output: \"standalone\" enabled."
  );
}

if (!existsSync(standaloneServer)) {
  fail(".next/standalone/server.js is missing. The build output is incomplete.");
}

if (!existsSync(rootServer)) {
  fail("server.js (Passenger startup wrapper) is missing from the project root.");
}

const publicSource = join(root, "public");
if (!existsSync(publicSource)) fail("public folder is missing.");

console.log("[prepare-deploy] Copying public into .next/standalone/public ...");
cpSync(publicSource, join(standaloneDir, "public"), {
  recursive: true,
  force: true,
});

const staticSource = join(nextDir, "static");
if (!existsSync(staticSource)) {
  fail(
    ".next/static is missing. Run the full build before preparing deployment."
  );
}

console.log("[prepare-deploy] Copying .next/static into .next/standalone/.next/static ...");
cpSync(staticSource, join(standaloneDir, ".next", "static"), {
  recursive: true,
  force: true,
});

const checks = [
  ["Startup wrapper (Passenger)", rootServer],
  ["Standalone server", standaloneServer],
  ["Standalone public", join(standaloneDir, "public")],
  ["Standalone .next/static", join(standaloneDir, ".next", "static")],
];

let ok = true;

for (const [label, target] of checks) {
  const exists = existsSync(target);
  console.log(`[prepare-deploy] ${exists ? "OK" : "MISSING"}: ${label} -> ${target}`);
  if (!exists) ok = false;
}

if (!ok) fail("One or more expected deployment files are missing.");

const size = dirSize(standaloneDir);

console.log("\n[prepare-deploy] Deployment package is ready.");
console.log(`[prepare-deploy] Folder: .next/standalone`);
console.log(`[prepare-deploy] Size:   ${formatSize(size)}`);
console.log("[prepare-deploy] Nothing was uploaded.");
