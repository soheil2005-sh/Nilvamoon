import type { Metadata } from "next";
import Link from "next/link";

import DateConverter from "@/components/calendar/DateConverter";
import JsonLd from "@/components/sections/JsonLd";
import SectionHero from "@/components/sections/SectionHero";
import {
  SectionHeading,
  SectionNote,
  SectionTrail,
} from "@/components/sections/SectionParts";
import FortunePageShell from "@/components/fortune/shared/FortunePageShell";
import { JALALI_MONTHS, HIJRI_MONTHS, faNumber, jalaliToGregorian } from "@/lib/calendar";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";

const TITLE = "تبدیل تاریخ شمسی به میلادی و قمری";
const DESCRIPTION =
  "تبدیل تاریخ شمسی به میلادی و برعکس، همراه با تبدیل تاریخ قمری؛ ابزار دقیق نیلوا‌مون با توضیح گاه‌شماری‌ها و روش تبدیل تاریخ تولد.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/calendar/tabdil-tarikh" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/calendar/tabdil-tarikh",
    locale: "fa_IR",
    type: "article",
  },
};

const crumbs = [
  { name: "خانه", path: "/" },
  { name: "تقویم", path: "/calendar" },
  { name: "تبدیل تاریخ", path: "/calendar/tabdil-tarikh" },
];

// نمونه‌های ثابت و قابل بازبینی؛ از موتور تقویم همین پروژه گرفته شده‌اند.
const examples = [
  { jalali: [1405, 9, 17] as const, label: "۱۷ آذر ۱۴۰۵" },
  { jalali: [1403, 1, 1] as const, label: "۱ فروردین ۱۴۰۳" },
  { jalali: [1370, 1, 1] as const, label: "۱ فروردین ۱۳۷۰" },
];

export default function DateConverterPage() {
  return (
    <FortunePageShell
      breadcrumbs={[
        { label: "تقویم", href: "/calendar" },
        { label: "تبدیل تاریخ" },
      ]}
    >
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd
        data={webPageJsonLd({
          name: TITLE,
          description: DESCRIPTION,
          path: "/calendar/tabdil-tarikh",
          type: "WebApplication",
        })}
      />

      <div className="nv-page nv-page--calendar">
        <SectionHero
          tone="calendar"
          eyebrow="ابزار تبدیل تاریخ"
          title="تاریخ شمسی، میلادی و قمری را به هم تبدیل کن"
          lead="تاریخ تولد، قرار یا مناسبت را در هر یک از سه تقویم وارد کن و معادل دقیقش را در دو تقویم دیگر ببین. نتیجه را می‌توانی یک‌جا کپی کنی."
          meta={["شمسی ↔ میلادی", "شمسی ↔ قمری", "کپی سریع نتیجه"]}
          actions={[
            { label: "تقویم ماهانه", href: "/calendar", primary: true },
          ]}
        />

        <DateConverter />

        <section className="nv-prose">
          <SectionHeading
            eyebrow="راهنمای تبدیل"
            title="روش تبدیل تاریخ شمسی به میلادی"
            lead="تبدیل تاریخ یک محاسبه‌ی ریاضی است، نه حدس. وقتی موتور تقویم درست باشد، هر سه تاریخ به یک روز اشاره می‌کنند."
          />

          <h3>مرحله‌به‌مرحله</h3>
          <ol>
            <li>
              تقویم مبدأ را انتخاب کن: شمسی، میلادی یا قمری.
            </li>
            <li>سال، ماه و روز را وارد کن. تعداد روزهای هر ماه خودکار تنظیم می‌شود.</li>
            <li>
              نتیجه را در سه ردیف ببین؛ ردیف مبدأ با نشان «مبدأ» مشخص شده است.
            </li>
            <li>
              با دکمه‌ی کپی، تاریخ کامل همان ردیف را برای پیام یا سند خود
              بردار.
            </li>
          </ol>

          <h3>نمونه‌های واقعی</h3>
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
                        {faNumber(gregorian.day)}{" "}
                        {faNumber(gregorian.month)}/{faNumber(gregorian.year)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <h3>چرا تاریخ قمری همیشه یک جواب ندارد؟</h3>
          <p>
            تقویم قمری بر مشاهده‌ی هلال بنا شده و در کشورها و مکتب‌های مختلف،
            معیارهای متفاوتی برای آغاز ماه وجود دارد. برای اینکه نتیجه‌ی این
            ابزار تکرارپذیر و قابل بررسی باشد، از قرارداد ام‌القری استفاده
            می‌کنیم. اگر تاریخ قمری رسمی منطقه‌ی تو بر اساس رویت هلال اعلام
            می‌شود، ممکن است یک روز اختلاف ببینی.
          </p>

          <SectionNote title="دقت و محدوده‌ی پشتیبانی">
            <p>
              تبدیل شمسی و میلادی برای سال‌های رایج بدون محدودیت انجام می‌شود.
              تبدیل قمری به داده‌ی تقویم ام‌القری وابسته است و فقط در بازه‌ای
              که این داده در دسترس است نتیجه می‌دهد. اگر تاریخی خارج از این
              بازه باشد، ابزار به‌جای نمایش عدد اشتباه، پیام روشن می‌دهد.
            </p>
          </SectionNote>

          <h3>نام ماه‌ها در سه تقویم</h3>
          <p>
            برای جلوگیری از اشتباه در نوشتن تاریخ، این جدول نام ماه‌ها را کنار
            هم نشان می‌دهد.
          </p>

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

          <p>
            برای دیدن تقویم ماهانه و تاریخ امروز، به{" "}
            <Link href="/calendar">صفحه‌ی تقویم نیلوا‌مون</Link> برگرد.
          </p>
        </section>

        <SectionTrail
          title="مسیرهای مرتبط"
          items={[
            {
              label: "تقویم",
              title: "تقویم سه‌گانه",
              description: "ماه‌ها را ورق بزن و تاریخ هر روز را در سه تقویم ببین.",
              href: "/calendar",
            },
            {
              label: "فال روزانه",
              title: "پیام امروز",
              description: "برای امروزت یک پیام کوتاه و نمادین بخوان.",
              href: "/fal/daily",
            },
            {
              label: "مجله",
              title: "مطالب نجومی و نمادین",
              description: "موضوع‌های مرتبط با زمان، نمادها و تقویم.",
              href: "/magazine",
            },
          ]}
        />
      </div>
    </FortunePageShell>
  );
}
