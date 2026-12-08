import { SITE_NAME, SITE_URL } from "./site";

export type Crumb = {
  name: string;
  path: string;
};

export function absoluteUrl(path: string) {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}

export function webPageJsonLd({
  name,
  description,
  path,
  type = "WebPage",
}: {
  name: string;
  description: string;
  path: string;
  type?: "WebPage" | "CollectionPage" | "WebApplication";
}) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    name,
    description,
    url: absoluteUrl(path),
    inLanguage: "fa-IR",
    isPartOf: {
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };
}

export function articleJsonLd({
  title,
  description,
  path,
  publishedAt,
  updatedAt,
  image,
}: {
  title: string;
  description: string;
  path: string;
  publishedAt: string;
  updatedAt?: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url: absoluteUrl(path),
    mainEntityOfPage: absoluteUrl(path),
    datePublished: publishedAt,
    dateModified: updatedAt ?? publishedAt,
    inLanguage: "fa-IR",
    ...(image ? { image: absoluteUrl(image) } : {}),
    author: { "@type": "Organization", name: SITE_NAME },
    publisher: { "@type": "Organization", name: SITE_NAME },
  };
}

export function recipeJsonLd({
  title,
  description,
  path,
  image,
  prepTime,
  cookTime,
  servings,
  ingredients,
  steps,
  publishedAt,
}: {
  title: string;
  description: string;
  path: string;
  image: string;
  prepTime: string;
  cookTime: string;
  servings: string;
  ingredients: string[];
  steps: string[];
  publishedAt: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Recipe",
    name: title,
    description,
    url: absoluteUrl(path),
    image: [absoluteUrl(image)],
    recipeYield: servings,
    prepTime,
    cookTime,
    recipeIngredient: ingredients,
    recipeInstructions: steps.map((step) => ({
      "@type": "HowToStep",
      text: step,
    })),
    datePublished: publishedAt,
    inLanguage: "fa-IR",
    author: { "@type": "Organization", name: SITE_NAME },
  };
}

/** زمان ISO 8601 برای دستور پخت (مثلاً «۳۰ دقیقه» → PT30M). */
export function persianDurationToIso(value: string) {
  const minutes = Number(
    value.replace(/[^\d۰-۹]/g, "").replace(/[۰-۹]/g, (digit) =>
      String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit))
    )
  );

  if (!Number.isFinite(minutes) || minutes <= 0) return undefined;

  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;

  return `PT${hours > 0 ? `${hours}H` : ""}${rest > 0 ? `${rest}M` : ""}`;
}
