import type { Metadata } from "next";
import { notFound } from "next/navigation";

import AtlasSectionHeading from "@/components/atlas/AtlasSectionHeading";
import AtlasSymbolCard from "@/components/atlas/AtlasSymbolCard";
import AtlasSymbolMedia from "@/components/atlas/AtlasSymbolMedia";
import FortunePageShell from "@/components/fortune/shared/FortunePageShell";
import JsonLd from "@/components/sections/JsonLd";
import { SectionHeading, SectionNote } from "@/components/sections/SectionParts";
import {
  ATLAS_STATIC_PARAMS,
  getAtlasSymbol,
  getRelatedSymbols,
  type AtlasCategorySlug,
} from "@/data/atlas";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/seo";

import "../../atlas.css";

/* این مسیر پیش‌ساخته می‌شود؛ هم‌راستا با سایر صفحه‌های ایستای پروژه. */
export const instant = false;

type PageProps = {
  params: Promise<{ category: string; slug: string }>;
};

const svgProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

function DescriptionIcon() {
  return (
    <svg {...svgProps}>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v17H6.5A2.5 2.5 0 0 0 4 22V5.5Z" />
      <path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H12v17h5.5A2.5 2.5 0 0 1 20 22V5.5Z" />
    </svg>
  );
}

function InterpretationIcon({ category }: { category: AtlasCategorySlug }) {
  if (category === "dream") {
    return (
      <svg {...svgProps}>
        <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    );
  }

  if (category === "tarot") {
    return (
      <svg {...svgProps}>
        <rect x="4" y="6" width="10" height="14" rx="2" />
        <path d="M8.5 4.5h9A2.5 2.5 0 0 1 20 7v10" />
        <path d="M9 11v4M9 11c1.6.8 1.6 3.2 0 4" />
      </svg>
    );
  }

  return (
    <svg {...svgProps}>
      <path d="M3.5 9.2 12 4l8.5 5.2" />
      <path d="M5.5 9.5v9.3M9.5 9.5v9.3M14.5 9.5v9.3M18.5 9.5v9.3" />
      <path d="M3.5 20h17" />
    </svg>
  );
}

function DetailsIcon() {
  return (
    <svg {...svgProps}>
      <path d="M9 6h11M9 12h11M9 18h11" />
      <circle cx="4.5" cy="6" r="1" fill="currentColor" stroke="none" />
      <circle cx="4.5" cy="12" r="1" fill="currentColor" stroke="none" />
      <circle cx="4.5" cy="18" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function toParagraphs(text: string) {
  return text
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean);
}

export function generateStaticParams() {
  return ATLAS_STATIC_PARAMS;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { category, slug } = await params;
  const found = getAtlasSymbol(category, slug);

  if (!found) notFound();

  const { symbol, category: categoryMeta } = found;
  const path = `/atlas/${categoryMeta.slug}/${symbol.slug}`;
  const ogImage = symbol.image ?? categoryMeta.heroImage;
  const ogAlt = symbol.image ? symbol.imageAlt : categoryMeta.heroImageAlt;

  return {
    title: symbol.metaTitle,
    description: symbol.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      title: symbol.metaTitle,
      description: symbol.metaDescription,
      url: path,
      locale: "fa_IR",
      type: "article",
      images: [{ url: ogImage, alt: ogAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: symbol.metaTitle,
      description: symbol.metaDescription,
      images: [ogImage],
    },
  };
}

export default async function AtlasSymbolPage({ params }: PageProps) {
  const { category, slug } = await params;
  const found = getAtlasSymbol(category, slug);

  if (!found) notFound();

  const { symbol, category: categoryMeta } = found;
  const path = `/atlas/${categoryMeta.slug}/${symbol.slug}`;
  const categoryAnchor = `/atlas#${categoryMeta.slug}`;
  const related = getRelatedSymbols(categoryMeta.slug, symbol.slug, 3);
  const descriptionParagraphs = toParagraphs(symbol.description);
  const interpretationParagraphs = toParagraphs(symbol.interpretation);

  return (
    <FortunePageShell
      breadcrumbs={[
        { label: "اطلس نمادها", href: "/atlas" },
        { label: categoryMeta.title, href: categoryAnchor },
        { label: symbol.name },
      ]}
    >
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "خانه", path: "/" },
          { name: "اطلس نمادها", path: "/atlas" },
          { name: categoryMeta.title, path: categoryAnchor },
          { name: symbol.name, path },
        ])}
      />
      <JsonLd
        data={articleJsonLd({
          title: symbol.name,
          description: symbol.metaDescription,
          path,
          image: symbol.image,
        })}
      />

      <div className="nv-page nv-page--atlas">
        <article className="nv-atlas-detail" data-category={categoryMeta.slug}>
          <figure className="nv-atlas-stage">
            <AtlasSymbolMedia
              symbol={symbol}
              variant="detail"
              sizes="(max-width: 1024px) 94vw, 896px"
              priority
            />
          </figure>

          <section
            className="nv-atlas-panel nv-atlas-panel--story"
            aria-labelledby="atlas-symbol-description"
          >
            <AtlasSectionHeading
              id="atlas-symbol-description"
              icon={<DescriptionIcon />}
            >
              شرح نماد
            </AtlasSectionHeading>
            <div className="nv-atlas-panel__body">
              {descriptionParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </section>

          <section
            className="nv-atlas-panel nv-atlas-panel--interpretation"
            aria-labelledby="atlas-symbol-interpretation"
          >
            <AtlasSectionHeading
              id="atlas-symbol-interpretation"
              icon={<InterpretationIcon category={categoryMeta.slug} />}
            >
              {categoryMeta.interpretationLabel}
            </AtlasSectionHeading>
            <div className="nv-atlas-panel__body">
              {interpretationParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </section>

          {symbol.details && symbol.details.length > 0 ? (
            <section
              className="nv-atlas-panel nv-atlas-panel--details"
              aria-labelledby="atlas-symbol-details"
            >
              <AtlasSectionHeading
                id="atlas-symbol-details"
                icon={<DetailsIcon />}
              >
                چه جزئیاتی مهم‌اند؟
              </AtlasSectionHeading>
              <ul className="nv-atlas-chips">
                {symbol.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </section>
          ) : null}

          <div className="nv-atlas-disclaimer">
            <SectionNote title={categoryMeta.disclaimerTitle} tone="soft">
              <p>{categoryMeta.disclaimer}</p>
            </SectionNote>
          </div>

          {related.length > 0 ? (
            <section
              className="nv-atlas-related"
              aria-labelledby="atlas-related-title"
            >
              <SectionHeading
                eyebrow={categoryMeta.title}
                title="نمادهای مرتبط"
                id="atlas-related-title"
              />

              <ul className="nv-atlas-grid">
                {related.map((item) => (
                  <li key={item.slug}>
                    <AtlasSymbolCard symbol={item} />
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </article>
      </div>
    </FortunePageShell>
  );
}
