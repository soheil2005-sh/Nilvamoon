/*
  ایمپورت نهایی ۱۷ مقاله‌ی تکمیل‌شده‌ی حرف‌های ش، ع و م + پاک‌سازی محتوای موجود.
  خروجی: src/data/dream-articles.generated.json (همان ساختار فعلی)
*/
import { readFile, writeFile, readdir } from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const FILES = {
  sh: path.join(ROOT, ".cloud-attachments", "60866a8f2e197c7adab4e1aec22a1090e20b70dbffeaf2fdf8c5a8d9fc32077c.txt"),
  eyn: path.join(ROOT, ".cloud-attachments", "7398aa911560127eab8f9de6cde51d40febd6a9443fa1da190af3f4893bf6d90.txt"),
  mim: path.join(ROOT, ".cloud-attachments", "2b5d00442affbb90b51ce9a56df2e206ed6b46ea0f2a71560a2d009ed4b06a38.txt"),
};
const OUT = path.join(ROOT, "src", "data", "dream-articles.generated.json");
const LIB = path.join(ROOT, "src", "data", "dream-library.ts");
const IMAGE_DIR = path.join(ROOT, "public", "images", "dream-symbols");

const ZWNJ = "\u200c";
const PUBLISHED_AT = "2026-12-25";

/* ------------------------------------------------------------------ */
/* Canonical symbol mapping (title -> existing slug/term in registry)  */
/* ------------------------------------------------------------------ */

const TITLE_MAP = {
  "شمع": { slug: "sham", term: "شمع" },
  "شیشه": { slug: "shisheh", term: "شیشه" },
  "شنا": { slug: "shena", term: "شنا" },
  "شیر (حیوان)": { slug: "shir-lion", term: "شیر" },
  "شیر (نوشیدنی)": { slug: "shir-milk", term: "شیر" },
  "عروسک": { slug: "aroosak", term: "عروسک" },
  "عروسی": { slug: "aroosi", term: "عروسی" },
  "عقرب": { slug: "aghrab", term: "عقرب" },
  "عسل": { slug: "asal", term: "عسل" },
  "مار": { slug: "mar", term: "مار" },
  "ماهی": { slug: "mahi", term: "ماهی" },
  "ماه نو": { slug: "mah-no", term: "ماه نو" },
  "ماه": { slug: "mah", term: "ماه" },
  "مرغ": { slug: "morgh", term: "مرغ" },
  "مرده": { slug: "mordeh", term: "مرده" },
  "مادر": { slug: "madar", term: "مادر" },
  "ماشین": { slug: "mashin", term: "ماشین" },
};

/* ------------------------------------------------------------------ */
/* Text utilities                                                      */
/* ------------------------------------------------------------------ */

function stripMd(value) {
  return String(value ?? "")
    .replace(/\*\*/g, "")
    .replace(/__/g, "")
    .replace(/\*/g, "")
    .replace(/`/g, "")
    .replace(/\u00a0/g, " ")
    .replace(/[ \t]+/g, " ")
    .trim();
}

const MI_EXCEPT = /^(میان|میراث|میل|میوه|میدان|میز|میزان|میلیون|میلیارد|مینا|میهن|میمون|میگو|میخ|میلاد|میرزا|میش|میله|میلی|میهمان|میگرن|میکا|میثاق|میکرو)/;
const HA_EXCEPT = new Set(["تنها", "آنها", "اینها", "رها", "بها"]);
const TAR_COMPARE = new Set(["دقیقتر", "قدرتمندتر", "رازآلودتر", "بزرگتر", "ضعیفتر", "جلوتر", "پرمعناتر", "بالاتر"]);
const HE_INDEFINITE = /^(اراده|خاطره|لحظه|پروژه|دوره|نشانه|ویژه|ماده|پرنده|بچه|فریبنده|زنده|پخته|فوتشده|شناختهشده|وسیله|جاده|گردونه|ستاره|سپرده|گوشه)ای$/;
const HE_Y_STEMS = new Set(["نشانه", "درباره", "خاطره", "تخلیه", "نماینده", "رابطه", "نتیجه", "نحوه", "زنانه", "خانه", "آینده", "اندازه", "مرحله", "کودکانه", "گوشه", "آینه", "مژده", "تغذیه", "نکته", "صدمه", "تجربه", "شیشه", "شانه", "سفره", "دوره", "مشغله", "جوجه", "خانواده", "رفته", "زاویه", "خطبه", "سایه", "ذخیره", "مشخصه", "پرنده", "روزمره", "پروژه", "وسیله", "پایگاه", "پایه", "لایه", "دایره", "ستاره", "نظریه", "حافظه", "شماره", "آرایه", "بهانه", "میانه", "شاخه", "رشته", "دره", "کره", "بچه", "پنجره", "نوشته", "دیده", "زنده", "برنده", "خنده", "بسته", "خسته", "دسته", "پله", "زمینه", "ریشه", "پیشینه", "اندیشه", "نشان‌دهنده", "نشاندهنده", "تعیین‌کننده", "تعیینکننده", "پرورش‌دهنده", "پرورشدهنده", "پیوسته", "خواسته", "آفریده", "پدیده", "فرضیه"]);

const WORD_FIX = {
  روانشناسی: `روان${ZWNJ}شناسی`,
  روانشناختی: `روان${ZWNJ}شناختی`,
  جمعبندی: `جمع${ZWNJ}بندی`,
  بهعنوان: `به${ZWNJ}عنوان`,
  بهصورت: `به${ZWNJ}صورت`,
  بهطور: `به${ZWNJ}طور`,
  بهویژه: `به${ZWNJ}ویژه`,
  بهخصوص: `به${ZWNJ}خصوص`,
  بهتدریج: `به${ZWNJ}تدریج`,
  بهرهمندی: `بهره${ZWNJ}مندی`,
  بهرهبرداری: `بهره${ZWNJ}برداری`,
  بهرهمند: `بهره${ZWNJ}مند`,
  بیاعتقادی: `بی${ZWNJ}اعتقادی`,
  بیاحتیاطی: `بی${ZWNJ}احتیاطی`,
  بیدردسر: `بی${ZWNJ}دردسر`,
  بیمیلی: `بی${ZWNJ}میلی`,
  بیقید: `بی${ZWNJ}قید`,
  بیپناهی: `بی${ZWNJ}پناهی`,
  بیاراده: `بی${ZWNJ}اراده`,
  بیآلایش: `بی${ZWNJ}آلایش`,
  بیآزار: `بی${ZWNJ}آزار`,
  بیخیال: `بی${ZWNJ}خیال`,
  بیفایده: `بی${ZWNJ}فایده`,
  بیارزش: `بی${ZWNJ}ارزش`,
  بیسامان: `بی${ZWNJ}سامان`,
  بیهدف: `بی${ZWNJ}هدف`,
  بیوقفه: `بی${ZWNJ}وقفه`,
  بینتیجه: `بی${ZWNJ}نتیجه`,
  بیاثر: `بی${ZWNJ}اثر`,
  بیحساب: `بی${ZWNJ}حساب`,
  بیآسیب: `بی${ZWNJ}آسیب`,
  بیهراس: `بی${ZWNJ}هراس`,
  بیتفاوتی: `بی${ZWNJ}تفاوتی`,
  بیحسی: `بی${ZWNJ}حسی`,
  بیمزه: `بی${ZWNJ}مزه`,
  بیپیرایه: `بی${ZWNJ}پیرایه`,
  بیسر: `بی${ZWNJ}سر`,
  بیتوجهی: `بی${ZWNJ}توجهی`,
  اسباببازی: `اسباب${ZWNJ}بازی`,
  اسباببازیها: `اسباب${ZWNJ}بازی${ZWNJ}ها`,
  کهنالگو: `کهن${ZWNJ}الگو`,
  کهنالگوهای: `کهن${ZWNJ}الگو${ZWNJ}های`,
  کهنالگویی: `کهن${ZWNJ}الگویی`,
  دلخوشکننده: `دلخوش${ZWNJ}کننده`,
  فوتشده: `فوت${ZWNJ}شده`,
  فوتشدهای: `فوت${ZWNJ}شده${ZWNJ}ای`,
  شناختهشده: `شناخته${ZWNJ}شده`,
  شناختهشدهای: `شناخته${ZWNJ}شده${ZWNJ}ای`,
  بهپایانرسیدهی: `به${ZWNJ}پایان${ZWNJ}رسیده${ZWNJ}ی`,
  پیشبینی: `پیش${ZWNJ}بینی`,
  هماهنگاند: `هماهنگ${ZWNJ}اند`,
  بیخروج: `بی${ZWNJ}خروج`,
  خوشیمن: `خوش${ZWNJ}یمن`,
  خوشیمنترین: `خوش${ZWNJ}یمن${ZWNJ}ترین`,
};

function fixWord(word) {
  if (WORD_FIX[word]) return WORD_FIX[word];
  if (!word.includes(ZWNJ)) {
    const pre = word.match(/^(نمی|برمی|درمی|ورمی|فرومی|بازمی)(.+)$/);
    if (pre && pre[2].length >= 2) return `${pre[1]}${ZWNJ}${pre[2]}`;
    if (word.startsWith("می") && word.length > 3 && !MI_EXCEPT.test(word)) {
      return `می${ZWNJ}${word.slice(2)}`;
    }
    if (HE_INDEFINITE.test(word)) {
      return `${word.slice(0, -2)}${ZWNJ}ای`;
    }
    if (word.endsWith("هی") && word.length > 3) {
      const stem = word.slice(0, -1);
      if (HE_Y_STEMS.has(stem)) return `${stem}${ZWNJ}ی`;
    }
    if (word.endsWith("هایی") && word.length > 5) {
      return `${word.slice(0, -4)}${ZWNJ}هایی`;
    }
    if (word.endsWith("هاید") && word.length > 4) {
      return `${word.slice(0, -3)}${ZWNJ}اید`;
    }
    if (word.endsWith("ترین") && word.length > 5 && word !== "ویترین") {
      return `${word.slice(0, -4)}${ZWNJ}ترین`;
    }
    if (TAR_COMPARE.has(word)) return `${word.slice(0, -2)}${ZWNJ}تر`;
    if (word.endsWith("های") && word.length > 4 && !HA_EXCEPT.has(word)) {
      return `${word.slice(0, -3)}${ZWNJ}های`;
    }
    if (word.endsWith("ها") && word.length > 3 && !HA_EXCEPT.has(word)) {
      return `${word.slice(0, -2)}${ZWNJ}ها`;
    }
  }
  return word;
}

function normalizeTypography(text) {
  let s = stripMd(text);
  s = s.replace(/[\u0621-\u063A\u0641-\u064A\u066E-\u06D3\u200c]+/g, (w) => fixWord(w));
  s = s
    .replace(/\u200c{2,}/g, ZWNJ)
    .replace(/\s+([،؛:؟!.])/g, "$1")
    .replace(/([،؛:])\s*/g, "$1 ")
    .replace(/([.!؟])\1+/g, "$1")
    .replace(/،\s*،+/g, "،")
    .replace(/\s{2,}/g, " ")
    .replace(/^[،؛:.\s]+/, "")
    .trim();
  return s;
}

const PHRASE_REPLACEMENTS = [
  [/روایت‌های منسوب به\s*/g, "روایت‌های "],
  [/روایت منسوب به\s*/g, "روایت "],
  [/تعبیرهای منسوب به\s*/g, "تعبیرهای "],
  [/تعبیر منسوب به\s*/g, "تعبیر "],
  [/در تعبیرهای منسوب به\s*/g, "در تعبیرهای "],
  [/در نقل‌های منسوب به\s*/g, "در نقل‌های "],
  [/بنا بر روایت منسوب به\s*/g, "بنا بر روایت "],
  [/روایت‌های منسوب\s*/g, "روایت‌های "],
  [/منسوب به\s*/g, ""],
  [/منسوب\s*/g, ""],
  [/مجموعه‌های تعبیر خواب تعبیر خواب/g, "مجموعه‌های تعبیر خواب"],
  [/منابع و مطالعه بیشتر/g, "منابع"],
  [/مطالب مرتبط در نیلوامون/g, "مطالب مرتبط"],
  [/حضرت یوسف \(ع\)،\s*/g, ""],
  [/،\s*حضرت یوسف \(ع\)/g, ""],
  [/یوسف نبی \(ع\) این حالت را نیکو می‌داند\.?/g, ""],
  [/حضرت یوسف \(ع\) این حالت را نشانه‌ی خیر و پاکی می‌داند\.?/g, ""],
  [/{\s*ZWNJ\s*}/g, " "],
];

function applyPhraseReplacements(text) {
  let s = String(text ?? "");
  for (const [re, rep] of PHRASE_REPLACEMENTS) s = s.replace(re, rep);
  return s;
}

const ARTIFACT_RE = [
  /مقاله\s+\S+\s+کامل شد/,
  /آماده ادامه/,
  /در پاسخ بعدی/,
  /برای ادامه( بگو|،|،)/,
  /وضعیت نهایی/,
  /هر هشت مقاله/,
  /فایل\s*Markdown/i,
  /پایان مقاله/,
  /در ادامه،? مقاله/,
  /نام فایل/,
  /اسلاگ انگلیسی/,
  /کلمه کلیدی/,
  /کلیدواژه/,
  /نشانی پیشنهادی/,
  /\bTODO\b/i,
  /\bplaceholder\b/i,
  /^(gemini|grok|kimi|claude|deep\s?seek)\s*:/i,
  /^---+/,
  /^\*\*نام فایل/,
];

const DEFENSIVE_RE = [
  /این ادعا رد می‌شود/,
  /من مطمئن نیستم/,
  /سند استواری ندارد/,
  /نمی‌توان با قطعیت/,
  /ممکن است خرافه/,
  /در منابع چیزی ثبت نشده/,
  /گردآوری‌های متأخر/,
  /نقل‌قول قطعی/,
  /انتساب تاریخی/,
  /قابل اثبات نیست/,
  /چندان روشن نیست/,
  /ادعایی درباره حقیقت دینی/,
  /به‌طور قطعی نمی‌توان/,
  /جدا نگه داشته می‌شوند/,
  /با احتیاط بررسی شود/,
  /ویرایش انتقادی/,
  /اطلاعیه دانشگاه آمریکایی بیروت/,
  /به اشتباه به ابن‌سیرین نسبت داده می‌شد/,
];

function isArtifactLine(line) {
  const t = stripMd(line);
  if (!t) return true;
  return ARTIFACT_RE.some((re) => re.test(t));
}

function splitSentences(text) {
  return String(text)
    .replace(/\n+/g, " ")
    .split(/(?<=[.!؟?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function cleanSentence(sentence) {
  let s = applyPhraseReplacements(sentence);
  if (ARTIFACT_RE.some((re) => re.test(s))) return "";
  if (DEFENSIVE_RE.some((re) => re.test(s))) return "";
  return s;
}

function cleanParagraph(text) {
  const out = [];
  for (const sentence of splitSentences(stripMd(text))) {
    const cleaned = cleanSentence(sentence);
    if (cleaned) out.push(cleaned);
  }
  return normalizeTypography(out.join(" "));
}

function cleanParagraphs(list) {
  const seen = new Set();
  const out = [];
  for (const item of list || []) {
    const p = cleanParagraph(item);
    if (!p || p.length < 2) continue;
    const key = p.slice(0, 120);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(p);
  }
  return out;
}

function normalizeTitle(text) {
  let s = applyPhraseReplacements(stripMd(text));
  s = normalizeTypography(s);
  return s.replace(/^تعبیر خواب\s+/, "").trim() || s;
}

/* ------------------------------------------------------------------ */
/* Parsing helpers                                                     */
/* ------------------------------------------------------------------ */

const META_LINE_RE = /^\*\*([^*]+?):\*\*\s*(.*)$/;

function readMetaLine(line, meta) {
  const m = String(line).trim().match(META_LINE_RE);
  if (!m) return false;
  const key = m[1].trim();
  const value = stripMd(m[2]);
  if (!/سئو|SEO|متا|Meta|اسلاگ|Slug|کلیدواژه|Keywords|URL|آدرس|اصلی|نام فایل|نشانی/.test(key)) return false;
  meta[key] = value;
  return true;
}

function parseParagraphs(lines) {
  const paragraphs = [];
  let current = [];
  const flush = () => {
    if (current.length) {
      const text = current.join(" ").replace(/\s+/g, " ").trim();
      if (text) paragraphs.push(text);
      current = [];
    }
  };
  for (const rawLine of lines) {
    const line = rawLine.replace(/\u00a0/g, " ").trim();
    if (!line) {
      flush();
      continue;
    }
    if (isArtifactLine(line)) continue;
    if (readMetaLine(line, {})) continue;
    if (/^#{1,6}\s+/.test(line)) continue;
    if (/^\s*\|.*\|\s*$/.test(line) || /^\s*\|?[\s:-]+\|[\s|:-]*$/.test(line)) continue;
    if (/^\s*[-*•]\s+/.test(line)) {
      flush();
      paragraphs.push(line.replace(/^\s*[-*•]\s+/, "").trim());
      continue;
    }
    current.push(line);
  }
  flush();
  return paragraphs;
}

function splitH3(lines) {
  const starts = [];
  lines.forEach((l, i) => {
    if (/^###\s+/.test(l)) starts.push(i);
  });
  const subsections = [];
  const direct = parseParagraphs(lines.slice(0, starts[0] ?? lines.length));
  starts.forEach((start, idx) => {
    const end = idx + 1 < starts.length ? starts[idx + 1] : lines.length;
    subsections.push({
      title: lines[start].replace(/^###\s+/, "").trim(),
      paragraphs: parseParagraphs(lines.slice(start + 1, end)),
    });
  });
  return { direct, subsections };
}

function parseFaq(lines) {
  const items = [];
  let current = null;
  const flush = () => {
    if (!current) return;
    const answer = normalizeTypography(current.answer.join(" "));
    if (current.question && answer) items.push({ question: current.question, answer });
    current = null;
  };
  for (const rawLine of lines) {
    const line = rawLine.replace(/\u00a0/g, " ").trim();
    if (!line || isArtifactLine(line)) continue;
    if (readMetaLine(line, {})) continue;
    const bold = line.match(/^\*\*(.+?)\*\*\s*(.*)$/);
    if (bold && /[؟?]/.test(bold[1])) {
      flush();
      let q = applyPhraseReplacements(stripMd(bold[1]))
        .replace(/^[۰-۹0-9]+\s*[.\-)]\s*/, "")
        .replace(/[:：]\s*$/, "")
        .trim();
      if (!/[؟?]$/.test(q)) q += "؟";
      q = normalizeTypography(q.replace(/\?$/, "؟"));
      current = { question: q, answer: bold[2].trim() ? [bold[2].trim()] : [] };
      continue;
    }
    if (!bold && /[؟?]\s*$/.test(stripMd(line)) && stripMd(line).length <= 160) {
      flush();
      const q = normalizeTypography(applyPhraseReplacements(stripMd(line)).replace(/\?$/, "؟"));
      current = { question: q, answer: [] };
      continue;
    }
    if (current) current.answer.push(line);
  }
  flush();

  const seen = new Set();
  const out = [];
  for (const item of items) {
    const answer = cleanParagraph(item.answer);
    const question = cleanSentence(item.question);
    if (!question || !answer) continue;
    const key = question.replace(/\s+/g, " ");
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ question, answer });
  }
  return out;
}

function cleanSubTitle(title, term) {
  let s = normalizeTitle(title);
  s = s.replace(new RegExp(`^تعبیر\\s+(?:خواب\\s+)?${escapeRegExp(term)}\\s+از\\s+(?:دیدگاه|نظر)\\s+`), "");
  s = s.replace(/^تعبیر\s+(?:خواب\s+)?[^ ]+\s+از\s+(?:دیدگاه|نظر)\s+/, "");
  s = s.replace(/^از\s+(?:دیدگاه|نظر)\s+/, "");
  s = s.replace(/^نظر\s+/, "");
  s = s.replace(/^از نگاه\s+/, "");
  return s.replace(/\s+/g, " ").trim();
}

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function cleanScenarios(items) {
  const seen = new Set();
  const out = [];
  for (const item of items || []) {
    let title = normalizeTitle(item.title);
    title = title.replace(/^تعبیر خواب\s+/, "").trim();
    const text = cleanParagraphs(String(item.text || "").split(/\n+/)).join("\n");
    if (!title || !text) continue;
    const key = title.replace(/\s+/g, " ");
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ title, text });
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* Article block parser                                                */
/* ------------------------------------------------------------------ */

function parseArticleBlock(block) {
  const rawLines = block.replace(/\r/g, "").split("\n");
  const h1 = rawLines[0].replace(/^#\s+/, "").trim();
  let title = h1.replace(/^[۰-۹0-9]+\.\s*/, "").replace(/^تعبیر خواب\s+/, "").replace(/\|.*$/, "").trim();
  title = stripMd(title);
  const mapping = TITLE_MAP[title];
  if (!mapping) {
    console.error("UNMAPPED ARTICLE TITLE:", JSON.stringify(title));
    return null;
  }
  const { slug, term } = mapping;

  const meta = {};
  const h2s = [];
  let current = null;

  for (let i = 1; i < rawLines.length; i += 1) {
    const line = rawLines[i].replace(/\u00a0/g, " ").trimEnd();
    if (/^##\s+/.test(line)) {
      current = { title: line.replace(/^##\s+/, "").trim(), lines: [] };
      h2s.push(current);
      continue;
    }
    if (readMetaLine(line, meta)) continue;
    if (current) current.lines.push(line);
  }

  const sections = [];
  let introParas = [];
  let grouped = null;

  const pushGrouped = (titleText) => {
    if (grouped) return grouped;
    let id = "classical";
    if (sections.some((s) => s.id === id)) id = "interpreters";
    grouped = { id, title: titleText, kind: "grouped", subsections: [] };
    sections.push(grouped);
    return grouped;
  };

  for (const h2 of h2s) {
    const titleRaw = h2.title.trim();
    const titleNorm = normalizeTitle(titleRaw);
    const { direct, subsections } = splitH3(h2.lines);

    if (/^اطلاعات سئو/.test(titleRaw)) {
      continue;
    }

    if (/^مقدمه$/.test(titleRaw)) {
      const paragraphs = cleanParagraphs(parseParagraphs(h2.lines));
      if (paragraphs.length) {
        introParas = paragraphs;
        sections.push({ id: "intro", title: "مقدمه", kind: "intro", paragraphs });
      }
      continue;
    }

    if (/تعبیر کلی|معنای کلی|معنای خواب/.test(titleRaw)) {
      const paragraphs = cleanParagraphs(parseParagraphs(h2.lines));
      if (paragraphs.length) {
        sections.push({ id: "meaning", title: titleNorm, kind: "text", paragraphs });
      }
      continue;
    }

    if (/روان\s*شناس/.test(titleRaw)) {
      const paragraphs = cleanParagraphs(parseParagraphs(h2.lines));
      if (paragraphs.length) {
        sections.push({
          id: "psychology",
          title: `تعبیر روان${ZWNJ}شناختی خواب ${term}`,
          kind: "text",
          paragraphs,
        });
      }
      continue;
    }

    if (/پرسش/.test(titleRaw)) {
      const faq = parseFaq(h2.lines);
      if (faq.length) {
        sections.push({ id: "faq", title: titleNorm, kind: "faq", faq });
      }
      continue;
    }

    if (/جمع‌بندی|جمعبندی|نتیجه‌گیری/.test(titleRaw)) {
      const lines = h2.lines.filter((l) => !/مطالب مرتبط/.test(stripMd(l)));
      const paragraphs = cleanParagraphs(parseParagraphs(lines));
      if (paragraphs.length) {
        sections.push({
          id: "conclusion",
          title: /نتیجه‌گیری/.test(titleNorm) ? "نتیجه‌گیری" : `جمع${ZWNJ}بندی`,
          kind: "conclusion",
          paragraphs,
        });
      }
      continue;
    }

    if (/^منابع/.test(titleRaw)) {
      continue; // references are managed explicitly by the allowlist below
    }

    if (/^تعبیر .+ از دیدگاه معبران/.test(titleRaw) && subsections.length) {
      const target = pushGrouped(`تعبیر خواب ${term} از دیدگاه معبران`);
      for (const sub of subsections) {
        const subTitle = cleanSubTitle(sub.title, term);
        const paragraphs = cleanParagraphs(sub.paragraphs);
        if (!subTitle || !paragraphs.length) continue;
        if (/یوسف/.test(subTitle)) continue;
        const existing = target.subsections.find((x) => x.title === subTitle);
        if (existing) existing.paragraphs.push(...paragraphs.filter((p) => !existing.paragraphs.includes(p)));
        else target.subsections.push({ title: subTitle, paragraphs });
      }
      continue;
    }

    if (/^تعبیر خواب .+ از دیدگاه (.+)$/.test(titleRaw)) {
      const person = cleanSubTitle(titleRaw.replace(/^تعبیر خواب /, ""), term)
        .replace(new RegExp(`^${escapeRegExp(term)}\\s+`), "")
        .replace(/^از دیدگاه\s+/, "")
        .trim();
      // detect interpreter name from the raw heading "تعبیر خواب X از دیدگاه Y"
      const m = titleRaw.match(/از دیدگاه\s+(.+)$/);
      const name = m ? normalizeTypography(applyPhraseReplacements(m[1])) : person;
      if (/یوسف/.test(name)) continue;
      const paragraphs = cleanParagraphs(parseParagraphs(h2.lines));
      if (!paragraphs.length) continue;
      const target = pushGrouped(`تعبیر خواب ${term} از دیدگاه معبران`);
      const existing = target.subsections.find((x) => x.title === name);
      if (existing) existing.paragraphs.push(...paragraphs.filter((p) => !existing.paragraphs.includes(p)));
      else target.subsections.push({ title: name, paragraphs });
      continue;
    }

    if (/حالت‌ها|حالتهای|حالت ها|صحنه‌ها|بر اساس جزئیات/.test(titleRaw) && subsections.length) {
      const scenarios = cleanScenarios(
        subsections.map((sub) => ({
          title: sub.title,
          text: cleanParagraphs(sub.paragraphs).join("\n"),
        }))
      );
      if (scenarios.length) {
        sections.push({
          id: "scenarios",
          title: titleNorm,
          kind: "scenarios",
          scenarios,
        });
      }
      continue;
    }

    if (subsections.length) {
      const subList = subsections
        .map((sub) => ({
          title: cleanSubTitle(sub.title, term),
          paragraphs: cleanParagraphs(sub.paragraphs),
        }))
        .filter((sub) => sub.title && sub.paragraphs.length);
      if (subList.length) {
        sections.push({
          id: `section-${sections.length + 1}`,
          title: titleNorm,
          kind: "grouped",
          ...(cleanParagraphs(direct).length ? { paragraphs: cleanParagraphs(direct) } : {}),
          subsections: subList,
        });
      }
      continue;
    }

    const paragraphs = cleanParagraphs(parseParagraphs(h2.lines));
    if (paragraphs.length) {
      sections.push({
        id: `section-${sections.length + 1}`,
        title: titleNorm,
        kind: "text",
        paragraphs,
      });
    }
  }

  // Remove interpreter group if it ended up empty
  for (let i = sections.length - 1; i >= 0; i -= 1) {
    const s = sections[i];
    if (s.kind === "grouped" && !(s.subsections || []).length && !(s.paragraphs || []).length) {
      sections.splice(i, 1);
    }
  }

  // Ensure unique sequential ids for extra sections
  const used = new Set();
  let extra = 1;
  for (const s of sections) {
    if (/^section-/.test(s.id) || used.has(s.id)) {
      let id;
      do {
        id = `section-${extra++}`;
      } while (used.has(id));
      s.id = id;
    }
    used.add(s.id);
  }

  const seoTitle = stripMd(meta["عنوان سئو"] || meta["SEO Title"] || meta["عنوان اصلی"] || "");
  const titleTail = deriveTitleTail(seoTitle);
  const introText = introParas.join("\n");
  const metaDescription =
    normalizeTypography(applyPhraseReplacements(stripMd(meta["توضیحات متا"] || meta["Meta Description"] || ""))) ||
    fallbackMetaDescription(term, introParas, titleTail);
  const excerpt = makeExcerpt(introParas);

  const article = {
    slug,
    term,
    titleTail,
    metaDescription,
    excerpt,
    intro: introText,
    publishedAt: PUBLISHED_AT,
    article: sections,
  };

  return { article, meta, seoTitle };
}

function deriveTitleTail(seoTitle) {
  const t = stripMd(seoTitle).replace(/^تعبیر خواب\s+/, "").trim();
  const m = t.match(/[؛|]\s*(.+)$/);
  if (m && m[1].trim().length <= 120) return normalizeTypography(m[1].trim());
  return "معنای خواب و حالت‌های مختلف";
}

function makeExcerpt(introParagraphs) {
  const first = (introParagraphs[0] || "").trim();
  if (!first) return "";
  const sentences = first.split(/(?<=[.!؟])\s+/).filter(Boolean);
  let out = sentences[0] || first;
  if (out.length < 110 && sentences[1]) out += ` ${sentences[1]}`;
  if (out.length > 240) out = `${out.slice(0, 237).trim()}…`;
  return out;
}

function fallbackMetaDescription(term, introParagraphs, titleTail) {
  const excerpt = makeExcerpt(introParagraphs);
  if (excerpt && excerpt.length >= 40) return excerpt.slice(0, 280);
  return `تعبیر خواب ${term}؛ ${titleTail}.`;
}

/* ------------------------------------------------------------------ */
/* Editorial overrides for the 17 new articles                         */
/* ------------------------------------------------------------------ */

function findSection(article, predicate) {
  return (article.article || []).find(predicate);
}

function replaceInArticle(article, rules) {
  const walk = (value, key) => {
    if (typeof value === "string") {
      if (key === "id" || key === "kind" || key === "slug" || key === "url" || key === "publishedAt") return value;
      let s = value;
      for (const [from, to] of rules) {
        if (typeof from === "string") s = s.split(from).join(to);
        else s = s.replace(from, to);
      }
      return s;
    }
    if (Array.isArray(value)) return value.map((v) => walk(v));
    if (value && typeof value === "object") {
      const out = {};
      for (const [k, v] of Object.entries(value)) out[k] = walk(v, k);
      return out;
    }
    return value;
  };
  return walk(article);
}

const NEW_OVERRIDES = {
  sham(article) {
    const intro = findSection(article, (s) => s.kind === "intro");
    if (intro) {
      intro.paragraphs = [
        "شمع در خواب بیشتر با روشنایی، امید، دانایی و رابطه پیوند دارد. شمع روشن معمولاً از نعمت، عزت و گشایش می‌گوید و شمع خاموش یا در حال تمام شدن، از نگرانی درباره‌ی چیزی ارزشمند. رفتار شما با شعله هم مهم است: روشن کردن، نگه داشتن یا فوت کردن شمع، تعبیر را عوض می‌کند.",
        "در این مطلب، تعبیر شمع را از نگاه ابن‌سیرین و معبران معاصر، سپس تعبیر روان‌شناختی و حالت‌های مختلف دیدن شمع در خواب می‌خوانید.",
      ];
    }
    const culture = findSection(article, (s) => /فرهنگ/.test(s.title || ""));
    if (culture) {
      culture.paragraphs = [
        "شمع در ادبیات فارسی نماد عاشق فداکار است؛ «شمع و پروانه» در بوستان سعدی آمده و بر یک پایه‌شمعی ایرانی در موزه‌ی متروپولیتن هم نقش بسته است. شمع در سفره‌ی هفت‌سین، زیارتگاه‌ها و مراسم یادبود هم حضور دارد؛ بنابراین بپرسید شمع خوابتان به کدام مناسبت نزدیک بود.",
      ];
    }
    const sources = {
      id: "sources",
      title: "منابع",
      kind: "sources",
      references: [
        { title: "A. Shapur Shahbazi, “Haft Sīn,” Encyclopaedia Iranica.", url: "https://iranicaonline.org/articles/haft-sin" },
        { title: "The Metropolitan Museum of Art, “Candlestick”.", url: "https://www.metmuseum.org/art/collection/search/448240" },
      ],
    };
    article.article = article.article.filter((s) => s.kind !== "sources");
    article.article.push(sources);
    return article;
  },

  shisheh(article) {
    const classical = findSection(article, (s) => s.kind === "grouped");
    if (classical) {
      classical.subsections = (classical.subsections || []).filter((sub) => !/تشبیه زنان/.test(sub.title));
      for (const sub of classical.subsections) {
        if (/ابن‌سیرین/.test(sub.title)) {
          sub.paragraphs = [
            "در تعبیرهایی که از ابن‌سیرین نقل می‌شود، دیدن شیشه در خواب به زن تعبیر شده است. شیشه به دلیل شفافیت و شکنندگی‌اش با ظرافت، حساسیت و مرزهای ظریف پیوند داده می‌شود.",
          ];
        }
        if (/معبران معاصر/.test(sub.title)) {
          sub.paragraphs = [
            "منوچهر مطیعی تهرانی می‌گوید اگر در خواب فقط شیشه ببینید، باید دید درون شیشه چیست یا برای چه هدفی فراهم آمده است؛ خودِ شیشه کافی نیست و محتوا و کاربرد آن تعبیر را کامل می‌کند. به گفته‌ی او شیشه‌ی سیاه خوب نیست.",
          ];
        }
      }
    }
    const sources = {
      id: "sources",
      title: "منابع",
      kind: "sources",
      references: [
        { title: "“Glass,” Encyclopaedia Iranica.", url: "https://www.iranicaonline.org/articles/glass" },
        {
          title: "Jens Kröger, Nishapur: Glass of the Early Islamic Period, The Metropolitan Museum of Art (1995).",
          url: "https://www.metmuseum.org/art/metpublications/nishapur_glass_of_the_early_islamic_period",
        },
      ],
    };
    article.article = article.article.filter((s) => s.kind !== "sources");
    article.article.push(sources);
    return article;
  },

  shena(article) {
    const scen = findSection(article, (s) => s.kind === "scenarios");
    if (scen) {
      scen.scenarios = (scen.scenarios || []).filter((sc) => !/دختر مجرد.*باردار/.test(sc.title));
    }
    return article;
  },

  "shir-lion"(article) {
    const culture = findSection(article, (s) => /فرهنگ و تاریخ/.test(s.title || ""));
    if (culture) {
      culture.paragraphs = [
        "شیر در فرهنگ ایرانی نماد شجاعت، شکوه و شاهی است و در نقش‌برجسته‌ها، پرچم و ادبیات فارسی جای دارد. شیر آسیایی امروز در ایران زیستگاه طبیعی ندارد و بیشتر تصویر فرهنگی آن در ذهن ما زنده است.",
      ];
    }
    article.article = article.article.filter((s) => s.kind !== "sources");
    return article;
  },

  "shir-milk"(article) {
    article.article = article.article.filter((s) => s.kind !== "sources");
    article.article.push({
      id: "sources",
      title: "منابع",
      kind: "sources",
      references: [
        { title: "صحیح بخاری، کتاب التعبیر، «باب اللبن»، حدیث ۷۰۰۶.", url: "https://sunnah.com/bukhari:7006" },
        { title: "قرآن کریم، سوره نحل، آیه ۶۶؛ سوره محمد، آیه ۱۵." },
      ],
    });
    return article;
  },

  aroosak(article) {
    article = replaceInArticle(article, [
      ["حضرت یوسف (ع) عروسک را به نیرنگ و دروغ مربوط می‌کند.", ""],
      [
        /عروسک بیمار: نشانه‌ی بیماری\.?/g,
        "عروسک بیمار: نشانه‌ی نگرانی درباره‌ی سلامت یا ضعف در یک وضعیت.",
      ],
      [
        /عروسک شکسته: نشانه‌ی مرگ یا پایان یک دوره\.?/g,
        "عروسک شکسته: نشانه‌ی پایان یک دوره یا تغییر در وضعیت.",
      ],
      [
        "دیدن عروسک شکسته نشانه‌ی آن است که مرگ قلب شما را با درد و اندوه از هم می‌درد.",
        "دیدن عروسک شکسته در نگاه آنلی بیتون با درد و اندوه قلبی پیوند دارد و در تعبیرهای سنتی به پایان یک تصویر آرمانی اشاره می‌کند.",
      ],
      [
        /عروسک بیمار نشانه‌ی بیماری و عروسک شکسته نشانه‌ی مرگ یا پایان یک دوره است\.?/g,
        "عروسک بیمار به نگرانی درباره‌ی سلامت یا ضعف در یک وضعیت و عروسک شکسته به پایان یک دوره یا تغییر وضعیت اشاره دارد.",
      ],
      ["نشانه‌ی **مرگ** یا پایان یک دوره", "نشانه‌ی **پایان یک دوره یا تغییر در وضعیت**"],
      ["عروسک شکسته: نشانه‌ی **مرگ** یا پایان یک دوره", "عروسک شکسته: نشانه‌ی **پایان یک دوره یا تغییر در وضعیت**"],
      ["نشانه‌ی مرگ یا پایان یک دوره", "نشانه‌ی پایان یک دوره یا تغییر در وضعیت"],
      ["نشانه‌ی **بیماری**", "نشانه‌ی **نگرانی درباره‌ی سلامت یا ضعف در یک وضعیت**"],
      ["نشانه‌ی بیماری", "نشانه‌ی نگرانی درباره‌ی سلامت یا ضعف در یک وضعیت"],
      ["در روایت منسوب به امام صادق (ع)", "در روایت امام جعفر صادق (ع)"],
    ]);
    article.article = article.article.filter((s) => s.kind !== "sources");
    return article;
  },

  aroosi(article) {
    article = replaceInArticle(article, [
      [/و حضرت یوسف \(ع\)/g, ""],
      [/ابراهیم کرمانی و حضرت یوسف \(ع\)/g, "ابراهیم کرمانی"],
      ["به **غم، مصیبت یا پایان یک دوره**", "به **غم یا پایان یک دوره**"],
      ["به غم، مصیبت یا پایان یک دوره", "به غم یا پایان یک دوره"],
      ["ابراهیم کرمانی عروسی با موسیقی را نشانه‌ی مصیبت می‌داند", "ابراهیم کرمانی عروسی با موسیقی را نشانه‌ی آشفتگی می‌داند"],
      [
        "ابراهیم کرمانی به نوع مراسم توجه دارد. از نگاه او اگر کسی در خواب عروسی را با چنگ و نای (موسیقی و ساز) ببیند، دلیل مصیبت است.",
        "ابراهیم کرمانی به نوع مراسم توجه دارد. از نگاه او اگر کسی در خواب عروسی را با چنگ و نای (موسیقی و ساز) ببیند، در تعبیرهای سنتی این حالت به آشفتگی و دشواری در آن جمع اشاره می‌کند.",
      ],
      [
        "ازدواج با مرد کهنسال نشانه‌ی مشکلات فراوان و مصیبت است.",
        "ازدواج با مرد کهنسال در تعبیرهای سنتی به دشواری و اختلاف نظر اشاره می‌کند.",
      ],
      [
        "عروسی با ساز و آواز و هیاهو، در نگاه ابراهیم کرمانی به مصیبت یا واقع‌های ناگوار تعبیر می‌شود. اگر موسیقی آرام باشد، شدت منفی بودن آن کمتر است.",
        "عروسی با ساز و آواز و هیاهو، در تعبیرهای سنتی ابراهیم کرمانی به آشفتگی و دشواری در آن موقعیت تعبیر می‌شود. اگر موسیقی آرام باشد، شدت ناخوشایند بودن آن کمتر است.",
      ],
      [
        "خیر. در نگاه برخی معبران مانند مطیعی تهرانی، عروسی در خواب به عزا و مصیبت تعبیر شده است. اما امام صادق (ع) و آنلی بیتون نگاه مثبت‌تری دارند. حال جشن و شناخت عروس و داماد تعیین‌کننده است.",
        "در تعبیرهای سنتی، برخی معبران مانند مطیعی تهرانی عروسی را ناخوشایند دانسته‌اند، اما امام جعفر صادق (ع) و آنلی بیتون نگاه مثبت‌تری دارند. حال جشن و شناخت عروس و داماد تعیین‌کننده است.",
      ],
      ["نشانه‌ی مصیبت می‌داند", "نشانه‌ی آشفتگی می‌داند"],
      [/مصیبت/g, "آشفتگی"],
      [/عزا/g, "اندوه"],
      [
        "اگر کسی در خواب ببیند که **زن می‌خواهد اما او را نمی‌بیند و نامش را نمی‌داند**، نشانه‌ی آن است که **اجلش نزدیک شده است**.",
        "اگر کسی در خواب ببیند که **زن می‌خواهد اما او را نمی‌بیند و نامش را نمی‌داند**، در تعبیرهای سنتی به **دگرگونی بزرگ در زندگی و توجه به پایان یک دوره** تعبیر می‌شود.",
      ],
      ["اجلش نزدیک شده است", "دگرگونی بزرگی در زندگی در پیش است"],
      ["نزدیک بودن اجل", "دگرگونی بزرگ در زندگی و ابهام در آینده"],
      ["نزدیک بودن پایان عمر", "ابهام و دگرگونی در آینده"],
      ["پایان عمر یا پایان یک دوره", "پایان یک دوره و دگرگونی در زندگی"],
      ["**مصیبت یا واقعه‌ی ناگوار**", "**آشفتگی و دشواری در آن موقعیت**"],
      ["مصیبت یا واقعه‌ی ناگوار", "آشفتگی و دشواری در آن موقعیت"],
      ["به مصیبت یا واقعه‌ی ناگوار تعبیر می‌شود", "در تعبیرهای سنتی به آشفتگی و دشواری در آن موقعیت تعبیر می‌شود"],
      ["دلیل **مصیبت** است", "در تعبیرهای سنتی به **آشفتگی و دشواری** اشاره می‌کند"],
      ["نشانه‌ی **مشکلات و عزا** است", "نشانه‌ی **مشکلات و اندوه** است"],
      ["به **نزدیک بودن اجل** تعبیر می‌کنند", "به **دگرگونی بزرگ در زندگی و ابهام در آینده** تعبیر می‌کنند"],
      ["در روایتها به **نزدیک بودن پایان عمر یا ابهام در آینده** تعبیر شده است", "در روایت‌ها به **ابهام و دگرگونی در آینده** تعبیر شده است"],
      ["به **زایمان آسان و سلامتی نوزاد** تعبیر می‌شود", "به **آرامش و خبر خوش درباره‌ی فرزند** تعبیر می‌شود"],
      ["به **زایمان آسان و سلامتی نوزاد**", "به **آرامش و خبر خوش درباره‌ی فرزند**"],
      ["به **ازدواج نزدیک، شروع رابطه‌ای تازه یا ورود به مرحله‌ای جدید** تعبیر می‌شود", "به **گشایش در پیوند و شروع یک رابطه‌ی تازه** تعبیر می‌شود"],
      ["برای **زن باردار**، به **زایمان آسان و سلامتی نوزاد**", "برای **زن باردار**، به **خبر خوش و آرامش درباره‌ی فرزند**"],
      ["در نگاه ابراهیم کرمانی و حضرت یوسف (ع) به **مصیبت یا واقعهای ناگوار** تعبیر میشود", "در تعبیرهای سنتی ابراهیم کرمانی به **آشفتگی و دشواری در آن موقعیت** تعبیر می‌شود"],
      ["عروسی با ساز و آواز و هیاهو، در نگاه ابراهیم کرمانی و حضرت یوسف (ع) به مصیبت یا واقعهای ناگوار تعبیر میشود.", "عروسی با ساز و آواز و هیاهو، در تعبیرهای سنتی ابراهیم کرمانی به آشفتگی و دشواری در آن موقعیت تعبیر می‌شود."],
      ["در نگاه ابراهیم کرمانی و حضرت یوسف (ع) به مصیبت یا واقعهای ناگوار تعبیر میشود", "در تعبیرهای سنتی ابراهیم کرمانی به آشفتگی و دشواری در آن موقعیت تعبیر میشود"],
      ["حضرت یوسف (ع) این حالت را نشانه‌ی **خیر و پاکی** می‌داند.", ""],
      ["حضرت یوسف (ع) این حالت را نشانه‌ی خیر و پاکی می‌داند.", ""],
      ["ابن سیرین و نابلسی آن را به **نزدیک بودن اجل** تعبیر می‌کنند.", "ابن سیرین و نابلسی آن را به **دگرگونی بزرگ در زندگی و ابهام در آینده** تعبیر می‌کنند."],
      ["آنلی بیتون لباس سیاه در مراسم عروسی را نشانه‌ی مشکلات و عزا می‌داند.", "آنلی بیتون لباس سیاه در مراسم عروسی را نشانه‌ی مشکلات و اندوه می‌داند."],
      ["به **خوشحالی، پیشرفت و موفقیت در زندگی حرفه‌ای و شخصی**", "به **خوشحالی و پیشرفت در کار و زندگی**"],
    ]);
    // Replace the strict interpreter subsections with calm wording
    const classical = findSection(article, (s) => s.kind === "grouped");
    if (classical) {
      for (const sub of classical.subsections || []) {
        if (/مطیعی تهرانی/.test(sub.title)) {
          sub.paragraphs = [
            "از نگاه منوچهر مطیعی تهرانی، عروسی در خواب حالتی دوگانه دارد و ناخوشایند بودن آن بیشتر به شرایط مراسم، هیاهو و شناخته نبودن عروس و داماد بستگی دارد. تنها وقتی عروس را به نام و مشخصات می‌شناسید، معنا به سمت پیوند تازه و خوشایند می‌رود.",
          ];
        }
        if (/نابلسی/.test(sub.title)) {
          sub.paragraphs = [
            "عبدالغنی نابلسی در «تعطیر الأنام» عروسی را در پیوند با تغییرهای مهم زندگی بررسی می‌کند. اگر مراسم با آواز و ساز همراه باشد، در تعبیرهای سنتی به ناآرامی و دشواری در آن جمع اشاره می‌کند؛ و اگر عروس ناشناس باشد، به ابهام و دگرگونی پیش رو. در نگاه او ازدواج در خواب می‌تواند به عنایت، خانواده، دین، مسئولیت یا جایگاه بلند هم مربوط باشد.",
          ];
        }
        if (/امام جعفر صادق/.test(sub.title)) {
          const rest = (sub.paragraphs || []).filter((p) => !/برای \*\*دختر مجرد\*\*/.test(p));
          rest.push(
            "در تعبیرهای سنتی، این خواب برای هر بیننده بسته به حال و نقشش در مراسم معنا پیدا می‌کند: برای دختر مجرد به گشایش در پیوند و شروع یک رابطه‌ی تازه، برای زن متأهل به آرامش و بهبود روابط، برای زن باردار به خبر خوش و آرامش درباره‌ی فرزند، و برای مرد به خوشبختی و پیشرفت در کار و زندگی اشاره دارد."
          );
          sub.paragraphs = rest;
        }
      }
    }
    const scen = findSection(article, (s) => s.kind === "scenarios");
    if (scen) {
      for (const sc of scen.scenarios || []) {
        if (/عروس ناشناس/.test(sc.title)) {
          sc.text = "عروس ناشناس در خواب در تعبیرهای سنتی به دگرگونی بزرگ در زندگی و ابهام در آینده تعبیر می‌شود. در نگاه روان‌شناختی، این تصویر می‌تواند بازتاب ترس از آینده‌ی مبهم یا تعهدی ناشناخته باشد.";
        }
        if (/داماد ناشناس/.test(sc.title)) {
          sc.text = "داماد ناشناس نیز مشابه عروس ناشناس است و در تعبیرهای سنتی به ابهام و دگرگونی در آینده تعبیر می‌شود. اگر داماد ناشناس اما خوش‌قیافه باشد، ممکن است به فرصتی ناشناخته اما امیدبخش اشاره کند.";
        }
        if (/عروسی با موسیقی/.test(sc.title)) {
          sc.text = "عروسی با ساز و آواز و هیاهو، در تعبیرهای سنتی ابراهیم کرمانی به آشفتگی و دشواری در آن موقعیت تعبیر می‌شود. اگر موسیقی آرام و دلنشین باشد، شدت ناخوشایند بودن آن کمتر می‌شود.";
        }
        if (/عروسی دختر مجرد/.test(sc.title)) {
          sc.text = "برای دختر مجرد، عروسی در خواب به گشایش در پیوند، شروع یک رابطه‌ی تازه یا ورود به مرحله‌ای جدید تعبیر می‌شود. در تعبیرهای سنتی امام جعفر صادق (ع) این حالت مثبت دانسته شده است. اگر عروس ناشناس باشد، ممکن است به ابهام در آینده اشاره کند.";
        }
        if (/عروسی زن باردار/.test(sc.title)) {
          sc.text = "برای زن باردار، عروسی در خواب به آرامش و خبر خوش درباره‌ی فرزند تعبیر می‌شود. این حالت در نگاه امام جعفر صادق (ع) و روایت‌های مرتبط آمده است.";
        }
      }
    }
    article.article = article.article.filter((s) => s.kind !== "sources");
    return article;
  },

  aghrab(article) {
    article = replaceInArticle(article, [
      [
        "عقرب در خواب، در یک نگاه کلی، نمادی از **دشمنی کم‌توان اما بدزبان** است.",
        "عقرب در خواب، در یک نگاه کلی، نمادی از **دشمنی کم‌توان اما بدزبان، یا تنشی است که از راه زبان حس می‌شود**.",
      ],
      [
        "امام صادق (ع) تأکید می‌کند اگر کسی ببیند **عقربی در خانه‌اش آشکار شد**، باید از **اهل خانه یا رفت‌وآمدکنندگان** مراقب باشد.",
        "در این روایت آمده اگر کسی ببیند **عقربی در خانه‌اش آشکار شد**، این حالت او را به **توجه و مراقبت از روابط نزدیک** فرا می‌خواند.",
      ],
      ["در روایت‌های منسوب به امام جعفر صادق (ع)", "در روایت‌های امام جعفر صادق (ع)"],
      ["در تعبیرهای منسوب به دانیال نبی", "در تعبیرهای دانیال نبی"],
      ["دشمنی پنهان و خطرناک", "دشمنی پنهان و آزاردهنده"],
    ]);
    article.article = article.article.filter((s) => s.kind !== "sources");
    return article;
  },

  asal(article) {
    article = replaceInArticle(article, [
      ["چکه‌کن", "چکه‌کن"],
      ["چکهکن", "چکه‌کن"],
      ["- **حضرت یوسف (ع):** دیدن عسل را **میراث** و **ایمنی** می‌داند.", ""],
      ["**زن seeing عسل:** **ازدواج با شخصی نجیب و خوش‌نام**.", "**دیدن عسل برای زن:** **آشنایی با شخصی نجیب و خوش‌نام**."],
      ["**دختر مجرد seeing عسل:** **در شرف ازدواج با فردی برجسته**.", "**دختر مجرد و دیدن عسل:** **آشنایی با فردی برجسته و خوش‌نام**."],
      ["در آن شفای دردها** است", "در تعبیرهای سنتی به شفا و بهبود نیز اشاره شده است"],
      ["زیرا **در آن شفای دردها** است.", "در تعبیرهای سنتی، عسل را به شفا و بهبود هم پیوند داده‌اند."],
      ["برای دختر مجرد، دیدن عسل در خواب به **ازدواج نزدیک یا آشنایی با فردی نجیب و خوش‌نام** تعبیر می‌شود. نابلسی این حالت را نشانه‌ی **در شرف ازدواج بودن با فردی برجسته** می‌داند. ابن سیرین نیز خوردن عسل را برای دختر مجرد به **ازدواج نزدیک** مربوط می‌کند.",
        "برای دختر مجرد، دیدن عسل در خواب به **گشایش در پیوند و آشنایی با فردی نجیب و خوش‌نام** تعبیر می‌شود. نابلسی این حالت را نشانه‌ی **نزدیک شدن به پیوندی ارزشمند** می‌داند. ابن سیرین نیز خوردن عسل را برای دختر مجرد به **گشایش در زندگی** مربوط می‌کند."],
      ["برای دختر مجرد، عسل به ازدواج نزدیک یا آشنایی با فردی نجیب و خوشنام تعبیر میشود. نابلسی این حالت را نشانهی در شرف ازدواج بودن با فردی برجسته میداند.",
        "برای دختر مجرد، عسل به گشایش در پیوند یا آشنایی با فردی نجیب و خوشنام تعبیر میشود. نابلسی این حالت را نشانهی نزدیک شدن به پیوندی ارزشمند میداند."],
      ["برای زن باردار، عسل در خواب به **سلامت بارداری، زایمان آسان و تولد فرزندی صالح** تعبیر می‌شود. برخی منابع این حالت را نشانه‌ی **فرزند پسر** نیز دانسته‌اند. اگر عسل را به‌عنوان هدیه دریافت می‌کنید، خواب از **برکت آینده** خبر می‌دهد.",
        "برای زن باردار، عسل در خواب به **آرامش، تغذیه و خبر خوش درباره‌ی فرزند** تعبیر می‌شود. در برخی تعبیرهای سنتی به فرزند صالح نیز اشاره شده است. اگر عسل را به‌عنوان هدیه دریافت می‌کنید، این تصویر با **برکت آینده** پیوند دارد."],
      ["عسل برای زن باردار به سلامت بارداری، زایمان آسان و تولد فرزندی صالح تعبیر میشود. برخی منابع این حالت را نشانهی فرزند پسر نیز دانستهاند.",
        "برای زن باردار، عسل در خواب به آرامش، تغذیه و خبر خوش دربارهی فرزند تعبیر میشود. در برخی تعبیرهای سنتی به فرزند صالح نیز اشاره شده است."],
      ["برای مرد، عسل در خواب به **روزی حلال، موفقیت در کار یا گشایش مالی** تعبیر می‌شود. اگر مرد عسل می‌خرد، خواب از **اقبال و خوش‌بختی در کار** خبر می‌دهد. اگر عسل را به دیگران می‌دهد، نشانه‌ی **سخاوت** است.",
        "برای مرد، عسل در خواب به **روزی حلال، گشایش در کار یا فرصت‌های تازه** تعبیر می‌شود. اگر مرد عسل می‌خرد، این تصویر با **اقبال و خوش‌بختی در کار** پیوند دارد. اگر عسل را به دیگران می‌دهد، نشانه‌ی **سخاوت** است."],
      ["برای مرد، عسل در خواب به روزی حلال، موفقیت در کار یا گشایش مالی تعبیر میشود. اگر مرد عسل میخرد، خواب از اقبال و خوشبختی در کار خبر میدهد. اگر عسل را به دیگران میدهد، نشانهی سخاوت است.",
        "برای مرد، عسل در خواب به روزی حلال، گشایش در کار یا فرصتهای تازه تعبیر میشود. اگر مرد عسل میخرد، این تصویر با اقبال و خوشبختی در کار پیوند دارد. اگر عسل را به دیگران میدهد، نشانهی سخاوت است."],
    ]);
    // drop any leftover English word "seeing"
    article = replaceInArticle(article, [[/\bseeing\b/g, "دیدن"]]);
    article.article = article.article.filter((s) => s.kind !== "sources");
    return article;
  },

  mar(article) {
    const meaning = findSection(article, (s) => s.id === "meaning");
    if (meaning && !meaning.paragraphs.some((p) => p.includes("نمادین"))) {
      meaning.paragraphs.push(
        "این تعبیرها نمادین‌اند؛ یعنی مار در خواب می‌تواند تصویری از یک نگرانی، رقابت یا رابطه‌ی پرفشار باشد و لزوماً به معنی وجود یک دشمن مشخص در زندگی واقعی نیست."
      );
    }
    article = replaceInArticle(article, [
      ["در روایت‌های منسوب به امام جعفر صادق (ع)", "در روایت‌های امام جعفر صادق (ع)"],
      ["در روایت‌های منسوب به", "در روایت‌های"],
    ]);
    article.article = article.article.filter((s) => s.kind !== "sources");
    return article;
  },

  mahi(article) {
    article = replaceInArticle(article, [
      ["در روایت‌های منسوب به امام جعفر صادق (ع)", "در روایت‌های امام جعفر صادق (ع)"],
      ["در روایت‌های منسوب به", "در روایت‌های"],
      ["برای زن باردار، ماهی در خواب می‌تواند به **سلامت بارداری، تولد فرزندی نیکو یا روزی پاک** تعبیر شود. ماهی زنده و سرخ نشانه‌ی **خبر خوش درباره‌ی فرزند** است.",
        "برای زن باردار، ماهی در خواب می‌تواند به **آرامش، تغذیه و خبر خوش درباره‌ی فرزند** تعبیر شود. ماهی زنده و سرخ می‌تواند نشانی از **خبر خوش درباره‌ی فرزند** باشد."],
      ["ماهی زنده و سرخ نشانه‌ی **خبر خوش درباره‌ی فرزند** است", "ماهی زنده و سرخ می‌تواند نشانه‌ی **خبر خوش درباره‌ی فرزند** باشد"],
      ["ماهی سرخ یا قرمز نشانه‌ی **خواستگار نیکو** است", "ماهی سرخ یا قرمز می‌تواند نشانه‌ی **خواستگاری از سوی فردی نیکو** باشد"],
      ["ماهی سرخ یا قرمز نشانه‌ی خواستگار نیکو است", "ماهی سرخ یا قرمز می‌تواند نشانه‌ی خواستگاری از سوی فردی نیکو باشد"],
    ]);
    article.article = article.article.filter((s) => s.kind !== "sources");
    return article;
  },

  "mah-no"(article) {
    const meaning = findSection(article, (s) => s.id === "meaning");
    if (meaning && !meaning.paragraphs.some((p) => p.includes("ماه کامل"))) {
      meaning.paragraphs.unshift(
        "ماه نو یا هلال ماه، همان ماه باریک آغاز ماه قمری است و با ماه کامل که تمام قرص آن روشن است تفاوت دارد. در این مطلب فقط حالت‌های مربوط به ماه نو و هلال بررسی می‌شود؛ برای ماه کامل و ماه‌گرفتگی، مقاله‌ی جداگانه‌ی تعبیر خواب ماه را بخوانید."
      );
    }
    article = replaceInArticle(article, [
      ["در روایت‌های منسوب به امام جعفر صادق (ع)", "در روایت‌های امام جعفر صادق (ع)"],
      ["در روایت‌های منسوب به", "در روایت‌های"],
      ["هلال روشن نشانه‌ی **خواستگار نیکو** است", "هلال روشن می‌تواند نشانه‌ی **خواستگاری از سوی فردی نیکو** باشد"],
      ["هلال روشن نشانه‌ی خواستگار نیکو است", "هلال روشن می‌تواند نشانه‌ی خواستگاری از سوی فردی نیکو باشد"],
      ["برای زن باردار، دیدن ماه نو به **سلامت بارداری، تولد فرزندی نیکو یا خبر خوش درباره‌ی فرزند** تعبیر می‌شود.", "برای زن باردار، دیدن ماه نو به **آرامش و خبر خوش درباره‌ی فرزند** تعبیر می‌شود."],
    ]);
    article.article = article.article.filter((s) => s.kind !== "sources");
    return article;
  },

  mah(article) {
    article = replaceInArticle(article, [
      ["در روایت‌های منسوب به امام جعفر صادق (ع)", "در روایت‌های امام جعفر صادق (ع)"],
      ["در روایت‌های منسوب به", "در روایت‌های"],
      ["ماه کامل و درخشان نشانه‌ی **خواستگار نیکو** است", "ماه کامل و درخشان می‌تواند نشانه‌ی **خواستگاری از سوی فردی نیکو** باشد"],
      ["ماه کامل و درخشان نشانه‌ی خواستگار نیکو است", "ماه کامل و درخشان می‌تواند نشانه‌ی خواستگاری از سوی فردی نیکو باشد"],
      ["برای زن باردار، دیدن ماه در خواب به **سلامت بارداری، تولد فرزندی نیکو یا خبر خوش درباره‌ی فرزند** تعبیر می‌شود.", "برای زن باردار، دیدن ماه در خواب به **آرامش و خبر خوش درباره‌ی فرزند** تعبیر می‌شود."],
      ["تعبیر خواب ماه گرفتن (خسوف)", "تعبیر خواب ماه‌گرفتگی (خسوف)"],
      ["ماه گرفتن در خواب به **کاهش نعمت، بیماری یا غم** تعبیر می‌شود.", "ماه‌گرفتگی در خواب در تعبیرهای سنتی به **کاهش نعمت، بیماری نمادین یا غم** تعبیر می‌شود."],
    ]);
    article.article = article.article.filter((s) => s.kind !== "sources");
    return article;
  },

  morgh(article) {
    const intro = findSection(article, (s) => s.kind === "intro");
    if (intro && !intro.paragraphs.some((p) => p.includes("خروس"))) {
      intro.paragraphs.push(
        "مرغ در این مطلب به معنای ماکیان (مرغ خانگی) است. خروس نماد جداگانه‌ای دارد؛ برای آن، تعبیر خواب خروس را بخوانید."
      );
    }
    article = replaceInArticle(article, [
      ["در روایت‌های منسوب به امام جعفر صادق (ع)", "در روایت‌های امام جعفر صادق (ع)"],
      ["در روایت‌های منسوب به", "در روایت‌های"],
      ["برای زن باردار، مرغ پخته در خواب نشانه‌ی **فرزند پسر** است. مرغ سفید و چاق نشانه‌ی **سلامت بارداری** است. مرغ سیاه ممکن است هشداری درباره **نگرانی از سلامت فرزند** باشد.",
        "برای زن باردار، مرغ پخته در خواب به **آرامش و خبر خوش درباره‌ی فرزند** تعبیر می‌شود. مرغ سفید و چاق می‌تواند نشانه‌ی **آرامش در بارداری** باشد. مرغ سیاه می‌تواند به **نگرانی درباره‌ی سلامت** مربوط شود."],
      ["مرغ پخته در خواب به **ثبات، روزی حلال و بهره‌مندی** تعبیر می‌شود. برای **زن متأهل**، نشانه‌ی **ثبات خانوادگی** و برای **زن باردار**، نشانه‌ی **فرزند پسر** است.",
        "مرغ پخته در خواب به **ثبات، روزی حلال و بهره‌مندی** تعبیر می‌شود. برای **زن متأهل**، می‌تواند نشانه‌ی **ثبات خانوادگی** و برای **زن باردار** نشانه‌ی **خبر خوش درباره‌ی فرزند** باشد."],
      ["مرغ پخته به ثبات، روزی حلال و بهرهمندی تعبیر میشود. برای زن متأهل نشانهی ثبات و برای زن باردار نشانهی فرزند پسر است.",
        "مرغ پخته به ثبات، روزی حلال و بهرهمندی تعبیر میشود. برای زن متأهل میتواند نشانهی ثبات و برای زن باردار نشانهی خبر خوش دربارهی فرزند باشد."],
      ["مرغ سفید نشانه‌ی **خواستگار شایسته** است", "مرغ سفید می‌تواند نشانه‌ی **خواستگاری از سوی فردی شایسته** باشد"],
      ["مرغ سفید نشانه‌ی خواستگار شایسته است", "مرغ سفید میتواند نشانهی خواستگاری از سوی فردی شایسته باشد"],
    ]);
    article.article = article.article.filter((s) => s.kind !== "sources");
    return article;
  },

  mordeh(article) {
    article = replaceInArticle(article, [
      ["در روایت‌های منسوب به امام جعفر صادق (ع)", "در روایت‌های امام جعفر صادق (ع)"],
      ["در روایت‌های منسوب به", "در روایت‌های"],
      [
        /مرده خندان در نگاه امام (?:جعفر )?صادق \(ع\) گاهی به کافر بودن مرده نیز تعبیر شده است\.?/g,
        "مرده خندان در نگاه امام جعفر صادق (ع) گاهی به یادآوری کردار او و گاهی به آرامش او اشاره دارد.",
      ],
      [
        "اگر مرده خندان پیش او آید، نشانه‌ی آن است که مرده کافر بوده است.",
        "اگر مرده خندان پیش او آید، در برخی تعبیرهای سنتی به آرامش و خوشحالی او اشاره دارد.",
      ],
      [
        "ممکن است به کافر بودن او یا خوشحالی او در آخرت مربوط شود.",
        "ممکن است به یادآوری کردار او یا خوشحالی او در سرای دیگر مربوط شود.",
      ],
      [
        /اگر مرده شناخته‌شده‌ای را ببوسد و بیمار باشد، نشانه‌ی مرگ او است؛ و اگر سالم باشد، نشانه‌ی باطل بودن سخن او است\.?/g,
        "اگر مرده شناخته‌شده‌ای را ببوسد و بیمار باشد، در تعبیرهای سنتی به نگرانی درباره‌ی سلامت و نیاز به مراقبت تعبیر می‌شود؛ و اگر سالم باشد، به شنیدن سخنی که چندان قابل اعتماد نیست.",
      ],
      [
        /مرده خندان دوگانه است: در برخی روایت‌ها به خوشحالی در آخرت و طول عمر و در برخی دیگر به کافر بودن مرده تعبیر شده است\.?/g,
        "خنده‌ی مرده در خواب معنایی دوگانه دارد: در برخی روایت‌ها به آرامش و خوشحالی او و در برخی دیگر به یادآوری کردار و سرنوشت اشاره می‌کند.",
      ],
      [
        "- اگر **مرده شناخته‌شده‌ای را ببوسد و بیمار باشد**، نشانه‌ی **مرگ او** است؛ و اگر **سالم باشد**، نشانه‌ی **باطل بودن سخن او** است.",
        "- اگر **مرده شناخته‌شده‌ای را ببوسد و بیمار باشد**، در تعبیرهای سنتی این حالت به **نگرانی درباره‌ی سلامت و نیاز به مراقبت** تعبیر می‌شود؛ و اگر **سالم باشد**، به شنیدن سخنی که چندان قابل اعتماد نیست.",
      ],
      [
        "اگر **مرده شناخته‌شده‌ای را ببوسد و بیمار باشد**، نشانه‌ی **مرگ او** است؛ و اگر **سالم باشد**، نشانه‌ی **باطل بودن سخن او** است.",
        "اگر **مرده شناخته‌شده‌ای را ببوسد و بیمار باشد**، در تعبیرهای سنتی به **نگرانی درباره‌ی سلامت و نیاز به مراقبت** تعبیر می‌شود؛ و اگر **سالم باشد**، به شنیدن سخنی که چندان قابل اعتماد نیست.",
      ],
      [
        "مرده خندان در خواب دوگانه است: در برخی روایت‌ها به **خوشحالی در آخرت و طول عمر** و در برخی دیگر به **کافر بودن مرده** تعبیر شده است. اگر مرده خندان و آرام باشد، احتمال وجه مثبت بیشتر است.",
        "خنده‌ی مرده در خواب معنایی دوگانه دارد: در برخی روایت‌ها به **آرامش و خوشحالی او** و در برخی دیگر به **یادآوری کردار و سرنوشت** اشاره می‌کند. اگر مرده خندان و آرام باشد، وجه مثبت آن نزدیک‌تر است.",
      ],
      [
        "مرده خندان دوگانه است: در برخی روایتها به خوشحالی در آخرت و طول عمر و در برخی دیگر به کافر بودن مرده تعبیر شده است.",
        "خنده‌ی مرده در خواب معنایی دوگانه دارد: در برخی روایت‌ها به آرامش و خوشحالی او و در برخی دیگر به یادآوری کردار و سرنوشت اشاره می‌کند.",
      ],
      [
        /مرده خندان در خواب دوگانه است:[^.]*?کافر بودن مرده[^.]*\.?/g,
        "خنده‌ی مرده در خواب معنایی دوگانه دارد: در برخی روایت‌ها به آرامش و خوشحالی او و در برخی دیگر به یادآوری کردار و سرنوشت اشاره می‌کند.",
      ],
    ]);
    article.article = article.article.filter((s) => s.kind !== "sources");
    return article;
  },

  madar(article) {
    article = replaceInArticle(article, [
      ["در روایت‌های منسوب به امام جعفر صادق (ع)", "در روایت‌های امام جعفر صادق (ع)"],
      ["در روایت‌های منسوب به", "در روایت‌های"],
      ["اگر مادر **خندان** باشد، خواب از **ازدواج نزدیک** خبر می‌دهد.", "اگر مادر **خندان** باشد، این تصویر با **خبر خوش و گشایش در پیوند** پیوند دارد."],
      ["مادر خندان نشانه‌ی ازدواج نزدیک است.", "مادر خندان می‌تواند نشانه‌ی خبر خوش و گشایش در پیوند باشد."],
      ["برای زن باردار، دیدن مادر در خواب به **سلامت بارداری، آمادگی برای مادر شدن یا یادآوری محبت مادرانه** تعبیر می‌شود. اگر مادر **خندان** باشد، خواب از **خبر خوش درباره‌ی فرزند** خبر می‌دهد.",
        "برای زن باردار، دیدن مادر در خواب به **آرامش، آمادگی برای مادر شدن یا یادآوری محبت مادرانه** تعبیر می‌شود. اگر مادر **خندان** باشد، این تصویر با **خبر خوش درباره‌ی فرزند** پیوند دارد."],
    ]);
    article.article = article.article.filter((s) => s.kind !== "sources");
    return article;
  },

  mashin(article) {
    article = replaceInArticle(article, [
      ["در روایت‌های منسوب به امام جعفر صادق (ع)", "در روایت‌های امام جعفر صادق (ع)"],
      ["در روایت‌های منسوب به", "در روایت‌های"],
      ["تصادف ماشین در خواب معمولاً به", "در تعبیرهای سنتی، تصادف ماشین در خواب به"],
      ["تصادف ماشین معمولاً به", "در تعبیرهای سنتی، تصادف ماشین به"],
    ]);
    const scen = findSection(article, (s) => s.kind === "scenarios");
    if (scen) {
      scen.scenarios = (scen.scenarios || []).filter(
        (sc) => !/برای دختر مجرد|برای زن متأهل|برای زن باردار|برای مرد/.test(sc.title)
      );
    }
    article.article = article.article.filter((s) => s.kind !== "sources");
    if (!article.article.some((s) => s.kind === "conclusion")) {
      article.article.push({
        id: "conclusion",
        title: `جمع${ZWNJ}بندی`,
        kind: "conclusion",
        paragraphs: [
          "ماشین در خواب بیشتر از خودِ وسیله، از مسیر زندگی، اختیار و جایگاه اجتماعی می‌گوید. رنگ ماشین، حال آن و اینکه راننده بودید یا مسافر، تعبیر را دقیق‌تر می‌کند. امام جعفر صادق (ع) گردونه را در هشت وجه دیده‌اند و ابن سیرین و مطیعی تهرانی بیشتر به نتیجه‌ی حرکت و نقش شما توجه دارند.",
          "اگر ماشین خوابتان سالم و حرکتش آرام بود، تصویر امیدوارکننده‌ای از پیشرفت و کنترل بر مسیر است؛ و اگر خراب یا واژگون بود، نشانه‌ای برای بازنگری در مسیر و احتیاط بیشتر. در پایان ببینید این روزها چه چیزی را می‌رانید و چه کسی پشت فرمان است.",
        ],
      });
    }
    return article;
  },
};

/* ------------------------------------------------------------------ */
/* Existing JSON cleanup                                               */
/* ------------------------------------------------------------------ */

const REF_BLOCKLIST = [
  /Dreams and Dream Interpretation.*Encyclopaedia Iranica/i,
  /^Sigmund Freud, The Interpretation of Dreams/i,
  /Freud|فروید/i,
  /Interpretation of Dreams \(Analytical Psychology\)/i,
  /Domhoff/i,
  /Invasion of the Concept Snatchers/i,
  /Sleep Foundation/i,
  /UC Santa Cruz/i,
  /American University of Beirut/i,
  /اطلاعیه دانشگاه آمریکایی بیروت/,
  /Threat Simulation Theory|Revonsuo/i,
  /shamela\.ws|ablibrary\.net|lib\.efatwa|tohed\.com|azmoudegan|mooshima|yjc\.ir|saednews|tabeerak|oshagholhosein/i,
  /منسوب|با احتیاط بررسی|انتساب تاریخ/,
];

function cleanReferences(refs) {
  const seen = new Set();
  const out = [];
  for (const ref of refs || []) {
    let title = normalizeTypography(stripMd(ref.title || ""));
    title = applyPhraseReplacements(title)
      .replace(/\s*[—–-]\s*(?:[a-z0-9-]+\.)+(?:ir|com|net|org|info|xyz|blog|ws)\S*/gi, "")
      .replace(/\s+\)\s*$/, "")
      .replace(/\s+/g, " ")
      .trim();
    const url = typeof ref.url === "string" ? ref.url.trim().replace(/[.,،]+$/, "") : "";
    if (!title || title.length < 4) continue;
    if (REF_BLOCKLIST.some((re) => re.test(`${title} ${url}`))) continue;
    const key = title.slice(0, 120).toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    const item = { title };
    if (url) item.url = url;
    if (ref.note) {
      const note = cleanParagraph(ref.note);
      if (note && !/احتیاط|انتساب|بررسی شود|منسوب/.test(note)) item.note = note;
    }
    out.push(item);
  }
  return out;
}

function mergeText(article, rules) {
  const walk = (value, key) => {
    if (typeof value === "string") {
      if (key === "id" || key === "kind" || key === "slug" || key === "url" || key === "publishedAt") return value;
      let s = applyPhraseReplacements(stripMd(value));
      for (const [from, to] of rules || []) {
        if (typeof from === "string") s = s.split(from).join(to);
        else s = s.replace(from, to);
      }
      return s;
    }
    if (Array.isArray(value)) return value.map((v) => walk(v));
    if (value && typeof value === "object") {
      const out = {};
      for (const [k, v] of Object.entries(value)) out[k] = walk(v, k);
      return out;
    }
    return value;
  };
  return walk(article);
}

function cleanParagraphForExisting(text) {
  const out = [];
  for (const sentence of splitSentences(stripMd(text))) {
    const cleaned = cleanSentence(sentence);
    if (cleaned) out.push(cleaned);
  }
  return out
    .join(" ")
    .replace(/([.!؟؛])(?=[\u0600-\u06FF])/g, "$1 ")
    .replace(/،(?=[\u0600-\u06FF])/g, "، ")
    .replace(/\s+/g, " ")
    .trim();
}

const EXISTING_CALM_RULES = [
  ["پایان عمر", "پایان یک دوره"],
  ["اجلش نزدیک است", "زمان تغییر بزرگی نزدیک است"],
  ["نزدیک بودن اجل", "نزدیک بودن پایان یک مرحله"],
  ["نزدیک شدن به مرگ", "نزدیک شدن به پایان یک مرحله"],
  ["نشانه مرگ است", "نشانه پایان یک مرحله است"],
  ["بیماری یا مرگ", "بیماری یا پایان یک مرحله"],
  ["مرگ و زایمان", "پایان یک مرحله و زایمان"],
];

function mergeFarar(article) {
  const sections = article.article || [];
  const meaning = sections.find((s) => s.id === "meaning");
  const meaning2 = sections.find((s) => s.id === "meaning-2");
  if (meaning && meaning2) {
    const extra = (meaning2.paragraphs || []).find((p) => p.includes("عوامل تعیین‌کننده"));
    if (extra && !(meaning.paragraphs || []).some((p) => p.includes("عوامل تعیین‌کننده"))) {
      meaning.paragraphs.push(extra);
    }
  }
  const psychology = sections.find((s) => s.id === "psychology");
  const psychology2 = sections.find((s) => s.id === "psychology-2");
  if (psychology && psychology2) {
    psychology.paragraphs = psychology.paragraphs || [];
    for (const p of psychology2.paragraphs || []) {
      if (!psychology.paragraphs.some((x) => x.slice(0, 80) === p.slice(0, 80))) {
        psychology.paragraphs.push(p);
      }
    }
  }
  article.article = sections.filter((s) => s.id !== "meaning-2" && s.id !== "psychology-2");
  return article;
}

const PSYCH_RE = /روان[\s\u200c]*شناس/;

function finalTypography(article) {
  const walk = (value, key) => {
    if (typeof value === "string") {
      if (key === "id" || key === "kind" || key === "slug" || key === "url" || key === "publishedAt") return value;
      if (value.includes("\n")) {
        return value
          .split("\n")
          .map((part) => normalizeTypography(part))
          .filter(Boolean)
          .join("\n");
      }
      return normalizeTypography(value);
    }
    if (Array.isArray(value)) return value.map((v) => walk(v));
    if (value && typeof value === "object") {
      const out = {};
      for (const [k, v] of Object.entries(value)) out[k] = walk(v, k);
      return out;
    }
    return value;
  };
  return walk(article);
}

function stripYusufFromNewArticle(article) {
  const dropYusuf = (text) => {
    if (typeof text !== "string") return text;
    return text
      .split("\n")
      .map((part) =>
        splitSentences(part)
          .filter((s) => !/یوسف/.test(s))
          .join(" ")
      )
      .filter((part) => part.trim())
      .join("\n")
      .trim();
  };
  const walk = (value, key) => {
    if (typeof value === "string") {
      if (key === "id" || key === "kind" || key === "slug" || key === "url" || key === "publishedAt") return value;
      return dropYusuf(value);
    }
    if (Array.isArray(value)) return value.map((v) => walk(v));
    if (value && typeof value === "object") {
      const out = {};
      for (const [k, v] of Object.entries(value)) out[k] = walk(v, k);
      return out;
    }
    return value;
  };
  return walk(article);
}

function fixNestedPsychology(article) {
  const term = article.term || "";
  const sections = article.article || [];
  const result = [];
  for (const section of sections) {
    if (!section.subsections || !section.subsections.length) {
      result.push(section);
      continue;
    }
    const psychSubs = section.subsections.filter((sub) => PSYCH_RE.test(sub.title || ""));
    if (!psychSubs.length) {
      result.push(section);
      continue;
    }
    const paragraphs = psychSubs.flatMap((sub) => sub.paragraphs || []);
    section.subsections = section.subsections.filter((sub) => !psychSubs.includes(sub));
    const psychSection = {
      id: "psychology",
      title: `تعبیر روان${ZWNJ}شناختی خواب ${term}`,
      kind: "text",
      paragraphs,
    };
    const sectionEmpty =
      section.kind === "grouped" &&
      !(section.subsections || []).length &&
      !(section.paragraphs || []).length;
    if (sectionEmpty) {
      result.push(psychSection);
    } else {
      result.push(section);
      result.push(psychSection);
    }
  }
  // Merge duplicate psychology sections if more than one
  const psychs = result.filter((s) => s.id === "psychology" || (PSYCH_RE.test(s.title || "") && s.kind === "text"));
  if (psychs.length > 1) {
    const base = psychs[0];
    base.paragraphs = base.paragraphs || [];
    for (const other of psychs.slice(1)) {
      for (const p of other.paragraphs || []) {
        if (!base.paragraphs.includes(p)) base.paragraphs.push(p);
      }
      const idx = result.indexOf(other);
      if (idx !== -1) result.splice(idx, 1);
    }
  }
  article.article = result;
  return article;
}

function dedupeArticle(article) {
  const sections = [];
  for (const raw of article.article || []) {
    const section = { ...raw };
    if (section.title) section.title = normalizeTypography(applyPhraseReplacements(section.title));
    if (section.paragraphs) {
      section.paragraphs = section.paragraphs
        .flatMap((p) => String(p).split(/\n+/))
        .map(cleanParagraphForExisting)
        .filter((p) => p && p.length > 1);
      const seen = new Set();
      section.paragraphs = section.paragraphs.filter((p) => {
        const key = p.slice(0, 120);
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
    }
    if (section.subsections) {
      const byTitle = new Map();
      for (const sub of section.subsections) {
        const title = normalizeTypography(applyPhraseReplacements(sub.title || ""));
        const paragraphs = (sub.paragraphs || []).map(cleanParagraphForExisting).filter(Boolean);
        if (!title || !paragraphs.length) continue;
        if (!byTitle.has(title)) byTitle.set(title, { title, paragraphs: [] });
        const target = byTitle.get(title);
        for (const p of paragraphs) if (!target.paragraphs.includes(p)) target.paragraphs.push(p);
      }
      section.subsections = [...byTitle.values()];
    }
    if (section.scenarios) {
      const byTitle = new Map();
      for (const sc of section.scenarios) {
        const title = normalizeTypography(applyPhraseReplacements(stripMd(sc.title || "")));
        const text = String(sc.text || "")
          .split(/\n+/)
          .map(cleanParagraphForExisting)
          .filter(Boolean)
          .join("\n");
        if (!title || !text) continue;
        if (!byTitle.has(title)) byTitle.set(title, { title, text });
        else {
          const existing = byTitle.get(title);
          if (text.length > existing.text.length) existing.text = text;
        }
      }
      section.scenarios = [...byTitle.values()];
    }
    if (section.faq) {
      const seen = new Set();
      section.faq = (section.faq || [])
        .map((f) => ({
          question: normalizeTypography(applyPhraseReplacements(stripMd(f.question || ""))),
          answer: cleanParagraphForExisting(f.answer || ""),
        }))
        .filter((f) => {
          if (!f.question || !f.answer) return false;
          const key = f.question.replace(/\s+/g, " ");
          if (seen.has(key)) return false;
          seen.add(key);
          return true;
        });
    }
    if (section.references) section.references = cleanReferences(section.references);
    if (section.relatedLine) section.relatedLine = cleanParagraphForExisting(section.relatedLine);
    if (section.editorialNote) section.editorialNote = cleanParagraphForExisting(section.editorialNote);

    // artifact title filter
    if (ARTIFACT_RE.some((re) => re.test(section.title || ""))) continue;
    if (/وضعیت نهایی|هشت مقاله|مقاله .*کامل/.test(section.title || "")) continue;
    if (section.paragraphs && !section.paragraphs.length) delete section.paragraphs;
    if (section.subsections && !section.subsections.length) delete section.subsections;
    if (section.scenarios && !section.scenarios.length) delete section.scenarios;
    if (section.faq && !section.faq.length) delete section.faq;
    if (section.references && !section.references.length) delete section.references;

    const hasContent =
      (section.paragraphs && section.paragraphs.length) ||
      (section.subsections && section.subsections.length) ||
      (section.scenarios && section.scenarios.length) ||
      (section.faq && section.faq.length) ||
      (section.references && section.references.length);
    if (!hasContent) continue;

    // Merge exact duplicate sections (same kind + title)
    const existing = sections.find(
      (s) => (s.kind || "") === (section.kind || "") && s.title === section.title
    );
    if (existing) {
      if (section.paragraphs) {
        existing.paragraphs = existing.paragraphs || [];
        for (const p of section.paragraphs) if (!existing.paragraphs.includes(p)) existing.paragraphs.push(p);
      }
      if (section.subsections) {
        existing.subsections = existing.subsections || [];
        for (const sub of section.subsections) {
          const old = existing.subsections.find((x) => x.title === sub.title);
          if (old) {
            for (const p of sub.paragraphs) if (!old.paragraphs.includes(p)) old.paragraphs.push(p);
          } else existing.subsections.push(sub);
        }
      }
      if (section.scenarios) {
        existing.scenarios = existing.scenarios || [];
        for (const sc of section.scenarios) {
          if (!existing.scenarios.some((x) => x.title === sc.title)) existing.scenarios.push(sc);
        }
      }
      if (section.faq) {
        existing.faq = existing.faq || [];
        for (const f of section.faq) {
          if (!existing.faq.some((x) => x.question === f.question)) existing.faq.push(f);
        }
      }
      if (section.references) {
        existing.references = existing.references || [];
        for (const r of section.references) {
          if (!existing.references.some((x) => x.title === r.title)) existing.references.push(r);
        }
      }
      continue;
    }
    sections.push(section);
  }

  // Unique ids
  const used = new Set();
  let extra = 1;
  for (const s of sections) {
    let id = s.id || `section-${extra}`;
    if (used.has(id)) {
      while (used.has(`section-${extra}`)) extra += 1;
      id = `section-${extra++}`;
    }
    s.id = id;
    used.add(id);
  }
  article.article = sections;
  return article;
}

function cleanExistingArticle(input) {
  let article = JSON.parse(JSON.stringify(input));
  article = mergeText(article, EXISTING_CALM_RULES);
  article.intro = (article.intro || "")
    .split(/\n+/)
    .map(cleanParagraphForExisting)
    .filter(Boolean)
    .join("\n");
  article.excerpt = cleanParagraphForExisting(article.excerpt || "");
  article.metaDescription = cleanParagraphForExisting(article.metaDescription || "");
  article.titleTail = normalizeTypography(applyPhraseReplacements(article.titleTail || ""));

  if (article.slug === "farar") article = mergeFarar(article);
  if (article.slug === "ghaza") {
    article.article = (article.article || []).filter((s) => !/وضعیت نهایی|هشت مقاله/.test(s.title || ""));
  }
  article = fixNestedPsychology(article);
  article = dedupeArticle(article);

  return article;
}

/* ------------------------------------------------------------------ */
/* Main                                                                */
/* ------------------------------------------------------------------ */

async function main() {
  const newArticles = new Map();

  for (const [label, file] of Object.entries(FILES)) {
    const text = (await readFile(file, "utf8")).replace(/\r/g, "");
    const blocks = text.split(/^#\s+(?=[۰-۹0-9]+\.\s*تعبیر خواب)/m).slice(1);
    for (const block of blocks) {
      const raw = `# ${block}`;
      const parsed = parseArticleBlock(raw);
      if (!parsed) continue;
      let { article } = parsed;
      article = finalTypography(article);
      const override = NEW_OVERRIDES[article.slug];
      if (override)       article = override(article);
      article = stripYusufFromNewArticle(article);
      article = fixNestedPsychology(article);
      article = dedupeArticle(article);
      article = stripYusufFromNewArticle(article);
      // final typography pass on all visible text (also covers override texts)
      article = mergeText(article, []);
      article = finalTypography(article);
      if (newArticles.has(article.slug)) {
        console.error("DUPLICATE NEW ARTICLE SLUG:", article.slug, label);
        continue;
      }
      newArticles.set(article.slug, article);
    }
  }

  const existing = JSON.parse(await readFile(OUT, "utf8"));
  // reruns stay idempotent: new slugs are rebuilt from source every time
  for (const slug of newArticles.keys()) {
    if (existing[slug]) delete existing[slug];
  }
  const output = {};
  const beforeCount = Object.keys(existing).length;
  const fixedLog = [];

  for (const [slug, art] of Object.entries(existing)) {
    const cleaned = cleanExistingArticle(art);
    const beforeString = JSON.stringify(art);
    const afterString = JSON.stringify(cleaned);
    if (beforeString !== afterString) fixedLog.push(slug);
    output[slug] = cleaned;
  }

  let imported = 0;
  for (const [slug, article] of [...newArticles.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
    if (output[slug]) {
      console.error("SLUG OVERWRITE PREVENTED:", slug);
      continue;
    }
    output[slug] = article;
    imported += 1;
  }

  await writeFile(OUT, `${JSON.stringify(output, null, 2)}\n`, "utf8");

  /* ------------------------- audit ------------------------- */
  const seedsSrc = await readFile(LIB, "utf8");
  const seedRegex = /slug:\s*"([^"]+)"[^}]*?image:\s*"([^"]+)"/g;
  const seedSlugs = new Map();
  let sm;
  while ((sm = seedRegex.exec(seedsSrc))) seedSlugs.set(sm[1], sm[2]);

  const imageFiles = new Set(await readdir(IMAGE_DIR));
  const duplicateSlugs = [];
  const duplicateTerms = [];
  const termSeen = new Map();
  for (const [slug, a] of Object.entries(output)) {
    if (slug !== a.slug) duplicateSlugs.push(`${slug} != ${a.slug}`);
    const termKey = a.term;
    if (termSeen.has(termKey)) duplicateTerms.push(`${termKey}: ${termSeen.get(termKey)} / ${slug}`);
    else termSeen.set(termKey, slug);
  }

  const banned = [
    /gemini\s*:/i, /GROK\s*:/i, /KIMI\s*:/i, /Claude\s*:/i,
    /مقاله دوم کامل شد/, /آماده ادامه/, /در پاسخ بعدی/, /برای ادامه بگو/,
    /وضعیت نهایی هشت مقاله/, /هر هشت مقاله اکنون کامل/, /آماده ذخیره/,
    /فایل Markdown/i, /من مطمئن نیستم/, /این ادعا رد می‌شود/,
    /سند استواری ندارد/, /در منابع چیزی ثبت نشده/, /گردآوری‌های متأخر/,
    /نقل‌قول قطعی/, /منسوب/, /اجلش نزدیک/, /پایان عمر/, /\bTODO\b/i, /\bplaceholder\b/i,
  ];
  const artifactHits = [];
  const emptyFaq = [];
  const emptyScenarios = [];
  const duplicateIds = [];
  const duplicateIntro = [];
  const duplicatePsych = [];
  const duplicateConclusion = [];
  const missingMeta = [];
  const invalidRelated = [];
  const missingImages = [];

  for (const [slug, a] of Object.entries(output)) {
    const text = JSON.stringify(a);
    for (const re of banned) if (re.test(text)) artifactHits.push(`${slug}: ${re}`);
    if (!a.term || !a.titleTail || !a.metaDescription || !a.excerpt || !a.intro) missingMeta.push(slug);
    const ids = new Set();
    for (const s of a.article || []) {
      if (ids.has(s.id)) duplicateIds.push(`${slug}:${s.id}`);
      ids.add(s.id);
      if (s.kind === "faq" && (!s.faq || !s.faq.length || s.faq.some((f) => !f.question || !f.answer))) emptyFaq.push(slug);
      if (s.kind === "scenarios" && (!s.scenarios || !s.scenarios.length || s.scenarios.some((sc) => !sc.title || !sc.text))) emptyScenarios.push(slug);
      if (s.kind === "grouped" && s.subsections && s.subsections.some((sub) => !sub.title || !sub.paragraphs || !sub.paragraphs.length)) {
        artifactHits.push(`${slug}: empty interpreter subsection`);
      }
    }
    const intros = (a.article || []).filter((s) => s.kind === "intro").length;
    if (intros > 1) duplicateIntro.push(slug);
    const psychs = (a.article || []).filter((s) => s.id === "psychology").length;
    if (psychs > 1) duplicatePsych.push(slug);
    const conclusions = (a.article || []).filter((s) => s.kind === "conclusion").length;
    if (conclusions > 1) duplicateConclusion.push(slug);
    if (!seedSlugs.has(slug)) missingImages.push(`${slug}: no symbol seed`);
    const rel = a.related || [];
    for (const r of rel) if (!seedSlugs.has(r)) invalidRelated.push(`${slug}->${r}`);
  }

  for (const [slug, image] of seedSlugs.entries()) {
    if (!imageFiles.has(image)) missingImages.push(`${slug}: missing image ${image}`);
  }

  const publishedCount = Object.keys(output).filter((slug) => {
    const a = output[slug];
    return seedSlugs.has(slug) && (a.article || []).length > 0;
  }).length;
  const drafts = [...seedSlugs.keys()].filter((slug) => !output[slug]);

  console.log("=== IMPORT SUMMARY ===");
  console.log(`existing entries before: ${beforeCount}`);
  console.log(`new articles imported: ${imported}`);
  console.log(`total entries after: ${Object.keys(output).length}`);
  console.log(`total registry symbols (seeds): ${seedSlugs.size}`);
  console.log(`published entries after: ${publishedCount}`);
  console.log(`draft symbols (no article): ${drafts.length}${drafts.length ? ` -> ${drafts.join(", ")}` : ""}`);
  console.log(`existing articles changed: ${fixedLog.length} -> ${fixedLog.join(", ")}`);
  console.log("new article slugs:", [...newArticles.keys()].sort().join(", "));
  console.log("=== AUDIT ===");
  console.log("banned phrase hits:", artifactHits.length, artifactHits.slice(0, 20));
  console.log("duplicate block ids:", duplicateIds.length, duplicateIds.slice(0, 10));
  console.log("duplicate intro blocks:", duplicateIntro);
  console.log("duplicate psychology blocks:", duplicatePsych);
  console.log("duplicate conclusion blocks:", duplicateConclusion);
  console.log("duplicate terms (expected for label pairs):", duplicateTerms);
  console.log("slug mismatches:", duplicateSlugs);
  console.log("empty faq:", emptyFaq);
  console.log("empty scenarios:", emptyScenarios);
  console.log("missing metadata:", missingMeta);
  console.log("invalid related slugs:", invalidRelated);
  console.log("image/seed issues:", missingImages);
  for (const slug of [...newArticles.keys()].sort()) {
    const a = output[slug];
    const counts = (a.article || []).map((s) => {
      if (s.kind === "grouped") return `grouped(${(s.subsections || []).length})`;
      if (s.kind === "scenarios") return `scenarios(${(s.scenarios || []).length})`;
      if (s.kind === "faq") return `faq(${(s.faq || []).length})`;
      if (s.kind === "sources") return `refs(${(s.references || []).length})`;
      return `${s.kind}(${(s.paragraphs || []).length})`;
    });
    console.log(`${slug}: intro=${a.intro.length} | ${counts.join(" ")}`);
  }
}

await main();
