import Image from "next/image";
import ppfMedia from "@/lib/ppf-project-media.json";

const audioAndInteriorClip = "/PORTFOLIO/Audio%20upgrades%F0%9F%91%87/IMG_1757.mp4";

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
    ],
  },
  "interior-makeover": {
    title: "Interior Upgrade Projects",
    videos: [
      "/PORTFOLIO/Interior%20upgrades/IMG_1445.mp4",
      audioAndInteriorClip,
      "/PORTFOLIO/Interior%20upgrades/IMG_2524.mp4",
    ],
  },
};

export function ProjectVideo({ src, label }: { src: string; label: string }) {
  return (
    <video
      aria-label={label}
      controls
      playsInline
      preload="none"
      src={src}
      style={{ display: "block", width: "100%", maxWidth: 360, aspectRatio: "9 / 16", background: "#08080a" }}
    />
  );
}

export default function ServiceProjectVideos({ service }: { service: string }) {
  const project = projects[service];
  if (!project) return null;

  const { title, videos, photos } = project;
  const videoGrid = (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 210px), 1fr))", gap: 20, marginTop: 20 }}>
      {videos.map((src, index) => (
        <ProjectVideo key={src} src={src} label={`${title}, video ${index + 1}`} />
      ))}
    </div>
  );
  return (
    <section className="wrap" aria-labelledby="service-projects" style={{ paddingBlock: 48 }}>
      <h2 id="service-projects">{title}</h2>
      {photos ? (
        <>
          <details style={{ marginTop: 20 }}>
            <summary style={{ cursor: "pointer" }}>Watch project videos ({videos.length})</summary>
            {videoGrid}
          </details>
          <details style={{ marginTop: 20 }}>
            <summary style={{ cursor: "pointer" }}>View project photos ({photos.length})</summary>
            <div className="gallery-grid" style={{ marginTop: 16 }}>
              {photos.map((photo, index) => (
                <a key={photo} href={photo} target="_blank" rel="noreferrer">
                  <Image src={photo} alt={`Paint protection film project photo ${index + 1}`} width={480} height={360} sizes="(max-width: 990px) 50vw, 25vw" />
                </a>
              ))}
            </div>
          </details>
        </>
      ) : videoGrid}
    </section>
  );
}
