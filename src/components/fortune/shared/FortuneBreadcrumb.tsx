
import Link from "next/link";

type BreadcrumbItem = {
  label: string;
  href?: string;
};

type FortuneBreadcrumbProps = {
  items: BreadcrumbItem[];
};

export default function FortuneBreadcrumb({
  items,
}: FortuneBreadcrumbProps) {
  return (
    <nav
      aria-label="مسیر صفحه"
      className="mb-8 flex flex-wrap items-center gap-2 text-sm"
      style={{ color: "var(--muted)" }}
    >
      <Link
        href="/"
        className="transition-colors hover:text-[var(--plum)]"
      >
        خانه
      </Link>

      {items.map((item, index) => (
        <span key={`${item.label}-${index}`} className="contents">
          <span aria-hidden="true">/</span>

          {item.href ? (
            <Link
              href={item.href}
              className="transition-colors hover:text-[var(--plum)]"
            >
              {item.label}
            </Link>
          ) : (
            <span
              aria-current="page"
              className="font-medium"
              style={{ color: "var(--foreground)" }}
            >
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}
