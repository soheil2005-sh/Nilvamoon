"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import "./header-nav.css";

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 7H20M4 12H16M4 17H20" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="10.8" cy="10.8" r="6.3" />
      <path d="M15.5 15.5L20 20" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="3.8" />
      <path d="M12 2V4M12 20V22M4.93 4.93L6.35 6.35M17.65 17.65L19.07 19.07M2 12H4M20 12H22M4.93 19.07L6.35 17.65M17.65 6.35L19.07 4.93" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.6 8.6 0 1 0 20.2 15.1Z" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 6L18 18M18 6L6 18" />
    </svg>
  );
}

function BrandMoon() {
  return (
    <svg className="brand-symbol" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.6 8.6 0 1 0 20.2 15.1Z"
        fill="currentColor"
      />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
      <path
        d="M6 9l6 6 6-6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="none" aria-hidden="true">
      <path
        d="M7 17L17 7M8 7H17V16"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/*
  ساختار منو.
  - آیتم ساده: فقط label و href دارد.
  - آیتم والد: children هم دارد. نام والد خودش لینک به صفحه‌ی اصلی آن بخش است
    و فلش کنارش زیرمنو را باز و بسته می‌کند.
  همه‌ی مقصدها همان مسیرهای موجودند. مقصدهای صفحه‌ی اصلی با «/#...» نوشته شده‌اند.
*/
type NavLeaf = { label: string; href: string };
type NavGroup = { label: string; href: string; children: NavLeaf[] };
type NavItem = NavLeaf | NavGroup;

const NAV_ITEMS: NavItem[] = [
  { label: "خانه", href: "/" },
  {
    label: "فال‌ها",
    href: "/fal",
    children: [
      { label: "فال حافظ", href: "/fal/hafez" },
      { label: "فال تاروت", href: "/fal/tarot" },
      { label: "فال قهوه", href: "/fal/coffee" },
      { label: "فال شمع", href: "/fal/candle" },
      { label: "فال چای", href: "/fal/tea" },
      { label: "فال روزانه", href: "/fal/daily" },
      { label: "فال عشق", href: "/fal/love" },
      { label: "فال ماه تولد", href: "/fal/birth-month" },
      { label: "استخاره", href: "/fal/istikhara" },
    ],
  },
  {
    label: "تعبیر خواب",
    href: "/tabir-khab",
    children: [
      { label: "تعبیر خواب با هوش مصنوعی", href: "/tabir-khab/ai" },
      { label: "کتابخانه تعبیر خواب نیلوا‌مون", href: "/tabir-khab/library" },
    ],
  },
  {
    label: "روان‌شناسی",
    href: "/psychology",
    children: [
      { label: "مطالب روان‌شناسی", href: "/psychology#psychology-articles" },
      { label: "آزمون‌های روان‌شناختی", href: "/psychology/tests" },
    ],
  },
  {
    label: "تقویم",
    href: "/calendar",
    children: [
      { label: "تقویم سه‌گانه", href: "/calendar" },
      { label: "تبدیل تاریخ", href: "/calendar#date-converter" },
    ],
  },
  {
    label: "آشپزی",
    href: "/cooking",
    children: [{ label: "دستور پخت غذاها", href: "/cooking" }],
  },
  {
    label: "هوش مصنوعی نیلوا‌مون",
    href: "/ai",
    children: [
      { label: "معرفی قابلیت‌ها", href: "/ai" },
      { label: "تعبیر خواب با هوش مصنوعی", href: "/tabir-khab/ai" },
    ],
  },
  { label: "اطلس نمادها", href: "/atlas" },
  { label: "مجله نیلوا‌مون", href: "/magazine" },
  { label: "درباره ما", href: "/#about" },
  { label: "ارتباط با ما", href: "/#contact" },
];

type SearchItem = {
  title: string;
  description: string;
  href: string;
  keywords: string;
  group: string;
};

/*
  فهرست جستجو. هر صفحه‌ی مهم سایت اینجا هست.
  برای اضافه کردن صفحه‌ی تازه، یک بلوک جدید به همین شکل پایین فهرست بگذار.
*/
const SEARCH_ITEMS: SearchItem[] = [
  // فال‌ها
  {
    group: "فال‌ها",
    title: "همه‌ی فال‌ها",
    description: "فهرست کامل فال‌ها و تجربه‌های نیلوا‌مون",
    href: "/fal",
    keywords: "فال همه فالها تجربه‌ها فهرست",
  },
  {
    group: "فال‌ها",
    title: "فال حافظ",
    description: "فال حافظ همراه شعر، معنی و تفسیر",
    href: "/fal/hafez",
    keywords: "حافظ شعر غزل دیوان نیت",
  },
  {
    group: "فال‌ها",
    title: "فال تاروت",
    description: "کشف پیام کارت‌های تاروت",
    href: "/fal/tarot",
    keywords: "تاروت کارت پیشگویی عشق آینده",
  },
  {
    group: "فال‌ها",
    title: "فال قهوه",
    description: "تعبیر نقش‌های فنجان قهوه",
    href: "/fal/coffee",
    keywords: "قهوه فنجان نقش ته نشین",
  },
  {
    group: "فال‌ها",
    title: "فال شمع",
    description: "نمادها و نشانه‌های شمع",
    href: "/fal/candle",
    keywords: "شمع آتش شعله فال شمع",
  },
  {
    group: "فال‌ها",
    title: "فال چای",
    description: "خواندن نشانه‌های فنجان چای",
    href: "/fal/tea",
    keywords: "چای فنجان نقش برگ",
  },
  {
    group: "فال‌ها",
    title: "فال روزانه",
    description: "پیام و فال روزانه",
    href: "/fal/daily",
    keywords: "روزانه امروز طالع روز",
  },
  {
    group: "فال‌ها",
    title: "فال عشق",
    description: "دنیای احساسات و روابط",
    href: "/fal/love",
    keywords: "عشق عاشقانه رابطه احساسات",
  },
  {
    group: "فال‌ها",
    title: "فال ماه تولد",
    description: "ویژگی‌ها و نشانه‌های ماه تولد",
    href: "/fal/birth-month",
    keywords: "ماه تولد برج طالع بینی شخصیت",
  },
  {
    group: "فال‌ها",
    title: "استخاره",
    description: "تجربه استخاره و راهنمایی قرآنی",
    href: "/fal/istikhara",
    keywords: "استخاره قرآن قرآنی",
  },

  // تعبیر خواب
  {
    group: "تعبیر خواب",
    title: "تعبیر خواب با هوش مصنوعی",
    description: "خوابت را بنویس و تعبیر نمادینش را بخوان",
    href: "/tabir-khab/ai",
    keywords: "خواب رویا تعبیر رویا معبر رؤیا ai هوش مصنوعی چت",
  },
  {
    group: "تعبیر خواب",
    title: "دنیای خواب و نمادها",
    description: "دو مسیر تعبیر خواب: همراه هوشمند نیلوا‌مون یا کتابخانه‌ی نمادها",
    href: "/tabir-khab",
    keywords: "تعبیر خواب خواب دیدن نماد رویا",
  },
  {
    group: "تعبیر خواب",
    title: "کتابخانه‌ی تعبیر خواب",
    description: "نمادهای خواب بر اساس حروف الفبا و موضوع",
    href: "/tabir-khab/library",
    keywords: "کتابخانه نماد خواب حروف الفبا تعبیر",
  },

  // هوش مصنوعی
  {
    group: "هوش مصنوعی",
    title: "هوش مصنوعی نیلوا‌مون",
    description: "قابلیت‌ها و تجربه‌های هوش مصنوعی",
    href: "/ai",
    keywords: "ai هوش مصنوعی دستیار هوشمند نیلوا",
  },

  // تقویم
  {
    group: "تقویم",
    title: "تقویم سه‌گانه",
    description: "تاریخ امروز در تقویم شمسی، قمری و میلادی",
    href: "/calendar",
    keywords: "تقویم شمسی قمری میلادی تاریخ امروز مناسبت",
  },
  {
    group: "تقویم",
    title: "تبدیل تاریخ",
    description: "تبدیل تاریخ شمسی به میلادی و قمری، زیر تقویم",
    href: "/calendar#date-converter",
    keywords: "تبدیل تاریخ شمسی میلادی قمری تاریخ تولد",
  },

  // روان‌شناسی
  {
    group: "روان‌شناسی",
    title: "روان‌شناسی و خودشناسی",
    description: "مقاله‌های روان‌شناسی و شناخت خود",
    href: "/psychology",
    keywords: "روانشناسی خودشناسی ذهن شخصیت رشد فردی سلامت روان",
  },
  {
    group: "روان‌شناسی",
    title: "آزمون‌های روان‌شناسی",
    description: "ساختار و معیارهای آزمون‌های معتبر",
    href: "/psychology/tests",
    keywords: "آزمون تست روانشناسی افسردگی اضطراب",
  },
  {
    group: "روان‌شناسی",
    title: "روابط و احساسات",
    description: "شناخت روابط و دنیای عاطفی",
    href: "/psychology",
    keywords: "رابطه عاطفی احساسات عشق ارتباط هوش هیجانی",
  },

  // آشپزی
  {
    group: "آشپزی",
    title: "آشپزی و دستور پخت",
    description: "دستور پخت غذاها و تجربه‌های روزمره",
    href: "/cooking",
    keywords: "آشپزی غذا دستور پخت سبک زندگی خانه آشپز",
  },

  // سایر
  {
    group: "مجله",
    title: "مجله نیلوا‌مون",
    description: "مطالب تازه، یادگیری و سبک زندگی",
    href: "/magazine",
    keywords: "مجله مقاله مطالب تازه یادگیری",
  },
  {
    group: "نمادها",
    title: "اطلس نمادها",
    description: "شناخت ریشه و مفهوم نمادها",
    href: "/atlas",
    keywords: "نماد نشانه اطلس دانشنامه نمادشناسی معنی سمبل",
  },
  {
    group: "نیلوا‌مون",
    title: "درباره نیلوا‌مون",
    description: "آشنایی با دنیای نیلوا‌مون",
    href: "/#about",
    keywords: "درباره ما معرفی نیلوا مون",
  },
];

const MAX_RESULTS = 8;

function normalizeSearch(value: string) {
  return value
    .toLowerCase()
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/ۀ/g, "ه")
    .replace(/ة/g, "ه")
    .replace(/[أإآ]/g, "ا")
    .replace(/[\u200c\u200f\u200e\s]+/g, " ")
    .trim();
}

function subscribeToTheme(onStoreChange: () => void) {
  document.addEventListener("theme-change", onStoreChange);
  return () => document.removeEventListener("theme-change", onStoreChange);
}

function getThemeSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getServerThemeSnapshot() {
  return false;
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const normalizedQuery = normalizeSearch(searchQuery);
  const tokens = normalizedQuery.split(" ").filter(Boolean);

  // همه‌ی کلمه‌های جستجو باید جایی در عنوان، توضیح یا کلیدواژه‌ها باشند
  const searchResults =
    normalizedQuery.length >= 2
      ? SEARCH_ITEMS.filter((item) => {
          const text = normalizeSearch(
            `${item.title} ${item.description} ${item.keywords} ${item.group}`
          );
          return tokens.every((token) => text.includes(token));
        }).slice(0, MAX_RESULTS)
      : [];

  const isDark = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );
  const headerRef = useRef<HTMLElement>(null);

  // بستن منو/جستجو با کلید Esc یا کلیک بیرون از هدر
  useEffect(() => {
    if (!menuOpen && !searchOpen) return;

    function closeAll() {
      setMenuOpen(false);
      setSearchOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") closeAll();
    }
    function onPointerDown(event: PointerEvent) {
      if (!headerRef.current?.contains(event.target as Node)) closeAll();
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen, searchOpen]);

  function toggleTheme() {
    const nextTheme = !isDark;
    document.documentElement.classList.toggle("dark", nextTheme);
    document.dispatchEvent(new Event("theme-change"));
    try {
      localStorage.setItem("theme", nextTheme ? "dark" : "light");
    } catch {}
  }

  function closeMenu() {
    setMenuOpen(false);
    setOpenGroup(null);
  }

  return (
    <header className="site-header" ref={headerRef}>
      <div className="header-glass">
        <div className="header-side header-left">
          <button
            className={`header-icon-button ${menuOpen ? "active" : ""}`}
            type="button"
            aria-label={menuOpen ? "بستن منو" : "باز کردن منو"}
            aria-expanded={menuOpen}
            onClick={() => {
              if (menuOpen) setOpenGroup(null);
              setMenuOpen(!menuOpen);
              setSearchOpen(false);
            }}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>

        <Link href="/" className="brand" aria-label="NilvaMoon - خانه">
          <BrandMoon />
          <span className="brand-name">NilvaMoon</span>
          <span className="brand-caption">A LITTLE MAGIC WITHIN</span>
        </Link>

        <div className="header-side header-right">
          <button
            className={`header-icon-button ${searchOpen ? "active" : ""}`}
            type="button"
            aria-label="جست‌وجو"
            aria-expanded={searchOpen}
            onClick={() => {
              setSearchOpen(!searchOpen);
              closeMenu();
            }}
          >
            {searchOpen ? <CloseIcon /> : <SearchIcon />}
          </button>

          <button
            className="header-icon-button theme-button"
            type="button"
            aria-label="تغییر تم"
            onClick={toggleTheme}
          >
            {isDark ? <SunIcon /> : <MoonIcon />}
          </button>
        </div>

        {menuOpen && (
          <nav className="header-dropdown" aria-label="منوی اصلی">
            <div className="menu-heading">
              <Link
                href="/"
                className="brand brand--menu"
                aria-label="NilvaMoon - خانه"
                onClick={closeMenu}
              >
                <BrandMoon />
                <span className="brand-name">NilvaMoon</span>
                <span className="brand-caption">A LITTLE MAGIC WITHIN</span>
              </Link>
              <small className="menu-tagline">هر گوشه، یک تجربه‌ی تازه</small>
            </div>

            <ul className="nm-menu">
              {NAV_ITEMS.map((item) => {
                if (!("children" in item)) {
                  return (
                    <li key={item.label} className="nm-item">
                      <a href={item.href} className="nm-link" onClick={closeMenu}>
                        <span className="nm-dot" aria-hidden="true" />
                        <span className="nm-label">{item.label}</span>
                      </a>
                    </li>
                  );
                }

                const isOpen = openGroup === item.label;
                const panelId = `nm-sub-${item.href.replace(/\W/g, "")}`;

                return (
                  <li
                    key={item.label}
                    className={`nm-item nm-group${isOpen ? " is-open" : ""}`}
                  >
                    <div className="nm-row">
                      <a href={item.href} className="nm-link" onClick={closeMenu}>
                        <span className="nm-dot" aria-hidden="true" />
                        <span className="nm-label">{item.label}</span>
                      </a>

                      <button
                        type="button"
                        className="nm-toggle"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        aria-label={`${isOpen ? "بستن" : "باز کردن"} زیرمنوی ${item.label}`}
                        onClick={() => setOpenGroup(isOpen ? null : item.label)}
                      >
                        <ChevronIcon />
                      </button>
                    </div>

                    <div id={panelId} className="nm-sub">
                      <ul className="nm-sub-list">
                        {item.children.map((child) => (
                          <li key={child.label}>
                            <a
                              href={child.href}
                              className="nm-sublink"
                              onClick={closeMenu}
                            >
                              {child.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}

        {searchOpen && (
          <form
            className="header-search-panel nm-search"
            role="search"
            onSubmit={(event) => {
              event.preventDefault();
              if (searchResults.length > 0) {
                window.location.href = searchResults[0].href;
                setSearchOpen(false);
                setSearchQuery("");
              }
            }}
          >
            <div className="nm-search-field">
              <SearchIcon />

              <input
                type="search"
                placeholder="دنبال چه چیزی می‌گردی؟"
                aria-label="عبارت جست‌وجو"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                autoFocus
              />

              {searchQuery && (
                <button
                  type="button"
                  className="nm-search-clear"
                  aria-label="پاک کردن جست‌وجو"
                  onClick={() => setSearchQuery("")}
                >
                  ×
                </button>
              )}
            </div>

            <div className="nm-search-results" aria-live="polite">
              {normalizedQuery.length < 2 ? (
                <p className="nm-search-message">
                  نام فال، موضوع یا مطلب موردنظرت را بنویس.
                </p>
              ) : searchResults.length > 0 ? (
                <>
                  <span className="nm-search-heading">
                    {searchResults.length.toLocaleString("fa-IR")} نتیجه
                  </span>

                  <ul className="nm-search-list">
                    {searchResults.map((item) => (
                      <li key={item.title}>
                        <a
                          href={item.href}
                          className="nm-search-item"
                          onClick={() => {
                            setSearchOpen(false);
                            setSearchQuery("");
                          }}
                        >
                          <span className="nm-search-copy">
                            <strong>{item.title}</strong>
                            <small>{item.description}</small>
                          </span>

                          <span className="nm-search-group">{item.group}</span>

                          <span className="nm-search-go">
                            <ArrowIcon />
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <p className="nm-search-message">
                  نتیجه‌ای برای این عبارت پیدا نشد. عبارت ساده‌تری امتحان کن.
                </p>
              )}
            </div>
          </form>
        )}
      </div>
    </header>
  );
}