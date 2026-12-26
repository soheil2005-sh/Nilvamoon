import type { MetadataRoute } from "next";

import { IS_LIVE, SITE_URL } from "@/lib/site";

/*
  robots.txt
  - صفحه‌های عمومی در هر دو حالت برای خزنده‌ها باز هستند. وقتی ایندکس خاموش
    است، خزنده باید بتواند صفحه را بخواند تا دستور noindex در HTML را ببیند؛
    پس اینجا همه‌چیز را نمی‌بندیم. فقط مسیرهای API بسته می‌مانند.
  - وقتی سایت زنده است (NEXT_PUBLIC_IS_LIVE=true در ساخت تولیدی)، نشانی
    sitemap اعلام می‌شود. در حالت خاموش، sitemap اعلام نمی‌شود.
*/
export default function robots(): MetadataRoute.Robots {
  const rules = {
    userAgent: "*",
    allow: "/",
    disallow: "/api/",
  };

  if (!IS_LIVE) return { rules };

  return {
    rules,
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
