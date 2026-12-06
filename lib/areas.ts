import { services } from "./data";

const neighbourhoods = [
  "Bhayli", "Vasna", "Sevasi", "Gotri", "New Alkapuri", "Alkapuri", "Akota", "Old Padra Road",
  "Diwalipura", "Tandalja", "Atladara", "Kalali", "Race Course", "Subhanpura", "Gorwa", "Undera",
  "Fatehgunj", "Nizampura", "Sama", "New Sama", "Chhani", "Chhani Jakat Naka", "Harni", "Karelibaug",
  "Amit Nagar", "New VIP Road", "Vemali", "Dena", "Sayajigunj", "Raopura", "Mandvi", "Dandia Bazaar",
  "Yakutpura", "Ajwa Road", "Waghodia Road", "Sardar Estate", "Bapod", "Kishanwadi", "Manjalpur",
  "Makarpura", "Tarsali", "Pratap Nagar", "Danteshwar", "Dabhoi Road", "Maneja",
];

const towns = [
  "Anand", "Padra", "Halol", "Dabhoi", "Waghodia", "Karjan", "Savli", "Borsad", "Vallabh Vidyanagar",
  "Karamsad", "Jarod", "Desar", "Nadiad", "Godhra",
];

const withoutOverview = new Set(["New Sama", "Chhani Jakat Naka", "Bapod", "Kishanwadi"]);

export const areas = [
  ...neighbourhoods.map((name) => ({ name, town: false, overview: !withoutOverview.has(name) })),
  ...towns.map((name) => ({ name, town: true, overview: true })),
].map((area) => ({ ...area, slug: area.name.toLowerCase().replaceAll(" ", "-") }));

export type Area = (typeof areas)[number];
export type Service = (typeof services)[number];

export function areaPath(area: Area, service?: Service) {
  return service ? `/${service.slug}-in-${area.slug}/` : `/${area.slug}`;
}

export function areaPagePaths() {
  return areas.flatMap((area) => [
    ...(area.overview ? [areaPath(area)] : []),
    ...services.map((service) => areaPath(area, service)),
  ]);
}

export function getArea(slug: string) {
  return areas.find((area) => area.slug === slug);
}

export function getAreaService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function areaDirections(area: Area) {
  const query = new URLSearchParams({
    api: "1",
    origin: `${area.name}, ${area.town ? "Gujarat" : "Vadodara, Gujarat"}`,
    destination: "Detailing Xpertz, Vasna Bhayli Main Road, Vadodara, Gujarat",
    travelmode: "driving",
  });
  return `https://www.google.com/maps/dir/?${query}`;
}
