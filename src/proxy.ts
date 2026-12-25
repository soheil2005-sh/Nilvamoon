import { NextResponse, type NextRequest } from "next/server";

import { ATLAS_SYMBOLS } from "@/data/atlas";

/*
  با فعال بودن Cache Components، پاسخ صفحه‌های داینامیک با پوسته‌ی
  پیش‌ساخته و کد وضعیت ۲۰۰ شروع می‌شود؛ حتی وقتی notFound() در صفحه
  صدا زده شود. برای برگرداندن ۴۰۴ واقعی برای نشانی‌های نامعتبر اطلس،
  پیش از شروع رندر آن‌ها را اینجا بررسی می‌کنیم.
*/
const VALID_ATLAS_PATHS = new Set(
  ATLAS_SYMBOLS.map((symbol) => `/atlas/${symbol.category}/${symbol.slug}`)
);

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const match = /^\/atlas\/([^/]+)\/([^/]+)\/?$/.exec(pathname);

  if (!match) return NextResponse.next();

  const normalized = `/atlas/${match[1]}/${match[2]}`;

  if (VALID_ATLAS_PATHS.has(normalized)) return NextResponse.next();

  return NextResponse.rewrite(new URL("/_not-found", request.url));
}

export const config = {
  matcher: "/atlas/:path*",
};
