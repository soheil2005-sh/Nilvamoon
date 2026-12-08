
import Link from "next/link";

type FortuneCardProps = {
  number: string;
  category: string;
  title: string;
  description: string;
  href: string;
};

export default function FortuneCard({
  number,
  category,
  title,
  description,
  href,
}: FortuneCardProps) {
  return (
    <Link
      href={href}
      className="group relative flex min-h-64 flex-col overflow-hidden rounded-3xl border p-6 transition duration-300 hover:-translate-y-1 sm:p-7"
      style={{
        background: "var(--glass-bg)",
        borderColor: "var(--glass-border)",
        boxShadow: "var(--glass-shadow)",
        backdropFilter: "blur(22px) saturate(160%)",
        WebkitBackdropFilter: "blur(22px) saturate(160%)",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-14 h-36 w-36 rounded-full opacity-30 blur-3xl transition-opacity duration-300 group-hover:opacity-60"
        style={{ background: "var(--rose)" }}
      />

      <div className="relative flex items-center justify-between">
        <span
          className="text-xs font-medium tracking-widest"
          style={{ color: "var(--gold-text)" }}
        >
          {category}
        </span>

        <span
          className="flex h-10 w-10 items-center justify-center rounded-full border text-xs font-semibold"
          style={{
            borderColor: "var(--glass-border)",
            color: "var(--plum)",
            background: "var(--surface)",
          }}
        >
          {number}
        </span>
      </div>

      <div className="relative mt-8">
        <h2
          className="text-xl font-bold"
          style={{ color: "var(--foreground)" }}
        >
          {title}
        </h2>

        <p
          className="mt-3 text-sm leading-8"
          style={{ color: "var(--muted)" }}
        >
          {description}
        </p>
      </div>

      <div
        className="relative mt-auto flex items-center gap-2 pt-7 text-sm font-semibold"
        style={{ color: "var(--plum)" }}
      >
        <span>ورود به صفحه فال</span>
        <span className="transition-transform duration-300 group-hover:-translate-x-1">
          ←
        </span>
      </div>
    </Link>
  );
}
