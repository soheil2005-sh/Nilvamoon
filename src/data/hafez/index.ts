import { hafezPoemTexts } from "./poem-texts";
import { commentaries1 } from "./commentaries-1";
import { commentaries2 } from "./commentaries-2";
import { commentaries3 } from "./commentaries-3";
import { commentaries4 } from "./commentaries-4";
import { commentaries5 } from "./commentaries-5";
import { hafezPoemImages } from "./poem-images";
import type { HafezCommentary, HafezGhazal } from "./types";

export type { HafezGhazal, HafezInterpretation } from "./types";

const commentaries: HafezCommentary[] = [
  ...commentaries1,
  ...commentaries2,
  ...commentaries3,
  ...commentaries4,
  ...commentaries5,
];

const commentaryByNumber = new Map(
  commentaries.map((item) => [item.number, item]),
);

/**
 * مجموعهٔ فال حافظ: متن کامل غزل‌ها با معنی و تعبیر.
 * فقط غزل‌هایی وارد می‌شوند که هم متن کاملشان موجود باشد و هم معنی و تعبیر
 * برایشان نوشته شده باشد؛ بنابراین هیچ فالِ ناقصی نمایش داده نمی‌شود.
 */
export const hafezGhazals: readonly HafezGhazal[] = hafezPoemTexts
  .filter((poem) => commentaryByNumber.has(poem.number))
  .map((poem) => {
    const commentary = commentaryByNumber.get(poem.number)!;

    return {
      id: `hafez-${poem.number}`,
      number: poem.number,
      opening: poem.opening,
      couplets: poem.couplets,
      meaning: commentary.meaning,
      interpretation: commentary.interpretation,
      imageUrl: hafezPoemImages[poem.number]?.src,
      source: {
        label: "گنجور",
        url: poem.sourceUrl,
      },
    };
  });

export const hafezGhazalCount = hafezGhazals.length;

export function getHafezGhazalByNumber(
  number: number,
): HafezGhazal | undefined {
  return hafezGhazals.find((item) => item.number === number);
}

/**
 * انتخاب تصادفی یک غزل کامل. اگر شمارهٔ فال قبلی داده شود، تلاش می‌کند
 * همان غزل دوباره انتخاب نشود تا تجربهٔ فال تازه باشد.
 */
export function drawHafezGhazal(excludeNumber?: number): HafezGhazal {
  if (hafezGhazals.length === 1) {
    return hafezGhazals[0];
  }

  const pool =
    excludeNumber === undefined
      ? hafezGhazals
      : hafezGhazals.filter((item) => item.number !== excludeNumber);

  return pool[Math.floor(Math.random() * pool.length)];
}
