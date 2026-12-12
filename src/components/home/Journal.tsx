import Image from "next/image";
import Link from "next/link";

const topics = [
  {
    id: "psychology",
    kind: "psychology",
    number: "۰۱",
    tag: "ذهن و احساس",
    note: "سفری برای شناخت دنیای درون",
    title: "روانشناسی و خودشناسی",
    description:
      "از شناخت احساسات و عزت‌نفس تا عادت‌ها و رشد فردی؛ با موضوعاتی آشنا شو که کمک میکنند خودت را بهتر بشناسی و آگاهانه‌تر زندگی کنی.",
    image: "/images/journal/psychology.jpg",
    alt: "تصویر مفهومی روان‌شناسی، خودشناسی و رشد فردی",
    action: "برای شناخت عمیق‌تر",
    status: "ذهن و دنیای درون",
    href: "/psychology",
  },
  {
    id: "dreams",
    kind: "dreams",
    number: "۰۲",
    tag: "دنیای خواب",
    note: "روایت‌هایی از دنیای ناخودآگاه",
    title: "تعبیر خواب و نمادها",
    description:
      "از معنی نمادهای رایج خواب مثل آب، آینه و پرواز تا بررسی تصویرهای تکرارشونده؛ با برداشت‌های مختلف از خواب‌ها و نشانه‌ها آشنا شو.",
    image: "/images/journal/dreams.jpg",
    alt: "تصویر مفهومی خواب، رویا و نمادهای رؤیایی",
    action: "برای کشف معنای نمادها",
    status: "خواب و نشانه‌ها",
    href: "/tabir-khab",
  },
  {
    id: "relationships",
    kind: "relationships",
    number: "۰۳",
    tag: "دنیای رابطه‌ها",
    note: "فهم بهتر خودمان و دیگران",
    title: "رابطه‌ها و هوش هیجانی",
    description:
      "از ارتباط سالم و مرزبندی عاطفی تا شناخت نیازها و مدیریت احساسات؛ نگاهی کاربردی به رابطه‌هایی که بخش مهمی از زندگی ما هستند.",
    image: "/images/journal/relationships.jpg",
    alt: "تصویر مفهومی ارتباط انسانی، رابطه سالم و گفت‌وگو",
    action: "برای رابطه‌های آگاهانه‌تر",
    status: "ارتباط و احساسات",
    href: "/psychology/raabete-attefi",
  },
  {
    id: "cooking",
    kind: "lifestyle",
    number: "۰۴",
    tag: "زندگی روزمره",
    note: "لذت در جزئیات کوچک زندگی",
    title: "سبک زندگی و آشپزی",
    description:
      "از دستورهای ساده و ایده‌های خوشمزه تا نظم خانه و عادت‌های روزانه؛ پیشنهادهایی برای ساختن روزهایی دل‌نشین‌تر و متعادل‌تر.",
    image: "/images/journal/lifestyle.jpg",
    alt: "تصویر سبک زندگی، آشپزی خانگی و فضای گرم خانه",
    action: "برای روزهای دل‌نشین‌تر",
    status: "خانه و سبک زندگی",
    href: "/cooking",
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
          از دنیای درون، <span>تا زندگی روزمره</span>
        </h2>

        <p>
          اینجا جایی برای کنجکاوی، یادگیری و کشف چیزهای تازه است؛
          از روان‌شناسی و خودشناسی تا تعبیر خواب و نمادها،
          رابطه‌های انسانی، سبک زندگی و آشپزی.
          هر مطلب فرصتی است برای نگاه کردن به خودمان و جهان اطراف
          از زاویه‌ای تازه.
        </p>
      </div>

      <div className="nova-grid">
        {topics.map((topic, index) => (
          <Link
            key={topic.id}
            id={topic.id}
            href={topic.href}
            className={`nova-card nova-card--${topic.kind}`}
            data-reveal
            data-reveal-delay={index * 120}
            aria-label={`${topic.title} — ${topic.action}`}
          >
            <Image
              src={topic.image}
              alt={topic.alt}
              fill
              sizes="(max-width: 600px) 92vw, (max-width: 900px) 46vw, 42vw"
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
                <span className="nova-action">
                  {topic.action}
                  <span className="nova-action__arrow" aria-hidden="true">
                    ←
                  </span>
                </span>
                <span className="nova-status">{topic.status}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="home-more">
        <Link href="/magazine" className="nv-button nv-button--primary">
          مشاهده همه مطالب مجله
        </Link>
      </div>
    </section>
  );
}
