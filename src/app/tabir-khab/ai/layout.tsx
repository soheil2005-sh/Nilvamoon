import type { ReactNode } from "react";

import "./ai.css";

/**
 * چیدمان صفحه‌ی گفت‌وگوی هوش مصنوعی.
 * استایل فقط در همین مسیر بارگذاری می‌شود و به صفحه‌های دیگر نمی‌رسد.
 */
export default function DreamAiLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
