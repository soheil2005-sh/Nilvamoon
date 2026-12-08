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
  };

  return (
    <svg
      viewBox="0 0 24 24"
      width="23"
      height="23"
      {...common}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

export default function PageLinks({
  title,
  description,
  items,
}: PageLinksProps) {
  return (
    <section
      className="mx-auto mt-16 w-full max-w-5xl self-stretch sm:mt-24"
      style={{ width: "min(100%, 64rem)" }}
      aria-label={title}
    >
      <div className="mx-auto mb-8 max-w-3xl text-center sm:mb-10">
        <p
          className="mb-2 text-[10px] font-semibold tracking-[0.2em]"
          style={{ color: "var(--gold-text)" }}
        >
          ✦ تجربه‌های دیگر نیلوا‌مون ✦
        </p>

        <h2
          className="text-xl font-bold sm:text-2xl"
          style={{ color: "var(--foreground)" }}
        >
          {title}
        </h2>

        {description && (
          <p
            className="mx-auto mt-3 max-w-2xl text-xs leading-8 sm:text-sm"
            style={{ color: "var(--muted)" }}
          >
            {description}
          </p>
        )}
      </div>

      {/* کارت‌ها با ارتفاع ثابت نیستند؛ به اندازهٔ متن بزرگ می‌شوند و در هر دستگاهی کامل دیده می‌شوند */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
        {items.map((item) => {
          const media = CARD_MEDIA[item.href];

          if (!media) return null;

          return (
            <Link
              key={item.href}
              href={item.href}
              className="group relative isolate flex min-h-[400px] min-w-0 flex-col justify-end overflow-hidden rounded-[1.8rem] border transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_22px_48px_rgba(35,28,46,0.17)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--plum)] sm:min-h-[430px] lg:min-h-[470px]"
              style={{
                borderColor: "var(--glass-border)",
                background: "var(--surface)",
                boxShadow: "var(--glass-shadow)",
              }}
            >
              {/* عکس: کل کارت را می‌پوشاند */}
              <Image
                src={media.image}
                alt={media.alt}
                fill
                sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                style={{
                  objectPosition: media.position ?? "center",
                }}
              />

              {/* تیره شدن آرام از بالا به پایین */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(20,14,27,0.04) 0%, rgba(20,14,27,0.2) 40%, rgba(20,14,27,0.72) 100%)",
                }}
                aria-hidden="true"
              />

              {/* آیکون شیشه‌ای */}
              <div
                className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-2xl border text-white shadow-lg transition-all duration-500 group-hover:-translate-y-1 group-hover:rotate-[-8deg] group-hover:scale-110"
                style={{
                  background: "rgba(255,255,255,0.22)",
                  borderColor: "rgba(255,255,255,0.58)",
                  boxShadow:
                    "inset 0 1px 0 rgba(255,255,255,0.55), 0 8px 22px rgba(0,0,0,0.14)",
                  backdropFilter: "blur(24px) saturate(180%)",
                  WebkitBackdropFilter: "blur(24px) saturate(180%)",
                }}
              >
                <CardIcon name={media.icon} />
              </div>

              {/* پنل متن: همیشه پایین کارت، با اندازهٔ متن بزرگ می‌شود */}
              <div
                className="relative z-10 m-3 rounded-[1.35rem] border p-4 transition-transform duration-500 group-hover:-translate-y-1 sm:p-5"
                style={{
                  background: "rgba(24,16,32,0.42)",
                  borderColor: "rgba(255,255,255,0.36)",
                  boxShadow:
                    "inset 0 1px 0 rgba(255,255,255,0.3), 0 12px 30px rgba(15,10,20,0.2)",
                  backdropFilter: "blur(22px) saturate(160%)",
                  WebkitBackdropFilter: "blur(22px) saturate(160%)",
                }}
              >
                <span className="text-[11px] font-medium text-white/90 sm:text-xs">
                  {media.label}
                </span>

                <h3 className="mt-1 text-lg font-bold leading-8 text-white sm:text-xl">
                  {item.title}
                </h3>

                <p className="mt-2 text-xs leading-7 text-white/95 sm:text-sm sm:leading-8">
                  {item.description}
                </p>

                <div className="mt-3 flex items-center justify-between border-t border-white/35 pt-3 text-xs font-semibold text-white">
                  <span>مشاهده و تجربه</span>
                  <span
                    className="transition-transform duration-300 group-hover:-translate-x-1"
                    aria-hidden="true"
                  >
                    ←
                  </span>
                </div>
              </div>

              <span
                className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  boxShadow:
                    "inset 0 0 0 1px rgba(255,255,255,0.52), inset 0 0 34px rgba(255,255,255,0.12)",
                }}
                aria-hidden="true"
              />
            </Link>
          );
        })}
      </div>

      <div className="mt-8 flex justify-center">
        <Link
          href="/fal"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border px-6 py-2 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
          style={{
            borderColor: "var(--glass-border)",
            color: "var(--plum)",
            background: "var(--glass-bg)",
            backdropFilter: "blur(22px)",
            WebkitBackdropFilter: "blur(22px)",
          }}
        >
          دیدن همهٔ فال‌ها
          <span aria-hidden="true">←</span>
        </Link>
      </div>
    </section>
  );
}