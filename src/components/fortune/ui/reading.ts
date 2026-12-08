import type { SymbolEntry } from "@/data/fortunes/symbols";
import { SYMBOL_ADVICE, SYMBOL_TIMES } from "@/data/fortunes/symbols";
import { pickOne, seeded, toFa } from "@/lib/fortune";

import type { CardVariant } from "./CardArt";

export type CardReading = {
  headline: string;
  paragraphs: string[];
  advice: string;
  timing: string;
};

const META: Record<
  CardVariant,
  { vessel: string; source: string; closing: string; headline: string }
> = {
  coffee: {
    vessel: "فنجان قهوه",
    source: "نمادهای ته فنجان",
    closing:
      "این نمادها در فنجان قهوه در کنار هم خوانده می‌شوند؛ همان‌طور که نقش‌ها در ته فنجان به هم نزدیک می‌شوند، معنی‌ها هم در این چیدمان به هم وصل می‌شوند.",
    headline: "جمع‌بندی نمادهای فنجان",
  },
  tea: {
    vessel: "فنجان چای",
    source: "نقش برگ‌های چای",
    closing:
      "در فال چای، شکل برگ‌ها در کنار هم معنی می‌سازند؛ این چیدمان هم تصویری یکپارچه از حال این روزهای تو می‌دهد.",
    headline: "جمع‌بندی نقش‌های چای",
  },
  candle: {
    vessel: "شمع",
    source: "نشانه‌های شعله، دود و موم",
    closing:
      "شعله، دود و موم در فال شمع با هم خوانده می‌شوند؛ این چیدمان نشانه‌ها را به یک تصویر واحد تبدیل می‌کند.",
    headline: "جمع‌بندی نشانه‌های شمع",
  },
};

/**
 * تعبیر ترکیبی: معنی هر کارت در کنار کارت‌های دیگر خوانده می‌شود.
 * متن ثابت و مبتنی بر همان معنی‌های مجموعه است؛ هیچ معنی تازه‌ای ساخته نمی‌شود.
 */
export function buildCardReading(
  variant: CardVariant,
  entries: SymbolEntry[],
  spreadSize: 1 | 3 | 7,
): CardReading {
  const meta = META[variant];
  const paragraphs: string[] = [];

  if (entries.length === 1) {
    paragraphs.push(
      `این ${meta.vessel} یک پیام روشن دارد: «${entries[0].name}». ${entries[0].meaning} در نگاه ${meta.source}، همین یک نشانه برای شروع کافی است.`,
    );
  } else {
    const names = entries.map((entry) => `«${entry.name}»`).join("، ");
    paragraphs.push(
      `در این چیدمان ${toFa(spreadSize)}‌تایی، ${names} کنار هم آمده‌اند. ${meta.closing}`,
    );

    const first = entries[0];
    const last = entries[entries.length - 1];
    paragraphs.push(
      `روایت از ${first.name} آغاز می‌شود؛ ${first.meaning} و در پایان، ${last.name} جمع‌بندی را می‌سازد: ${last.meaning}`,
    );

    const middle = entries.slice(1, -1);

    if (middle.length > 0) {
      paragraphs.push(
        `نشانه‌های میانی این چیدمان (${middle.map((entry) => entry.name).join("، ")}) حلقه‌های اتصال این دو سر هستند؛ هر کدام بخشی از مسیر را روشن می‌کنند: ${middle
          .map((entry) => entry.meaning)
          .join(" ")}`,
      );
    }

    const calm = entries.filter((entry) =>
      /آرام|آرامش|صاف|روشن|صلح|آشتی|گشایش|برکت|شادی/.test(entry.meaning),
    ).length;
    const caution = entries.filter((entry) =>
      /مراقب|محتاط|تردید|چالش|تأخیر|نگران|حسادت/.test(entry.meaning),
    ).length;

    if (calm > caution) {
      paragraphs.push(
        "غلبهٔ نشانه‌های آرام و روشن در این چیدمان نشان می‌دهد فضا برای پیش رفتن بازتر از آن است که فکر می‌کنی.",
      );
    } else if (caution > calm) {
      paragraphs.push(
        "نشانه‌های هشدار در این چیدمان بیشترند؛ یعنی احتیاط و کمی صبر، بخش مهمی از این مرحله است.",
      );
    } else {
      paragraphs.push(
        "در این چیدمان نشانه‌های آرام و هشدار نزدیک به هم آمده‌اند؛ مسیر نه کاملاً هموار است و نه بسته.",
      );
    }
  }

  const rnd = seeded(`${variant}:${entries.map((entry) => entry.name).join("|")}`);

  return {
    headline: meta.headline,
    paragraphs,
    advice: pickOne(SYMBOL_ADVICE, rnd),
    timing: pickOne(SYMBOL_TIMES, rnd),
  };
}
