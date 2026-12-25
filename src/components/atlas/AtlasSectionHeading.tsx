import type { ReactNode } from "react";

/**
 * سربرگ مشترک بخش‌های صفحه‌ی جزئیات نماد.
 * آیکون و عنوان همیشه در یک ردیف افقی و از نظر عمودی در مرکز قرار می‌گیرند.
 */
export default function AtlasSectionHeading({
  id,
  icon,
  children,
}: {
  id: string;
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <h2 id={id} className="nv-atlas-heading">
      <span className="nv-atlas-heading__icon" aria-hidden="true">
        {icon}
      </span>
      <span className="nv-atlas-heading__text">{children}</span>
    </h2>
  );
}
