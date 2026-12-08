
import localFont from "next/font/local";

/**
 * فونت نستعلیق فقط برای متن غزل حافظ
 * فونت باید در مسیر public/fonts قرار داشته باشد.
 */
export const hafezNastaliq = localFont({
  src: "../../public/fonts/IranNastaliq.ttf",
  variable: "--font-hafez-nastaliq",
  display: "swap",
  preload: true,
  weight: "400",
});
