import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  /*
    پوشه‌ی ساخت پیش‌فرض .next است. آزمون خودکار می‌تواند با NEXT_DIST_DIR
    پوشه‌ی جدا بگیرد تا با dev server در حال اجرا تداخل نکند.
  */
  distDir: process.env.NEXT_DIST_DIR?.trim() || ".next",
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
