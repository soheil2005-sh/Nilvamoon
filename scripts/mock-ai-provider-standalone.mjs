/*
  اجرای مستقل ارائه‌دهنده‌ی جعلی برای آزمون‌های HTTP دیگر.
  اجرا: node scripts/mock-ai-provider-standalone.mjs [port]
*/

import { startMockProvider, OK_TEXT } from "./mock-ai-provider.mjs";

const port = Number(process.argv[2] ?? 4199);
const ok = {
  status: 200,
  body: {
    result: { response: OK_TEXT, finish_reason: "stop" },
    success: true,
    errors: [],
  },
};

const mock = await startMockProvider(port);

mock.setRoutes({
  "@cf/meta/llama-3.3-70b-instruct-fp8-fast": [ok],
  "@cf/meta/llama-4-scout-17b-16e-instruct": [ok],
});

console.log(`mock provider ready on ${mock.url}`);
