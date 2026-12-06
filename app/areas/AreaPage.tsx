import Image from "next/image";
import { CoveredVideo } from "@/components/CoveredVideo";
import { getServiceProjectPreview } from "@/components/ServiceProjectVideos";
import VehicleProjectCards from "@/components/VehicleProjectCards";
import Link from "next/link";
import { areaDirections, areaPath, type Area, type Service } from "@/lib/areas";
import { editorialPage, overviewSections, serviceSections } from "@/lib/area-content";
import { MAPS_URL, services, WHATSAPP_HREF } from "@/lib/data";
import { getVehicleProjects } from "@/lib/vehicle-projects";
import { getStudioMedia } from "@/lib/studio-media";
import styles from "./areas.module.css";

export function AreaActions({ area, service }: { area?: Area; service?: Service }) {
  const inquiry = [service?.title, area?.name].filter(Boolean).join(" for ");
  const whatsapp = inquiry
    ? `${WHATSAPP_HREF}?text=${encodeURIComponent(`Hi, I'd like to discuss ${inquiry} at your Vadodara studio.`)}`
    : WHATSAPP_HREF;

  return (
    <div className={styles.actions}>
      <a className="btn" href={whatsapp} target="_blank" rel="noreferrer">Request a quote</a>
      <a className="btn outline" href={area ? areaDirections(area) : MAPS_URL} target="_blank" rel="noreferrer">
        {area ? `Directions from ${area.name}` : "Directions to the studio"}
      </a>
    </div>
  );
}

export function AreaMedia({ path, service }: { path: string; service?: Service }) {
  const vehicleProjects = getVehicleProjects(service?.slug);
  if (!service && vehicleProjects.length) return <VehicleProjectCards />;

  const media = editorialPage(path)?.media;
  const { overview } = getStudioMedia(service?.slug);
  const images = media?.images ?? [{
    src: overview.photo,
    alt: overview.title,
    caption: overview.title,
  }];
  const projectClip = vehicleProjects[0]?.work.find((job) => job.service === service?.slug)?.videos[0];
  const serviceVideo = projectClip
    ? { src: projectClip.src, poster: projectClip.poster, description: projectClip.title }
    : service ? getServiceProjectPreview(service.slug) : undefined;
  const video = media?.video ?? serviceVideo;

  return (
    <>
      <section className={styles.media} aria-label={video ? "Photos and video" : "Photos"}>
        <h2>{video ? "Photos and Video" : "Photos"}</h2>
        <div className={styles.mediaGrid}>
          {images.map((image) => (
            <figure key={image.src}>
              <Image src={image.src} alt={image.alt} width={960} height={540} sizes="(max-width: 700px) 100vw, 640px" />
              {image.caption && <figcaption>{image.caption}</figcaption>}
            </figure>
          ))}
          {video && (
            <figure>
              <CoveredVideo
                src={video.src}
                poster={video.poster ?? images[0]?.src ?? overview.photo}
                label={video.description ?? "Service video"}
                captions={media?.video?.captions}
                portrait={!media?.video && Boolean(serviceVideo)}
              />
              {video.description && <figcaption>{video.description}</figcaption>}
            </figure>
          )}
        </div>
      </section>
      {vehicleProjects.length > 0 && <VehicleProjectCards service={service?.slug} />}
    </>
  );
}

export function AreaReading({ path, area, service }: { path: string; area?: Area; service?: Service }) {
  const sections = editorialPage(path)?.sections ?? (
    area && service ? serviceSections(area, service) : overviewSections(area)
  );

  return (
    <div className={styles.reading} data-area-guide>
      {sections.map(({ title, paragraphs }) => (
        <section key={title}>
          <h2>{title}</h2>
          {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </section>
      ))}
    </div>
  );
}

export function AreaFooter({ area, current }: { area: Area; current?: Service }) {
  return (
    <footer className={styles.areaFooter} aria-label={`Service links for ${area.name}`}>
      <h2>Services for {area.name}</h2>
      <ul>
        {area.overview && current && <li><Link href={areaPath(area)}>{area.name} overview</Link></li>}
        {services.filter((service) => service.slug !== current?.slug).map((service) => (
          <li key={service.slug}><Link href={areaPath(area, service)}>{service.title}</Link></li>
        ))}
      </ul>
    </footer>
  );
}
