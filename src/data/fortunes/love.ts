import { barOf, seeded, toFa } from "@/lib/fortune";

/*
  فال عشق بر پایه‌ی حساب ابجد — منطق و متن‌ها عیناً از ربات تلگرام نیلوا‌مون.
  درصدها با seed حاصل از دو اسم تولید می‌شوند تا برای یک زوج ثابت بمانند.
*/

const AB_L = "ابجدهوزحط" + "یک" + "لمنسعفصقرشتثخذضظغ";

const AB_V = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 200,
  300, 400, 500, 600, 700, 800, 900, 1000,
];

const AB_ALIAS: Record<string, string> = {
  "آ": "ا",
  "أ": "ا",
  "إ": "ا",
  "ء": "ا",
  "پ": "ب",
  "چ": "ج",
  "ژ": "ز",
  "ة": "ه",
  "ؤ": "و",
  "گ": "ک",
  "ئ": "ی",
};

export function cleanName(value: string): string {
  return String(value || "")
    .replace(/[\u200c\u200d\u200e\u200f]/g, "")
    .replace(/\u064A/g, "\u06CC")
    .replace(/\u0643/g, "\u06A9")
    .replace(/[^\u0600-\u06FFa-zA-Z\s]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function abjad(name: string): number {
  let sum = 0;

  for (let char of name) {
    char = AB_ALIAS[char] || char;
    const index = AB_L.indexOf(char);

    if (index >= 0) {
      sum += AB_V[index];
    } else if (/[a-zA-Z]/.test(char)) {
      sum += char.toLowerCase().charCodeAt(0) - 96;
    }
  }

  return sum;
}

const normCmp = (value: string): string =>
  String(value).replace(/[آأإ]/g, "ا").replace(/\s+/g, "").toLowerCase();

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const d: number[][] = Array.from({ length: m + 1 }, (_, i) => [
    i,
    ...new Array<number>(n).fill(0),
  ]);

  for (let j = 1; j <= n; j++) d[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      d[i][j] = Math.min(
        d[i - 1][j] + 1,
        d[i][j - 1] + 1,
        d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
      );
    }
  }

  return d[m][n];
}

/** اسم یکسان یا با حداکثر یک حرف اختلاف */
export function similarNames(a: string, b: string): boolean {
  const x = normCmp(a);
  const y = normCmp(b);

  if (!x || !y) return false;
  if (x === y) return true;

  return Math.min(x.length, y.length) >= 3 && levenshtein(x, y) <= 1;
}

const tier = (percent: number, low: string, mid: string, high: string): string =>
  percent >= 70 ? high : percent >= 45 ? mid : low;

export type LoveResult = {
  name1: string;
  name2: string;
  abjad1: string;
  abjad2: string;
  total: number;
  totalBar: string;
  love: number;
  loveBar: string;
  loveText: string;
  harmony: number;
  harmonyBar: string;
  harmonyText: string;
  marriage: number;
  marriageBar: string;
  marriageText: string;
  passion: number;
  passionBar: string;
  passionText: string;
  verdict: string;
};

export function calculateLove(nameInput1: string, nameInput2: string): LoveResult {
  const a = cleanName(nameInput1);
  const b = cleanName(nameInput2);

  const key = [a.toLowerCase(), b.toLowerCase()].sort().join("|");
  const rnd = seeded("love:" + key);

  const total = 10 + Math.round(((rnd() + rnd()) / 2) * 88);
  const sub = () => Math.max(5, Math.min(99, Math.round(total + (rnd() * 40 - 20))));

  const love = sub();
  const harmony = sub();
  const marriage = sub();
  const passion = sub();

  const verdict =
    total >= 85
      ? "💖 پیوندی خاص؛ انرژی اسم‌هاتون با هم هماهنگه."
      : total >= 70
        ? "💕 جفت خوبی‌ان؛ پایه‌ی یه رابطه‌ی پایدار هست."
        : total >= 55
          ? "💗 ظرفیت خوبی دارین و با تلاش بهتر هم می‌شه."
          : total >= 40
            ? "💛 رابطه‌ای که به صبر و شناخت بیشتر نیاز داره."
            : total >= 25
              ? "🤍 هماهنگی اسم‌ها کمه و رابطه به تلاش و تفاهم زیادی نیاز داره."
              : "🌫 این دو اسم هماهنگی خیلی کمی نشون می‌دن؛ ولی فال حکم نیست و رفتار شما سرنوشت رو می‌سازه.";

  const marriageText =
    marriage >= 80
      ? "شانس ازدواج بالاست؛ اگه دل‌هاتون راضیه، قدم بعدی رو با خیال راحت بردارین."
      : marriage >= 60
        ? "احتمال خوبیه؛ کمی زمان و گفتگوی صادقانه رابطه رو محکم‌تر می‌کنه."
        : marriage >= 40
          ? "به صبر و شناخت بیشتر نیاز دارین؛ عجله نکنین."
          : marriage >= 25
            ? "فعلاً شانس ازدواج کمه؛ تفاهم و زمان می‌تونه این رو عوض کنه."
            : "مسیر ازدواج بر اساس این فال سخت دیده می‌شه؛ ولی این یه سرگرمیه و تصمیم واقعی با خود شماست.";

  return {
    name1: a,
    name2: b,
    abjad1: toFa(abjad(a)),
    abjad2: toFa(abjad(b)),
    total,
    totalBar: barOf(total),
    love,
    loveBar: barOf(love),
    loveText: tier(
      love,
      "هنوز تا نزدیک شدن دل‌ها راه هست؛ با مهربانی و زمان عوض می‌شه.",
      "عاطفه واقعی بینتونه، ولی هنوز کامل بروز نکرده.",
      "کشش عاطفی قوی و صادقانه‌ای دارین."
    ),
    harmony,
    harmonyBar: barOf(harmony),
    harmonyText: tier(
      harmony,
      "سلیقه‌ها فرق داره؛ گفتگو و احترام به تفاوت‌ها کلیده.",
      "توی بیشتر موضوع‌ها همدیگه رو می‌فهمین.",
      "خیلی راحت همدیگه رو درک می‌کنین."
    ),
    marriage,
    marriageBar: barOf(marriage),
    marriageText,
    passion,
    passionBar: barOf(passion),
    passionText: tier(
      passion,
      "رابطه‌ای آرومه؛ دوستی پایه‌ی خوبیه.",
      "شور و آرامش متعادل دارین.",
      "هیجان و شور زیادی بینتونه."
    ),
    verdict,
  };
}
