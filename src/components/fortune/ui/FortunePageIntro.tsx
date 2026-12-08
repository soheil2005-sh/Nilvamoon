import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

type FortunePageIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  nameplate: string;
  subtitle: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  children?: ReactNode;
};

/**
 * سربرگ صفحه‌های فال (به‌جز حافظ).
 * ساختار و حال‌وهوای بصری از سربرگ فال حافظ الهام گرفته شده اما
 * کامپوننت و استایل‌های آن کاملاً مستقل است.
 */
export default function FortunePageIntro({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  nameplate,
  subtitle,
  primaryHref,
  primaryLabel,
  secondaryHref = "/fal",
  secondaryLabel = "دیدن همهٔ فال‌ها",
  children,
}: FortunePageIntroProps) {
  return (
    <section className="fe-hero" aria-labelledby="fortune-intro-title">
      <div className="fe-hero__media">
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          sizes="(max-width: 640px) 100vw, (max-width: 1152px) 92vw, 1088px"
          className="fe-hero__image"
          style={{ objectPosition: "center 45%" }}
        />

        <div className="fe-hero__veil" aria-hidden="true" />

        <div className="fe-hero__plate">
          <div className="fe-hero__plate-inner">
            <span className="fe-hero__star" aria-hidden="true">
              ✦
            </span>
            <p className="fe-hero__name">{nameplate}</p>
            <span className="fe-hero__rule" aria-hidden="true" />
            <p className="fe-hero__sub">{subtitle}</p>
          </div>
        </div>
      </div>

      <div className="fe-hero__body">
        <div className="mx-auto max-w-3xl">
          <p className="fe-hero__eyebrow">{eyebrow}</p>

          <h1 id="fortune-intro-title" className="fe-hero__title">
            {title}
          </h1>

          <p className="fe-hero__text">{description}</p>

          {children}

          <div className="fe-hero__actions">
            {primaryHref && primaryLabel && (
              <a
                href={primaryHref}
                className="group relative overflow-hidden rounded-full border px-6 py-3 text-sm font-bold transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fe-accent)]"
                style={{
                  color: "var(--foreground)",
                  borderColor: "rgba(255,255,255,0.72)",
                  background:
                    "linear-gradient(135deg, rgba(255,255,255,0.76), rgba(212,154,176,0.28) 55%, rgba(159,147,196,0.25))",
                  boxShadow:
                    "inset 0 1px 0 rgba(255,255,255,0.85), 0 8px 24px rgba(35,28,46,0.10)",
                  backdropFilter: "blur(18px) saturate(150%)",
                  WebkitBackdropFilter: "blur(18px) saturate(150%)",
                }}
              >
                <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/60 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <span aria-hidden="true" style={{ color: "var(--fe-accent)" }}>
                  ✦{" "}
                </span>
                {primaryLabel}
              </a>
            )}

            <Link
              href={secondaryHref}
              className="group inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fe-accent)]"
              style={{
                borderColor: "var(--glass-border)",
                color: "var(--fe-accent)",
                background: "var(--glass-bg)",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.65)",
                backdropFilter: "blur(18px)",
                WebkitBackdropFilter: "blur(18px)",
              }}
            >
              {secondaryLabel}
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-x-1"
              >
                ←
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
