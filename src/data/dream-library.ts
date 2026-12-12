/*
  کتابخانه‌ی تعبیر خواب.

  این فایل دو کار می‌کند:
  ۱. فهرست نمادها و نگاشت تصویر هر نماد به فایل اصلی در
     public/images/dream-symbols/ را نگه می‌دارد.
  ۲. ساختار محتوای مقاله‌ی هر نماد را تعریف می‌کند.

  قاعده‌ی مهم: هیچ تعبیر، نقل‌قول یا ارجاعی در این فایل ساخته نشده است.
  تا وقتی متن معتبری برای یک نماد وارد نشود، آن نماد «draft» می‌ماند؛
  کارت آن در کتابخانه دیده می‌شود اما صفحه‌اش به‌عنوان مقاله‌ی منتشرشده
  در نقشه‌ی سایت نمی‌آید.

  برای افزودن نماد تازه:
  ۱. تصویر را با همان نام اصلی در public/images/dream-symbols/ بگذارید.
  ۲. یک ردیف به DREAM_SYMBOL_SEEDS اضافه کنید (slug، نام فارسی، فایل تصویر، موضوع).
  ۳. اگر نام نماد دو معنی دارد، label را پر کنید؛ مثل شیر (حیوان) و شیر (خوراکی).
  ۴. برای انتشار مقاله، status را «published» کنید و بخش‌های sections را
     با متن دارای منبع پر کنید.
*/

export type DreamLetter = {
  /** حرف فارسی */
  letter: string;
  /** نام حرف برای خوانایی و slug انگلیسی برای نشانی پایدار */
  name: string;
  slug: string;
};

export type DreamCategory = {
  slug: string;
  title: string;
};

export type DreamSectionKey =
  | "general"
  | "classical"
  | "western"
  | "scenarios"
  | "psychology"
  | "sources";

export type DreamScenario = {
  title: string;
  text: string;
};

export type DreamReference = {
  title: string;
  note?: string;
};

export type DreamSectionContent = {
  paragraphs?: string[];
  scenarios?: DreamScenario[];
  references?: DreamReference[];
};

export type DreamSymbol = {
  slug: string;
  /** نام خنثای نماد؛ بدون برچسب ابهام */
  term: string;
  /** برچسب ابهام برای نام‌های چندمعنایی، مثل «حیوان» یا «خوراکی» */
  label?: string;
  letter: string;
  category: string;
  /** نام دقیق فایل تصویر در public/images/dream-symbols */
  image: string;
  /** ادامه‌ی عنوان تولیدشده برای کارت و SEO */
  titleTail: string;
  status: "draft" | "published";
  /** خلاصه‌ی یک‌خطی؛ فقط وقتی متن تأییدشده وجود دارد */
  excerpt?: string;
  /** مقدمه‌ی کوتاه مقاله؛ فقط با متن تأییدشده */
  intro?: string;
  sections?: Partial<Record<DreamSectionKey, DreamSectionContent>>;
  related?: string[];
  publishedAt?: string;
  updatedAt?: string;
};

export const dreamLetters: DreamLetter[] = [
  { letter: "آ", name: "آ", slug: "aa" },
  { letter: "ا", name: "الف", slug: "alef" },
  { letter: "ب", name: "ب", slug: "be" },
  { letter: "پ", name: "پ", slug: "pe" },
  { letter: "ت", name: "ت", slug: "te" },
  { letter: "ث", name: "ث", slug: "se" },
  { letter: "ج", name: "جیم", slug: "jim" },
  { letter: "چ", name: "چ", slug: "che" },
  { letter: "ح", name: "ح", slug: "he" },
  { letter: "خ", name: "خ", slug: "khe" },
  { letter: "د", name: "دال", slug: "dal" },
  { letter: "ذ", name: "ذال", slug: "zal" },
  { letter: "ر", name: "ر", slug: "re" },
  { letter: "ز", name: "ز", slug: "ze" },
  { letter: "ژ", name: "ژ", slug: "zhe" },
  { letter: "س", name: "سین", slug: "sin" },
  { letter: "ش", name: "شین", slug: "shin" },
  { letter: "ص", name: "صاد", slug: "sad" },
  { letter: "ض", name: "ضاد", slug: "zad" },
  { letter: "ط", name: "طا", slug: "ta" },
  { letter: "ظ", name: "ظا", slug: "za" },
  { letter: "ع", name: "عین", slug: "eyn" },
  { letter: "غ", name: "غین", slug: "gheyn" },
  { letter: "ف", name: "ف", slug: "fe" },
  { letter: "ق", name: "قاف", slug: "ghaf" },
  { letter: "ک", name: "کاف", slug: "kaf" },
  { letter: "گ", name: "گاف", slug: "gaf" },
  { letter: "ل", name: "لام", slug: "lam" },
  { letter: "م", name: "میم", slug: "mim" },
  { letter: "ن", name: "نون", slug: "nun" },
  { letter: "و", name: "واو", slug: "vav" },
  { letter: "ه", name: "ه", slug: "heh" },
  { letter: "ی", name: "ی", slug: "ye" },
];

export const dreamCategories: DreamCategory[] = [
  { slug: "tabiat", title: "طبیعت و عناصر" },
  { slug: "janvaran", title: "حیوانات" },
  { slug: "ashkhas", title: "آدم‌ها و چهره‌ها" },
  { slug: "makan", title: "مکان‌ها" },
  { slug: "ashya", title: "اشیا و وسایل" },
  { slug: "ehsasat", title: "احساسات و موقعیت‌ها" },
  { slug: "roydadha", title: "رویدادها و نمادهای دینی" },
];

/** مسیر ثابت تصاویر نمادهای خواب. */
export const DREAM_IMAGE_DIR = "/images/dream-symbols";

/** تصویر جانشین وقتی نگاشت تصویر یک نماد تأیید نشده باشد. */
export const DREAM_FALLBACK_IMAGE = "/images/experiences/dream.jpg";

/** سقف قطعی تعداد کارت در هر صفحه‌ی آرشیو. */
export const DREAM_PER_PAGE = 10;

/**
 * فایل‌هایی که به نماد مشخصی وصل نشده‌اند.
 * هر فایل مشکوک باید اینجا ثبت شود تا تصویر تصادفی به نماد داده نشود.
 */
export const DREAM_UNMATCHED_IMAGES: string[] = [];

type DreamCategorySlug =
  | "tabiat"
  | "janvaran"
  | "ashkhas"
  | "makan"
  | "ashya"
  | "ehsasat"
  | "roydadha";

type DreamSeed = {
  slug: string;
  term: string;
  label?: string;
  category: DreamCategorySlug;
  /** نام دقیق فایل؛ بدون مسیر و بدون تغییر */
  image: string;
};

/*
  ردیف‌های فهرست نمادها.
  تصویر هر ردیف با محتوای واقعی فایل بررسی شده است؛ مثلاً lime.webp
  تصویر «لیمو» است و نه «آهک»، و cup.webp یک فنجان است.
*/
const DREAM_SYMBOL_SEEDS: DreamSeed[] = [
  { slug: "vozu", term: "وضو", category: "roydadha", image: "ablution.webp" },
  { slug: "havapeyma", term: "هواپیما", category: "ashya", image: "airplane.webp" },
  { slug: "fereshteh", term: "فرشته", category: "ashkhas", image: "angel.webp" },
  { slug: "heyvanat", term: "حیوانات", category: "janvaran", image: "animals.webp" },
  { slug: "sib", term: "سیب", category: "tabiat", image: "apple.webp" },
  { slug: "zanbur", term: "زنبور عسل", category: "janvaran", image: "bee.webp" },
  { slug: "morgh", term: "مرغ", category: "janvaran", image: "big-chicken.webp" },
  { slug: "khoon", term: "خون", category: "ashya", image: "blood.webp" },
  { slug: "ghayegh", term: "قایق", category: "ashya", image: "boat.webp" },
  { slug: "ketab", term: "کتاب", category: "ashya", image: "book.webp" },
  { slug: "nan", term: "نان", category: "ashya", image: "bread.webp" },
  { slug: "pol", term: "پل", category: "makan", image: "bridge.webp" },
  { slug: "hasarat", term: "حشرات", category: "janvaran", image: "bugs.webp" },
  { slug: "parvaneh", term: "پروانه", category: "janvaran", image: "butterfly.webp" },
  { slug: "sham", term: "شمع", category: "ashya", image: "candle-tabir-khab.webp" },
  { slug: "taboot", term: "تابوت", category: "ashya", image: "casket.webp" },
  { slug: "gorbeh", term: "گربه", category: "janvaran", image: "cat.webp" },
  { slug: "ghar", term: "غار", category: "tabiat", image: "cave.webp" },
  { slug: "zanjir", term: "زنجیر", category: "ashya", image: "chain.webp" },
  { slug: "sandali", term: "صندلی", category: "ashya", image: "chair.webp" },
  { slug: "joojeh", term: "جوجه", category: "janvaran", image: "chicken.webp" },
  { slug: "lebas", term: "لباس", category: "ashya", image: "cloths.webp" },
  { slug: "abr", term: "ابر", category: "tabiat", image: "cloud.webp" },
  { slug: "sekkeh", term: "سکه", category: "ashya", image: "coin.webp" },
  { slug: "mah-no", term: "ماه نو", category: "tabiat", image: "crescent-moon.webp" },
  { slug: "taj", term: "تاج", category: "ashya", image: "crown.webp" },
  { slug: "fenjan", term: "فنجان", category: "ashya", image: "cup.webp" },
  { slug: "mordeh", term: "مرده", category: "ashkhas", image: "dead.webp" },
  { slug: "sag", term: "سگ", category: "janvaran", image: "dog.webp" },
  { slug: "aroosak", term: "عروسک", category: "ashya", image: "doll.webp" },
  { slug: "zelzeleh", term: "زلزله", category: "roydadha", image: "earthquake.webp" },
  { slug: "tokhmorgh", term: "تخم‌مرغ", category: "ashya", image: "egg.webp" },
  { slug: "fil", term: "فیل", category: "janvaran", image: "elephant.webp" },
  { slug: "atash", term: "آتش", category: "tabiat", image: "fire.webp" },
  { slug: "mahi", term: "ماهی", category: "janvaran", image: "fish.webp" },
  { slug: "seyl", term: "سیل", category: "tabiat", image: "flood.webp" },
  { slug: "ghaza", term: "غذا", category: "ashya", image: "food.webp" },
  { slug: "roobah", term: "روباه", category: "janvaran", image: "fox.webp" },
  { slug: "hediyeh", term: "هدیه", category: "ashya", image: "gift.webp" },
  { slug: "shisheh", term: "شیشه", category: "ashya", image: "glass.webp" },
  { slug: "tala", term: "طلا", category: "ashya", image: "gold.webp" },
  { slug: "ghabr", term: "قبر", category: "makan", image: "grave.webp" },
  { slug: "hana", term: "حنا", category: "ashya", image: "henna.webp" },
  { slug: "khaneh", term: "خانه", category: "makan", image: "home.webp" },
  { slug: "asal", term: "عسل", category: "ashya", image: "honey.webp" },
  { slug: "asb", term: "اسب", category: "janvaran", image: "horse.webp" },
  { slug: "bimarestan", term: "بیمارستان", category: "makan", image: "hospital.webp" },
  { slug: "hoz", term: "حوض", category: "makan", image: "hoz.webp" },
  { slug: "toofan", term: "طوفان", category: "tabiat", image: "hurricane.webp" },
  { slug: "yakh", term: "یخ", category: "tabiat", image: "ice.webp" },
  { slug: "nozad", term: "نوزاد", category: "ashkhas", image: "infant.webp" },
  { slug: "javaherat", term: "جواهرات", category: "ashya", image: "jewels.webp" },
  { slug: "yoosef", term: "حضرت یوسف", category: "ashkhas", image: "joseph-prophet.webp" },
  { slug: "jangal", term: "جنگل", category: "tabiat", image: "jungle.webp" },
  { slug: "kelid", term: "کلید", category: "ashya", image: "key.webp" },
  { slug: "koodak", term: "کودک", category: "ashkhas", image: "kid.webp" },
  { slug: "noor", term: "نور", category: "tabiat", image: "light.webp" },
  { slug: "limoo", term: "لیمو", category: "tabiat", image: "lime.webp" },
  {
    slug: "shir-lion",
    term: "شیر",
    label: "حیوان",
    category: "janvaran",
    image: "lion.webp",
  },
  {
    slug: "shir-milk",
    term: "شیر",
    label: "خوراکی",
    category: "ashya",
    image: "milk.webp",
  },
  { slug: "ayneh", term: "آینه", category: "ashya", image: "mirror.webp" },
  { slug: "mah", term: "ماه", category: "tabiat", image: "moon.webp" },
  { slug: "madar", term: "مادر", category: "ashkhas", image: "mother.webp" },
  { slug: "kooh", term: "کوه", category: "tabiat", image: "mountain.webp" },
  { slug: "ashiyaneh", term: "آشیانه", category: "janvaran", image: "nest.webp" },
  { slug: "yatim", term: "یتیم", category: "ashkhas", image: "orphan.webp" },
  { slug: "kabootar", term: "کبوتر", category: "janvaran", image: "pigeon.webp" },
  { slug: "anar", term: "انار", category: "tabiat", image: "pomegranate.webp" },
  { slug: "estakhr", term: "استخر", category: "makan", image: "pool.webp" },
  { slug: "kharghoosh", term: "خرگوش", category: "janvaran", image: "rabbit.webp" },
  { slug: "baran", term: "باران", category: "tabiat", image: "rain.webp" },
  { slug: "ranginkaman", term: "رنگین‌کمان", category: "tabiat", image: "rainbow.webp" },
  { slug: "angoshtar", term: "انگشتر", category: "ashya", image: "ring.webp" },
  { slug: "rood", term: "رود", category: "tabiat", image: "river.webp" },
  { slug: "jadeh", term: "جاده", category: "makan", image: "road.webp" },
  { slug: "khoros", term: "خروس", category: "janvaran", image: "rooster.webp" },
  { slug: "yaghoot", term: "یاقوت", category: "ashya", image: "ruby.webp" },
  { slug: "farar", term: "فرار", category: "ehsasat", image: "runaway.webp" },
  { slug: "namak", term: "نمک", category: "ashya", image: "salt.webp" },
  { slug: "aghrab", term: "عقرب", category: "janvaran", image: "scorpion.webp" },
  { slug: "darya", term: "دریا", category: "tabiat", image: "sea.webp" },
  { slug: "goosfand", term: "گوسفند", category: "janvaran", image: "sheep.webp" },
  { slug: "kafsh", term: "کفش", category: "ashya", image: "shoes.webp" },
  { slug: "aseman", term: "آسمان", category: "tabiat", image: "sky.webp" },
  { slug: "mar", term: "مار", category: "janvaran", image: "snake.webp" },
  { slug: "barf", term: "برف", category: "tabiat", image: "snow.webp" },
  { slug: "saboon", term: "صابون", category: "ashya", image: "soap.webp" },
  { slug: "shena", term: "شنا", category: "ehsasat", image: "swimming.webp" },
  { slug: "tasbih", term: "تسبیح", category: "ashya", image: "tasbih.webp" },
  { slug: "dandan", term: "دندان", category: "ashya", image: "teeth.webp" },
  { slug: "dozd", term: "دزد", category: "ashkhas", image: "thief.webp" },
  { slug: "raad", term: "رعد و برق", category: "tabiat", image: "thunderstorm.webp" },
  { slug: "babr", term: "ببر", category: "janvaran", image: "tiger.webp" },
  { slug: "safar", term: "سفر", category: "ehsasat", image: "travel.webp" },
  { slug: "derakht", term: "درخت", category: "tabiat", image: "tree.webp" },
  { slug: "chatr", term: "چتر", category: "ashya", image: "umbrella.webp" },
  { slug: "mashin", term: "ماشین", category: "ashya", image: "vehicles.webp" },
  { slug: "ab", term: "آب", category: "tabiat", image: "water.webp" },
  { slug: "aroosi", term: "عروسی", category: "ehsasat", image: "wedding.webp" },
  { slug: "chah", term: "چاه", category: "makan", image: "well.webp" },
  { slug: "baad", term: "باد", category: "tabiat", image: "wind.webp" },
];

/** ساخت عنوان‌های متنوع تا همه‌ی کارت‌ها یک الگوی تکراری نداشته باشند. */
const TITLE_TAILS = [
  "از نظر معبران و در حالت‌های مختلف",
  "از نظر معبران و جزئیات مختلف",
  "از نظر معبران و حالت‌های مختلف",
  "از نظر معبران معروف و جزئیات مختلف",
] as const;

/** نمونه‌های خواسته‌شده برای نمادهای شاخص. */
const TITLE_TAIL_OVERRIDES: Record<string, string> = {
  mar: "از نظر معبران و در حالت‌های مختلف",
  morgh: "از نظر معبران و جزئیات مختلف",
  sham: "از نظر معبران و حالت‌های مختلف",
  "shir-lion": "تعبیر از نظر معبران",
  "shir-milk": "تعبیر از نظر معبران",
};

function titleTailFor(seed: DreamSeed, index: number) {
  return TITLE_TAIL_OVERRIDES[seed.slug] ?? TITLE_TAILS[index % TITLE_TAILS.length];
}

const letterOrder = new Map(dreamLetters.map((item, index) => [item.letter, index]));

/** حرف اول نماد را با نرمال‌سازی «آ» و «ا» برمی‌گرداند. */
export function letterForTerm(term: string): string {
  const first = term.trim().charAt(0);
  if (first === "آ") return "آ";
  if (first === "ا") return "ا";
  return first;
}

export const dreamSymbols: DreamSymbol[] = DREAM_SYMBOL_SEEDS.map(
  (seed, index): DreamSymbol => ({
  slug: seed.slug,
  term: seed.term,
  label: seed.label,
  letter: letterForTerm(seed.term),
  category: seed.category,
  image: seed.image,
    titleTail: titleTailFor(seed, index),
    status: "draft",
  })
).sort((a, b) => {
  const byLetter =
    (letterOrder.get(a.letter) ?? 999) - (letterOrder.get(b.letter) ?? 999);
  if (byLetter !== 0) return byLetter;
  return dreamSymbolName(a).localeCompare(dreamSymbolName(b), "fa");
});

/** نام کامل و بدون ابهام نماد؛ «شیر (حیوان)» و «شیر (خوراکی)». */
export function dreamSymbolName(symbol: DreamSymbol) {
  return symbol.label ? `${symbol.term} (${symbol.label})` : symbol.term;
}

/** عنوان کارت و عنوان سئو. */
export function dreamSymbolCardTitle(symbol: DreamSymbol) {
  return `تعبیر خواب ${dreamSymbolName(symbol)}؛ ${symbol.titleTail}`;
}

/** عنوان H1 صفحه‌ی نماد. */
export function dreamSymbolHeading(symbol: DreamSymbol) {
  return `تعبیر خواب ${dreamSymbolName(symbol)}؛ از نظر معبران معروف و جزئیات مختلف`;
}

/** توضیح متای یکتای هر نماد. */
export function dreamSymbolDescription(symbol: DreamSymbol) {
  const name = dreamSymbolName(symbol);
  return `تعبیر خواب ${name}؛ ${symbol.titleTail}. صفحه‌ی نماد ${name} در کتابخانه‌ی تعبیر خواب نیلوا‌مون با تصویر نماد، موضوع، نمادهای مرتبط و مسیرهای مطالعه.`;
}

/** مسیر تصویر؛ اگر نگاشت تأیید نشده باشد تصویر جانشین برمی‌گردد. */
export function dreamImageSrc(symbol: DreamSymbol) {
  return symbol.image ? `${DREAM_IMAGE_DIR}/${symbol.image}` : DREAM_FALLBACK_IMAGE;
}

export function dreamCategoryTitle(slug: string) {
  return dreamCategories.find((item) => item.slug === slug)?.title ?? "نماد خواب";
}

export function getDreamLetter(slug: string) {
  return dreamLetters.find((item) => item.slug === slug);
}

export function getDreamLetterByChar(letter: string) {
  return dreamLetters.find((item) => item.letter === letter);
}

export function getDreamSymbol(slug: string) {
  return dreamSymbols.find((item) => item.slug === slug);
}

export function symbolsByLetter(letter: string) {
  return dreamSymbols.filter((item) => item.letter === letter);
}

export function symbolsByCategory(slug: string) {
  return dreamSymbols.filter((item) => item.category === slug);
}

export function relatedDreamSymbols(symbol: DreamSymbol, limit = 3) {
  const related = (symbol.related ?? [])
    .map((slug) => dreamSymbols.find((item) => item.slug === slug))
    .filter((item): item is DreamSymbol => Boolean(item));

  if (related.length >= limit) return related.slice(0, limit);

  const sameCategory = dreamSymbols.filter(
    (item) =>
      item.slug !== symbol.slug &&
      item.category === symbol.category &&
      !related.some((picked) => picked.slug === item.slug)
  );

  return [...related, ...sameCategory].slice(0, limit);
}

/** نماد قبلی و بعدی در ترتیب الفبایی کتابخانه. */
export function symbolNeighbours(symbol: DreamSymbol) {
  const index = dreamSymbols.findIndex((item) => item.slug === symbol.slug);

  return {
    previous: index > 0 ? dreamSymbols[index - 1] : null,
    next:
      index >= 0 && index < dreamSymbols.length - 1
        ? dreamSymbols[index + 1]
        : null,
  };
}

export const dreamSectionMeta: {
  key: DreamSectionKey;
  title: string;
  shortTitle: string;
}[] = [
  { key: "general", title: "تعبیر کلی نماد", shortTitle: "تعبیر کلی" },
  {
    key: "classical",
    title: "تعبیر در منابع کلاسیک فارسی و اسلامی",
    shortTitle: "منابع کلاسیک",
  },
  {
    key: "western",
    title: "تعبیر در روایت‌های تفسیرگران غربی",
    shortTitle: "تفسیرگران غربی",
  },
  {
    key: "scenarios",
    title: "تعبیر در حالت‌ها و جزئیات مختلف",
    shortTitle: "حالت‌های مختلف",
  },
  {
    key: "psychology",
    title: "نگاه روان‌شناختی امروز",
    shortTitle: "نگاه روان‌شناختی",
  },
  { key: "sources", title: "منابع و ارجاع‌ها", shortTitle: "منابع" },
];

export function sectionHasContent(content?: DreamSectionContent) {
  if (!content) return false;
  return Boolean(
    content.paragraphs?.length ||
      content.scenarios?.length ||
      content.references?.length
  );
}

/** بخش‌هایی که متن دارند، به ترتیب ثابت مقاله. */
export function dreamSymbolSections(symbol: DreamSymbol) {
  return dreamSectionMeta
    .filter((meta) => sectionHasContent(symbol.sections?.[meta.key]))
    .map((meta) => ({ ...meta, content: symbol.sections![meta.key]! }));
}

export function hasDreamContent(symbol: DreamSymbol) {
  return dreamSymbolSections(symbol).length > 0;
}

/** فقط مقاله‌ی کامل و دارای متن، منتشرشده حساب می‌شود. */
export function isPublishedDreamSymbol(symbol: DreamSymbol) {
  return symbol.status === "published" && hasDreamContent(symbol);
}

export function publishedDreamSymbols() {
  return dreamSymbols.filter(isPublishedDreamSymbol);
}

export type DreamPage<T> = {
  items: T[];
  page: number;
  totalPages: number;
  total: number;
  from: number;
  to: number;
  hasPrevious: boolean;
  hasNext: boolean;
};

/** صفحه‌بندی امن؛ هیچ صفحه‌ی خالی ساخته نمی‌شود. */
export function paginateDreamItems<T>(
  items: T[],
  page: number,
  perPage = DREAM_PER_PAGE
): DreamPage<T> {
  const totalPages = Math.max(1, Math.ceil(items.length / perPage));
  const current = Math.min(Math.max(Math.trunc(page) || 1, 1), totalPages);
  const start = (current - 1) * perPage;

  return {
    items: items.slice(start, start + perPage),
    page: current,
    totalPages,
    total: items.length,
    from: items.length === 0 ? 0 : start + 1,
    to: Math.min(start + perPage, items.length),
    hasPrevious: current > 1,
    hasNext: current < totalPages,
  };
}

/** مسیر پایه‌ی صفحه‌ی دوم به بعد؛ صفحه‌ی اول بدون /page است. */
export function dreamPageHref(basePath: string, page: number) {
  return page <= 1 ? basePath : `${basePath}/page/${page}`;
}

/** شماره‌صفحه‌های لازم برای ساخت صفحه‌های صفحه‌بندی. */
export function dreamPageNumbers(totalPages: number) {
  return Array.from({ length: Math.max(0, totalPages - 1) }, (_, index) => index + 2);
}
