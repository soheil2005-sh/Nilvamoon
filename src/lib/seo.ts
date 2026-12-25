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
  publishedAt?: string;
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
    ...(publishedAt ? { datePublished: publishedAt } : {}),
    ...(publishedAt || updatedAt
      ? { dateModified: updatedAt ?? publishedAt }
      : {}),
    inLanguage: "fa-IR",
    ...(image ? { image: absoluteUrl(image) } : {}),
    author: { "@type": "Organization", name: SITE_NAME },
    publisher: { "@type": "Organization", name: SITE_NAME },
  };
}

/** دادهٔ ساختاریافتهٔ پرسش‌های متداول؛ فقط وقتی پرسش‌ها در صفحه نمایش داده می‌شوند. */
export function faqJsonLd({
  path,
  items,
}: {
  path: string;
  items: { question: string; answer: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${absoluteUrl(path)}#faq`,
    inLanguage: "fa-IR",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function recipeJsonLd({
  title,
  description,
  path,
  image,
  prepTime,
  cookTime,
  totalTime,
  servings,
  ingredients,
  steps,
  publishedAt,
}: {
  title: string;
  description: string;
  path: string;
  image: string;
  prepTime?: string;
  cookTime?: string;
  totalTime?: string;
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
    ...(prepTime ? { prepTime } : {}),
    ...(cookTime ? { cookTime } : {}),
    ...(totalTime ? { totalTime } : {}),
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

/**
  زمان ISO 8601 برای دستور پخت (مثلاً «۳۰ دقیقه» → PT30M،
  «۲ ساعت و ۳۰ دقیقه» → PT2H30M). در بازه‌ها («۱۰ تا ۱۵ دقیقه»)
  مقدار بزرگ‌تر انتخاب می‌شود. اگر عددی در متن نباشد، undefined برمی‌گردد.
*/
export function persianDurationToIso(value: string) {
  const text = value
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));

  if (!/\d/.test(text)) return undefined;

  const segments = text.split(/\s+تا\s+/);
  let minutes = 0;

  segments.forEach((segment, index) => {
    const numbers = (segment.match(/\d+/g) ?? []).map(Number);
    if (numbers.length === 0) return;

    let segmentMinutes: number;

    if (/ساعت/.test(segment)) {
      segmentMinutes = numbers[0] * 60 + (numbers[1] ?? 0);
    } else if (/دقیقه/.test(segment)) {
      segmentMinutes = Math.max(...numbers);
    } else {
      /* عدد بدون واحد؛ واحد را از بخش بعدی یا از کل متن می‌گیریم. */
      const next = segments[index + 1] ?? "";
      const unitText = next || text;
      const asHours = /ساعت/.test(unitText) && !/دقیقه/.test(next);
      const biggest = Math.max(...numbers);
      segmentMinutes = asHours ? biggest * 60 : biggest;
    }

    minutes = Math.max(minutes, segmentMinutes);
  });

  if (!Number.isFinite(minutes) || minutes <= 0) return undefined;

  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;

  return `PT${hours > 0 ? `${hours}H` : ""}${rest > 0 ? `${rest}M` : ""}`;
}
