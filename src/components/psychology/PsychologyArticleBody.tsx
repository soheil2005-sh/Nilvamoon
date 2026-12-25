import type { PsychologyArticleSection } from "@/data/psychology";
import PsychIcon from "./PsychIcon";

type BlockTone = "calm" | "help" | "caution" | "action" | "science";

const TONE_BY_HEADING: { pattern: RegExp; tone: BlockTone; icon: string }[] = [
  {
    pattern: /اورژانس|فوری|بحران|آسیب|کمک\s*فوری/,
    tone: "help",
    icon: "heart",
  },
  {
    pattern: /نمی‌گیرد|هشدار|احتیاط|محدودیت|جای\s*درمان|جایگزین|خطر/,
    tone: "caution",
    icon: "shield",
  },
  {
    pattern: /راهکار|توصیه|تمرین|قدم|تکنیک|مراقبت\s*از\s*خود|روش|عادت|برنامه/,
    tone: "action",
    icon: "sprout",
  },
  {
    pattern: /پژوهش|علمی|شواهد|مطالعه|دیدگاه|نظریه|سبب|عامل|تاریخ|شاخه|روش\s*پژوهش/,
    tone: "science",
    icon: "compass",
  },
];

function describeHeading(heading: string): { tone: BlockTone; icon: string } {
  const match = TONE_BY_HEADING.find((item) => item.pattern.test(heading));
  return match
    ? { tone: match.tone, icon: match.icon }
    : { tone: "calm", icon: "book" };
}

/** بدنه‌ی بلوک‌محور مقاله؛ هر بخش سطح، آیکون و لهجه‌ی مستقل خودش را دارد. */
export default function PsychologyArticleBody({
  sections,
}: {
  sections: PsychologyArticleSection[];
}) {
  return (
    <div className="nv-psy-blocks">
      {sections.map((section) => {
        const { tone, icon } = describeHeading(section.heading);

        return (
          <section
            key={section.heading}
            className={`nv-psy-block nv-psy-block--${tone}`}
          >
            <header className="nv-psy-block__head">
              <span className="nv-psy-block__icon" aria-hidden="true">
                <PsychIcon name={icon} size={17} strokeWidth={1.8} />
              </span>
              <h2 className="nv-psy-block__title">{section.heading}</h2>
            </header>

            <div className="nv-psy-block__surface">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}

              {section.list && section.list.length > 0 && (
                <ol className="nv-psy-list">
                  {section.list.map((item, index) => (
                    <li key={`${index}-${item.slice(0, 24)}`}>{item}</li>
                  ))}
                </ol>
              )}

              {section.subsections?.map((sub) => (
                <div key={sub.heading} className="nv-psy-sub">
                  <h3>{sub.heading}</h3>
                  {sub.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                  ))}
                  {sub.list && sub.list.length > 0 && (
                    <ol className="nv-psy-list">
                      {sub.list.map((item, index) => (
                        <li key={`${index}-${item.slice(0, 24)}`}>{item}</li>
                      ))}
                    </ol>
                  )}
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
