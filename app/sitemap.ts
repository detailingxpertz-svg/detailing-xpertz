import type { MetadataRoute } from "next";
import { areaPagePaths } from "@/lib/areas";
import { services, SITE_URL } from "@/lib/data";
import { getVehicleProjects } from "@/lib/vehicle-projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/about", "/contact", "/gallery", "/areas", "/book-your-cars",
    "/privacy-policy", "/terms-conditions",
    ...services.map(({ slug }) => `/services/${slug}`),
    ...getVehicleProjects().map(({ slug }) => `/gallery/${slug}`),
    ...areaPagePaths(),
  ];

  return paths.map((path) => ({ url: new URL(path, SITE_URL).href }));
}
