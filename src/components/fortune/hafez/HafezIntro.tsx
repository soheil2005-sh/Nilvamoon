import Image from "next/image";
import Link from "next/link";

export default function HafezIntro() {
  return (
    <section
      className="mx-auto mt-8 w-full max-w-5xl sm:mt-12"
      aria-labelledby="hafez-intro-title"
    >
      <div
        className="overflow-hidden rounded-[1.8rem] border sm:rounded-[2.25rem]"
        style={{
          background: "var(--glass-bg)",
          borderColor: "var(--glass-border)",
          boxShadow: "var(--glass-shadow)",
        }}
      >
        {/* قاب تصویر: کمی تار، پایینش تیره، و نام فال روی آن */}
        <div className="relative isolate h-[280px] w-full overflow-hidden sm:h-[350px] md:h-[410px]">
          <Image
            src="/images/experiences/hafez.jpg"
            alt="نگاره‌ای ایرانی با الهام از فضای شعر و دیوان حافظ"
            fill
            priority
            quality={85}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1024px"
            className="scale-[1.06] object-cover"
            style={{
              objectPosition: "center 43%",
              filter: "blur(0.6px) brightness(0.94) saturate(0.98)",
            }}
          />

          {/* تیره شدن تدریجی از بالا به پایین */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(20,13,27,0) 0%, rgba(20,13,27,0.06) 45%, rgba(20,13,27,0.5) 80%, rgba(20,13,27,0.74) 100%)",
            }}
            aria-hidden="true"
          />

          {/* باکس نام فال */}
          <div className="absolute inset-x-0 bottom-0 flex justify-center px-4 pb-4 sm:pb-6">
            <div
              className="flex w-[180px] flex-col items-center rounded-2xl border px-4 py-2.5 text-center sm:w-[210px] sm:py-3"
              style={{
                borderColor: "rgba(255,255,255,0.34)",
                background: "rgba(24,16,32,0.34)",
                boxShadow:
                  "inset 0 1px 0 rgba(255,255,255,0.28), 0 14px 36px rgba(0,0,0,0.28)",
                backdropFilter: "blur(14px) saturate(140%)",
                WebkitBackdropFilter: "blur(14px) saturate(140%)",
              }}
            >
              <span
                className="text-[11px] sm:text-xs"
                style={{ color: "#f0c46c" }}
                aria-hidden="true"
              >
                ✦
              </span>

              <p
                className="text-lg font-bold leading-[1.7] text-white sm:text-2xl"
                style={{ textShadow: "0 2px 18px rgba(0,0,0,0.35)" }}
              >
                فال حافظ
              </p>

              <span
                className="my-1.5 h-px w-14"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, #f0c46c, transparent)",
                }}
                aria-hidden="true"
              />

              <p className="text-[11px] font-medium text-white/90 sm:text-xs">
                دیوان خواجه حافظ شیرازی
              </p>
            </div>
          </div>
        </div>

        {/* باکس متن؛ بدون فاصله از تصویر */}
        <div
          className="border-t px-5 py-7 sm:px-8 sm:py-9 md:px-11 md:py-10"
          style={{
            borderColor: "var(--glass-border)",
            background: "var(--glass-bg)",
            backdropFilter: "blur(22px)",
            WebkitBackdropFilter: "blur(22px)",
          }}
        >
          <div className="mx-auto max-w-3xl">
            <p
              className="mb-3 text-xs font-semibold sm:text-sm"
              style={{ color: "var(--gold-text)" }}
            >
              شعر، نیت و تفسیر
            </p>

            <h1
              id="hafez-intro-title"
              className="text-xl font-bold leading-[1.8] sm:text-2xl md:text-3xl"
              style={{ color: "var(--foreground)" }}
            >
              فال حافظ آنلاین همراه با معنی و تفسیر کامل
            </h1>

            <p
              className="mt-4 text-sm leading-9 sm:text-base"
              style={{ color: "var(--muted)" }}
            >
              گاهی آدم فقط می‌خواهد چند لحظه از شلوغی فاصله بگیرد، نیتش را در
              دل نگه دارد و با شعر حرف بزند. اینجا می‌تونی فال حافظ بگیری،
              غزل انتخاب‌شده رو بخونی و بعد معنی و تعبیرش رو ببینی؛ بدون نیاز
              به ثبت‌نام یا وارد کردن اطلاعات شخصی.
            </p>

            <p
              className="mt-3 text-sm leading-9 sm:text-base"
              style={{ color: "var(--muted)" }}
            >
              هر غزل دریچه‌ای به دنیای گذشته، عشق، امید و حال‌وهوای آدم‌هاست.
              می‌تونی اول شعر رو با حوصله بخونی، بعد معنی روان و تفسیر کاملش
              رو ببینی و برداشت خودت رو از حرف‌های حافظ پیدا کنی.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:justify-start">
              <a
                href="#hafez-fortune"
                className="group relative inline-flex min-h-11 items-center justify-center gap-2 overflow-hidden rounded-full border px-6 py-2.5 text-sm font-bold transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--plum)]"
                style={{
                  color: "var(--foreground)",
                  borderColor: "rgba(255,255,255,0.72)",
                  background:
                    "linear-gradient(135deg, rgba(255,255,255,0.76), rgba(212,154,176,0.28) 55%, rgba(159,147,196,0.25))",
                  boxShadow:
                    "inset 0 1px 0 rgba(255,255,255,0.85), 0 8px 24px rgba(35,28,46,0.10)",
                  backdropFilter: "blur(18px) saturate(150%)",
                  WebkitBackdropFilter: "blur(18px) saturate(150%)",
                }}
              >
                <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/65 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <span aria-hidden="true" style={{ color: "var(--plum)" }}>
                  ✦
                </span>
                نیت می‌کنم
              </a>

              <Link
                href="/fal"
                className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-full border px-6 py-2.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--plum)]"
                style={{
                  borderColor: "var(--glass-border)",
                  color: "var(--plum)",
                  background: "var(--glass-bg)",
                  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.65)",
                  backdropFilter: "blur(18px)",
                  WebkitBackdropFilter: "blur(18px)",
                }}
              >
                دیدن همهٔ فال‌ها
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-x-1"
                >
                  ←
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}