import ServiceProjectPhotos from "./ServiceProjectPhotos";
import ServiceProjectSwitcher from "./ServiceProjectSwitcher";
import { CoveredVideo } from "./CoveredVideo";
import accessoryProjects from "@/lib/car-accessories-projects.json";
import boropheneProjects from "@/lib/borophene-projects.json";
import dentingProjects from "@/lib/denting-painting-projects.json";
import hybridProjects from "@/lib/hybrid-coating-projects.json";
import serviceStills from "@/lib/studio-gallery-stills.json";
import styles from "./ServiceProjectVideos.module.css";
import ppfMedia from "@/lib/ppf-project-media.json";
import { GARWARE_RANGE_ROVER_TAG } from "@/lib/data";

const audioAndInteriorClip = "/PORTFOLIO/Audio%20upgrades%F0%9F%91%87/IMG_1757.mp4";
const rangeRoverSunFilmClip = "/PORTFOLIO/sun-film/sun-film-installation.mp4";

type ProjectPhoto = { photo: string; title: string; credit?: string };
type ProjectClip = ProjectPhoto & { src: string };

const featuredProjects: Partial<Record<string, { videos: ProjectClip[]; photos: ProjectPhoto[] }>> = {
  "car-accessories": {
    videos: accessoryProjects.map(({ cover, ...entry }) => ({ ...entry, photo: cover ?? entry.photo })),
    photos: accessoryProjects.map(({ cover, photo, title }) => ({ photo: cover ?? photo, title })),
  },
  "borophene-coating": boropheneProjects,
  "denting-painting": dentingProjects,
  "hybrid-coating": hybridProjects,
  polishing: {
    videos: [{
      src: "/PORTFOLIO/projects/toyota-fortuner/paint-correction.mp4",
      photo: serviceStills.polishing[0].photo,
      title: "Toyota Fortuner · Paint Correction",
    }],
    photos: serviceStills.polishing,
  },
};

const studioPhotoGalleries: Partial<Record<string, ProjectPhoto[]>> = serviceStills;

const projects: Partial<Record<string, { title: string; videos: string[]; photos?: string[] }>> = {
  ppf: { title: "Paint Protection Film Projects", ...ppfMedia },
  "window-tint": {
    title: "Sun Film Projects",
    videos: ["sun-film-installation", "mercedes-sun-film", "bmw-x7-sun-film"].map((clip) => `/PORTFOLIO/sun-film/${clip}.mp4`),
  },
  "car-wash": {
    title: "Car Wash Projects",
    videos: ["/PORTFOLIO/car-wash/car-wash.mp4"],
  },
  "lighting-solution": {
    title: "Lighting Projects",
    videos: ["1278", "5356", "9193", "whatsapp"].map((clip) => `/PORTFOLIO/lighting/lighting-${clip}.mp4`),
  },
  "audio-upgradation": {
    title: "Audio Upgrade Projects",
    videos: [
      audioAndInteriorClip,
      "/PORTFOLIO/Audio%20upgrades%F0%9F%91%87/IMG_6197.mp4",
      "/PORTFOLIO/Audio%20upgrades%F0%9F%91%87/IMG_4452.mp4",
    ],
  },
  "interior-makeover": {
    title: "Interior Upgrade Projects",
    videos: [
      "/PORTFOLIO/Interior%20upgrades/IMG_1445.mp4",
      audioAndInteriorClip,
      "/PORTFOLIO/Interior%20upgrades/IMG_2524.mp4",
      "/PORTFOLIO/SEAT%20COVERS/Kushaq%20seat%20covers/kushaq-seat-covers.mp4",
    ],
  },
};

export function ProjectVideo({ src, label }: { src: string; label: string }) {
  return <CoveredVideo src={src} poster={src.replace(/\.mp4$/i, ".poster.jpg")} label={label} />;
}

export function getServiceProjectPreview(service: string) {
  const featured = featuredProjects[service]?.videos[0];
  if (featured) return { src: featured.src, poster: featured.photo, description: featured.title };

  const project = projects[service];
  const src = project?.videos[0];
  if (!src) return undefined;

  return { src, poster: src.replace(/\.mp4$/i, ".poster.jpg"), description: project.title };
}

export default function ServiceProjectVideos({ service }: { service: string }) {
  const featured = featuredProjects[service];
  const project = projects[service];
  const stills = studioPhotoGalleries[service];
  if (!featured && !project) return null;

  const videos: ProjectClip[] = featured?.videos ?? (project?.videos ?? []).map((src, index) => ({
    src,
    title: src === rangeRoverSunFilmClip ? "Range Rover sun film installation" : `${project?.title}, video ${index + 1}`,
    credit: src === rangeRoverSunFilmClip ? GARWARE_RANGE_ROVER_TAG : undefined,
    photo: src.replace(/\.mp4$/i, ".poster.jpg"),
  }));
  const photos = featured?.photos ?? stills ?? (project?.photos ?? []).map((photo, index) => ({
    photo,
    title: `Paint protection film project photo ${index + 1}`,
  }));

  const photoGrid = <ServiceProjectPhotos photos={photos} showCaptions={Boolean(featured || stills)} />;
  const videoGrid = (
    <div className={featured ? `${styles.videos} ${styles.titledVideos}` : styles.videos}>
      {videos.map(({ src, photo, title, credit }) => (
        <CoveredVideo key={src} src={src} poster={photo} label={credit ? `${title} · ${credit}` : title} coverTitle={featured ? title : undefined} credit={credit} />
      ))}
    </div>
  );

  if (photos.length > 0) return <ServiceProjectSwitcher videos={videoGrid} images={photoGrid} />;

  return (
    <div className={`wrap ${styles.portfolio}`}>
      <section aria-labelledby="service-project-videos">
        <h2 id="service-project-videos">Project Videos</h2>
        {videoGrid}
      </section>
    </div>
  );
}
