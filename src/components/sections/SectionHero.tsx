import Link from "next/link";
import type { ReactNode } from "react";

import SectionIcon from "./SectionIcon";

export type SectionTone = "calendar" | "cooking" | "psychology" | "dream" | "ai";

const TONE_ICON: Record<SectionTone, string> = {
  calendar: "calendar",
  cooking: "pot",
  psychology: "mind",
  dream: "moon",
  ai: "sparkles",
};

type SectionHeroProps = {
  tone: SectionTone;
  eyebrow: string;
  title: string;
  lead: string;
  meta?: string[];
  actions?: { label: string; href: string; primary?: boolean }[];
  children?: ReactNode;
};

/**
 * سربرگ مشترک پنج بخش تازه.
 * هر بخش با modifier خودش (tone) رنگ، هاله و بافت متفاوتی می‌گیرد اما
 * ساختار و تایپوگرافی یکی می‌ماند تا همه از یک خانواده به نظر برسند.
 */
export default function SectionHero({
  tone,
  eyebrow,
  title,
  lead,
  meta,
  actions,
  children,
}: SectionHeroProps) {
  return (
    <section className={`nv-hero nv-hero--${tone}`} aria-labelledby="nv-hero-title">
      <div className="nv-hero__atmosphere" aria-hidden="true">
        <span className="nv-hero__orb nv-hero__orb--a" />
        <span className="nv-hero__orb nv-hero__orb--b" />
        <span className="nv-hero__ring" />
        <span className="nv-hero__grain" />
      </div>

      <div className="nv-hero__content">
        <div className="nv-hero__mark" aria-hidden="true">
          <span className="nv-hero__mark-glow" />
          <SectionIcon name={TONE_ICON[tone]} size={30} />
        </div>

        <p className="nv-hero__eyebrow">{eyebrow}</p>

        <h1 id="nv-hero-title" className="nv-hero__title">
          {title}
        </h1>

        <p className="nv-hero__lead">{lead}</p>

        {meta && meta.length > 0 && (
          <ul className="nv-hero__meta">
            {meta.map((item) => (
              <li key={item}>
                <span aria-hidden="true">✦</span>
                {item}
              </li>
            ))}
          </ul>
        )}

        {actions && actions.length > 0 && (
          <div className="nv-hero__actions">
            {actions.map((action) => (
              <Link
                key={action.href}
                href={action.href}
                className={`nv-button${action.primary ? " nv-button--primary" : ""}`}
              >
                {action.label}
                <SectionIcon name="arrow" size={16} />
              </Link>
            ))}
          </div>
        )}

        {children}
      </div>
    </section>
  );
}
