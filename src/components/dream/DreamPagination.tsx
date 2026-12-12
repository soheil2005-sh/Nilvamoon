import Link from "next/link";

import { dreamPageHref } from "@/data/dream-library";
import { faNumber } from "@/lib/calendar";

type DreamPaginationProps = {
  page: number;
  totalPages: number;
  total: number;
  from: number;
  to: number;
  /** مسیر پایه‌ی آرشیو؛ صفحه‌ی اول بدون /page است. */
  basePath: string;
  label?: string;
};

/** شماره‌های قابل نمایش؛ همیشه صفحه‌ی اول، آخر و صفحه‌ی جاری را نشان می‌دهد. */
function pageItems(page: number, totalPages: number): (number | "gap")[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const wanted = new Set<number>([1, totalPages, page - 1, page, page + 1]);
  if (page <= 3) [2, 3, 4].forEach((item) => wanted.add(item));
  if (page >= totalPages - 2) {
    [totalPages - 3, totalPages - 2, totalPages - 1].forEach((item) =>
      wanted.add(item)
    );
  }

  const pages = [...wanted]
    .filter((item) => item >= 1 && item <= totalPages)
    .sort((a, b) => a - b);

  const output: (number | "gap")[] = [];
  pages.forEach((item, index) => {
    if (index > 0 && item - pages[index - 1] > 1) output.push("gap");
    output.push(item);
  });

  return output;
}

export default function DreamPagination({
  page,
  totalPages,
  total,
  from,
  to,
  basePath,
  label = "صفحه‌بندی نمادها",
}: DreamPaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <nav className="nv-dl-pages" aria-label={label}>
      <p className="nv-dl-pages__summary">
        نمایش <b>{faNumber(from)}</b> تا <b>{faNumber(to)}</b> از{" "}
        <b>{faNumber(total)}</b> نماد
      </p>

      <div className="nv-dl-pages__nav">
        {page > 1 ? (
          <Link
            href={dreamPageHref(basePath, page - 1)}
            className="nv-dl-pages__link"
            rel="prev"
          >
            <span aria-hidden="true">→</span>
            قبلی
          </Link>
        ) : (
          <span className="nv-dl-pages__link is-disabled" aria-disabled="true">
            <span aria-hidden="true">→</span>
            قبلی
          </span>
        )}

        <ul className="nv-dl-pages__nums">
          {pageItems(page, totalPages).map((item, index) =>
            item === "gap" ? (
              <li
                key={`gap-${index}`}
                className="nv-dl-pages__gap"
                aria-hidden="true"
              >
                …
              </li>
            ) : (
              <li key={item}>
                {item === page ? (
                  <span
                    className="nv-dl-pages__link is-current"
                    aria-current="page"
                    aria-label={`صفحه‌ی ${faNumber(item)}`}
                  >
                    {faNumber(item)}
                  </span>
                ) : (
                  <Link
                    href={dreamPageHref(basePath, item)}
                    className="nv-dl-pages__link"
                    aria-label={`صفحه‌ی ${faNumber(item)}`}
                  >
                    {faNumber(item)}
                  </Link>
                )}
              </li>
            )
          )}
        </ul>

        {page < totalPages ? (
          <Link
            href={dreamPageHref(basePath, page + 1)}
            className="nv-dl-pages__link"
            rel="next"
          >
            بعدی
            <span aria-hidden="true">←</span>
          </Link>
        ) : (
          <span className="nv-dl-pages__link is-disabled" aria-disabled="true">
            بعدی
            <span aria-hidden="true">←</span>
          </span>
        )}
      </div>
    </nav>
  );
}
