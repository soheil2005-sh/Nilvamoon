import type { MetadataRoute } from "next";
import { IS_LIVE, SITE_URL } from "@/lib/site";

/*
  نقشهٔ سایت — فعلاً فقط صفحهٔ اصلی وجود دارد.
  اگر صفحهٔ جدیدی اضافه شد، همان‌جا یک ورودی تازه بنویسید.
  در حالت تست (IS_LIVE=false) فهرست خالی برمی‌گردد تا با noindex هم‌خوان باشد.
*/
export default function sitemap(): MetadataRoute.Sitemap {
  if (!IS_LIVE) return [];

  return [
    {
      url: `${SITE_URL}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
