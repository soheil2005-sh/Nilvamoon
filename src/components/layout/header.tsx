"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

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

/*
  آیتم‌های منو. همه‌ی مقصدها به مسیرهای موجود سایت اشاره می‌کنند؛ مقصدهای
  بخشی روی صفحه‌ی اصلی با «/#...» نوشته شده‌اند تا از هر صفحه‌ای باز شوند.
*/
const NAV_ITEMS: { label: string; href: string }[] = [
  { label: "خانه", href: "/" },
  { label: "فال و تجربه‌ها", href: "/fal" },
  { label: "فال حافظ", href: "/fal/hafez" },
  { label: "فال تاروت", href: "/fal/tarot" },
  { label: "فال قهوه", href: "/fal/coffee" },
  { label: "فال شمع", href: "/fal/candle" },
  { label: "فال چای", href: "/fal/tea" },
  { label: "فال روزانه", href: "/fal/daily" },
  { label: "فال عشق", href: "/fal/love" },
  { label: "فال ماه تولد", href: "/fal/birth-month" },
  { label: "استخاره", href: "/fal/istikhara" },
  { label: "تعبیر خواب", href: "/tabir-khab" },
  { label: "کتابخانه‌ی تعبیر خواب", href: "/tabir-khab/library" },
  { label: "هوش مصنوعی نیلوا‌مون", href: "/ai" },
  { label: "اطلس نمادها", href: "/#symbols-atlas" },
  { label: "روان‌شناسی و خودشناسی", href: "/psychology" },
  { label: "آزمون‌های روان‌شناسی", href: "/psychology/tests" },
  { label: "آشپزی و دستور پخت", href: "/cooking" },
  { label: "مجله نیلوا‌مون", href: "/magazine" },
  { label: "تقویم سه‌گانه", href: "/calendar" },
  { label: "تبدیل تاریخ", href: "/calendar/tabdil-tarikh" },
  { label: "درباره ما", href: "/#about" },
  { label: "ارتباط با ما", href: "/#contact" },
];


const SEARCH_ITEMS = [
  {
    title: "تعبیر خواب با هوش مصنوعی",
    description: "تعبیر خواب فارسی، نمادها و خواب‌های تکراری",
    href: "/tabir-khab",
    keywords: "خواب رویا تعبیر رویا معبر امام صادق حضرت یوسف رؤیا",
  },
  {
    title: "هوش مصنوعی نیلوا‌مون",
    description: "قابلیت‌ها و تجربه‌های هوش مصنوعی",
    href: "/ai",
    keywords: "ai هوش مصنوعی دستیار هوشمند نیلوا",
  },
  {
    title: "کتابخانه‌ی تعبیر خواب",
    description: "نمادهای خواب بر اساس حروف الفبا و موضوع",
    href: "/tabir-khab/library",
    keywords: "کتابخانه نماد خواب حروف الفبا تعبیر",
  },
  {
    title: "تقویم سه‌گانه",
    description: "تاریخ امروز در تقویم شمسی، قمری و میلادی",
    href: "/calendar",
    keywords: "تقویم شمسی قمری میلادی تاریخ امروز",
  },
  {
    title: "تبدیل تاریخ",
    description: "تبدیل تاریخ شمسی به میلادی و قمری",
    href: "/calendar/tabdil-tarikh",
    keywords: "تبدیل تاریخ شمسی میلادی قمری",
  },
  {
    title: "آزمون‌های روان‌شناسی",
    description: "ساختار و معیارهای آزمون‌های معتبر",
    href: "/psychology/tests",
    keywords: "آزمون تست روانشناسی افسردگی اضطراب",
  },
  {
    title: "فال حافظ",
    description: "فال حافظ همراه شعر و تفسیر",
    href: "/fal/hafez",
    keywords: "حافظ شعر غزل دیوان نیت",
  },
  {
    title: "فال تاروت",
    description: "کشف پیام کارت‌های تاروت",
    href: "/fal/tarot",
    keywords: "تاروت کارت پیشگویی عشق آینده",
  },
  {
    title: "فال قهوه",
    description: "تعبیر نقش‌های فنجان قهوه",
    href: "/fal/coffee",
    keywords: "قهوه فنجان نقش ته نشین",
  },
  {
    title: "استخاره قرآنی",
    description: "تجربه استخاره و راهنمایی قرآنی",
    href: "/fal/istikhara",
    keywords: "استخاره قرآن قرآنی",
  },
  {
    title: "فال روزانه",
    description: "پیام و فال روزانه",
    href: "/fal/daily",
    keywords: "روزانه امروز طالع روز",
  },
  {
    title: "فال عشق",
    description: "دنیای احساسات و روابط",
    href: "/fal/love",
    keywords: "عشق عاشقانه رابطه احساسات",
  },
  {
    title: "ماه تولد",
    description: "ویژگی‌ها و نشانه‌های ماه تولد",
    href: "/fal/birth-month",
    keywords: "ماه تولد برج طالع بینی شخصیت",
  },
  {
    title: "فال شمع",
    description: "نمادها و نشانه‌های شمع",
    href: "/fal/candle",
    keywords: "شمع آتش فال شمع",
  },
  {
    title: "فال چای",
    description: "خواندن نشانه‌های فنجان چای",
    href: "/fal/tea",
    keywords: "چای فنجان نقش",
  },
  {
    title: "روان‌شناسی و خودشناسی",
    description: "مقالات روان‌شناسی و شناخت خود",
    href: "/psychology",
    keywords: "روانشناسی خودشناسی ذهن شخصیت رشد فردی",
  },
  {
    title: "روابط و احساسات",
    description: "شناخت روابط و دنیای عاطفی",
    href: "/psychology",
    keywords: "رابطه عاطفی احساسات عشق ارتباط",
  },
  {
    title: "آشپزی و سبک زندگی",
    description: "دنیای آشپزی و تجربه‌های روزمره",
    href: "/cooking",
    keywords: "آشپزی غذا دستور پخت سبک زندگی خانه",
  },
  {
    title: "دانشنامه نمادها",
    description: "شناخت ریشه و مفهوم نمادها",
    href: "/#symbols-atlas",
    keywords: "نماد نشانه اطلس نمادشناسی معنی سمبل",
  },
  {
    title: "مجله نیلوا‌مون",
    description: "مطالب تازه، یادگیری و سبک زندگی",
    href: "/magazine",
    keywords: "مجله مقاله مطالب تازه یادگیری",
  },
  {
    title: "درباره نیلوا‌مون",
    description: "آشنایی با دنیای نیلوا‌مون",
    href: "/#about",
    keywords: "درباره ما معرفی نیلوا مون",
  },
];

function normalizeSearch(value: string) {
  return value
    .toLowerCase()
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/ۀ/g, "ه")
    .replace(/ة/g, "ه")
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
const [searchOpen, setSearchOpen] = useState(false);
const [searchQuery, setSearchQuery] = useState("");

const normalizedQuery = normalizeSearch(searchQuery);

const searchResults =
  normalizedQuery.length >= 2
    ? SEARCH_ITEMS.filter((item) =>
        normalizeSearch(
          `${item.title} ${item.description} ${item.keywords}`
        ).includes(normalizedQuery)
      ).slice(0, 7)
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
              setMenuOpen(false);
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
        onClick={() => setMenuOpen(false)}
      >
        <BrandMoon />
        <span className="brand-name">NilvaMoon</span>
        <span className="brand-caption">A LITTLE MAGIC WITHIN</span>
      </Link>
      <small className="menu-tagline">هر گوشه، یک تجربه‌ی تازه</small>
    </div>

    <div className="menu-links">
      {NAV_ITEMS.map((item) => (
        <a
          key={item.label}
          href={item.href}
          onClick={() => setMenuOpen(false)}
        >
          <span>{item.label}</span>
<span className="menu-link-arrow" aria-hidden="true">
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none">
    <path
      d="M7 17L17 7M8 7H17V16"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
</span>          </a>
      ))}
    </div>
  </nav>
)}

        
{searchOpen && (
  <form
    className="header-search-panel"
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
    <div className="header-search-input-wrap">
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
          className="search-clear"
          aria-label="پاک کردن جست‌وجو"
          onClick={() => setSearchQuery("")}
        >
          ×
        </button>
      )}
    </div>

    <div className="header-search-results">
      {normalizedQuery.length < 2 ? (
        <p className="search-message">
          نام فال، موضوع یا مطلب موردنظرت را بنویس.
        </p>
      ) : searchResults.length > 0 ? (
        <>
          <span className="search-results-heading">
            نتایج جست‌وجو
          </span>

          {searchResults.map((item) => (
            <a
              href={item.href}
              key={item.title}
              className="search-result-item"
              onClick={() => {
                setSearchOpen(false);
                setSearchQuery("");
              }}
            >
              <span className="search-result-copy">
                <strong>{item.title}</strong>
                <small>{item.description}</small>
              </span>

              <svg
                viewBox="0 0 24 24"
                width="17"
                height="17"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M7 17L17 7M8 7H17V16"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          ))}
        </>
      ) : (
        <p className="search-message">
          نتیجه‌ای برای این عبارت پیدا نشد.
        </p>
      )}
    </div>
  </form>
)}

      </div>
    </header>
  );
}