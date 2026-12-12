import type { ReactNode } from "react";

import "./library.css";

/**
 * چیدمان بخش کتابخانه.
 * فایل استایل فقط در همین مسیر بارگذاری می‌شود تا صفحات دیگر
 * حتی یک قاعده‌ی CSS اضافه دریافت نکنند.
 */
export default function DreamLibraryLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}
