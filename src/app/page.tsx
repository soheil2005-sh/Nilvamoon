import type { Metadata } from "next";
import Header from "@/components/layout/header";
import Hero from "@/components/home/Hero";
import Experiences from "@/components/home/Experiences";
import HowItWorks from "@/components/home/HowItWorks";
import SymbolsAtlas from "@/components/home/SymbolsAtlas";   // ← خط جدید
import Journal from "@/components/home/Journal";
import About from "@/components/home/About";
import Footer from "@/components/home/Footer";
import FloatingDock from "@/components/layout/FloatingDock";
import ScrollReveal from "@/components/layout/ScrollReveal";
import { SITE_NAME, SITE_NAME_EN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  title: {
    absolute: "تعبیر خواب با هوش مصنوعی، فال حافظ و تاروت | نیلوا‌مون",
  },
  description:
    "تعبیر خواب با هوش مصنوعی، فال حافظ با معنی، فال تاروت و فال قهوه در نیلوا‌مون؛ خوابت را بنویس تا نمادها و معناهای احتمالی‌اش را کشف کنی.",
  openGraph: {
    title: "تعبیر خواب با هوش مصنوعی، فال حافظ و تاروت | نیلوا‌مون",
    description:
      "خوابت را بنویس و تعبیر خواب با هوش مصنوعی را تجربه کن؛ کنار فال حافظ، تاروت و قهوه در نیلوا‌مون.",
    url: "/",
    locale: "fa_IR",
    type: "website",
    siteName: SITE_NAME_EN,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "تعبیر خواب با هوش مصنوعی و فال‌های نیلوا‌مون",
      },
    ],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      alternateName: SITE_NAME_EN,
      url: SITE_URL,
      inLanguage: "fa-IR",
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      alternateName: SITE_NAME_EN,
      url: SITE_URL,
      sameAs: ["https://t.me/Nilvamoon"],
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <ScrollReveal />

      <Header />
      <main>
        <Hero />
        <Experiences />
        <HowItWorks />
        <SymbolsAtlas />
        <Journal />
        <About />
      </main>

      <Footer />
      <FloatingDock />
    </>
  );
}