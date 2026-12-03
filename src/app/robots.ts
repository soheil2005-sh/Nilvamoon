import type { MetadataRoute } from "next";
import { IS_LIVE, SITE_URL } from "@/lib/site";

/*
  robots.txt
  - تا وقتی سایت در حالت تست است (NEXT_PUBLIC_IS_LIVE !== "true") همه‌چیز بسته می‌ماند
    تا با تنظیم noindex در متادیتا هماهنگ باشد.
  - بعد از انتشار، خزش آزاد است و نقشهٔ سایت معرفی می‌شود.
*/
export default function robots(): MetadataRoute.Robots {
  if (!IS_LIVE) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
