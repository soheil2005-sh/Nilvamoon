/*
  ساختار محتوای بخش آشپزی.

  این فایل «نقشه» است، نه محتوا. دستورها و مقاله‌ها به‌تدریج و توسط
  صاحب سایت اضافه می‌شوند؛ هیچ دستور پخت یا ادعای تغذیه‌ای ساختگی
  اینجا نوشته نشده است. برای انتشار کافی است به آرایه‌ی recipes یا
  articles یک شیء اضافه شود؛ صفحه‌ها و مسیرها خودکار ساخته می‌شوند.
*/

export type CookingCategory = {
  slug: string;
  title: string;
  short: string;
  description: string;
  /** نام آیکن تزئینی؛ در CookingIcon نگاشت می‌شود. */
  icon: "pot" | "heritage" | "globe" | "sunrise" | "dessert" | "cup" | "leaf" | "balance";
};

export type RecipeDifficulty = "آسان" | "متوسط" | "پیشرفته";

export type RecipeIngredientGroup = {
  title?: string;
  items: string[];
};

export type NutritionInfo = {
  /** مثلاً «۳۲۰ کیلوکالری» — فقط وقتی منبع مشخص است پر شود. */
  calories?: string;
  protein?: string;
  carbs?: string;
  fat?: string;
  note?: string;
};

export type Recipe = {
  slug: string;
  title: string;
  summary: string;
  intro: string;
  category: string;
  image: string;
  imageAlt: string;
  prepTime: string;
  cookTime: string;
  servings: string;
  difficulty: RecipeDifficulty;
  ingredients: RecipeIngredientGroup[];
  steps: string[];
  tips?: string[];
  nutrition?: NutritionInfo;
  related?: string[];
  publishedAt: string;
  updatedAt?: string;
  tags?: string[];
};

export type FoodArticle = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  image?: string;
  imageAlt?: string;
  sections: { heading: string; paragraphs: string[] }[];
  related?: string[];
  publishedAt: string;
  updatedAt?: string;
  readingMinutes?: number;
};

export type CookingContent =
  | { kind: "recipe"; slug: string; title: string; summary: string; publishedAt: string }
  | { kind: "article"; slug: string; title: string; summary: string; publishedAt: string };

export const cookingCategories: CookingCategory[] = [
  {
    slug: "dastoor-pokht",
    title: "دستور پخت غذاها",
    short: "دستورهای گام‌به‌گام",
    description:
      "دستورهای کامل با فهرست مواد اولیه، زمان پخت و مراحل روشن؛ برای پختن یک وعده‌ی خانگی بدون حدس و گمان.",
    icon: "pot",
  },
  {
    slug: "ghazahaye-sonati",
    title: "غذاهای سنتی ایرانی",
    short: "طعم خانه",
    description:
      "غذاهای ایرانی که نسل به نسل رسیده‌اند؛ از خورش‌ها و پلوها تا غذاهای محلی با جزئیات پخت.",
    icon: "heritage",
  },
  {
    slug: "ghazahaye-beynolmelali",
    title: "غذاهای بین‌المللی",
    short: "طعم‌های دنیا",
    description:
      "آشپزی فراتر از مرزها؛ دستورهایی از آشپزخانه‌های مختلف دنیا که با مواد در دسترس قابل تهیه‌اند.",
    icon: "globe",
  },
  {
    slug: "sobhane-va-mianvade",
    title: "صبحانه و میان‌وعده",
    short: "شروع روز",
    description:
      "ایده‌های ساده برای صبحانه و میان‌وعده‌های سبک؛ مناسب روزهای پرمشغله و برنامه‌های غذایی روزانه.",
    icon: "sunrise",
  },
  {
    slug: "desser-va-shirini",
    title: "دسر و شیرینی",
    short: "شیرین‌کام",
    description:
      "دسرها و شیرینی‌های خانگی با دستور دقیق؛ از دسرهای ساده تا شیرینی‌های مناسب مهمانی.",
    icon: "dessert",
  },
  {
    slug: "nooshidani",
    title: "نوشیدنی‌ها",
    short: "نوشیدنی خانگی",
    description:
      "نوشیدنی‌های گرم و سرد خانگی؛ دمنوش‌ها، شربت‌ها و نوشیدنی‌هایی که می‌شود در خانه آماده کرد.",
    icon: "cup",
  },
  {
    slug: "khavas-mavad-ghazayi",
    title: "خواص مواد غذایی",
    short: "شناخت مواد",
    description:
      "آشنایی با مواد اولیه، مواد مغذی و کاربردشان در آشپزی؛ با نگاه آموزشی و بدون ادعای درمانی.",
    icon: "leaf",
  },
  {
    slug: "taghzieh-va-sabk-zendegi",
    title: "تغذیه و سبک زندگی غذایی",
    short: "تعادل روزانه",
    description:
      "موضوع‌هایی درباره‌ی الگوهای غذایی متعادل، برنامه‌ریزی وعده‌ها و عادت‌های غذایی پایدار.",
    icon: "balance",
  },
];

/** دستورهای پخت منتشرشده. تا انتشار محتوای واقعی خالی می‌ماند. */
export const recipes: Recipe[] = [];

/** مقاله‌های آموزشی منتشرشده. تا انتشار محتوای واقعی خالی می‌ماند. */
export const foodArticles: FoodArticle[] = [];

export function getCookingCategory(slug: string) {
  return cookingCategories.find((category) => category.slug === slug);
}

export function getRecipe(slug: string) {
  return recipes.find((recipe) => recipe.slug === slug);
}

export function getFoodArticle(slug: string) {
  return foodArticles.find((article) => article.slug === slug);
}

export function recipesInCategory(slug: string) {
  return recipes.filter((recipe) => recipe.category === slug);
}

export function articlesInCategory(slug: string) {
  return foodArticles.filter((article) => article.category === slug);
}

export function categoryContentCount(slug: string) {
  return recipesInCategory(slug).length + articlesInCategory(slug).length;
}

export function relatedRecipes(recipe: Recipe, limit = 3) {
  const bySlug = (recipe.related ?? [])
    .map((slug) => recipes.find((item) => item.slug === slug))
    .filter((item): item is Recipe => Boolean(item));

  if (bySlug.length >= limit) return bySlug.slice(0, limit);

  const sameCategory = recipes.filter(
    (item) =>
      item.slug !== recipe.slug &&
      item.category === recipe.category &&
      !bySlug.some((picked) => picked.slug === item.slug)
  );

  return [...bySlug, ...sameCategory].slice(0, limit);
}
