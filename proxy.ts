import { NextResponse, type NextRequest } from "next/server";
import { getArea, getAreaService } from "./lib/areas";

export function proxy(request: NextRequest) {
  const [, section, areaOrService, serviceSlug] = request.nextUrl.pathname.split("/");
  const area = section === "areas" ? getArea(areaOrService) : undefined;
  const valid = section === "services"
    ? getAreaService(areaOrService)
    : serviceSlug
      ? area && getAreaService(serviceSlug)
      : area?.overview;

  if (!valid) {
    return NextResponse.rewrite(new URL("/404", request.url), { status: 404 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/services/:slug", "/areas/:area", "/areas/:area/:service"],
};
