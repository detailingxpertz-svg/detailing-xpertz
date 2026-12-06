import type { MetadataRoute } from "next";
import { areaPath, areas } from "@/lib/areas";
import { editorialPage } from "@/lib/area-content";
import { services, SITE_URL } from "@/lib/data";
import { getVehicleProjects } from "@/lib/vehicle-projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const areaPages = areas.flatMap((area) => [
    ...(area.overview ? [areaPath(area)] : []),
    ...services.map((service) => areaPath(area, service)),
  ]).filter((path) => editorialPage(path)?.index === true);

  const paths = [
    "/", "/about", "/contact", "/gallery", "/areas", "/book-your-cars",
    "/privacy-policy", "/terms-conditions",
    ...services.map(({ slug }) => `/services/${slug}`),
    ...getVehicleProjects().map(({ slug }) => `/gallery/${slug}`),
    ...areaPages,
  ];

  return paths.map((path) => ({ url: new URL(path, SITE_URL).href }));
}
