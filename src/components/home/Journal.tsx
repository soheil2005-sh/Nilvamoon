import Image from "next/image";

const topics = [
  {
    id: "psychology",
    kind: "psychology",
    number: "۰۱",
    tag: "ذهن و احساس",
    note: "شناخت خود، قدم‌به‌قدم",
    title: "روان‌شناسی و خودشناسی",
    description:
      "نگاهی ساده و کاربردی به احساسات، رابطه‌ها و شناخت بهتر خودمان.",
    image: "/images/journal/psychology.jpg",
    alt: "تصویر مقاله‌های روان‌شناسی و خودشناسی",
  },
  {
    id: "dreams",
    kind: "dreams",
    number: "۰۲",
    tag: "دنیای خواب",
    note: "نشانه‌هایی از دل شب",
    title: "خواب و نمادها",
    description:
      "آشنایی با نمادهای رایج خواب و راه‌هایی برای فکر کردن به تجربه‌های شخصی.",
    image: "/images/journal/dreams.jpg",
    alt: "تصویر مقاله‌های خواب و نمادها",
  },
  {
    id: "cooking",
    kind: "lifestyle",
    number: "۰۳",
    tag: "زندگی روزمره",
    note: "حال خوبِ خانه",
    title: "سبک زندگی و آشپزی",
    description: "ایده‌های کوچک و خوش‌حال‌وهوا برای روزمرگی، خانه و آشپزخانه.",
    image: "/images/journal/lifestyle.jpg",
    alt: "تصویر مقاله‌های سبک زندگی و آشپزی",
  },
];

export default function Journal() {
  return (
    <section
      className="journal-section"
      id="journal"
      aria-labelledby="journal-title"
    >
      <div className="journal-heading" data-reveal>
        <span className="section-eyebrow">✦ مجله نیلوا‌مون ✦</span>
        <h2 id="journal-title">
          کمی مکث، <span>کمی کشف</span>
        </h2>
        <p>
          اینجا قرار است کنار تجربه‌های نمادین، مطالبی برای شناخت بهتر خودمان و
          لذت بردن از زندگی هم پیدا کنی.
        </p>
      </div>

      <div className="nova-grid">
        {topics.map((topic, index) => (
          <article
            key={topic.id}
            id={topic.id}
            className={`nova-card nova-card--${topic.kind}`}
            data-reveal
            data-reveal-delay={index * 120}
          >
            <Image
              src={topic.image}
              alt={topic.alt}
              fill
              sizes="(max-width: 600px) 92vw, (max-width: 900px) 46vw, 31vw"
              className="nova-image"
            />

            <div className="nova-top">
              <span className="nova-category">{topic.tag}</span>
              <span className="nova-index">{topic.number}</span>
            </div>

            <div className="nova-panel">
              <span className="nova-note">{topic.note}</span>
              <h3 className="nova-title">{topic.title}</h3>
              <p className="nova-desc">{topic.description}</p>
              <div className="nova-footer">
                <span className="nova-action">به‌زودی در مجله</span>
                <span className="nova-status">در حال نگارش</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}