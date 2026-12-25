import type { ReactNode } from "react";

import "./cooking.css";

/** استایل‌های بخش آشپزی فقط برای مسیرهای /cooking بارگذاری می‌شوند. */
export default function CookingLayout({ children }: { children: ReactNode }) {
  return children;
}
