import Link from "next/link";

import { dreamLetters, symbolsByLetter } from "@/data/dream-library";
import { faNumber } from "@/lib/calendar";

/**
 * مرور الفبایی کتابخانه‌ی تعبیر خواب.
 * هر حرف صفحه‌ی پایدار خودش را دارد تا لینک‌ها و SEO ثابت بمانند و
 * افزودن نماد تازه نیازی به تغییر این ناوبری نداشته باشد.
 */
export default function DreamAlphabet({
  activeLetter,
}: {
  activeLetter?: string;
}) {
  return (
    <nav className="nv-alphabet" aria-label="مرور کتابخانه با حروف الفبا">
      <div className="nv-alphabet__head">
        <h2 className="nv-alphabet__title">مرور الفبایی</h2>
        <Link href="/tabir-khab/library" className="nv-alphabet__all">
          همه‌ی نمادها
        </Link>
      </div>

      <ul className="nv-alphabet__grid">
        {dreamLetters.map((item) => {
          const count = symbolsByLetter(item.letter).length;

          return (
            <li key={item.slug}>
              <Link
                href={`/tabir-khab/library/letter/${item.slug}`}
                className={`nv-alphabet__link${
                  activeLetter === item.letter ? " is-active" : ""
                }`}
                aria-current={activeLetter === item.letter ? "page" : undefined}
              >
                <span className="nv-alphabet__letter">{item.letter}</span>
                <span className="nv-alphabet__count">
                  {count > 0 ? faNumber(count) : "—"}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
