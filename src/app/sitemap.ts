import type { MetadataRoute } from "next";
import { IS_LIVE, SITE_URL } from "@/lib/site";

const FORTUNE_PATHS = [
  "/fal",
  "/fal/hafez",
  "/fal/tarot",
  "/fal/coffee",
  "/fal/candle",
  "/fal/tea",
  "/fal/daily",
  "/fal/love",
  "/fal/birth-month",
  "/fal/istikhara",
  "/tabir-khab",
] as const;

const CONTENT_PATHS = [
  "/calendar",
  "/calendar/tabdil-tarikh",
  "/psychology",
  "/psychology/tests",
  "/cooking",
  "/tabir-khab/library",
  "/ai",
  "/magazine",
] as const;

/*
  نقشهٔ سایت.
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
    ...FORTUNE_PATHS.map((path) => ({
      url: `${SITE_URL}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "/fal" ? 0.8 : 0.7,
    })),
    ...CONTENT_PATHS.map((path) => ({
      url: `${SITE_URL}${path}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
