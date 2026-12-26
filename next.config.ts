import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  /*
    پوشه‌ی ساخت پیش‌فرض .next است. آزمون خودکار می‌تواند با NEXT_DIST_DIR
    پوشه‌ی جدا بگیرد تا با dev server در حال اجرا تداخل نکند.
  */
  distDir: process.env.NEXT_DIST_DIR?.trim() || ".next",
  /*
    خروجی standalone فقط فایل‌های لازم برای اجرا را در .next/standalone جمع
    می‌کند؛ برای میزبان Passenger/ساده‌ی cPanel مناسب است. پس از build باید
    public و .next/static در کنار server.js کپی شوند (راهنما در گزارش).
  */
  output: "standalone",
  cacheComponents: true,
  partialPrefetching: true,
  allowedDevOrigins: ['*.app.github.dev'],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
