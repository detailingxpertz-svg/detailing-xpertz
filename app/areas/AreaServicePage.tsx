import Image from "next/image";
import HeroWhatsAppForm from "@/components/HeroWhatsAppForm";
import { areaPath, type Area, type Service } from "@/lib/areas";
import { editorialPage, localKeywords } from "@/lib/area-content";
import { getStudioMedia } from "@/lib/studio-media";
import { AreaActions, AreaFooter, AreaMedia, AreaReading } from "@/app/areas/AreaPage";
import styles from "@/app/areas/areas.module.css";

export function areaServiceMetadata(area: Area, service: Service) {
  const path = areaPath(area, service);
  return {
    title: `${service.title} for ${area.name} | Detailing Xpertz`,
    description: `Explore ${service.title.toLowerCase()} for ${area.name} drivers, including quote factors and booking at our Vadodara studio.`,
    keywords: localKeywords(area, service),
    alternates: { canonical: path },
    robots: { index: editorialPage(path)?.index === true, follow: true },
  };
}

export default function AreaServicePage({ area, service }: { area: Area; service: Service }) {
  const path = areaPath(area, service);
  const { hero } = getStudioMedia(service.slug);

  return (
    <div className={styles.page}>
      <div className="wrap">
        <header className={`hero-split-grid area-service-hero ${styles.projectHero}`}>
          <Image className={styles.projectBackdrop} src={hero.photo} alt="" fill sizes="100vw" />
          <div className={styles.hero}>
            <h1>{service.title} for {area.name}</h1>
            <p>{service.tagline}. Appointments take place at our Vasna–Bhayli studio in Vadodara.</p>
            <AreaActions area={area} service={service} />
          </div>
          <HeroWhatsAppForm key={service.slug} initialService={service.title} />
        </header>
        <AreaMedia path={path} service={service} />
        <AreaReading path={path} area={area} service={service} />
        <AreaFooter area={area} current={service} />
      </div>
    </div>
  );
}
