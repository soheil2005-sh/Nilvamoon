import Link from "next/link";

function MoonLogo() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.6 8.6 0 1 0 20.2 15.1Z"
        fill="currentColor"
      />
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M21 4L3.8 10.7C2.7 11.1 2.7 12.6 3.8 13L8 14.4L9.5 19.1C9.8 20 11 20.2 11.6 19.5L14.1 16.8L18.3 20C19.1 20.6 20.2 20.2 20.4 19.2L22 5.3C22.2 4.3 21.9 3.7 21 4Z"
        fill="currentColor"
      />
      <path
        d="M8 14.4L18.1 7.7L11.6 19.5"
        stroke="rgba(35,25,48,.65)"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TelegramBotIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path
        d="M24 5V10"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="24" cy="4" r="2" fill="currentColor" />
      <rect
        x="9"
        y="12"
        width="30"
        height="25"
        rx="9"
        stroke="currentColor"
        strokeWidth="2.5"
      />
      <circle cx="18" cy="23" r="3" fill="currentColor" />
      <circle cx="30" cy="23" r="3" fill="currentColor" />
      <path
        d="M18 31H30"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M9 22H5M39 22H43M17 37V42M31 37V42"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}


function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 12H19M13 6L19 12L13 18"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="site-footer nmf-v2" id="contact">
      <div className="nmf2-shell">

        {/* پایان تجربه */}
        <section className="nmf2-opening">
          <div className="nmf2-opening-copy">
           <span className="nmf2-eyebrow">
  <span className="nmf2-eyebrow-line" />
  دنیایی فراتر از یک تجربه
</span>

<h2>
  هر کشف، <span>آغاز یک نگاه تازه</span> است.
</h2>

<p>
  از فال حافظ، تاروت و فال قهوه تا تعبیر خواب با هوش مصنوعی،
  شناخت نمادها، روانشناسی و سبک زندگی؛ نیلوا‌مون مجموعه‌ای
  از تجربه‌ها و مطالب متنوع است برای وقت‌هایی که دلت میخواد
  چیزی تازه کشف کنی، یاد بگیری یا از زاویه‌ای متفاوت به
  دنیای اطرافت نگاه کنی.
</p>

            <Link href="/#experiences" className="nmf2-back-home">
   تجربه‌ قابلیت های نیلوا‌مون
  <span className="nmf2-back-icon">
    <ArrowIcon />
  </span>
</Link>
          </div>

          <div className="nmf2-opening-art" aria-hidden="true">
            <span className="nmf2-opening-orbit nmf2-opening-orbit-a" />
            <span className="nmf2-opening-orbit nmf2-opening-orbit-b" />
            <span className="nmf2-opening-moon">
              <MoonLogo />
            </span>
            <span className="nmf2-opening-star nmf2-opening-star-a" />
            <span className="nmf2-opening-star nmf2-opening-star-b" />
          </div>
        </section>

        {/* دنیای نیلوا‌مون */}
        <section className="nmf2-worlds" aria-labelledby="nmf2-world-title">
          <div className="nmf2-heading">
            <div>
              <span className="nmf2-heading-overline">دنیایی برای کشف کردن</span>
              <h3 id="nmf2-world-title">چهار گوشه‌ی نیلوا‌مون</h3>
            </div>
<p>
  از فال حافظ و تاروت تا تعبیر خواب،  روانشناسی و خودشناسی و سبک زندگی؛
  مسیر مورد علاقه‌ات را انتخاب کن.
</p>          </div>

          <div className="nmf2-grid">

            {/* تاروت */}
            <Link href="/fal" className="nmf2-card nmf2-tarot">
              <div className="nmf2-card-copy">
                <span className="nmf2-card-kicker">فال آنلاین و نمادشناسی</span>
<h4>فال حافظ، تاروت و قهوه</h4>
<p>
  با فال حافظ همراه با معنی و تفسیر، فال تاروت و فال قهوه
  آشنا شو و دنیای نشانه‌ها را از زاویه‌ای تازه ببین.
</p>
                <span className="nmf2-card-link">
                  ورود و تجربه فال <ArrowIcon />
                </span>
              </div>

              <div className="nmf2-tarot-art" aria-hidden="true">
                <span className="nmf2-tarot-light" />

                <div className="nmf2-tarot-card nmf2-tarot-left">
                  <div className="nmf2-tarot-inner">
                    <svg viewBox="0 0 100 150" fill="none">
                      <circle cx="50" cy="73" r="27" />
                      <path d="M50 24V122M18 73H82M28 42L72 104M72 42L28 104" />
                      <path d="M50 8L56 25L74 31L56 37L50 54L44 37L26 31L44 25Z" />
                      <circle cx="50" cy="73" r="8" />
                    </svg>
                  </div>
                </div>

                <div className="nmf2-tarot-card nmf2-tarot-right">
                  <div className="nmf2-tarot-inner">
                    <svg viewBox="0 0 100 150" fill="none">
                      <path d="M50 24C30 46 32 68 50 83C68 68 70 46 50 24Z" />
                      <path d="M50 83V122M35 122H65" />
                      <circle cx="50" cy="73" r="38" />
                      <path d="M50 8V17M50 129V138M5 73H14M86 73H95" />
                      <path d="M25 35L32 42M75 35L68 42M25 111L32 104M75 111L68 104" />
                    </svg>
                  </div>
                </div>

                <div className="nmf2-tarot-card nmf2-tarot-main">
                  <div className="nmf2-tarot-inner">
                    <svg viewBox="0 0 100 150" fill="none">
                      <circle cx="50" cy="62" r="23" />
                      <path d="M50 11V27M50 97V113M5 62H20M80 62H95M18 30L29 41M71 83L82 94M82 30L71 41M29 83L18 94" />
                      <path d="M50 37L56 56L75 62L56 68L50 87L44 68L25 62L44 56Z" />
                      <path d="M31 122H69M38 130H62" />
                    </svg>
                  </div>
                </div>

                <span className="nmf2-tarot-spark nmf2-spark-a" />
                <span className="nmf2-tarot-spark nmf2-spark-b" />
              </div>
            </Link>

            {/* هوش مصنوعی */}
              <Link href="/tabir-khab" className="nmf2-card nmf2-ai">
                <div className="nmf2-card-copy">
              <span className="nmf2-card-kicker">تعبیر خواب و هوش مصنوعی</span>
<h4>خوابت را با هوش مصنوعی تعبیر کن</h4>
<p>
  درباره خواب‌ها و نمادهایشان بنویس و با کمک هوش مصنوعی،
  برداشت‌های احتمالی و معنای تصویرهای شبانه را  به صورت معنوی یا روانشناسی بررسی کن.
</p>
                <span className="nmf2-card-link">
                 بررسی و تعبیر خواب و نشانه ها <ArrowIcon />
                </span>
              </div>

              <div className="nmf2-ai-art" aria-hidden="true">
                <span className="nmf2-ai-aura" />
                <span className="nmf2-ai-orbit nmf2-ai-orbit-a" />
                <span className="nmf2-ai-orbit nmf2-ai-orbit-b" />
                <span className="nmf2-ai-orbit nmf2-ai-orbit-c" />
                <span className="nmf2-ai-core">
                  <span className="nmf2-ai-core-inner" />
                </span>
                <i className="nmf2-ai-point nmf2-point-a" />
                <i className="nmf2-ai-point nmf2-point-b" />
                <i className="nmf2-ai-point nmf2-point-c" />
              </div>
            </Link>

            {/* روان‌شناسی */}
            <Link href="/psychology" className="nmf2-card nmf2-mind">
              <div className="nmf2-card-copy">
               <span className="nmf2-card-kicker">روانشناسی و خودشناسی</span>
<h4>دنیای درونت را بهتر بشناس</h4>
<p>
  درباره احساسات، عزت‌ نفس، رابطه‌ ها و راه‌ های شناخت بهتر
  خودت بخوان و با دیدگاه و مطلب های تازه آشنا شو. آزمون بده و نحلیلش را ببین.
</p>
                <span className="nmf2-card-link">
          مطالب روانشناسی و آزمون های روانشناختی <ArrowIcon />
                </span>
              </div>

              <div className="nmf2-mind-art" aria-hidden="true">
                <span className="nmf2-mind-halo" />
                <svg viewBox="0 0 220 190" fill="none">
                  <path
                    d="M111 22C79 22 56 45 56 76C56 91 61 103 70 114L65 139C64 145 70 150 77 148L95 143C103 148 113 151 124 151C157 151 181 127 181 95C181 55 151 22 111 22Z"
                    fill="url(#nmf2-mind-fill)"
                    fillOpacity=".2"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                  <path
                    d="M111 45C91 45 79 60 79 78C79 91 86 99 97 103C105 106 108 114 105 124M112 48C129 54 133 68 125 80C119 89 123 99 137 103M145 66C157 79 151 92 141 97M91 67C99 58 110 58 116 66M84 91C92 86 101 88 105 97"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="nmf2-mind-fill" x1="30" y1="20" x2="180" y2="170">
                      <stop stopColor="#F4C7B5" />
                      <stop offset="1" stopColor="#A96D86" />
                    </linearGradient>
                  </defs>
                </svg>
                <span className="nmf2-mind-ring" />
              </div>
            </Link>

            {/* آشپزی */}
            <Link href="/cooking" className="nmf2-card nmf2-kitchen">
              <div className="nmf2-card-copy">
               <span className="nmf2-card-kicker">سبک زندگی و آشپزی</span>
<h4>لذت زندگی با آشپزی و طعم های جدید </h4>
<p>
  از دستورهای آشپزی و غدا های جدید و رژیمی و ایده‌های خانه داری تا پیشنهادهایی برای
  روزمرگی و سلامتی؛ برای ساختن لحظه‌هایی دل‌نشین ‌تر.
</p>
                <span className="nmf2-card-link">
                 دیدن مطالب سبک زندگی<ArrowIcon />
                </span>
              </div>

              <div className="nmf2-kitchen-art" aria-hidden="true">
                <span className="nmf2-kitchen-glow" />
                <svg viewBox="0 0 220 170" fill="none">
                  <path className="nmf2-steam nmf2-steam-a" d="M77 67C62 52 83 43 73 26" />
                  <path className="nmf2-steam nmf2-steam-b" d="M108 62C95 47 116 38 105 18" />
                  <path className="nmf2-steam nmf2-steam-c" d="M138 67C123 52 145 43 134 26" />
                  <path
                    d="M43 75H165L153 119C149 132 137 139 124 139H83C69 139 57 131 54 118L43 75Z"
                    fill="#A66D55"
                    fillOpacity=".18"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path d="M165 84H178C191 84 193 105 181 111L158 119" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <path d="M58 93C81 104 126 104 151 93" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M82 75C76 63 89 57 98 68C107 55 120 62 115 75M126 75C121 62 135 57 143 68" stroke="#718A5D" strokeWidth="2" strokeLinecap="round" />
                  <path d="M99 69C91 58 93 47 104 42C111 53 109 62 99 69Z" fill="#718A5D" fillOpacity=".65" />
                  <path d="M120 69C128 58 126 47 115 42C108 53 110 62 120 69Z" fill="#718A5D" fillOpacity=".65" />
                  <path d="M68 146H147" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity=".45" />
                </svg>
              </div>
            </Link>
          </div>
        </section>

        {/* ارتباط با تلگرام */}
        <section className="nmf2-telegram" aria-labelledby="nmf2-telegram-title">
          <div className="nmf2-telegram-heading">
  <span className="nmf2-heading-overline">همراه نیلوا‌مون باش</span>
  <h3 id="nmf2-telegram-title">ارتباط با ما</h3>
  <p>
    برای ارتباط با نیلوا‌مون ، دنبال کردن مطالب تازه و آشنایی
    با تجربه‌های جدید، از راه‌های ارتباطی زیر همراه‌مون باش.
  </p>
</div>

          <div className="nmf2-telegram-cards">
            <a
              href="https://t.me/Nilvamoon"
              target="_blank"
              rel="noopener noreferrer"
              className="nmf2-telegram-card"
            >
              <span className="nmf2-telegram-icon">
                <TelegramIcon />
              </span>
              <span className="nmf2-telegram-copy">
                <strong>کانال تلگرام نیلوا‌مون</strong>
                <small>انواع فال روزانه، مطالب جدید و تازه نیلوا‌مون</small>
              </span>
              <span className="nmf2-telegram-arrow">
                <ArrowIcon />
              </span>
            </a>

            <a
              href="https://t.me/nilvamoonBot"
              target="_blank"
              rel="noopener noreferrer"
              className="nmf2-telegram-card nmf2-telegram-bot"
            >
              <span className="nmf2-telegram-icon nmf2-bot-icon">
  <TelegramBotIcon />
</span>
              <span className="nmf2-telegram-copy">
                <strong>ربات نیلوا‌مون</strong>
                <small>تجربه انواع ویژگی ها و فال اختصاصی در ربات ما</small>
              </span>
              <span className="nmf2-telegram-arrow">
                <ArrowIcon />
              </span>
            </a>
          </div>
        </section>

        {/* امضای نهایی */}
        <section className="nmf2-signoff">
          <div className="nmf2-brand-area">
            <Link href="/" className="nmf2-brand" aria-label="NilvaMoon - خانه">
              <MoonLogo />
              <span className="nmf2-brand-name">NilvaMoon</span>
              <span className="nmf2-brand-caption">A LITTLE MAGIC WITHIN</span>
            </Link>
            <p>کمی جادو، کمی معنا، و جهانی برای کشف کردن.</p>
          </div>

          <nav className="nmf2-nav" aria-label="پیوندهای پایانی">
            <Link href="/">خانه</Link>
            <Link href="/fal">تجربه‌ها</Link>
            <Link href="/magazine">مجله</Link>
            <Link href="/#about">درباره نیلوا‌مون</Link>
          </nav>
        </section>
<div className="nmf2-bottom">
  <span>© 2026 نیلوا‌مون · تمامی حقوق این وب‌ سایت محفوظ است.</span>
</div>
      </div>
    </footer>
  );
}