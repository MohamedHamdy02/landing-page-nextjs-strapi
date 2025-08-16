import { NextResponse, userAgent, type NextRequest } from "next/server";
import { i18n } from "../i18n-config";

const DEVICE_TYPE_MAP: Record<string, string> = {
  mobile: "mobile",
  tablet: "tablet",
};

function getDeviceType(deviceType: string | undefined): string {
  return deviceType ? DEVICE_TYPE_MAP[deviceType] || "desktop" : "desktop";
}

function isValidLocale(locale: string): boolean {
  return i18n.locales.includes(locale);
}

function createRedirect(request: NextRequest, newPath: string): NextResponse {
  const newUrl = request.nextUrl.clone();
  newUrl.pathname = newPath;
  return NextResponse.redirect(newUrl);
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const segments = pathname.split("/").filter(Boolean);

  // 1. Remove duplicate locale segments
  const foundLocales = [];
  for (const seg of segments) {
    if (i18n.locales.includes(seg)) {
      foundLocales.push(seg);
    } else {
      break;
    }
  }

  if (foundLocales.length > 1) {
    const firstLocale = foundLocales[0];
    const remainingSegments = segments.slice(foundLocales.length);
    const newPath = `/${firstLocale}${remainingSegments.length ? "/" + remainingSegments.join("/") : ""}`;
    return createRedirect(request, newPath);
  }

  // 2. Fix invalid locale
  const potentialLocaleMatch = pathname.match(/^\/([a-z]{2,3})(\/|$)/);
  const potentialLocale = potentialLocaleMatch ? potentialLocaleMatch[1] : null;

  if (potentialLocale !== null && !isValidLocale(potentialLocale)) {
    const remainingPath = pathname.replace(`/${potentialLocale}`, "");
    return createRedirect(request, `/${i18n.defaultLocale}${remainingPath}`);
  }

  // 3. Add missing locale
  const currentPathHasValidLocale = segments[0] && isValidLocale(segments[0]);

  if (!currentPathHasValidLocale) {
    return createRedirect(request, `/${i18n.defaultLocale}${pathname}`);
  }

  // 4. Set device type

  const deviceInfo = userAgent(request);
  const deviceType = getDeviceType(deviceInfo.device.type);

  const response = NextResponse.next();

  response.headers.set("x-device-type", deviceType);

  return response;
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
