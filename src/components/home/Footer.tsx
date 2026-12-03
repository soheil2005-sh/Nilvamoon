export default function Footer() {
  return (
    <footer className="site-footer nmf-footer" id="contact">
      <div className="nmf-shell">
        {/* پایان روایت */}
        <section className="nmf-intro" aria-label="پایان نیلوا‌مون">
          <div className="nmf-intro-copy">
            <span className="nmf-eyebrow">
              <span className="nmf-eyebrow-star">✦</span>
              تا دیداری دیگر، در دنیای نیلوا‌مون
            </span>

            <h2>
              هر کشف، <span>آغاز یک نگاه تازه</span> است.
            </h2>

            <p>
              از نشانه‌های یک کارت تا قصه‌ی یک خواب، از شناخت خود تا لذت
              ساختن چیزی تازه؛ اینجا همیشه راهی برای کشف کردن هست.
            </p>
          </div>

          <a className="nmf-back-top" href="#home" aria-label="بازگشت به بالای صفحه">
            <span className="nmf-back-top-icon" aria-hidden="true">
              ↑
            </span>
            <span>بازگشت به آغاز</span>
          </a>

          <div className="nmf-intro-orbit" aria-hidden="true">
            <span className="nmf-orbit nmf-orbit-one" />
            <span className="nmf-orbit nmf-orbit-two" />
            <span className="nmf-orbit-dot nmf-orbit-dot-one" />
            <span className="nmf-orbit-dot nmf-orbit-dot-two" />
            <span className="nmf-orbit-star">✦</span>
          </div>
        </section>

        {/* چهار دنیای نیلوا‌مون */}
        <section className="nmf-worlds" aria-labelledby="nmf-worlds-title">
          <div className="nmf-section-heading">
            <div>
              <span className="nmf-section-kicker">چهار مسیر، یک جهان</span>
              <h3 id="nmf-worlds-title">دنیای نیلوا‌مون</h3>
            </div>
            <span className="nmf-section-note">
              هر بار، از دریچه‌ای تازه نگاه کن
            </span>
          </div>

          <div className="nmf-grid">
            {/* تاروت */}
            <a href="#tarot" className="nmf-world nmf-world--tarot">
              <div className="nmf-world-content">
                <span className="nmf-world-number">01 / SYMBOLS</span>
                <span className="nmf-world-label">فال و نشانه‌ها</span>
                <h4>گاهی یک نماد، هزار حرف دارد.</h4>
                <p>
                  از تاروت و حافظ تا نقش‌های فنجان؛ جهان نشانه‌ها را از زاویه‌ای
                  تازه ببین.
                </p>
                <span className="nmf-world-link">
                  ورود به دنیای فال <span aria-hidden="true">←</span>
                </span>
              </div>

              <div className="nmf-tarot-scene" aria-hidden="true">
                <span className="nmf-tarot-halo" />
                <span className="nmf-tarot-star nmf-tarot-star-one">✦</span>
                <span className="nmf-tarot-star nmf-tarot-star-two">✧</span>

                <div className="nmf-tarot-card nmf-tarot-card--left">
                  <span className="nmf-card-frame">
                    <span className="nmf-card-number">XVII</span>
                    <svg viewBox="0 0 100 150" fill="none">
                      <path d="M50 23V127M22 75H78" />
                      <circle cx="50" cy="75" r="25" />
                      <path d="M50 42L57 67L82 75L57 83L50 108L43 83L18 75L43 67Z" />
                      <path d="M31 34L36 44M69 34L64 44M31 116L36 106M69 116L64 106" />
                    </svg>
                    <span className="nmf-card-caption">THE STAR</span>
                  </span>
                </div>

                <div className="nmf-tarot-card nmf-tarot-card--right">
                  <span className="nmf-card-frame">
                    <span className="nmf-card-number">XVIII</span>
                    <svg viewBox="0 0 100 150" fill="none">
                      <path d="M50 30C34 48 34 71 50 86C66 71 66 48 50 30Z" />
                      <path d="M50 85V122M34 122H66" />
                      <path d="M23 47L31 54M77 47L69 54M20 88L31 88M80 88L69 88" />
                      <circle cx="50" cy="75" r="34" />
                      <path d="M50 8V18M12 75H20M80 75H88" />
                    </svg>
                    <span className="nmf-card-caption">THE MOON</span>
                  </span>
                </div>

                <div className="nmf-tarot-card nmf-tarot-card--main">
                  <span className="nmf-card-frame">
                    <span className="nmf-card-number">XIX</span>
                    <svg viewBox="0 0 100 150" fill="none">
                      <circle cx="50" cy="62" r="24" />
                      <path d="M50 13V27M50 97V111M1 62H15M85 62H99M15 27L25 37M75 87L85 97M85 27L75 37M25 87L15 97" />
                      <path d="M50 38L56 56L74 62L56 68L50 86L44 68L26 62L44 56Z" />
                      <path d="M31 116H69M38 124H62" />
                    </svg>
                    <span className="nmf-card-caption">THE SUN</span>
                  </span>
                </div>
              </div>

              <span className="nmf-world-corner" aria-hidden="true">✧</span>
            </a>

            {/* هوش مصنوعی */}
            <a href="#nilva-ai" className="nmf-world nmf-world--ai">
              <div className="nmf-world-content">
                <span className="nmf-world-number">02 / INTELLIGENCE</span>
                <span className="nmf-world-label">فناوری و خلاقیت</span>
                <h4>یک همراه برای پرسش‌های تازه.</h4>
                <p>
                  با هوش مصنوعی نیلوا‌مون، ایده‌ها و پرسش‌هایت را به مسیرهای
                  تازه‌ای برای کشف تبدیل کن.
                </p>
                <span className="nmf-world-link">
                  کشف Nilva AI <span aria-hidden="true">←</span>
                </span>
              </div>

              <div className="nmf-ai-scene" aria-hidden="true">
                <span className="nmf-ai-glow" />
                <span className="nmf-ai-ring nmf-ai-ring-one" />
                <span className="nmf-ai-ring nmf-ai-ring-two" />
                <span className="nmf-ai-ring nmf-ai-ring-three" />
                <span className="nmf-ai-core">
                  <span>✳</span>
                </span>
                <i className="nmf-ai-node nmf-ai-node-one" />
                <i className="nmf-ai-node nmf-ai-node-two" />
                <i className="nmf-ai-node nmf-ai-node-three" />
                <i className="nmf-ai-node nmf-ai-node-four" />
              </div>
              <span className="nmf-world-corner" aria-hidden="true">✧</span>
            </a>

            {/* روان‌شناسی */}
            <a href="#psychology" className="nmf-world nmf-world--mind">
              <div className="nmf-world-content">
                <span className="nmf-world-number">03 / MIND</span>
                <span className="nmf-world-label">ذهن و خودشناسی</span>
                <h4>کمی نزدیک‌تر به دنیای درون.</h4>
                <p>
                  درباره‌ی احساسات، رابطه‌ها و شناخت بهتر خودت بخوان و با
                  پرسش‌های تازه آشنا شو.
                </p>
                <span className="nmf-world-link">
                  گشت‌وگذار در روان‌شناسی <span aria-hidden="true">←</span>
                </span>
              </div>

              <div className="nmf-mind-scene" aria-hidden="true">
                <span className="nmf-mind-backdrop" />
                <svg viewBox="0 0 220 190" fill="none">
                  <defs>
                    <linearGradient id="nmf-mind-gradient" x1="30" y1="20" x2="180" y2="170">
                      <stop offset="0" stopColor="#F4C7B5" />
                      <stop offset="1" stopColor="#A96D86" />
                    </linearGradient>
                  </defs>
                  <path
                    className="nmf-mind-profile"
                    d="M111 22C79 22 56 45 56 76C56 91 61 103 70 114L65 139C64 145 70 150 77 148L95 143C103 148 113 151 124 151C157 151 181 127 181 95C181 55 151 22 111 22Z"
                    fill="url(#nmf-mind-gradient)"
                    fillOpacity=".2"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M111 45C91 45 79 60 79 78C79 91 86 99 97 103C105 106 108 114 105 124M112 48C129 54 133 68 125 80C119 89 123 99 137 103M145 66C157 79 151 92 141 97M91 67C99 58 110 58 116 66M84 91C92 86 101 88 105 97"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <path d="M110 12V3M183 45L192 39M45 51L35 45" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                  <circle cx="110" cy="12" r="3" fill="currentColor" />
                  <circle cx="192" cy="39" r="3" fill="currentColor" />
                </svg>
                <span className="nmf-mind-orbit">شناخت · احساس · آگاهی</span>
              </div>
              <span className="nmf-world-corner" aria-hidden="true">✧</span>
            </a>

            {/* آشپزی */}
            <a href="#cooking" className="nmf-world nmf-world--kitchen">
              <div className="nmf-world-content">
                <span className="nmf-world-number">04 / LIFESTYLE</span>
                <span className="nmf-world-label">زندگی و آشپزی</span>
                <h4>طعمِ لحظه‌های ساده.</h4>
                <p>
                  از ایده‌های آشپزی تا جزئیات کوچک زندگی؛ برای روزهایی که
                  می‌خواهی چیزی خوش‌طعم بسازی.
                </p>
                <span className="nmf-world-link">
                  ورود به دنیای زندگی <span aria-hidden="true">←</span>
                </span>
              </div>

              <div className="nmf-kitchen-scene" aria-hidden="true">
                <span className="nmf-kitchen-sun" />
                <svg viewBox="0 0 220 170" fill="none">
                  <path className="nmf-steam nmf-steam-one" d="M77 67C62 52 83 43 73 26" />
                  <path className="nmf-steam nmf-steam-two" d="M108 62C95 47 116 38 105 18" />
                  <path className="nmf-steam nmf-steam-three" d="M138 67C123 52 145 43 134 26" />
                  <path d="M43 75H165L153 119C149 132 137 139 124 139H83C69 139 57 131 54 118L43 75Z" fill="#A66D55" fillOpacity=".18" stroke="currentColor" strokeWidth="2" />
                  <path d="M165 84H178C191 84 193 105 181 111L158 119" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <path d="M58 93C81 104 126 104 151 93" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M82 75C76 63 89 57 98 68C107 55 120 62 115 75M126 75C121 62 135 57 143 68" stroke="#718A5D" strokeWidth="2" strokeLinecap="round" />
                  <path d="M99 69C91 58 93 47 104 42C111 53 109 62 99 69Z" fill="#718A5D" fillOpacity=".55" />
                  <path d="M120 69C128 58 126 47 115 42C108 53 110 62 120 69Z" fill="#718A5D" fillOpacity=".55" />
                  <path d="M68 146H147" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity=".45" />
                  <circle cx="42" cy="48" r="3" fill="#B77B56" />
                  <circle cx="176" cy="46" r="4" fill="#B77B56" />
                </svg>
                <span className="nmf-kitchen-herb">✳</span>
              </div>
              <span className="nmf-world-corner" aria-hidden="true">✧</span>
            </a>
          </div>
        </section>

        {/* امضای پایانی */}
        <section className="nmf-signoff">
          <div className="nmf-signoff-brand">
            <a href="#home" className="nmf-brand" aria-label="NilvaMoon - بازگشت به خانه">
              <svg className="nmf-brand-symbol" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.6 8.6 0 1 0 20.2 15.1Z" fill="currentColor" />
              </svg>
              <span className="nmf-brand-name">NilvaMoon</span>
              <span className="nmf-brand-caption">A LITTLE MAGIC WITHIN</span>
            </a>
            <p>کمی جادو، کمی معنا، و جهانی برای کشف کردن.</p>
          </div>

          <nav className="nmf-nav" aria-label="پیوندهای پایانی">
            <a href="#home">خانه</a>
            <a href="#experiences">تجربه‌ها</a>
            <a href="#journal">مجله</a>
            <a href="#about">درباره نیلوا‌مون</a>
          </nav>
        </section>

        <div className="nmf-bottom">
          <span>© ۲۰۲۶ NilvaMoon · تمامی حقوق محفوظ است.</span>
          <span className="nmf-bottom-note">
            ساخته‌شده با <i aria-label="عشق">♥</i> برای لحظه‌های کشف
          </span>
          <a href="#home" className="nmf-bottom-top">
            بازگشت به بالا ↑
          </a>
        </div>
      </div>
    </footer>
  );
}