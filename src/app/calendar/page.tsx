import type { Metadata } from "next";

import CalendarExperience from "@/components/calendar/CalendarExperience";
import DateConverter from "@/components/calendar/DateConverter";
import "@/components/calendar/calendar-polish.css";
import JsonLd from "@/components/sections/JsonLd";
import SectionHero from "@/components/sections/SectionHero";
import SectionIcon from "@/components/sections/SectionIcon";
import {
  SectionHeading,
  SectionNote,
  SectionTrail,
} from "@/components/sections/SectionParts";
import FortunePageShell from "@/components/fortune/shared/FortunePageShell";
import {
  JALALI_MONTHS,
  HIJRI_MONTHS,
  faNumber,
  jalaliToGregorian,
} from "@/lib/calendar";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";

const TITLE = "تقویم شمسی، قمری و میلادی با تبدیل تاریخ";
const DESCRIPTION =
  "تقویم آنلاین نیلوا‌مون با تاریخ امروز در سه تقویم شمسی، قمری و میلادی؛ مرور ماه‌ها، دیدن تاریخ هر روز و ابزار تبدیل تاریخ شمسی به میلادی و قمری، همه در یک صفحه.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/calendar" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/calendar",
    locale: "fa_IR",
    type: "website",
  },
};

const crumbs = [
  { name: "خانه", path: "/" },
  { name: "تقویم", path: "/calendar" },
];

// نمونه‌های ثابت؛ از همان موتور تقویم پروژه محاسبه می‌شوند.
const examples = [
  { jalali: [1405, 9, 17] as const, label: "۱۷ آذر ۱۴۰۵" },
  { jalali: [1403, 1, 1] as const, label: "۱ فروردین ۱۴۰۳" },
  { jalali: [1370, 1, 1] as const, label: "۱ فروردین ۱۳۷۰" },
];

export default function CalendarPage() {
  return (
    <FortunePageShell breadcrumbs={[{ label: "تقویم" }]}>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd
        data={webPageJsonLd({
          name: TITLE,
          description: DESCRIPTION,
          path: "/calendar",
          type: "WebApplication",
        })}
      />

      <div className="nv-page nv-page--calendar">
        <SectionHero
          tone="calendar"
          eyebrow="تقویم نیلوا‌مون"
          title="سه تقویم و تبدیل تاریخ، در یک صفحه"
          lead="تاریخ امروز را در تقویم شمسی، قمری و میلادی ببین، ماه‌ها را ورق بزن و بدون رفتن به صفحه‌ی دیگر، هر تاریخی را به دو تقویم دیگر تبدیل کن."
          meta={["شمسی و رسمی ایران", "قمری بر پایه‌ی ام‌القری", "میلادی"]}
          actions={[
            { label: "تبدیل تاریخ", href: "#date-converter", primary: true },
            { label: "راهنمای تقویم‌ها", href: "#calendar-guide" },
          ]}
        />

        <CalendarExperience />

        <div id="date-converter" className="nv-anchor" />
        <DateConverter />

        <section id="calendar-guide" className="nv-cal-guide">
          <SectionHeading
            eyebrow="راهنمای کوتاه"
            icon={<SectionIcon name="calendar" size={14} />}
            title="تقویم شمسی، قمری و میلادی چگونه کنار هم می‌آیند؟"
            lead="سه گاه‌شماری، سه ریتم متفاوت از شمردن روزها هستند. یک روزِ مشخص می‌تواند در هر سه، تاریخ متفاوتی داشته باشد."
          />

          <div className="nv-cal-guide__grid">
            <article className="nv-editorial">
              <header className="nv-editorial__head">
                <span className="nv-editorial__icon" aria-hidden="true">
                  <SectionIcon name="calendar" size={18} />
                </span>
                <h3>تقویم شمسی؛ تقویم رسمی ایران</h3>
              </header>
              <p>
                تقویم هجری شمسی (جلالی) مبنای رسمی تاریخ در ایران است. سال آن
                با اعتدال بهاری و نوروز آغاز می‌شود، شش ماه اول ۳۱ روز، پنج ماه
                بعد ۳۰ روز و ماه اسفند در سال‌های کبیسه ۳۰ روز دارد. به همین
                دلیل طول سال شمسی یا ۳۶۵ یا ۳۶۶ روز است.
              </p>
            </article>

            <article className="nv-editorial">
              <header className="nv-editorial__head">
                <span className="nv-editorial__icon" aria-hidden="true">
                  <SectionIcon name="moon" size={18} />
                </span>
                <h3>تقویم هجری قمری؛ ماه‌های ماه‌محور</h3>
              </header>
              <p>
                سال قمری حدود ۳۵۴ روز است و هر ماه با مشاهده‌ی هلال آغاز
                می‌شود. چون طول سال قمری از سال شمسی کوتاه‌تر است، تاریخ قمری
                هر مناسبت نسبت به تقویم شمسی هر سال حدود یازده روز جلو
                می‌افتد.
              </p>
            </article>
          </div>

          <SectionNote title="قرارداد محاسبه‌ی تاریخ قمری">
            <p>
              تاریخ قمری این صفحه بر پایه‌ی تقویم <strong>ام‌القری</strong>{" "}
              محاسبه می‌شود؛ همان قراردادی که در بسیاری از تقویم‌های رسمی
              کشورهای منطقه به کار می‌رود. در برخی مناطق، آغاز ماه بر اساس
              رویت هلال اعلام می‌شود و ممکن است یک روز با این محاسبه اختلاف
              داشته باشد. این اختلاف طبیعی است و به معنی اشتباه بودن تبدیل
              نیست.
            </p>
          </SectionNote>

          <article className="nv-editorial nv-editorial--wide">
            <header className="nv-editorial__head">
              <span className="nv-editorial__icon" aria-hidden="true">
                <SectionIcon name="clipboard" size={18} />
              </span>
              <h3>تبدیل تاریخ مرحله‌به‌مرحله</h3>
            </header>

            <ol className="nv-cal-steps">
              <li>تقویم مبدأ را انتخاب کن: شمسی، میلادی یا قمری.</li>
              <li>سال، ماه و روز را وارد کن. تعداد روزهای هر ماه خودکار تنظیم می‌شود.</li>
              <li>
                نتیجه را در سه ردیف ببین؛ ردیف مبدأ با نشان «مبدأ» مشخص شده است.
              </li>
              <li>
                با دکمه‌ی کپی، تاریخ کامل همان ردیف را برای پیام یا سند خود
                بردار.
              </li>
            </ol>
          </article>

          <article className="nv-editorial nv-editorial--wide nv-cal-table-panel">
            <header className="nv-editorial__head">
              <span className="nv-editorial__icon" aria-hidden="true">
                <SectionIcon name="sparkles" size={18} />
              </span>
              <h3>نمونه‌های واقعی</h3>
            </header>
            <p>
              چند نمونه که با همین موتور محاسبه شده‌اند؛ می‌توانی آن‌ها را در
              ابزار بالا هم امتحان کنی:
            </p>

            <div className="nv-table-wrap">
              <table className="nv-table">
                <caption>نمونه‌ی تبدیل تاریخ شمسی به میلادی</caption>
                <thead>
                  <tr>
                    <th scope="col">تاریخ شمسی</th>
                    <th scope="col">تاریخ میلادی</th>
                  </tr>
                </thead>
                <tbody>
                  {examples.map((example) => {
                    const [year, month, day] = example.jalali;
                    const gregorian = jalaliToGregorian(year, month, day);

                    return (
                      <tr key={example.label}>
                        <th scope="row">{example.label}</th>
                        <td>
                          {faNumber(gregorian.day)} {faNumber(gregorian.month)}/
                          {faNumber(gregorian.year)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </article>

          <article className="nv-editorial nv-editorial--wide nv-cal-table-panel">
            <header className="nv-editorial__head">
              <span className="nv-editorial__icon" aria-hidden="true">
                <SectionIcon name="book" size={18} />
              </span>
              <h3>نام ماه‌ها در تقویم شمسی و قمری</h3>
            </header>

            <div className="nv-table-wrap">
              <table className="nv-table">
                <caption>نام ماه‌ها در تقویم شمسی و قمری</caption>
                <thead>
                  <tr>
                    <th scope="col">شماره</th>
                    <th scope="col">شمسی</th>
                    <th scope="col">قمری</th>
                  </tr>
                </thead>
                <tbody>
                  {JALALI_MONTHS.map((month, index) => (
                    <tr key={month}>
                      <td>{faNumber(index + 1)}</td>
                      <th scope="row">{month}</th>
                      <td>{HIJRI_MONTHS[index]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>

          <SectionNote title="دقت و محدوده‌ی پشتیبانی">
            <p>
              تبدیل شمسی و میلادی برای سال‌های رایج بدون محدودیت انجام می‌شود.
              تبدیل قمری به داده‌ی تقویم ام‌القری وابسته است و فقط در بازه‌ای
              که این داده در دسترس است نتیجه می‌دهد. اگر تاریخی خارج از این
              بازه باشد، ابزار به‌جای نمایش عدد اشتباه، پیام روشن می‌دهد.
            </p>
          </SectionNote>
        </section>

        <SectionTrail
          title="از تقویم به تجربه‌های دیگر"
          items={[
            {
              label: "فال روزانه",
              title: "پیام امروز",
              description: "برای امروزت یک پیام کوتاه و نمادین بخوان.",
              href: "/fal/daily",
            },
            {
              label: "فال ماه تولد",
              title: "ماه تولدت",
              description: "با نمادها و ویژگی‌های ماه تولدت آشنا شو.",
              href: "/fal/birth-month",
            },
            {
              label: "تعبیر خواب",
              title: "دنیای خواب و نمادها",
              description: "خوابت را بنویس و برداشت نمادینش را ببین.",
              href: "/tabir-khab",
            },
            {
              label: "همه‌ی فال‌ها",
              title: "فهرست فال‌ها",
              description: "فهرست کامل فال‌های نیلوا‌مون.",
              href: "/fal",
            },
          ]}
        />
      </div>
    </FortunePageShell>
  );
}