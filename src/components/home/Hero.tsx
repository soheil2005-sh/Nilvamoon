
export default function Hero() {
  const features = [
    {
      icon: "☁",
      title: "تعبیر خواب",
      subtitle: "کشف معنای رویاها",
      color: "dream",
    },
    {
      icon: "◈",
      title: "فال حافظ",
      subtitle: "شعر و تفأل",
      color: "hafez",
    },
    {
      icon: "✧",
      title: "فال تاروت",
      subtitle: "پیام کارت‌ها",
      color: "tarot",
    },
    {
      icon: "✦",
      title: "Nilva AI",
      subtitle: "همراه هوشمند تو",
      color: "ai",
    },
    {
      icon: "♧",
      title: "فال قهوه",
      subtitle: "راز نقش‌های فنجان",
      color: "coffee",
    },
    {
      icon: "☽",
      title: "دانشنامه نمادها",
      subtitle: "دنیای نشانه‌ها",
      color: "symbols",
    },
  ];

  return (
    <section className="hero-section hero-v3" id="home">

      <div className="hero-v3__ambient hero-v3__ambient--one" />
      <div className="hero-v3__ambient hero-v3__ambient--two" />

      <div className="hero-v3__layout">

        {/* TEXT CONTENT */}

        <div className="hero-v3__copy">

          <div className="hero-v3__eyebrow">
            <span>✦</span>
            <span>
              تعبیر خواب، فال حافظ و تاروت، روان‌شناسی و خودشناسی
            </span>
            <span>✦</span>
          </div>

          <h1>
            دنیایی برای
            <span> کشف رازها،</span>
            <br />
            شناخت خود و تجربه‌های تازه
          </h1>

          <p className="hero-v3__welcome">
            به جهان نیلوا‌مون خوش اومدی.
          </p>

          <p className="hero-v3__description">
            از تعبیر خواب با هوش مصنوعی و فال حافظ و تاروت
            تا شناخت نمادها، روان‌شناسی، خودشناسی و مطالب
            خواندنی؛ اینجا می‌تونی با دنیایی متنوع از
            تجربه‌ها و دانستنی‌ها همراه بشی.
          </p>

          <div className="hero-v3__actions">

            <a href="#experiences" className="hero-button">
              ورود به دنیای نیلوا‌مون 
              <span aria-hidden="true">←</span>
            </a>


          </div>

          <div className="hero-v3__trust">
            <span>تعبیر خواب هوشمند</span>
            <i />
            <span>فال و نمادشناسی</span>
            <i />
            <span>دانش و خودشناسی</span>
          </div>

        </div>

        {/* CELESTIAL VISUAL */}

        <div
          className="hero-v3__universe"
          aria-label="آشنایی با بخش‌های مختلف نیلوا‌مون"
        >

          <div className="hero-v3__nebula" />

          {/* ORBITAL BACKGROUND */}

          <div className="hero-v3__orbit hero-v3__orbit--outer" />
          <div className="hero-v3__orbit hero-v3__orbit--middle" />
          <div className="hero-v3__orbit hero-v3__orbit--inner" />

          {/* STARS */}

          <div className="hero-v3__stars" aria-hidden="true">
            <span>✦</span>
            <span>✧</span>
            <span>✦</span>
            <span>·</span>
            <span>✧</span>
            <span>✦</span>
          </div>

          {/* CENTRAL PLANET */}

          <div className="hero-v3__planet-wrap" aria-hidden="true">

            <div className="hero-v3__planet-halo" />

            <div className="hero-v3__planet">

              <div className="hero-v3__planet-surface">

                <span className="hero-v3__crater crater-one" />
                <span className="hero-v3__crater crater-two" />
                <span className="hero-v3__crater crater-three" />
                <span className="hero-v3__crater crater-four" />
                <span className="hero-v3__crater crater-five" />

                <div className="hero-v3__planet-reflection" />

              </div>

            </div>

            <div className="hero-v3__planet-ring hero-v3__planet-ring--one" />
            <div className="hero-v3__planet-ring hero-v3__planet-ring--two" />

            <div className="hero-v3__planet-label">
              ✦ NILVAMOON ✦
            </div>

          </div>

          {/* CONTENT CARDS — ORBITAL MOVEMENT */}

          <div className="hero-v3__feature-list">

            {features.map((feature, index) => (
              <div
                key={feature.color}
                className={`hero-v3__orbit-item hero-v3__orbit-item--${index + 1}`}
              >
                <div className="hero-v3__orbit-position">

                  <div
                    className={`hero-v3__feature hero-v3__feature--${feature.color}`}
                  >

                    <span className="hero-v3__feature-icon">
                      {feature.icon}
                    </span>

                    <span className="hero-v3__feature-content">
                      <strong>{feature.title}</strong>
                      <small>{feature.subtitle}</small>
                    </span>

                    <span className="hero-v3__feature-glint" />

                  </div>

                </div>
              </div>
            ))}

          </div>


          <div className="hero-v3__universe-caption">
            A WORLD OF DISCOVERY
            <span>✦</span>
          </div>

        </div>

      </div>

      <div className="hero-bottom">
        <span>برای کشف دنیای نیلوا‌مون اسکرول کن</span>
        <div className="hero-scroll-line" />
      </div>

    </section>
  );
}
