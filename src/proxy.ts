import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { isGonePath, legacyDestination } from "@/lib/legacy-routes";

/**
 * Next.js 16 runs this file as proxy (the successor to middleware).
 * Spam and removed posts return 410. Old WordPress paths return 301,
 * including when the request has a trailing slash. next.config.ts lists
 * the same 301s so they are applied before this proxy.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (isGonePath(pathname)) {
    return new NextResponse("Gone", {
      status: 410,
      headers: {
        "content-type": "text/plain; charset=utf-8",
        "x-robots-tag": "noindex",
      },
    });
  }

  const destination = legacyDestination(pathname);
  if (destination) {
    const url = new URL(request.url);
    url.pathname = destination;
    return NextResponse.redirect(url, 301);
  }

  const requestPath = new URL(request.url).pathname;
  if (requestPath.length > 1 && requestPath.endsWith("/")) {
    const url = new URL(request.url);
    url.pathname = requestPath.slice(0, -1);
    return NextResponse.redirect(url, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|assets/|.*\\..*).*)"],
};
