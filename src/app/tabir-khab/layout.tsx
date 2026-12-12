import type { ReactNode } from "react";

import "./dream-surface.css";

/**
 * چیدمان مشترک سه مسیر تعبیر خواب.
 * فقط پس‌زمینه‌ی پیوسته‌ی این بخش را بارگذاری می‌کند؛ هر صفحه استایل
 * اختصاصی خودش را در چیدمان مسیر خودش نگه می‌دارد.
 */
export default function DreamSectionLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}
