import createMiddleware from "next-intl/middleware";
import type { NextRequest } from "next/server";
import { routing } from "@/i18n/routing";

const localize = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  const response = localize(request);
  if (request.nextUrl.searchParams.has("cursor")) {
    response.headers.set("X-Robots-Tag", "noindex");
  }
  return response;
}

export const config = {
  matcher: [
    "/((?!api|_next|_vercel|sw\\.js|manifest\\.webmanifest|icon\\.svg|favicon\\.ico|robots\\.txt|\\.well-known|.*\\.(?:png|jpg|jpeg|gif|webp|svg|ico|woff|woff2|css|js|json|xml|txt)).*)",
    "/llms.txt",
    "/llms-full.txt",
    "/fr/llms.txt",
    "/fr/llms-full.txt",
  ],
};
