import type { ReactNode } from "react";

import "./hub.css";

/**
 * چیدمان صفحه‌ی معرفی تعبیر خواب.
 * گروه مسیر (hub) فقط همین صفحه را پوشش می‌دهد و کتابخانه‌ی تعبیر خواب
 * استایل خودش را جدا نگه می‌دارد.
 */
export default function DreamHubLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
