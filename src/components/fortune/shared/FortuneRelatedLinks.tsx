import PageLinks from "@/components/shared/PageLinks";

type FortuneRelatedLinksProps = {
  current: string;
};

const RELATED_FORTUNES = [
  {
    title: "فال تاروت",
    description: "کارت‌ها را انتخاب کن و از زاویه‌ای تازه به پرسش‌هایت نگاه کن.",
    href: "/fal/tarot",
  },
  {
    title: "فال قهوه",
    description: "با نمادهای فنجان، برداشتی متفاوت از حال این روزهایت داشته باش.",
    href: "/fal/coffee",
  },
  {
    title: "فال روزانه",
    description: "یک پیام کوتاه برای امروزت بخوان و روزت را با نگاهی تازه شروع کن.",
    href: "/fal/daily",
  },
  {
    title: "فال عشق",
    description: "پرسش‌های عاطفی‌ات را از زاویهٔ نمادها و احساسات بررسی کن.",
    href: "/fal/love",
  },
  {
    title: "استخاره با قرآن",
    description: "آیه‌ای بخوان و با آرامش بیشتری دربارهٔ انتخابت تأمل کن.",
    href: "/fal/istikhara",
  },
  {
    title: "تعبیر خواب",
    description: "خوابت را بنویس و نمادهای آن را با هوش مصنوعی بررسی کن.",
    href: "/tabir-khab",
  },
];

export default function FortuneRelatedLinks({
  current,
}: FortuneRelatedLinksProps) {
  const items = RELATED_FORTUNES.filter(
    (fortune) => fortune.href !== current,
  );

  return (
    <PageLinks
      title="تجربه‌های دیگر نیلوا‌مون"
      description="اگر دوست داری تجربهٔ دیگری را هم امتحان کنی، یکی از این بخش‌ها را انتخاب کن."
      items={items}
    />
  );
}