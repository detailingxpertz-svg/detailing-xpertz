import { getVehicleProjects, type ProjectImage } from "./vehicle-projects";

const studio: ProjectImage = {
  photo: "/video/homepage-hero.poster.jpg",
  title: "Vehicle at the Detailing Xpertz studio in Vadodara",
};

const servicePhotos: Partial<Record<string, ProjectImage>> = {
  "borophene-coating": { photo: "/PORTFOLIO/borophene-coating/img_2288.cover.webp", title: "Borophene coating on a Toyota Fortuner" },
  "hybrid-coating": { photo: "/PORTFOLIO/hybrid-coating/img_3716.cover.webp", title: "Ford Endeavour after hybrid coating" },
  polishing: { photo: "/PORTFOLIO/projects/toyota-fortuner/paint-correction.webp", title: "Paint correction on the Toyota Fortuner in the studio" },
  "window-tint": { photo: "/PORTFOLIO/sun-film/bmw-x7-sun-film.poster.jpg", title: "BMW X7 from the studio sun film project" },
  "car-accessories": { photo: "/PORTFOLIO/car-accessories/img_1127.cover.webp", title: "Ford Freestyle from the dash camera project" },
  "lighting-solution": { photo: "/PORTFOLIO/lighting/lighting-5356.poster.jpg", title: "Lighting work in the Detailing Xpertz studio" },
  "audio-upgradation": { photo: "/PORTFOLIO/Audio%20upgrades%F0%9F%91%87/IMG_4452.poster.jpg", title: "Toyota Fortuner from the studio audio upgrade project" },
  "interior-makeover": { photo: "/PORTFOLIO/Interior%20upgrades/IMG_2524.poster.jpg", title: "Vehicle from the studio interior upgrade project" },
  "denting-painting": { photo: "/PORTFOLIO/denting-painting/img_3436.cover.webp", title: "Tata Harrier after dent repair and repainting" },
  "car-wash": { photo: "/PORTFOLIO/car-wash/car-wash.poster.jpg", title: "Exterior car wash at the studio" },
};

export function getStudioMedia(service?: string) {
  const project = service ? getVehicleProjects(service)[0] : undefined;
  const finished = project?.work.find((job) => job.service === service)?.finished[0];
  const projectHero = project?.work[0]?.service === service ? project?.hero : finished;
  const hero = projectHero ?? (service ? servicePhotos[service] : undefined) ?? studio;

  return { hero, overview: finished ?? hero };
}
