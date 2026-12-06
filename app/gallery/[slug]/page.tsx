import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CoveredVideo } from "@/components/CoveredVideo";
import ServiceProjectPhotos from "@/components/ServiceProjectPhotos";
import styles from "@/components/VehicleProjects.module.css";
import { BRAND_NAME, services } from "@/lib/data";
import { getVehicleProjects } from "@/lib/vehicle-projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getVehicleProjects().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = getVehicleProjects().find((item) => item.slug === slug);
  if (!project) return {};

  return {
    title: `${project.title} | ${BRAND_NAME} Project`,
    alternates: { canonical: `/gallery/${slug}` },
  };
}

export default async function VehicleProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getVehicleProjects().find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <article className={`wrap ${styles.detail}`}>
      <Link href="/gallery" className={styles.back}>← Portfolio</Link>
      <h1>{project.title}</h1>
      <Image className={styles.hero} src={project.hero.photo} alt={project.hero.title}
        width={1600} height={800} sizes="100vw" preload />
      {project.work.map((job) => {
        const service = services.find(({ slug }) => slug === job.service);
        const stages = [
          { name: "Before", photos: job.before },
          { name: "During the Work", photos: job.preparation },
          { name: "Finished Result", photos: job.finished },
        ];

        return (
          <section key={job.service} className={styles.job}>
            {service && <h2><Link href={`/services/${service.slug}`}>{service.title}</Link></h2>}
            {job.videos.length > 0 && (
              <div className={styles.stage}>
                <h3>Project Video</h3>
                <div className={styles.players}>
                  {job.videos.map((video) => (
                    <CoveredVideo key={video.src} src={video.src} poster={video.poster}
                      label={video.title} coverTitle={video.title} />
                  ))}
                </div>
              </div>
            )}
            {stages.map(({ name, photos }) => photos?.length ? (
              <section key={name} className={styles.stage}>
                <h3>{name}</h3>
                <ServiceProjectPhotos photos={photos} showCaptions />
              </section>
            ) : null)}
          </section>
        );
      })}
      <Link href="/book-your-cars" className="btn">Book a Service Slot</Link>
    </article>
  );
}
