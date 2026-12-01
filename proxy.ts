import { NextResponse, type NextRequest } from "next/server";
import { areaPath, getArea, getAreaService } from "./lib/areas";

export function proxy(request: NextRequest) {
  const [, first, second, third] = request.nextUrl.pathname.split("/");

  if (!second && first.includes("-in-")) {
    const [serviceSlug, areaSlug] = first.split("-in-");
    const area = getArea(areaSlug);
    const service = getAreaService(serviceSlug);
    if (area && service && areaPath(area, service) === `/${first}/`) {
      if (request.nextUrl.pathname.endsWith("/")) return NextResponse.next();
      const destination = new URL(request.url);
      destination.pathname = areaPath(area, service);
      return NextResponse.redirect(destination, 308);
    }
  } else if (first === "services") {
    if (getAreaService(second)) return NextResponse.next();
  } else {
    const area = getArea(first === "areas" ? second : first);
    const serviceSlug = first === "areas" ? third : second;
    const service = serviceSlug ? getAreaService(serviceSlug) : undefined;
    if (area && (serviceSlug ? service : area.overview)) {
      const destination = new URL(request.url);
      destination.pathname = areaPath(area, service);
      return NextResponse.redirect(destination, 308);
    }
    if (!area && first !== "areas") return NextResponse.next();
  }

  return NextResponse.rewrite(new URL("/404", request.url), { status: 404 });
}

export const config = {
  matcher: ["/:slug([a-z-]+-in-[a-z-]+)","/areas/:area", "/areas/:area/:service", "/:area([a-z-]+)/:service([a-z-]+)"],
};
