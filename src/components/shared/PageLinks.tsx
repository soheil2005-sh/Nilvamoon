import Image from "next/image";
import Link from "next/link";

type PageLink = {
  title: string;
  description: string;
  href: string;
};

type PageLinksProps = {
  title: string;
  description?: string;
  items: PageLink[];
};

const CARD_MEDIA: Record<
  string,
  {
    image: string;
    alt: string;
    icon: string;
    label: string;
    position?: string;
  }
> = {
  "/fal/tarot": {
    image: "/images/other-fals/Tarot-card-otherFals.jpg",
    alt: "کارت‌های تاروت",
    icon: "tarot",
    label: "کشف نمادها",
    position: "center 42%",
  },
  "/fal/coffee": {
    image: "/images/other-fals/coffee-otherFals.jpg",
    alt: "فال قهوه",
    icon: "coffee",
    label: "نقش‌های فنجان",
  },
  "/fal/daily": {
    image: "/images/other-fals/daily-otherFals.jpg",
    alt: "فال روزانه",
    icon: "sun",
    label: "پیام امروز",
  },
  "/fal/love": {
    image: "/images/other-fals/love-otherFals.jpg",
    alt: "فال عشق",
    icon: "heart",
    label: "دنیای احساسات",
  },
  "/fal/istikhara": {
    image: "/images/other-fals/istikhara-otherFals.jpg",
    alt: "استخاره با قرآن",
    icon: "book",
    label: "استخاره با قرآن",
  },
  "/tabir-khab": {
    image: "/images/other-fals/tabir-khab-otherFals.jpg",
    alt: "تعبیر خواب",
    icon: "moon",
    label: "دنیای رؤیاها",
  },
  "/fal/tea": {
    image: "/images/experiences/tea.jpg",
    alt: "فال چای",
    icon: "cup",
    label: "نقش برگ‌ها",
  },
  "/fal/candle": {
    image: "/images/experiences/candle.jpg",
    alt: "فال شمع",
    icon: "flame",
    label: "شعله و موم",
  },
  "/fal/birth-month": {
    image: "/images/experiences/birth.jpg",
    alt: "فال ماه تولد",
    icon: "star",
    label: "ماه تولد",
  },
  "/fal/hafez": {
    image: "/images/experiences/hafez.jpg",
    alt: "فال حافظ",
    icon: "book",
    label: "غزل و تعبیر",
  },
};

function CardIcon({ name }: { name: string }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.65,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  const paths: Record<string, React.ReactNode> = {
    tarot: (
      <>
        <rect x="6" y="3" width="12" height="18" rx="2" />
        <path d="m12 7 1.3 2.7 2.9.4-2.1 2 .5 2.9-2.6-1.4-2.6 1.4.5-2.9-2.1-2 2.9-.4z" />
      </>
    ),
    coffee: (
      <>
        <path d="M4 8h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5Z" />
        <path d="M17 10h1a3 3 0 1 1 0 6h-2M7 3v2M12 2v3" />
      </>
    ),
    sun: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
      </>
    ),
    heart: (
      <path d="M20.8 8.8c0 5.2-8.8 11-8.8 11s-8.8-5.8-8.8-11a4.7 4.7 0 0 1 8.8-2.2 4.7 4.7 0 0 1 8.8 2.2Z" />
    ),
    book: (
      <>
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21Z" />
        <path d="M4 5.5v13A2.5 2.5 0 0 1 6.5 16H20M8 7h8M8 10h8" />
      </>
    ),
    moon: (
      <>
        <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5 8.5 8.5 0 1 0 20.5 14.5Z" />
        <path d="m16 3 .7 2.3L19 6l-2.3.7L16 9l-.7-2.3L13 6l2.3-.7Z" />
      </>
    ),
    cup: (
      <>
        <path d="M5 8h11v5a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5Z" />
        <path d="M16 9h1.5a2.5 2.5 0 0 1 0 5H16M4 21h13M8 5c0-1 1-1.5 1.5-2M12 5c0-1 1-1.5 1.5-2" />
      </>
    ),
    flame: (
      <>
        <path d="M12 3c3 4 4.5 6.5 4.5 9a4.5 4.5 0 0 1-9 0c0-2.5 1.5-5 4.5-9Z" />
        <path d="M12 19.5V22M8 22h8" />
      </>
    ),
    star: (
      <path d="M12 3l2.3 5.7 6.1.5-4.6 4 1.4 6-5.2-3.2L6.8 19l1.4-6-4.6-4 6.1-.5Z" />
    ),
  };

  return (
    <svg
      viewBox="0 0 24 24"
      width="21"
      height="21"
      {...common}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

/**
 * بخش مشترک «تجربه‌های دیگر نیلوا‌مون» در انتهای صفحه‌های فال.
 * چیدمان مستقل و واکنش‌گرا: یک ستون در موبایل، دو ستون در تبلت و
 * سه ستون در لپ‌تاپ و دسکتاپ با اندازه‌های خوانا و ثابت.
 */
export default function PageLinks({
  title,
  description,
  items,
}: PageLinksProps) {
  return (
    <section className="other-experiences" aria-label={title}>
      <header className="other-experiences__head">
        <p className="other-experiences__eyebrow">
          ✦ تجربه‌های دیگر نیلوا‌مون ✦
        </p>

        <h2 className="other-experiences__title">{title}</h2>

        {description && (
          <p className="other-experiences__lead">{description}</p>
        )}
      </header>

      <div className="other-experiences__grid">
        {items.map((item) => {
          const media = CARD_MEDIA[item.href];

          if (!media) return null;

          return (
            <Link
              key={item.href}
              href={item.href}
              className="ox-card focus-visible:outline-none"
            >
              <div className="ox-card__media">
                <Image
                  src={media.image}
                  alt={media.alt}
                  fill
                  sizes="(max-width: 639px) 92vw, (max-width: 1039px) 46vw, 360px"
                  className="ox-card__image"
                  style={{ objectPosition: media.position ?? "center" }}
                />

                <span className="ox-card__veil" aria-hidden="true" />

                <span className="ox-card__icon" aria-hidden="true">
                  <CardIcon name={media.icon} />
                </span>

                <span className="ox-card__tag">{media.label}</span>
              </div>

              <div className="ox-card__body">
                <h3 className="ox-card__title">{item.title}</h3>
                <p className="ox-card__desc">{item.description}</p>

                <span className="ox-card__cta">
                  مشاهده و تجربه
                  <span aria-hidden="true">←</span>
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="other-experiences__more">
        <Link href="/fal" className="other-experiences__button">
          دیدن همهٔ فال‌ها
          <span aria-hidden="true">←</span>
        </Link>
      </div>
    </section>
  );
}
