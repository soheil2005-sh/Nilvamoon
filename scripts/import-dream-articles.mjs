import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const F1 = path.join(
  ROOT,
  ".cloud-attachments",
  "35f472aa7e2dc8c7e01158d354367d288349999253ade601f253fac7ffec318e.txt"
);
const F2 = path.join(
  ROOT,
  ".cloud-attachments",
  "1172d14f8e2001a84041403a892910583c3458a25417fd4a0a86e9199c89b661.txt"
);
const OUT = path.join(ROOT, "src", "data", "dream-articles.generated.json");

/* ------------------------------------------------------------------ */
/* Canonical symbol mapping (source slug/term -> project slug + term)  */
/* ------------------------------------------------------------------ */

const CANON = {
  "rangin-kaman": { slug: "ranginkaman", term: "رنگین‌کمان" },
  rubah: { slug: "roobah", term: "روباه" },
  "raad-o-barq": { slug: "raad", term: "رعد و برق" },
  rud: { slug: "rood", term: "رود" },
  "zanbur-asal": { slug: "zanbur", term: "زنبور عسل" },
  zelzele: { slug: "zelzeleh", term: "زلزله" },
  zanjir: { slug: "zanjir", term: "زنجیر" },
  sekke: { slug: "sekkeh", term: "سکه" },
};

const CANON_BY_TERM = [
  ["رعد و برق", { slug: "raad", term: "رعد و برق" }],
  ["رنگین‌کمان", { slug: "ranginkaman", term: "رنگین‌کمان" }],
  ["زنبور عسل", { slug: "zanbur", term: "زنبور عسل" }],
  ["فرار کردن", { slug: "farar", term: "فرار" }],
  ["فرار", { slug: "farar", term: "فرار" }],
  ["سفر", { slug: "safar", term: "سفر" }],
  ["سگ", { slug: "sag", term: "سگ" }],
  ["سیل", { slug: "seyl", term: "سیل" }],
  ["سیب", { slug: "sib", term: "سیب" }],
  ["طوفان", { slug: "toofan", term: "طوفان" }],
  ["طلا", { slug: "tala", term: "طلا" }],
  ["غار", { slug: "ghar", term: "غار" }],
  ["غذا", { slug: "ghaza", term: "غذا" }],
  ["روباه", { slug: "roobah", term: "روباه" }],
  ["رود", { slug: "rood", term: "رود" }],
  ["زلزله", { slug: "zelzeleh", term: "زلزله" }],
  ["زنجیر", { slug: "zanjir", term: "زنجیر" }],
  ["سکه", { slug: "sekkeh", term: "سکه" }],
  ["نان", { slug: "nan", term: "نان" }],
  ["نمک", { slug: "namak", term: "نمک" }],
  ["نور", { slug: "noor", term: "نور" }],
  ["نوزاد", { slug: "nozad", term: "نوزاد" }],
  ["نوزاد", { slug: "nozad", term: "نوزاد" }],
  ["یخ", { slug: "yakh", term: "یخ" }],
  ["یتیم", { slug: "yatim", term: "یتیم" }],
  ["یاقوت", { slug: "yaghoot", term: "یاقوت" }],
  ["لیمو", { slug: "limoo", term: "لیمو" }],
  ["لباس", { slug: "lebas", term: "لباس" }],
  ["گوسفند", { slug: "goosfand", term: "گوسفند" }],
  ["گربه", { slug: "gorbeh", term: "گربه" }],
  ["کبوتر", { slug: "kabootar", term: "کبوتر" }],
  ["کلید", { slug: "kelid", term: "کلید" }],
  ["کفش", { slug: "kafsh", term: "کفش" }],
  ["کوه", { slug: "kooh", term: "کوه" }],
  ["کتاب", { slug: "ketab", term: "کتاب" }],
  ["کودک", { slug: "koodak", term: "کودک" }],
  ["فرشته", { slug: "fereshteh", term: "فرشته" }],
  ["فنجان", { slug: "fenjan", term: "فنجان" }],
  ["فیل", { slug: "fil", term: "فیل" }],
  ["قبر", { slug: "ghabr", term: "قبر" }],
  ["قایق", { slug: "ghayegh", term: "قایق" }],
];

function canonForTitle(title, slugHint) {
  if (slugHint && CANON[slugHint]) return CANON[slugHint];
  const clean = title.replace(/^تعبیر خواب\s*/, "").replace(/کردن$/, "").trim();
  for (const [term, canon] of CANON_BY_TERM) {
    if (title.includes(term) || clean.includes(term)) return canon;
  }
  return null;
}

/* ------------------------------------------------------------------ */
/* Text cleanup                                                        */
/* ------------------------------------------------------------------ */

const BANNED_SENTENCE = [
  /این ادعا رد می‌شود/,
  /سند استواری ندارد/,
  /من مطمئن نیستم/,
  /نمی‌توان با قطعیت/,
  /در منابع چیزی ثبت نشده/,
  /نقل‌قول قطعی/,
  /ممکن است خرافه/,
  /گردآوری‌های/,
  /نباید (آن را|این را|آن‌ها را)[^.]*دانست/,
  /جدا نگه داشته می‌شوند/,
  /انتساب (تاریخی|این)/,
  /منسوب است/,
  /منسوب شده/,
  /با احتیاط بررسی شود/,
  /این روایت‌ها در منابع گوناگون/,
  /چندان روشن نیست/,
  /ادعایی درباره حقیقت دینی/,
  /این قیاس حکم نیست/,
  /به‌طور قطعی نمی‌توان/,
  /قابل اثبات نیست/,
  /در نیلوامون این تعبیرها/,
];

const ARTIFACT_LINE = [
  /^-{3,}$/,
  /^\*{3,}$/,
  /^(-\s*){3,}$/,
  /مقاله .* کامل شد/,
  /مقاله .* کامل شد/,
  /آماده ادامه/,
  /در پاسخ بعدی/,
  /پایان (مقاله|سه مقاله|مقاله کتاب)/,
  /برای ادامه،/,
  /اگر .*بگویید/,
  /یادداشت درباره پژوهش/,
  /^gemini:\s*$/i,
  /^deep seek:\s*$/i,
  /^grok:\s*$/i,
  /^kimi:\s*$/i,
];

function isArtifact(line) {
  const t = line.trim();
  if (!t) return true;
  return ARTIFACT_LINE.some((re) => re.test(t));
}

function cleanMarkup(text) {
  return String(text)
    .replace(/\*\*/g, "")
    .replace(/__/g, "")
    .replace(/\*/g, "")
    .replace(/`/g, "")
    .replace(/^\s*[-*•]\s+/, "")
    .replace(/^\s*#{1,6}\s+/, "")
    .replace(/\s+/g, " ")
    .trim();
}

const PHRASE_REPLACEMENTS = [
  [
    /در (روایت‌های|تعبیرهای|نقل‌های|کتاب‌های|متن‌های|مجموعه‌های|تعابیر|آثار|خوانش‌های|سنت‌های)\s+منسوب به\s+/g,
    "در $1 ",
  ],
  [
    /(روایت‌های|تعبیرهای|نقل‌های|کتاب‌های|متن‌های|مجموعه‌های|تعابیر|آثار|خوانش‌های|سنت‌های|خوانش|روایت|تعبیر|کتاب|نقل)\s+منسوب به\s+/g,
    "$1 ",
  ],
  [/(در )?کتاب‌ها و مجموعه‌های متأخر/g, "$1کتاب‌ها و مجموعه‌های تعبیر خواب"],
  [/(در )?مجموعه‌های متأخر/g, "$1مجموعه‌های تعبیر خواب"],
  [/(در )?کتاب‌های متأخر/g, "$1کتاب‌های تعبیر خواب"],
  [/(در )?سنت‌های متأخر/g, "$1روایت‌های سنتی"],
  [/(در )?سنت متأخر/g, "$1سنت تعبیر خواب"],
  [/(در )?روایت‌های متأخر/g, "$1روایت‌های سنتی"],
  [/(در )?فرهنگ‌های متأخر/g, "$1فرهنگ‌های سنتی"],
  [/(در )?تعبیرهای متأخر/g, "$1تعبیرهای سنتی"],
  [/در تعبیرهای منسوب به/g, "در تعبیرهای"],
  [/خوانش منسوب به یونگ/g, "خوانش یونگی"],
  [/در نقل‌های منسوب/g, "در نقل‌های سنتی"],
  [/منسوب به\s*/g, ""],
  [/\s+منسوب به\s+/g, " "],
  [/\s+منسوب\s+/g, " "],
  [/فرهنگ متأخر/g, "فرهنگ سنتی"],
  [/متون متأخر/g, "متون سنتی"],
  [/آثار متأخرتر/g, "آثار سنتی‌تر"],
  [/تاج‌های متأخر/g, "تاج‌های سنتی"],
  [/متأخرتر/g, "سنتی‌تر"],
  [/متأخر/g, "سنتی"],
  [/گردآوری مال/g, "جمع‌آوری مال"],
  [/مجموعه‌های تعبیر خواب تعبیر خواب/g, "مجموعه‌های تعبیر خواب"],
  [/کتاب‌های تعبیر خواب تعبیر خواب/g, "کتاب‌های تعبیر خواب"],
  [/منابع و مطالعه بیشتر/g, "منابع"],
  [/مطالب مرتبط در نیلوامون/g, "مطالب مرتبط"],
];

function cleanPersian(text) {
  let s = cleanMarkup(text);
  if (!s) return "";
  const sentences = s.split(/(?<=[.!؟])\s+/);
  const kept = [];
  for (let sentence of sentences) {
    for (const [re, rep] of PHRASE_REPLACEMENTS) sentence = sentence.replace(re, rep);
    sentence = sentence.replace(/\s+/g, " ").trim();
    if (!sentence) continue;
    if (BANNED_SENTENCE.some((re) => re.test(sentence))) continue;
    kept.push(sentence);
  }
  return kept
    .join(" ")
    .replace(/\s+،/g, "،")
    .replace(/\s+\./g, ".")
    .replace(/\s+([؛:])/g, "$1")
    .replace(/\(\s+/g, "(")
    .replace(/\s+\)/g, ")")
    .replace(/\s+/g, " ")
    .trim();
}

function dedupeStrings(list) {
  const seen = new Set();
  const out = [];
  for (const item of list) {
    const t = String(item).trim();
    if (!t) continue;
    const key = t.replace(/\s+/g, " ").slice(0, 200);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(t);
  }
  return out;
}

function cleanParagraphs(paragraphs) {
  return dedupeStrings(
    (paragraphs || [])
      .flatMap((p) => String(p).split(/\n+/))
      .map(cleanPersian)
      .filter((p) => p && p.length > 1)
  );
}

function cleanFaq(items, term) {
  const seen = new Set();
  const out = [];
  for (const item of items || []) {
    let q = cleanMarkup(item.question)
      .replace(/^[۰-۹0-9]+\s*[.\-)]\s*/, "")
      .replace(/[:：]\s*$/, "")
      .trim();
    const a = cleanPersian(item.answer || "");
    if (!q || !a) continue;
    if (!/[؟?]$/.test(q)) q += "؟";
    const key = q.replace(/\s+/g, " ");
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ question: q, answer: a });
  }
  return out;
}

function cleanScenarios(items) {
  const seen = new Set();
  const out = [];
  for (const item of items || []) {
    const title = cleanMarkup(item.title).replace(/^تعبیر خواب\s+/, "").trim();
    const paragraphs = cleanParagraphs(String(item.text || "").split(/\n+/));
    const text = paragraphs.join("\n");
    if (!title || !text) continue;
    const key = title.replace(/\s+/g, " ");
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ title, text });
  }
  return out;
}

function cleanSubsections(items) {
  const seen = new Set();
  const out = [];
  for (const item of items || []) {
    const title = cleanTitle(item.title);
    const paragraphs = cleanParagraphs(item.paragraphs);
    if (!title || !paragraphs.length) continue;
    const key = title.replace(/\s+/g, " ");
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ title, paragraphs });
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* References                                                          */
/* ------------------------------------------------------------------ */

const CLASSIC_WORK_RE =
  /الإشارات|تعطیر الأنام|تعطير الأنام|منتخب الکلام|التعبی الکبیر|تفسیر الأحلام|تعبیر الاحلام|The Interpretation of Dreams|Man and His Symbols|Symbols of Transformation|Dictionary of Dreams|Dream Dictionary|فرهنگ تعبیر خواب|فرهنگ تفسیر رویا|کامل‌التعبیر|Encyclopaedia Iranica|Oneirocritica|Children's Dreams|Dreams and Dream Interpretation|تعبیرنامه/;

function applyPhraseReplacements(text) {
  let s = text;
  for (const [re, rep] of PHRASE_REPLACEMENTS) s = s.replace(re, rep);
  return s;
}

function cleanTitle(text) {
  let s = applyPhraseReplacements(cleanMarkup(text));
  s = s.replace(/\s+/g, " ").trim();
  return s;
}

function cleanReferenceText(text) {
  return applyPhraseReplacements(cleanMarkup(text))
    .replace(/\s*[—–-]\s*(?:[a-z0-9-]+\.)+(?:ir|com|net|org|info|xyz|blog|ws)\S*/gi, "")
    .replace(/\s+/g, " ")
    .trim();
}

function parseReferencesFromLines(lines, { keepAll = false } = {}) {
  const refs = [];
  for (const rawLine of lines) {
    let line = rawLine.trim();
    if (!line || isArtifact(line)) continue;
    line = line.replace(/^[-*•]\s*/, "").trim();
    if (!line) continue;
    let url;
    const urlMatch = line.match(/https?:\/\/[^\s)]+(?:\)[^\s)]*)?/);
    if (urlMatch) {
      url = urlMatch[0].replace(/[.,،]+$/, "");
      line = line.replace(urlMatch[0], "").trim();
    }
    let title = cleanReferenceText(line);
    if (!title) continue;
    if (!keepAll && !CLASSIC_WORK_RE.test(title)) continue;
    if (!keepAll && /(?:^|\s)[a-z0-9-]+\.(?:ir|com|net|org|info|xyz|blog)\b/i.test(line)) {
      // Competitor domains without a work title we trust: drop.
      if (!CLASSIC_WORK_RE.test(title)) continue;
    }
    if (/مفاهیم روان‌شناسی نمادین|تعبیرنامه‌های سنتی|نقل‌شده در منابع/.test(title) && !keepAll) {
      continue;
    }
    if (title.length < 4) continue;
    const ref = { title };
    if (url) ref.url = url;
    refs.push(ref);
  }
  // Deduplicate by title
  const seen = new Set();
  return refs.filter((r) => {
    const key = r.title.slice(0, 120);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/* ------------------------------------------------------------------ */
/* Markdown article parser                                             */
/* ------------------------------------------------------------------ */

const META_LINE_RE = /^\*\*([^*]+?):\*\*\s*(.*)$/;

function readMetaLine(line, meta) {
  const m = line.trim().match(META_LINE_RE);
  if (!m) return false;
  const key = m[1].trim();
  const value = m[2].trim();
  if (!value) return false;
  if (!/سئو|SEO|متا|Meta|اسلاگ|Slug|کلیدواژه|Keywords|URL|آدرس|اصلی/.test(key)) {
    return false;
  }
  meta[key] = value;
  return true;
}

function pickMeta(meta, keys) {
  for (const key of keys) {
    if (meta[key]) return cleanMarkup(meta[key]);
  }
  return "";
}

function proseFromLines(lines) {
  const paragraphs = [];
  let current = [];
  const flush = () => {
    if (current.length) {
      const text = current.join(" ").replace(/\s+/g, " ").trim();
      if (text) paragraphs.push(text);
      current = [];
    }
  };
  for (const raw of lines) {
    const line = raw.replace(/\u00a0/g, " ").trim();
    if (!line) {
      flush();
      continue;
    }
    if (isArtifact(line)) continue;
    if (META_LINE_RE.test(line)) continue;
    if (/^#{1,6}\s+/.test(line)) continue;
    if (/\t/.test(line) || /^\s*\|.*\|\s*$/.test(line) || /^\s*\|?[\s:-]+\|[\s|:-]*$/.test(line)) {
      continue;
    }
    if (/^[-*•]\s+/.test(line)) {
      flush();
      paragraphs.push(line.replace(/^\s*[-*•]\s+/, "").trim());
      continue;
    }
    current.push(line);
  }
  flush();
  return paragraphs;
}

function splitByH3(lines) {
  const starts = [];
  lines.forEach((l, i) => {
    if (/^###\s+/.test(l)) starts.push(i);
  });
  const subsections = [];
  const direct = proseFromLines(lines.slice(0, starts[0] ?? lines.length));
  starts.forEach((start, idx) => {
    const end = idx + 1 < starts.length ? starts[idx + 1] : lines.length;
    const title = lines[start].replace(/^###\s+/, "").trim();
    subsections.push({
      title,
      paragraphs: proseFromLines(lines.slice(start + 1, end)),
    });
  });
  return { direct, subsections };
}

function parseFaqLines(lines) {
  const items = [];
  let question = "";
  let answer = [];
  const flush = () => {
    if (question) {
      items.push({ question, answer: answer.join(" ").trim() });
      question = "";
      answer = [];
    }
  };
  for (const raw of lines) {
    const line = raw.replace(/\u00a0/g, " ").trim();
    if (!line || isArtifact(line)) continue;
    if (/^#{1,3}\s+/.test(line)) continue;
    const bold = line.match(/^\*\*(.+?)\*\*\s*(.*)$/);
    if (bold && /[؟?]/.test(bold[1])) {
      flush();
      question = bold[1].trim();
      const rest = bold[2].trim();
      if (rest) answer.push(rest);
      continue;
    }
    if (!bold && /[؟?]\s*$/.test(line) && line.length <= 140) {
      flush();
      question = line;
      continue;
    }
    if (question) answer.push(line);
  }
  flush();
  return items;
}

function sectionTitleLooksLikeInterpreter(title, term) {
  const m = title.match(/^تعبیر خواب .+? (?:از دیدگاه|از نظر|به روایت) (.+)$/);
  if (!m) return null;
  const person = m[1].trim();
  if (/^(معبران|معبران سنتی|معبران بزرگ|معبران معروف|معبران اسلامی|معبران غربی|معبران قدیم|تفسیرگران غربی|تفسیرگران|روایت‌های سنتی)/.test(person)) {
    return null;
  }
  return person;
}

function parseMarkdownArticle(raw, { slugHint } = {}) {
  const lines = raw.replace(/\r/g, "").split("\n");
  const h1Index = lines.findIndex((l) => /^#\s+/.test(l));
  if (h1Index === -1) return null;
  const h1Line = lines[h1Index].replace(/^#\s+/, "").trim();
  let slugFromHeader = slugHint;
  const slugMatch = h1Line.match(/\|\s*`([^`]+)`/);
  if (slugMatch) slugFromHeader = slugMatch[1].trim();
  const titleText = h1Line.replace(/\|\s*`[^`]+`/, "").trim();

  const canon = canonForTitle(titleText, slugFromHeader);
  if (!canon) {
    console.warn("UNMATCHED ARTICLE:", titleText);
    return null;
  }
  const { slug, term } = canon;

  const meta = {};
  const h2Indices = [];
  lines.forEach((l, i) => {
    if (/^##\s+/.test(l)) h2Indices.push(i);
  });

  const preamble = lines.slice(h1Index + 1, h2Indices[0] ?? lines.length);
  const preambleMetaLines = [];
  const preambleBody = [];
  for (const l of preamble) {
    if (readMetaLine(l, meta)) {
      preambleMetaLines.push(l);
    } else {
      preambleBody.push(l);
    }
  }

  const sections = [];
  let classicalSubsections = [];
  let classicalFlushed = false;
  let hasPsych = false;
  let hasIntroSection = false;
  let pendingScenarios = null;

  const pushClassical = () => {
    if (!classicalSubsections.length) return;
    const cleaned = cleanSubsections(classicalSubsections);
    if (cleaned.length) {
      sections.push({
        id: "classical",
        title: `تعبیر خواب ${term} از دیدگاه معبران`,
        kind: "grouped",
        subsections: cleaned,
      });
    }
    classicalSubsections = [];
    classicalFlushed = true;
  };

  h2Indices.forEach((start, idx) => {
    const end = idx + 1 < h2Indices.length ? h2Indices[idx + 1] : lines.length;
    const rawTitle = lines[start].replace(/^##\s+/, "").trim();
    const title = rawTitle;
    const content = lines.slice(start + 1, end);

    if (/چیست\؟/.test(title)) {
      hasIntroSection = true;
      const paragraphs = cleanParagraphs(proseFromLines(content));
      if (paragraphs.length) {
        sections.push({
          id: "intro",
          title: "مقدمه",
          kind: "intro",
          paragraphs,
        });
      }
      return;
    }

    if (/^اطلاعات سئو/.test(title)) {
      content.forEach((l) => readMetaLine(l, meta));
      return;
    }

    if (/^مقدمه/.test(title)) {
      hasIntroSection = true;
      const paragraphs = cleanParagraphs(proseFromLines(content));
      if (paragraphs.length) {
        sections.push({
          id: "intro",
          title: "مقدمه",
          kind: "intro",
          paragraphs,
        });
      }
      return;
    }

    if (/^منابع/.test(title)) {
      pushClassical();
      const refs = parseReferencesFromLines(content, { keepAll: raw.includes("Encyclopaedia Iranica") || /https?:\/\//.test(content.join("\n")) });
      if (refs.length) {
        sections.push({ id: "sources", title: "منابع", kind: "sources", references: refs });
      }
      return;
    }

    if (/تعبیر کلی|معنای کلی|معنای خواب|تعبیر کلی خواب/.test(title)) {
      pushClassical();
      const paragraphs = cleanParagraphs(proseFromLines(content));
      if (paragraphs.length) {
        sections.push({ id: "meaning", title, kind: "text", paragraphs });
      }
      return;
    }

    if (/روان[‌\s]*شناختی|روانشناسی|نگاه روان/.test(title)) {
      pushClassical();
      hasPsych = true;
      const paragraphs = cleanParagraphs(proseFromLines(content));
      if (paragraphs.length) {
        sections.push({ id: "psychology", title, kind: "text", paragraphs });
      }
      return;
    }

    if (/پرسش|سوالات/.test(title)) {
      pushClassical();
      const faq = cleanFaq(parseFaqLines(content), term);
      if (faq.length) {
        sections.push({ id: "faq", title, kind: "faq", faq });
      }
      return;
    }

    if (/جمع‌بندی|نتیجه‌گیری/.test(title)) {
      pushClassical();
      let relatedLine = "";
      const filtered = [];
      for (const l of content) {
        const t = l.trim();
        if (!t) {
          filtered.push(l);
          continue;
        }
        if (/^#{1,3}\s+/.test(t)) {
          filtered.push(l);
          continue;
        }
        const rel = t.match(/^\*{0,2}مطالب مرتبط[^:*]*:\*{0,2}\s*(.+)$/);
        if (rel) {
          relatedLine = cleanMarkup(rel[1]);
          continue;
        }
        if (/^\*{0,2}یادداشت تحریریه/.test(t)) continue;
        filtered.push(l);
      }
      const paragraphs = cleanParagraphs(proseFromLines(filtered));
      if (paragraphs.length || relatedLine) {
        sections.push({
          id: "conclusion",
          title: /نتیجه‌گیری/.test(title) ? "نتیجه‌گیری" : "جمع‌بندی",
          kind: "conclusion",
          ...(paragraphs.length ? { paragraphs } : {}),
          ...(relatedLine ? { relatedLine } : {}),
        });
      }
      return;
    }

    const { direct, subsections } = splitByH3(content);
    const isScenariosHeading = /حالت‌ها|حالت‌های|صحنه‌ها|بر اساس جزئیات|موارد مختلف/.test(title);

    if (isScenariosHeading && subsections.length) {
      pushClassical();
      const scenarios = cleanScenarios(
        subsections.map((s) => ({
          title: s.title,
          text: s.paragraphs.join("\n"),
        }))
      );
      if (scenarios.length) {
        sections.push({ id: "scenarios", title, kind: "scenarios", scenarios });
      }
      return;
    }

    if (subsections.length) {
      pushClassical();
      const cleaned = cleanSubsections(subsections);
      if (cleaned.length) {
        sections.push({
          id: `section-${sections.length + 1}`,
          title,
          kind: "grouped",
          ...(cleanParagraphs(direct).length ? { paragraphs: cleanParagraphs(direct) } : {}),
          subsections: cleaned,
        });
      }
      return;
    }

    const interpreter = sectionTitleLooksLikeInterpreter(title, term);
    if (interpreter) {
      const paragraphs = cleanParagraphs(proseFromLines(content));
      if (paragraphs.length) {
        classicalSubsections.push({ title: interpreter, paragraphs });
      }
      return;
    }

    // GROK-style scenario sections: H2 after psychology section starting with "تعبیر خواب ..."
    if (hasPsych && /^تعبیر خواب\s+/.test(title)) {
      const paragraphs = cleanParagraphs(proseFromLines(content));
      if (paragraphs.length) {
        if (!pendingScenarios) {
          pendingScenarios = {
            id: "scenarios",
            title: `حالت‌ها و جزئیات مختلف خواب ${term}`,
            kind: "scenarios",
            scenarios: [],
          };
          sections.push(pendingScenarios);
        }
        pendingScenarios.scenarios.push({
          title: title.replace(/^تعبیر خواب\s+/, ""),
          text: paragraphs.join("\n"),
        });
      }
      return;
    }

    // Generic text / culture section
    pushClassical();
    const paragraphs = cleanParagraphs(proseFromLines(content));
    if (paragraphs.length) {
      sections.push({
        id: `section-${sections.length + 1}`,
        title,
        kind: "text",
        paragraphs,
      });
    }
  });

  pushClassical();

  // Merge GROK scenario items cleanup
  for (const s of sections) {
    if (s.kind === "scenarios") {
      s.scenarios = cleanScenarios(s.scenarios);
    }
  }

  const introParagraphs = [];
  const introSection = sections.find((s) => s.kind === "intro");
  if (introSection) introParagraphs.push(...introSection.paragraphs);
  const preambleParas = cleanParagraphs(proseFromLines(preambleBody));
  if (!introSection || !introParagraphs.length) introParagraphs.push(...preambleParas);

  const titleTail = deriveTitleTail(pickMeta(meta, ["عنوان سئو", "SEO Title", "عنوان اصلی", "عنوان اصلی مقاله"]), term);
  const metaDescription =
    pickMeta(meta, ["توضیحات متا", "Meta Description", "متا دیسکریپشن"]) ||
    fallbackMetaDescription(term, introParagraphs, titleTail);
  const excerpt = makeExcerpt(introParagraphs);

  // Ensure unique IDs & order: keep source order but guarantee intro first
  ensureUniqueIds(sections);

  return {
    slug,
    term,
    titleTail,
    metaDescription,
    excerpt,
    intro: introParagraphs.join("\n"),
    publishedAt: "2026-12-24",
    article: sections,
  };
}

function ensureUniqueIds(sections) {
  const used = new Set();
  for (const s of sections) {
    let id = s.id || "section";
    let n = 2;
    while (used.has(id)) {
      id = `${s.id}-${n}`;
      n += 1;
    }
    s.id = id;
    used.add(id);
  }
}

function deriveTitleTail(seoTitle, term) {
  if (seoTitle) {
    let t = seoTitle.replace(/^تعبیر خواب\s+/, "").trim();
    const sep = t.search(/[|؛:]/);
    if (sep !== -1) {
      const tail = t.slice(sep + 1).trim();
      if (tail && tail.length <= 110) return tail;
    }
  }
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
  if (excerpt && excerpt.length >= 40) {
    return `${excerpt}`.slice(0, 280);
  }
  return `تعبیر خواب ${term}؛ ${titleTail}.`;
}

/* ------------------------------------------------------------------ */
/* Gemini plain-text parser (line-based articles)                      */
/* ------------------------------------------------------------------ */

function parseGeminiLines(articleText) {
  const rawLines = articleText.replace(/\r/g, "").split("\n");
  const lines = rawLines.map((l) => l.replace(/\u00a0/g, " ").replace(/\s+$/g, ""));

  const isMajor = (l) =>
    /^تعبیر کلی خواب/.test(l) ||
    /^تعبیر خواب .+ از نظر معبران بزرگ\s*$/.test(l) ||
    /^تعبیر روانشناختی خواب/.test(l) ||
    /^تعبیر صحنه‌ها و حالت‌های مختلف خواب/.test(l) ||
    /^پرسش‌های متداول درباره تعبیر خواب/.test(l) ||
    /^جمع‌بندی\s*$/.test(l) ||
    /^منابع\s*$/.test(l);

  const firstMajor = lines.findIndex((l) => isMajor(l.trim()));
  const metaIdx = lines.findIndex((l) => l.trim() === "اطلاعات سئو مقاله");
  const metaEnd = firstMajor === -1 ? lines.length : firstMajor;

  const meta = {};
  if (metaIdx !== -1) {
    for (const l of lines.slice(metaIdx + 1, metaEnd)) {
      const m = l.trim().match(/^(عنوان سئو|عنوان اصلی|اسلاگ انگلیسی|توضیحات متا|کلمه کلیدی اصلی|کلمات کلیدی فرعی):\s*(.+)$/);
      if (m) meta[m[1]] = m[2].trim();
    }
  }

  // Intro: lines before SEO block (excluding title line)
  const introEnd = metaIdx === -1 ? metaEnd : metaIdx;
  const introRaw = lines
    .slice(0, introEnd)
    .map((l) => l.trim())
    .filter((l) => l && !/^تعبیر خواب .+[؛;]/.test(l) && !/^تعبیر خواب [^؛]+$/.test(l));
  const introParagraphs = cleanParagraphs(introRaw);

  const state = {
    general: [],
    psych: [],
    conclusion: [],
    interp: [],
    scenarios: [],
    faq: [],
  };
  const headings = {};
  let mode = null;
  let tableMode = false;
  let currentInterp = null;
  let currentScenario = null;
  let currentFaq = null;

  const nextNonEmpty = (i) => {
    for (let j = i + 1; j < lines.length; j += 1) {
      const t = lines[j].trim();
      if (t) return t;
    }
    return "";
  };

  for (let i = firstMajor === -1 ? lines.length : firstMajor; i < lines.length; i += 1) {
    const line = lines[i].trim();
    if (!line) continue;

    if (isMajor(line)) {
      tableMode = false;
      if (/^تعبیر کلی خواب/.test(line)) {
        mode = "general";
        headings.general = line;
      } else if (/از نظر معبران بزرگ/.test(line)) {
        mode = "interp";
        headings.interp = line;
      } else if (/^تعبیر روانشناختی خواب/.test(line)) {
        mode = "psych";
        headings.psych = line;
      } else if (/^تعبیر صحنه‌ها و حالت‌های مختلف خواب/.test(line)) {
        mode = "scenarios";
        headings.scenarios = line;
      } else if (/^پرسش‌های متداول/.test(line)) {
        mode = "faq";
        headings.faq = line;
      } else if (/^جمع‌بندی/.test(line)) {
        mode = "conclusion";
        headings.conclusion = line;
      } else if (/^منابع/.test(line)) {
        mode = "sources";
      }
      continue;
    }

    if (mode === "sources") continue;

    if (mode === "general") {
      if (line.includes("\t")) {
        tableMode = true;
        continue;
      }
      if (tableMode) continue;
      state.general.push(line);
      continue;
    }

    if (mode === "interp") {
      const nxt = nextNonEmpty(i);
      if (line.length <= 60 && !/[.؟!:]$/.test(line) && nxt.length > 60) {
        currentInterp = { title: line, paragraphs: [] };
        state.interp.push(currentInterp);
      } else if (currentInterp) {
        currentInterp.paragraphs.push(line);
      }
      continue;
    }

    if (mode === "psych") {
      if (line.includes("\t")) {
        tableMode = true;
        continue;
      }
      if (tableMode) continue;
      state.psych.push(line);
      continue;
    }

    if (mode === "scenarios") {
      const nxt = nextNonEmpty(i);
      if (line.length <= 60 && !/[.؟!:]$/.test(line) && nxt.length > 50) {
        currentScenario = { title: line, paras: [] };
        state.scenarios.push(currentScenario);
      } else if (currentScenario) {
        currentScenario.paras.push(line);
      }
      continue;
    }

    if (mode === "faq") {
      if (/[؟?]\s*$/.test(line) && line.length <= 140) {
        currentFaq = { question: line, answer: [] };
        state.faq.push(currentFaq);
      } else if (currentFaq) {
        currentFaq.answer.push(line);
      }
      continue;
    }

    if (mode === "conclusion") {
      state.conclusion.push(line);
    }
  }

  const sections = [];
  if (introParagraphs.length) {
    sections.push({ id: "intro", title: "مقدمه", kind: "intro", paragraphs: introParagraphs });
  }
  const general = cleanParagraphs(state.general);
  if (general.length) {
    sections.push({
      id: "meaning",
      title: headings.general || "تعبیر کلی خواب",
      kind: "text",
      paragraphs: general,
    });
  }
  const interp = cleanSubsections(
    state.interp.map((it) => ({ title: it.title, paragraphs: cleanParagraphs(it.paragraphs) }))
  );
  if (interp.length) {
    sections.push({
      id: "classical",
      title: headings.interp || "تعبیر خواب از نظر معبران بزرگ",
      kind: "grouped",
      subsections: interp,
    });
  }
  const psych = cleanParagraphs(state.psych);
  if (psych.length) {
    sections.push({
      id: "psychology",
      title: headings.psych || "تعبیر روان‌شناختی خواب",
      kind: "text",
      paragraphs: psych,
    });
  }
  const scenarios = cleanScenarios(
    state.scenarios.map((s) => ({ title: s.title, text: cleanParagraphs(s.paras).join("\n") }))
  );
  if (scenarios.length) {
    sections.push({
      id: "scenarios",
      title: headings.scenarios || "تعبیر صحنه‌ها و حالت‌های مختلف خواب",
      kind: "scenarios",
      scenarios,
    });
  }
  const faq = cleanFaq(
    state.faq.map((f) => ({ question: f.question, answer: f.answer.join(" ") }))
  );
  if (faq.length) {
    sections.push({ id: "faq", title: headings.faq || "پرسش‌های متداول", kind: "faq", faq });
  }
  const conclusion = cleanParagraphs(state.conclusion);
  if (conclusion.length) {
    sections.push({ id: "conclusion", title: "جمع‌بندی", kind: "conclusion", paragraphs: conclusion });
  }

  return { meta, intro: introParagraphs.join("\n"), sections };
}

/* ------------------------------------------------------------------ */
/* Gemini single-line blob parser (یاقوت and لیمو)                     */
/* ------------------------------------------------------------------ */

function findAfter(text, marker, from = 0) {
  const idx = text.indexOf(marker, from);
  if (idx === -1) throw new Error(`Marker not found: ${marker}`);
  return idx;
}

function sliceBetween(text, startMarker, endMarker, from = 0) {
  const s = findAfter(text, startMarker, from) + startMarker.length;
  const e = endMarker ? findAfter(text, endMarker, s) : text.length;
  return { body: text.slice(s, e), end: e };
}

function parseConcatMeta(block) {
  const labels = [
    "عنوان سئو",
    "عنوان اصلی",
    "اسلاگ انگلیسی",
    "توضیحات متا",
    "کلمه کلیدی اصلی",
    "کلمات کلیدی فرعی",
  ];
  const positions = [];
  for (const label of labels) {
    const re = new RegExp(`${label}:`);
    const m = block.match(re);
    if (m) positions.push({ label, start: m.index, end: m.index + m[0].length });
  }
  positions.sort((a, b) => a.start - b.start);
  const meta = {};
  for (let i = 0; i < positions.length; i += 1) {
    const from = positions[i].end;
    const to = i + 1 < positions.length ? positions[i + 1].start : block.length;
    meta[positions[i].label] = block.slice(from, to).trim();
  }
  return meta;
}

function splitConcatByMarkers(body, titles) {
  const positions = [];
  let cursor = 0;
  for (const title of titles) {
    const idx = body.indexOf(title, cursor);
    if (idx === -1) {
      console.warn("Blob marker missing:", title);
      continue;
    }
    positions.push({ title, idx });
    cursor = idx + title.length;
  }
  const items = [];
  for (let i = 0; i < positions.length; i += 1) {
    const start = positions[i].idx + positions[i].title.length;
    const end = i + 1 < positions.length ? positions[i + 1].idx : body.length;
    items.push({ title: positions[i].title, text: body.slice(start, end).trim() });
  }
  return items;
}

function splitConcatFaq(body, questions) {
  const items = [];
  for (let i = 0; i < questions.length; i += 1) {
    const q = questions[i];
    const start = body.indexOf(q);
    if (start === -1) {
      console.warn("FAQ missing:", q);
      continue;
    }
    const aStart = start + q.length;
    const end = i + 1 < questions.length ? body.indexOf(questions[i + 1], aStart) : body.length;
    if (end === -1) continue;
    items.push({ question: q, answer: body.slice(aStart, end).trim() });
  }
  return items;
}

function buildBlobArticle({ slug, term, raw, title, seoStartMarker, generalMarker, interpMarker, interpreterNames, psychMarker, scenMarker, scenarioTitles, faqMarker, faqQuestions, conclusionMarker, sourcesMarker }) {
  // Intro
  const afterSeo = raw.slice(0, raw.indexOf("اطلاعات سئو مقاله"));
  let introRaw = afterSeo.trim();
  if (introRaw.startsWith(title)) introRaw = introRaw.slice(title.length).trim();
  const introParagraphs = cleanParagraphs(introRaw.split(/\n+/).filter(Boolean));

  // SEO meta
  const seoSegment = raw.slice(
    raw.indexOf("اطلاعات سئو مقاله") + "اطلاعات سئو مقاله".length,
    raw.indexOf(generalMarker)
  );
  const meta = parseConcatMeta(seoSegment);

  const sections = [];
  if (introParagraphs.length) {
    sections.push({ id: "intro", title: "مقدمه", kind: "intro", paragraphs: introParagraphs });
  }

  // General
  {
    const { body } = sliceBetween(raw, generalMarker, interpMarker);
    let g = body.trim();
    // Drop embedded summary table
    const tableIdx = g.search(/ویژگی خواب|نوع یا وضعیت لیمو/);
    if (tableIdx > 0) g = g.slice(0, tableIdx).trim();
    const paragraphs = cleanParagraphs([g]);
    if (paragraphs.length) {
      sections.push({
        id: "meaning",
        title: generalMarker,
        kind: "text",
        paragraphs,
      });
    }
  }

  // Interpreters
  {
    const { body } = sliceBetween(raw, interpMarker, psychMarker);
    const items = splitConcatByMarkers(body, interpreterNames);
    const subsections = cleanSubsections(
      items.map((it) => ({
        title: it.title,
        paragraphs: cleanParagraphs([it.text]),
      }))
    );
    if (subsections.length) {
      sections.push({
        id: "classical",
        title: `تعبیر خواب ${term} از نظر معبران بزرگ`,
        kind: "grouped",
        subsections,
      });
    }
  }

  // Psychology
  {
    const { body } = sliceBetween(raw, psychMarker, scenMarker);
    const paragraphs = cleanParagraphs(body.split(/\n+/));
    if (paragraphs.length) {
      sections.push({ id: "psychology", title: psychMarker, kind: "text", paragraphs });
    }
  }

  // Scenarios
  {
    const { body } = sliceBetween(raw, scenMarker, faqMarker);
    const items = splitConcatByMarkers(body, scenarioTitles);
    const scenarios = cleanScenarios(
      items.map((it) => ({ title: it.title, text: cleanParagraphs([it.text]).join("\n") }))
    );
    if (scenarios.length) {
      sections.push({
        id: "scenarios",
        title: scenMarker,
        kind: "scenarios",
        scenarios,
      });
    }
  }

  // FAQ
  {
    const { body } = sliceBetween(raw, faqMarker, conclusionMarker);
    const faqRaw = splitConcatFaq(body, faqQuestions);
    const faq = cleanFaq(faqRaw);
    if (faq.length) {
      sections.push({ id: "faq", title: faqMarker, kind: "faq", faq });
    }
  }

  // Conclusion
  {
    const endIdx = raw.indexOf(sourcesMarker, raw.indexOf(conclusionMarker));
    const conclusionRaw = raw.slice(
      raw.indexOf(conclusionMarker) + conclusionMarker.length,
      endIdx === -1 ? raw.length : endIdx
    );
    const paragraphs = cleanParagraphs(conclusionRaw.split(/\n+/));
    if (paragraphs.length) {
      sections.push({
        id: "conclusion",
        title: "جمع‌بندی",
        kind: "conclusion",
        paragraphs,
      });
    }
  }

  const titleTail = deriveTitleTail(meta["عنوان سئو"], term);
  const metaDescription =
    cleanMarkup(meta["توضیحات متا"] || "") ||
    fallbackMetaDescription(term, introParagraphs, titleTail);
  const excerpt = makeExcerpt(introParagraphs);

  return {
    slug,
    term,
    titleTail,
    metaDescription,
    excerpt,
    intro: introParagraphs.join("\n"),
    publishedAt: "2026-12-24",
    article: sections,
  };
}

/* ------------------------------------------------------------------ */
/* Merge duplicate articles (فرار)                                     */
/* ------------------------------------------------------------------ */

function mergeArticles(base, extra) {
  if (!base) return extra;
  if (!extra) return base;
  const merged = {
    ...base,
    titleTail: base.titleTail.length >= extra.titleTail.length ? base.titleTail : extra.titleTail,
    metaDescription:
      base.metaDescription.length >= extra.metaDescription.length
        ? base.metaDescription
        : extra.metaDescription,
    excerpt: base.excerpt.length >= extra.excerpt.length ? base.excerpt : extra.excerpt,
    intro: base.intro.length >= extra.intro.length ? base.intro : extra.intro,
  };
  const byKind = new Map();
  for (const s of base.article) {
    if (!byKind.has(s.kind)) byKind.set(s.kind, []);
    byKind.get(s.kind).push(s);
  }
  const out = [...base.article];
  const findSection = (kind) => out.find((s) => s.kind === kind);

  for (const s of extra.article) {
    if (s.kind === "grouped") {
      let target = findSection("grouped");
      if (!target) {
        target = { ...s, subsections: [] };
        out.push(target);
      }
      target.subsections = target.subsections || [];
      for (const sub of s.subsections || []) {
        const existing = target.subsections.find(
          (x) => x.title.replace(/\s+/g, " ") === sub.title.replace(/\s+/g, " ")
        );
        if (existing) {
          const a = (existing.paragraphs || []).join(" ");
          const b = (sub.paragraphs || []).join(" ");
          if (b.length > a.length) existing.paragraphs = sub.paragraphs;
        } else {
          target.subsections.push(sub);
        }
      }
      continue;
    }
    if (s.kind === "scenarios") {
      let target = findSection("scenarios");
      if (!target) {
        target = { ...s, scenarios: [] };
        out.push(target);
      }
      target.scenarios = target.scenarios || [];
      for (const sc of s.scenarios || []) {
        const existing = target.scenarios.find(
          (x) => x.title.replace(/\s+/g, " ") === sc.title.replace(/\s+/g, " ")
        );
        if (existing) {
          if ((sc.text || "").length > (existing.text || "").length) existing.text = sc.text;
        } else {
          target.scenarios.push(sc);
        }
      }
      continue;
    }
    if (s.kind === "faq") {
      let target = findSection("faq");
      if (!target) {
        target = { ...s, faq: [] };
        out.push(target);
      }
      target.faq = target.faq || [];
      for (const f of s.faq || []) {
        const existing = target.faq.find(
          (x) => x.question.replace(/\s+/g, " ") === f.question.replace(/\s+/g, " ")
        );
        if (existing) {
          if ((f.answer || "").length > (existing.answer || "").length) existing.answer = f.answer;
        } else {
          target.faq.push(f);
        }
      }
      continue;
    }
    if (s.kind === "conclusion") {
      const existing = findSection("conclusion");
      if (!existing) {
        out.push(s);
      } else {
        const a = (existing.paragraphs || []).join(" ").length;
        const b = (s.paragraphs || []).join(" ").length;
        if (b > a) {
          existing.paragraphs = s.paragraphs;
          existing.relatedLine = s.relatedLine || existing.relatedLine;
        }
      }
      continue;
    }
    if (s.kind === "text") {
      const existing = out.find(
        (x) => x.kind === "text" && x.title.replace(/\s+/g, " ") === s.title.replace(/\s+/g, " ")
      );
      if (!existing) out.push(s);
      else if ((s.paragraphs || []).join(" ").length > (existing.paragraphs || []).join(" ").length) {
        existing.paragraphs = s.paragraphs;
      }
      continue;
    }
    if (s.kind === "sources") {
      const existing = findSection("sources");
      if (!existing) out.push(s);
      continue;
    }
    if (s.kind === "intro") {
      continue;
    }
  }
  merged.article = out;
  ensureUniqueIds(merged.article);
  return merged;
}

/* ------------------------------------------------------------------ */
/* Existing JSON cleanup                                               */
/* ------------------------------------------------------------------ */

function cleanExistingArticle(article) {
  const clone = JSON.parse(JSON.stringify(article));

  const cleanDeep = (value) => {
    if (typeof value === "string") return cleanPersian(value);
    if (Array.isArray(value)) {
      return value
        .map((v) => cleanDeep(v))
        .filter((v) => {
          if (typeof v === "string") return v.length > 0;
          return v !== null && v !== undefined;
        });
    }
    if (value && typeof value === "object") {
      const out = {};
      for (const [k, v] of Object.entries(value)) {
        out[k] = cleanDeep(v);
      }
      return out;
    }
    return value;
  };

  clone.intro = cleanParagraphs(String(clone.intro || "").split("\n")).join("\n");
  clone.excerpt = cleanPersian(clone.excerpt || "");
  clone.metaDescription = cleanPersian(clone.metaDescription || "");

  clone.article = (clone.article || []).map((section) => {
    const s = { ...section };
    if (s.title) s.title = cleanTitle(s.title);
    if (s.paragraphs) s.paragraphs = cleanParagraphs(s.paragraphs);
    if (s.subsections) {
      s.subsections = cleanSubsections(
        s.subsections.map((sub) => ({
          title: cleanTitle(sub.title),
          paragraphs: cleanParagraphs(sub.paragraphs),
        }))
      );
    }
    if (s.scenarios) s.scenarios = cleanScenarios(s.scenarios);
    if (s.faq) s.faq = cleanFaq(s.faq);
    if (s.references) {
      s.references = s.references
        .map((ref) => {
          const out = { title: cleanReferenceText(ref.title || "") };
          if (ref.url) out.url = ref.url;
          if (ref.note) {
            const note = cleanPersian(ref.note);
            if (note && !/احتیاط|انتساب|بررسی شود/.test(note)) out.note = note;
          }
          return out;
        })
        .filter((ref) => ref.title && ref.title.length > 3);
    }
    if (s.relatedLine) s.relatedLine = cleanPersian(s.relatedLine);
    return s;
  });

  // Drop sections that became empty
  clone.article = clone.article.filter((s) => {
    if (s.kind === "grouped") return (s.subsections || []).length > 0;
    if (s.kind === "scenarios") return (s.scenarios || []).length > 0;
    if (s.kind === "faq") return (s.faq || []).length > 0;
    if (s.kind === "sources") return (s.references || []).length > 0;
    return (s.paragraphs || []).length > 0 || s.relatedLine;
  });

  return clone;
}

/* ------------------------------------------------------------------ */
/* Main                                                                */
/* ------------------------------------------------------------------ */

async function main() {
  const f1 = (await readFile(F1, "utf8")).replace(/\r/g, "");
  const f2 = (await readFile(F2, "utf8")).replace(/\r/g, "");

  const parsed = new Map(); // slug -> article (later versions merge)

  const cleanArticleTitles = (article) => {
    if (!article || !Array.isArray(article.article)) return article;
    for (const s of article.article) {
      if (s.title) s.title = cleanTitle(s.title);
      if (Array.isArray(s.subsections)) {
        for (const sub of s.subsections) {
          if (sub.title) sub.title = cleanTitle(sub.title);
        }
      }
    }
    return article;
  };

  const addArticle = (article, { merge = false } = {}) => {
    if (!article) return;
    cleanArticleTitles(article);
    if (merge && parsed.has(article.slug)) {
      parsed.set(article.slug, mergeArticles(parsed.get(article.slug), article));
    } else if (parsed.has(article.slug)) {
      parsed.set(article.slug, mergeArticles(parsed.get(article.slug), article));
    } else {
      parsed.set(article.slug, article);
    }
  };

  /* ---- File 1: markdown bundles ---- */
  const f1Blocks = f1.split(/^#\s+/m).slice(1);
  for (const block of f1Blocks) {
    const raw = `# ${block}`;
    const article = parseMarkdownArticle(raw, {});
    addArticle(article, { merge: false });
  }

  /* ---- File 2: split by AI sections ---- */
  const f2Lines = f2.split("\n");

  // DeepSeek part: from start until line containing "gemini:"
  const gemLineIdx = f2Lines.findIndex((l) => /^gemini:\s*$/i.test(l));
  const deepLines = f2Lines.slice(0, gemLineIdx);
  const grokLineIdx = f2Lines.findIndex((l, i) => i > gemLineIdx && /^GROK:\s*$/i.test(l));
  const kimiLineIdx = f2Lines.findIndex((l, i) => i > grokLineIdx && /^KIMI:\s*$/i.test(l));

  const parseMarkdownBundle = (lines, label) => {
    const text = lines.join("\n");
    const h1Indices = [];
    lines.forEach((l, i) => {
      if (/^#\s+/.test(l)) h1Indices.push(i);
    });
    h1Indices.forEach((start, idx) => {
      const end = idx + 1 < h1Indices.length ? h1Indices[idx + 1] : lines.length;
      const blockLines = lines.slice(start, end);
      // Collect SEO metadata from up to 20 lines before the H1 (GROK format)
      const lookback = lines.slice(Math.max(0, start - 20), start);
      const metaLines = lookback.filter((l) => /^\*\*(SEO Title|Meta Description|Primary Keyword|Secondary Keywords|Slug|عنوان سئو|توضیحات متا):\*\*/i.test(l.trim()) || /^\*\*(SEO Title|Meta Description):\*\*/i.test(l.trim()));
      // Include lookback meta lines in preamble so parser picks them up
      const raw = [...metaLines, ...blockLines].join("\n");
      const article = parseMarkdownArticle(raw, {});
      if (article) {
        article._source = label;
        addArticle(article, { merge: true });
      }
    });
  };

  // DeepSeek: H1 blocks between start and gemini
  parseMarkdownBundle(deepLines, "deepseek");

  // GROK: between GROK and KIMI
  const grokLines = f2Lines.slice(grokLineIdx + 1, kimiLineIdx);
  parseMarkdownBundle(grokLines, "grok");

  // KIMI: from KIMI to end
  const kimiLines = f2Lines.slice(kimiLineIdx + 1);
  parseMarkdownBundle(kimiLines, "kimi");

  /* ---- Gemini section ---- */
  const gemBlob = f2Lines[gemLineIdx + 1] || "";
  const afterBlobText = f2Lines.slice(gemLineIdx + 2).join("\n");
  const gosfandIdx = afterBlobText.indexOf("تعبیر خواب گوسفند؛ نماد رزق حلال");
  const gorbeIdx = afterBlobText.indexOf("تعبیر خواب گربه؛ از هوشیاری");

  const gemLineArticles = [
    { slug: "lebas", term: "لباس", text: afterBlobText.slice(0, gosfandIdx) },
    { slug: "goosfand", term: "گوسفند", text: afterBlobText.slice(gosfandIdx, gorbeIdx) },
    { slug: "gorbeh", term: "گربه", text: afterBlobText.slice(gorbeIdx) },
  ];

  for (const item of gemLineArticles) {
    const result = parseGeminiLines(item.text);
    const titleTail = deriveTitleTail(
      cleanMarkup(result.meta["عنوان سئو"] || ""),
      item.term
    );
    const introParas = result.intro ? cleanParagraphs(result.intro.split("\n")) : [];
    const metaDescription =
      cleanMarkup(result.meta["توضیحات متا"] || "") ||
      fallbackMetaDescription(item.term, introParas, titleTail);
    const excerpt = makeExcerpt(introParas);
    const article = {
      slug: item.slug,
      term: item.term,
      titleTail,
      metaDescription,
      excerpt,
      intro: introParas.join("\n"),
      publishedAt: "2026-12-24",
      article: result.sections,
    };
    addArticle(article, { merge: true });
  }

  /* ---- Yaghoot & Limoo from the single huge blob ---- */
  const limooSplitIdx = gemBlob.indexOf("تعبیر خواب لیمو؛ تفاوت لیمو ترش و لیمو شیرین در خواب");
  const yaqootRaw = gemBlob.slice(0, limooSplitIdx);
  const limooRaw = gemBlob.slice(limooSplitIdx);

  const yaghootScenarios = [
    "یاقوت قرمز",
    "یاقوت سفید",
    "یاقوت زرد",
    "یاقوت سبز",
    "یاقوت آبی",
    "یاقوت بزرگ",
    "یاقوت کوچک",
    "یاقوت درخشان",
    "یاقوت خام",
    "یاقوت تراش‌خورده",
    "انگشتر یاقوت",
    "گردنبند یاقوت",
    "گوشواره یاقوت",
    "دستبند یاقوت",
    "پیدا کردن یاقوت",
    "خریدن یاقوت",
    "فروختن یاقوت",
    "هدیه گرفتن یاقوت",
    "هدیه دادن یاقوت",
    "گم کردن یاقوت",
    "شکستن یاقوت",
    "دزدیده شدن یاقوت",
    "یاقوت در خاک",
    "یاقوت در آب",
    "یاقوت فراوان",
    "یاقوت برای دختر مجرد",
    "یاقوت برای زن متأهل",
    "یاقوت گرفتن از مرده",
  ];
  const yaghootFaq = [
    "آیا تعبیر خواب یاقوت سرخ همیشه خوب است؟",
    "تفاوت یاقوت با زمرد و یاقوت کبود در خواب چیست؟",
    "تعبیر خواب یاقوت برای زن باردار چیست؟",
    "اگر در خواب انگشتر یاقوت به دست کنیم چه معنایی دارد؟",
    "تعبیر خواب گم کردن یاقوت چیست؟",
    "دیدن یاقوت در خواب برای مردان چه تعبیری دارد؟",
    "آیا یاقوت سفید در خواب نشانه خوبی است؟",
  ];
  const yaghootArticle = buildBlobArticle({
    slug: "yaghoot",
    term: "یاقوت",
    raw: yaqootRaw,
    title: "تعبیر خواب یاقوت؛ از مال و عزت تا عشق و آرامش",
    seoStartMarker: "اطلاعات سئو مقاله",
    generalMarker: "تعبیر کلی خواب یاقوت",
    interpMarker: "تعبیر خواب یاقوت از نظر معبران بزرگ",
    interpreterNames: [
      "امام جعفر صادق (ع)",
      "محمد بن سیرین",
      "ابراهیم کرمانی",
      "منوچهر مطیعی تهرانی",
      "آنلی بیتون",
      "دیگر معبران غربی",
    ],
    psychMarker: "تعبیر روانشناختی خواب یاقوت",
    scenMarker: "تعبیر صحنه‌ها و حالت‌های مختلف خواب یاقوت",
    scenarioTitles: yaghootScenarios,
    faqMarker: "پرسش‌های متداول درباره تعبیر خواب یاقوت",
    faqQuestions: yaghootFaq,
    conclusionMarker: "جمع‌بندی",
    sourcesMarker: "منابع",
  });
  addArticle(yaghootArticle, { merge: true });

  const limooScenarios = [
    "لیمو ترش",
    "لیمو شیرین",
    "لیمو سبز",
    "لیمو زرد",
    "لیمو تازه",
    "لیمو خشک",
    "لیمو گندیده",
    "خوردن لیمو",
    "خوردن لیمو ترش",
    "آب لیمو",
    "گرفتن آب لیمو",
    "خریدن لیمو",
    "فروختن لیمو",
    "هدیه گرفتن لیمو",
    "بریدن لیمو",
    "پوست کندن لیمو",
    "چیدن لیمو",
    "درخت لیمو",
    "لیموی فراوان",
    "لیمو در غذا",
    "لیمو در چای",
    "آبلیمو",
    "لیمو برای دختر مجاز",
    "لیمو برای زن باردار",
    "لیمو گرفتن از مرده",
  ];
  // Fix last list entry below (avoid accidental typo)
  limooScenarios[22] = "لیمو برای دختر مجرد";
  const limooFaq = [
    "آیا تعبیر خواب لیمو ترش همیشه بد است؟",
    "تفاوت لیمو شیرین و لیمو ترش در خواب چیست؟",
    "تعبیر خواب خوردن لیمو چیست؟",
    "تعبیر خواب آبلیمو در شیشه چیست؟",
    "درخت لیمو در خواب چه معنایی دارد؟",
    "تعبیر خواب چیدن لیمو از درخت چیست؟",
    "تعبیر خواب لیموی خشک شده چیست؟",
  ];
  const limooArticle = buildBlobArticle({
    slug: "limoo",
    term: "لیمو",
    raw: limooRaw,
    title: "تعبیر خواب لیمو؛ تفاوت لیمو ترش و لیمو شیرین در خواب",
    seoStartMarker: "اطلاعات سئو مقاله",
    generalMarker: "تعبیر کلی خواب لیمو",
    interpMarker: "تعبیر خواب لیمو از نظر معبران بزرگ",
    interpreterNames: [
      "امام جعفر صادق (ع)",
      "محمد بن سیرین",
      "منوچهر مطیعی تهرانی",
      "خالد بن علی العنبری",
      "آنلی بیتون",
      "کتاب سرزمین رویاها",
    ],
    psychMarker: "تعبیر روانشناختی خواب لیمو",
    scenMarker: "تعبیر صحنه‌ها و حالت‌های مختلف خواب لیمو",
    scenarioTitles: limooScenarios,
    faqMarker: "پرسش‌های متداول درباره تعبیر خواب لیمو",
    faqQuestions: limooFaq,
    conclusionMarker: "جمع‌بندی",
    sourcesMarker: "منابع",
  });
  addArticle(limooArticle, { merge: true });

  /* ---- Load existing JSON and merge ---- */
  const existing = JSON.parse(await readFile(OUT, "utf8"));
  const cleanedExisting = {};
  for (const [slug, art] of Object.entries(existing)) {
    cleanedExisting[slug] = cleanExistingArticle(art);
  }

  const output = { ...cleanedExisting };
  for (const [slug, article] of parsed.entries()) {
    const copy = { ...article };
    delete copy._source;
    output[slug] = copy;
  }

  // Normalize order: existing first, then new sorted by slug
  const ordered = {};
  for (const key of Object.keys(cleanedExisting)) ordered[key] = output[key];
  for (const key of [...parsed.keys()].sort()) {
    if (!(key in ordered)) ordered[key] = output[key];
  }

  await writeFile(OUT, `${JSON.stringify(ordered, null, 2)}\n`, "utf8");

  console.log(`Imported ${parsed.size} new/updated articles. Total: ${Object.keys(ordered).length}`);
  for (const [slug, article] of [...parsed.entries()].sort()) {
    const counts = article.article.map((s) => {
      const label = s.kind || "text";
      if (label === "grouped") return `grouped(${(s.subsections || []).length})`;
      if (label === "scenarios") return `scenarios(${(s.scenarios || []).length})`;
      if (label === "faq") return `faq(${(s.faq || []).length})`;
      if (label === "sources") return `refs(${(s.references || []).length})`;
      return `${label}(${(s.paragraphs || []).length})`;
    });
    console.log(`${slug}: intro=${article.intro ? article.intro.length : 0} | ${counts.join(" ")}`);
  }
}

await main();
