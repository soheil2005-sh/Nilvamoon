import Link from "next/link";

import { dreamLetters, symbolsByLetter } from "@/data/dream-library";
import { faNumber } from "@/lib/calendar";

/**
 * مرور الفبایی کتابخانه‌ی تعبیر خواب.
 * هر حرف صفحه‌ی پایدار خودش را دارد تا لینک‌ها ثابت بمانند و
 * افزودن نماد تازه نیازی به تغییر این ناوبری نداشته باشد.
 */
export default function DreamAlphabet({
  activeLetter,
}: {
  activeLetter?: string;
}) {
  return (
    <nav
      id="dream-alphabet"
      className="nv-dl-alpha"
      aria-label="مرور کتابخانه با حروف الفبای فارسی"
    >
      <div className="nv-dl-alpha__head">
        <h2 className="nv-dl-alpha__title">مرور الفبایی نمادها</h2>
        <span className="nv-dl-alpha__hint">حرف اول نماد را انتخاب کن</span>
      </div>

      <ul className="nv-dl-alpha__grid">
        {dreamLetters.map((item) => {
          const count = symbolsByLetter(item.letter).length;
          const isActive = activeLetter === item.letter;

          return (
            <li key={item.slug}>
              <Link
                href={`/tabir-khab/library/letter/${item.slug}`}
                className={`nv-dl-alpha__link${isActive ? " is-active" : ""}${
                  count === 0 ? " is-empty" : ""
                }`}
                aria-current={isActive ? "page" : undefined}
                aria-label={`نمادهای خواب با حرف ${item.letter}${
                  count > 0 ? `، ${faNumber(count)} نماد` : ""
                }`}
              >
                <span className="nv-dl-alpha__letter">{item.letter}</span>
                <span className="nv-dl-alpha__count">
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
