import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";
import { routing } from "./i18n/routing";
import { hreflangLanguages } from "./lib/locale";

const intlMiddleware = createMiddleware(routing);

function alternateLinkHeader(pathname: string) {
  const stripped = pathname.replace(/^\/(ua|ru|en)(?=\/|$)/, "") || "/";
  const path = stripped === "/" ? "" : stripped;

  return Object.entries(hreflangLanguages(path))
    .map(([hreflang, href]) => `<${href}>; rel="alternate"; hreflang="${hreflang}"`)
    .join(", ");
}

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/uk" || pathname.startsWith("/uk/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.replace(/^\/uk(?=\/|$)/, "/ua");
    return NextResponse.redirect(url, 301);
  }

  const response = intlMiddleware(request);

  if (!response.headers.has("location")) {
    response.headers.set("Link", alternateLinkHeader(pathname));
  }

  return response;
}

export const config = {
  matcher: ["/", "/(ua|ru|en|uk)/:path*", "/((?!api|_next|_vercel|.*\\..*).*)"],
};
