import type { TarotCardData } from "@/data/fortunes/tarot";
import { SUIT_FA, tarotIdentity } from "@/components/fortune/tarot/TarotArt";

export type DrawnTarotCard = {
  card: TarotCardData;
  position: string;
  reversed: boolean;
};

export const TAROT_POSITIONS: Record<1 | 3 | 7, string[]> = {
  1: ["پیام کلیدی"],
  3: ["گذشته", "حال", "آینده"],
  7: [
    "وضعیت فعلی",
    "چالش",
    "گذشته",
    "آینده نزدیک",
    "امید و ترس",
    "توصیه",
    "نتیجه نهایی",
  ],
};

const POSITION_LENS: Record<string, string> = {
  "پیام کلیدی":
    "این کارت، هستهٔ پیام این نیت را نشان می‌دهد؛ چیزی که همین حالا بیشتر از همه به آن نیاز داری.",
  گذشته:
    "آنچه پشت سر گذاشته‌ای هنوز در تصمیم امروزت اثر دارد و این کارت به آن ریشه اشاره می‌کند.",
  حال: "این کارت حال و هوای همین روزهای تو را توصیف می‌کند.",
  آینده:
    "مسیری که اگر روند فعلی ادامه پیدا کند، پیش روی نیت تو قرار می‌گیرد.",
  "وضعیت فعلی": "نقطه‌ای که همین حالا در آن ایستاده‌ای.",
  چالش:
    "مانعی که باید ببینی و نامش را بگذاری؛ دیدن چالش، نصف راه عبور از آن است.",
  "آینده نزدیک": "اتفاق‌هایی که در فاصلهٔ کوتاهی بعد از این نیت شکل می‌گیرند.",
  "امید و ترس":
    "این کارت دو روی یک احساس را نشان می‌دهد: چیزی که به آن امید داری و چیزی که از آن می‌ترسی.",
  توصیه: "راهنمایی عملی این چیدمان برای قدم بعدی تو.",
  "نتیجه نهایی": "جمع‌بندی همهٔ کارت‌های این چیدمان در یک اشاره.",
};

const SUIT_TONE: Record<string, string> = {
  wand: "انگیزه، کار و انرژی پیش‌برنده",
  cup: "احساس، رابطه و دل",
  sword: "فکر، تصمیم و گفت‌وگو",
  coin: "پول، رفاه و امور مادی",
};

export type TarotInterpretation = {
  headline: string;
  paragraphs: string[];
  guidance: string;
};

export function buildTarotInterpretation(
  drawn: DrawnTarotCard[],
  spreadSize: 1 | 3 | 7,
): TarotInterpretation {
  const total = drawn.length;
  const majorCount = drawn.filter((item) => item.card.arcana === "major").length;
  const reversedCount = drawn.filter((item) => item.reversed).length;

  const suitCount = new Map<string, number>();

  for (const item of drawn) {
    const identity = tarotIdentity(item.card);

    if (identity.suit) {
      suitCount.set(identity.suit, (suitCount.get(identity.suit) ?? 0) + 1);
    }
  }

  const dominantSuit = [...suitCount.entries()].sort((a, b) => b[1] - a[1])[0];

  const paragraphs: string[] = [];

  const spreadWord = spreadSize === 1 ? "تک‌کارتی" : spreadSize === 3 ? "سه‌کارتی" : "هفت‌کارتی";

  const headline =
    spreadSize === 1
      ? "پیام این کارت برای نیت تو"
      : `تعبیر کلی چیدمان ${spreadWord}`;

  if (majorCount === 0) {
    paragraphs.push(
      "در این چیدمان هیچ کارت آرکانای اصلی نیامده؛ یعنی موضوع تو بیشتر در جریان روزمره و تصمیم‌های کوچک شکل می‌گیرد، نه در یک اتفاق سرنوشت‌ساز و ناگهانی. تغییرهای واقعی از همین قدم‌های به‌ظاهر ساده شروع می‌شوند.",
    );
  } else if (majorCount * 2 >= total) {
    paragraphs.push(
      `بیشتر کارت‌های این چیدمان از آرکانای اصلی آمده‌اند (${majorCount} از ${total}). این نشانهٔ آن است که موضوع تو یک نقطهٔ مهم و بنیادی است و تصمیم‌هایی که می‌گیری، مسیر طولانی‌تری را تحت تأثیر قرار می‌دهد.`,
    );
  } else {
    paragraphs.push(
      `در این چیدمان ${majorCount} کارت از آرکانای اصلی و ${total - majorCount} کارت از آرکانای فرعی آمده است؛ یعنی اصل موضوع مهم است، اما جزئیات روزمره هم نقش پررنگی در نتیجه دارند.`,
    );
  }

  if (dominantSuit) {
    const [suit, count] = dominantSuit;

    paragraphs.push(
      `پررنگ‌ترین زمینهٔ این چیدمان «${SUIT_FA[suit as keyof typeof SUIT_FA]}» است (${count} کارت). پس نیت تو بیش از هر چیز به ${SUIT_TONE[suit] ?? "حال و روز تو"} گره خورده است.`,
    );
  }

  if (reversedCount > 0) {
    paragraphs.push(
      reversedCount === 1
        ? "یکی از کارت‌ها وارونه ظاهر شده؛ انرژی آن کارت به‌جای بیرون، درون تو در جریان است و کمی دیرتر به نتیجه می‌رسد."
        : `${reversedCount} کارت وارونه در این چیدمان دیده می‌شود؛ بخشی از انرژی موضوع درونی مانده و برای آزاد شدنش به کمی زمان و صبر نیاز دارد.`,
    );
  }

  const guidance =
    spreadSize === 1
      ? `پیشنهاد این فال: پیام «${drawn[0]?.card.name ?? ""}» را با یک قدم کوچک در همین روزهای آینده اجرا کن.`
      : `پیشنهاد این فال: ابتدا کارت «${drawn[drawn.length - 1]?.card.name ?? ""}» را که جمع‌بندی چیدمان است با دقت بخوان و بعد از آن، کارت «${drawn.find((item) => item.position === "توصیه")?.card.name ?? drawn[0]?.card.name ?? ""}» را به‌عنوان راهنمای عملی نگه دار.`;

  return { headline, paragraphs, guidance };
}

export function describePosition(position: string): string {
  return POSITION_LENS[position] ?? "";
}
