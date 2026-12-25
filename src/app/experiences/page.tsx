import type { Metadata } from "next";
import Link from "next/link";

import FortunePageShell from "@/components/fortune/shared/FortunePageShell";
import JsonLd from "@/components/sections/JsonLd";
import MediaCard from "@/components/sections/MediaCard";
import SectionHero from "@/components/sections/SectionHero";
import { SectionHeading } from "@/components/sections/SectionParts";
import { fortuneCards } from "@/data/fortunes";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";

import "./experiences.css";

const TITLE = "تجربه‌های نیلوا‌مون؛ فال، تعبیر خواب، نمادها و مجله";
const DESCRIPTION =
  "فهرست تجربه‌های نیلوا‌مون در یک نگاه؛ فال حافظ، تاروت، قهوه و شمع، تعبیر خواب با هوش مصنوعی، کتابخانه‌ی نمادها، اطلس نشانه‌ها، روان‌شناسی و مجله.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/experiences" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/experiences",
    locale: "fa_IR",
    type: "website",
  },
};

const DREAM_CARDS = [
  {
    href: "/tabir-khab/ai",
    title: "تعبیر خواب با هوش مصنوعی",
    summary:
      "خوابت را با کلمات خودت بنویس و در یک گفت‌وگوی فارسی، برداشت همراه هوشمند نیلوا‌مون را بخوان.",
    kind: "گفت‌وگو",
    image: "/images/dream-ai/ai-dream.jpg",
    imageAlt: "فضای آرام شبانه برای تعبیر خواب با هوش مصنوعی",
    icon: "sparkles",
    meta: ["فارسی و راست‌به‌چپ", "بدون حساب کاربری"],
  },
  {
    href: "/tabir-khab/library",
    title: "کتابخانه‌ی تعبیر خواب",
    summary:
      "نمادهای خواب را بر اساس حروف الفبای فارسی و موضوع مرور کن و صفحه‌ی هر نماد را جدا بخوان.",
    kind: "مرجع نمادها",
    image: "/images/dream-ai/library-manuscript.jpg",
    imageAlt: "دست‌نوشته و نمادهای کتابخانه‌ی تعبیر خواب",
    icon: "book",
    meta: ["مرور الفبا", "دسته‌بندی موضوعی"],
  },
  {
    href: "/tabir-khab",
    title: "دنیای خواب و نمادها",
    summary:
      "دو مسیر خواب در یک صفحه؛ انتخاب کن که گفت‌وگو با همراه هوشمند را شروع کنی یا سراغ نماها و نشانه‌ها بروی.",
    kind: "شروع مسیر",
    image: "/images/experiences/dream2-experience-page.webp",
    imageAlt:
      "چرخه‌ی ماه و خورشید بر فراز دره‌ای آرام، نمادی از دنیای خواب و نشانه‌ها",
    imagePosition: "50% 50%",
    icon: "moon",
    meta: ["دو مسیر مستقل"],
  },
] as const;

const ATLAS_CARDS = [
  {
    href: "/atlas#ancient",
    title: "نمادهای کهن",
    summary:
      "چشم، ماه و مار؛ نشانه‌هایی که قرن‌ها در اسطوره‌ها و فرهنگ‌های مختلف تکرار شده‌اند.",
    kind: "اطلس",
    image: "/images/experiences/ancientsymbols-experience-page.webp",
    imageAlt: "نماد کهن سه‌شاخه با پیچش‌های زرین روی کاغذ پوستی",
    imagePosition: "50% 46%",
    icon: "heritage",
  },
  {
    href: "/atlas#dream",
    title: "نمادهای خواب",
    summary:
      "آب، پله و آینه؛ تصویرهایی که در خواب ظاهر می‌شوند و به احساسات و زندگی روزمره وصل‌اند.",
    kind: "اطلس",
    image: "/images/experiences/dream-experience-page.webp",
    imageAlt: "درخت شکوفه‌دار میان روز و شب، نمادی از خواب و نشانه‌ها",
    imagePosition: "50% 36%",
    icon: "moon",
  },
  {
    href: "/atlas#tarot",
    title: "نمادهای تاروت",
    summary:
      "ماه، خورشید و ستاره در کارت‌های تاروت؛ شناخت نشانه‌هایی که هر کارت روایت می‌کند.",
    kind: "اطلس",
    image: "/images/experiences/tarotsymbols-experience-page.webp",
    imageAlt: "کارت‌های تاروت با نقش ماه و خورشید روی زمینه‌ی بنفش",
    imagePosition: "50% 32%",
    icon: "sparkles",
  },
] as const;

const PSYCHOLOGY_CARDS = [
  {
    href: "/psychology",
    title: "مطالب روان‌شناسی",
    summary:
      "مقاله‌های آموزشی درباره‌ی احساسات، اضطراب، عزت‌نفس و رشد فردی با زبانی روشن.",
    kind: "مطالعه",
    image: "/images/experiences/psychology-experience-page.webp",
    imageAlt: "سر انسان با هزارتوی ذهن و چهره‌هایی از احساسات گوناگون",
    imagePosition: "50% 38%",
    icon: "mind",
  },
  {
    href: "/psychology/raabete-attefi",
    title: "روابط عاطفی",
    summary:
      "مرزها، گفت‌وگو و الگوهای ارتباطی در رابطه‌های عاطفی و خانوادگی.",
    kind: "موضوع",
    image: "/images/experiences/relationship-experience-page.webp",
    imageAlt: "دو دست که پازل‌های قلب را کنار هم می‌گذارند",
    imagePosition: "50% 50%",
    icon: "hands",
  },
  {
    href: "/psychology/khodshenasi",
    title: "خودشناسی",
    summary:
      "پرسش‌هایی برای شناخت ارزش‌ها، نیازها و الگوهای رفتاری خودت.",
    kind: "موضوع",
    image: "/images/experiences/selfawareness-experience-page.webp",
    imageAlt: "سایه‌ی سر انسان با مغز نورانی و کتاب‌های روان‌شناسی",
    imagePosition: "50% 45%",
    icon: "compass",
  },
  {
    href: "/psychology/tests",
    title: "آزمون‌های روان‌شناسی",
    summary:
      "ساختار آزمون‌ها و وضعیت انتشار پرسش‌نامه‌های معتبر در نیلوا‌مون.",
    kind: "آزمون",
    image: "/images/experiences/psychologytest-experience-page.webp",
    imageAlt: "کودک با پازل‌های رنگی روی سر، نمادی از آزمون‌های روان‌شناسی",
    imagePosition: "50% 45%",
    icon: "clipboard",
  },
] as const;

const MAGAZINE_CARDS = [
  {
    href: "/magazine",
    title: "مجله نیلوا‌مون",
    summary:
      "موضوع‌های مجله از روان‌شناسی و تعبیر خواب تا رابطه‌ها و سبک زندگی.",
    kind: "مجله",
    image: "/images/journal/psychology.jpg",
    imageAlt: "فضای آرام مجله نیلوا‌مون",
    icon: "book",
  },
  {
    href: "/cooking",
    title: "آشپزی و دستور پخت",
    summary:
      "دستورهای ساده، ایده‌های خوشمزه و پیشنهادهایی برای روزهای دل‌نشین‌تر.",
    kind: "سبک زندگی",
    image: "/images/journal/lifestyle.jpg",
    imageAlt: "فضای آشپزی خانگی و سبک زندگی",
    icon: "pot",
  },
  {
    href: "/calendar",
    title: "تقویم نیلوا‌مون",
    summary:
      "تاریخ امروز در تقویم شمسی، قمری و میلادی، همراه با تبدیل تاریخ.",
    kind: "ابزار",
    image: "/images/experiences/calander-experience-page.webp",
    imageAlt: "تصویر تقویم جیبی با قلب و نشانه‌های روزها",
    imagePosition: "50% 55%",
    icon: "calendar",
  },
] as const;

export default function ExperiencesPage() {
  return (
    <FortunePageShell breadcrumbs={[{ label: "تجربه‌های نیلوا‌مون" }]}>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "خانه", path: "/" },
          { name: "تجربه‌های نیلوا‌مون", path: "/experiences" },
        ])}
      />
      <JsonLd
        data={webPageJsonLd({
          name: TITLE,
          description: DESCRIPTION,
          path: "/experiences",
          type: "CollectionPage",
        })}
      />

      <div className="nv-page nv-page--experiences">
        <SectionHero
          tone="ai"
          eyebrow="دنیای نیلوا‌مون"
          title="از کدام تجربه شروع می‌کنی؟"
          lead="نیلوا‌مون یک مسیر نیست؛ چند دنیای کنار هم است. فال و تجربه‌های نمادین، تعبیر خواب با هوش مصنوعی، اطلس نشانه‌ها، روان‌شناسی و مجله؛ هر کدام را که دلت خواست انتخاب کن."
          meta={[
            "۹ فال مستقل",
            "تعبیر خواب با هوش مصنوعی",
            "اطلس نمادها",
            "روان‌شناسی و مجله",
          ]}
          actions={[
            { label: "همه‌ی فال‌ها", href: "/fal", primary: true },
            { label: "تعبیر خواب", href: "/tabir-khab" },
          ]}
        />

        <section className="nv-block" id="experiences-fortunes">
          <SectionHeading
            eyebrow="فال و تجربه‌های نمادین"
            title="فال‌هایی که می‌توانی همین حالا تجربه کنی"
            lead="هر فال صفحه‌ی اختصاصی خودش را دارد؛ نیت کن و از همان صفحه شروع کن."
          />

          <div className="nv-exp-grid">
            {fortuneCards.map((fortune) => (
              <MediaCard
                key={fortune.href}
                href={fortune.href}
                title={fortune.title}
                summary={fortune.description}
                kind={fortune.category}
                image={fortune.image}
                imageAlt={fortune.title}
              />
            ))}
          </div>

          <div className="nv-exp-more">
            <Link href="/fal" className="nv-button nv-button--primary">
              مشاهده همه فال‌ها
            </Link>
          </div>
        </section>

        <section className="nv-block" id="experiences-dream">
          <SectionHeading
            eyebrow="تعبیر خواب"
            title="خوابت را بخوان یا نمادهایش را پیدا کن"
            lead="دو مسیر مستقل برای خواب: گفت‌وگوی فارسی با همراه هوشمند، یا کتابخانه‌ی نمادها."
          />

          <div className="nv-exp-grid">
            {DREAM_CARDS.map((card) => (
              <MediaCard
                key={card.href}
                href={card.href}
                title={card.title}
                summary={card.summary}
                kind={card.kind}
                image={"image" in card ? card.image : undefined}
                imageAlt={"imageAlt" in card ? card.imageAlt : undefined}
                imagePosition={"imagePosition" in card ? card.imagePosition : undefined}
                icon={card.icon}
                meta={card.meta ? [...card.meta] : undefined}
              />
            ))}
          </div>
        </section>

        <section className="nv-block" id="experiences-atlas">
          <SectionHeading
            eyebrow="اطلس نمادها"
            title="نشانه‌ها، از اسطوره تا خواب و تاروت"
            lead="اطلس نشانه‌های نیلوا‌مون سه خانواده‌ی نماد را کنار هم می‌گذارد و معنی هر نشانه را توضیح می‌دهد."
          />

          <div className="nv-exp-grid nv-exp-grid--three">
            {ATLAS_CARDS.map((card) => (
              <MediaCard
                key={card.href}
                href={card.href}
                title={card.title}
                summary={card.summary}
                kind={card.kind}
                image={"image" in card ? card.image : undefined}
                imageAlt={"imageAlt" in card ? card.imageAlt : undefined}
                imagePosition={"imagePosition" in card ? card.imagePosition : undefined}
                icon={card.icon}
              />
            ))}
          </div>

          <div className="nv-exp-more">
            <Link href="/atlas" className="nv-button nv-button--primary">
              مشاهده اطلس نمادها
            </Link>
          </div>
        </section>

        <section className="nv-block" id="experiences-psychology">
          <SectionHeading
            eyebrow="روان‌شناسی و خودشناسی"
            title="یک قدم برای شناخت خودت"
            lead="مقاله‌های آموزشی و ساختار آزمون‌های معتبر، در بخش روان‌شناسی نیلوا‌مون."
          />

          <div className="nv-exp-grid">
            {PSYCHOLOGY_CARDS.map((card) => (
              <MediaCard
                key={card.href}
                href={card.href}
                title={card.title}
                summary={card.summary}
                kind={card.kind}
                image={"image" in card ? card.image : undefined}
                imageAlt={"imageAlt" in card ? card.imageAlt : undefined}
                imagePosition={"imagePosition" in card ? card.imagePosition : undefined}
                icon={card.icon}
              />
            ))}
          </div>
        </section>

        <section className="nv-block" id="experiences-magazine">
          <SectionHeading
            eyebrow="مجله و سبک زندگی"
            title="برای خواندن، یاد گرفتن و ساختن روز"
            lead="مجله، آشپزی و تقویم؛ بخش‌هایی که به زندگی روزمره وصل‌اند."
          />

          <div className="nv-exp-grid nv-exp-grid--three">
            {MAGAZINE_CARDS.map((card) => (
              <MediaCard
                key={card.href}
                href={card.href}
                title={card.title}
                summary={card.summary}
                kind={card.kind}
                image={"image" in card ? card.image : undefined}
                imageAlt={"imageAlt" in card ? card.imageAlt : undefined}
                imagePosition={"imagePosition" in card ? card.imagePosition : undefined}
                icon={card.icon}
              />
            ))}
          </div>

          <div className="nv-exp-more">
            <Link href="/magazine" className="nv-button nv-button--primary">
              مشاهده همه مطالب مجله
            </Link>
          </div>
        </section>
      </div>
    </FortunePageShell>
  );
}
