
import Link from "next/link";

type FortuneActionCardProps = {
  title: string;
  description: string;
  buttonText: string;
  href: string;
};

export default function FortuneActionCard({
  title,
  description,
  buttonText,
  href,
}: FortuneActionCardProps) {
  return (
    <section
      className="mx-auto max-w-2xl rounded-3xl border p-6 text-center shadow-lg backdrop-blur-xl sm:p-9"
      style={{
        background: "var(--glass-bg)",
        borderColor: "var(--glass-border)",
        boxShadow: "var(--glass-shadow)",
      }}
    >
      <h2
        className="text-xl font-bold sm:text-2xl"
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

      <Link
        href={href}
        className="mt-7 inline-flex min-h-12 items-center justify-center rounded-full px-8 py-3 text-sm font-semibold text-white transition-transform duration-300 hover:-translate-y-1"
        style={{
          background:
            "linear-gradient(135deg, var(--plum), var(--violet))",
          boxShadow: "0 8px 24px rgba(125, 58, 96, 0.22)",
        }}
      >
        {buttonText}
      </Link>
    </section>
  );
}
