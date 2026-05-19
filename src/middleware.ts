import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

const VALID_LOCALES = ["es", "en"] as const;
const DEFAULT_LOCALE = "es";

export function middleware(request: NextRequest) {
  const cookie = request.cookies.get("locale")?.value ?? "";
  const locale = (VALID_LOCALES as readonly string[]).includes(cookie) ? cookie : DEFAULT_LOCALE;

  const headers = new Headers(request.headers);
  headers.set("x-locale", locale);

  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: ["/((?!_next|favicon\\.ico|api|_vercel).*)"],
};
