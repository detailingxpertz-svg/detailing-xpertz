import Image from "next/image";
import Link from "next/link";
import { services } from "@/lib/data";
import { getVehicleProjects } from "@/lib/vehicle-projects";
import styles from "./VehicleProjects.module.css";

export default function VehicleProjectCards({ service }: { service?: string }) {
  const projects = getVehicleProjects(service);
  if (!projects.length) return null;

  return (
    <section className={styles.projects} aria-label="Vehicle projects">
      <h2>Vehicle Projects</h2>
      <div className={styles.cards}>
        {projects.map((project) => (
          <Link key={project.slug} href={`/gallery/${project.slug}`} className={styles.card}>
            <Image
              src={project.hero.photo}
              alt={project.hero.title}
              width={960}
              height={540}
              sizes="(max-width: 650px) 100vw, (max-width: 1050px) 50vw, 33vw"
            />
            <div className={styles.cardCopy}>
              <h3>{project.title}</h3>
              <p>{project.work.map(({ service }) => services.find(({ slug }) => slug === service)?.title).join(" · ")}</p>
              <span>See results <span aria-hidden="true">→</span></span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
