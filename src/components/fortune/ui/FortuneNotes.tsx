import type { ReactNode } from "react";

type FortuneNotesProps = {
  label?: string;
  children: ReactNode;
};

/**
 * پنل شیشه‌ای متن‌های توضیحی صفحه‌های فال.
 * همان زبان بصری کارت‌های اصلی را دارد و متن‌های بلند فارسی را
 * در عرض خوانا نگه می‌دارد.
 */
export default function FortuneNotes({ label = "توضیحات", children }: FortuneNotesProps) {
  return (
    <section className="fe-panel fe-notes" aria-label={label}>
      <div className="fe-body">
        <div className="fe-notes__inner">{children}</div>
      </div>
    </section>
  );
}
