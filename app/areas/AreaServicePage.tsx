import Image from "next/image";
import Link from "next/link";
import { gotriDetails, gotriPriority } from "@/lib/area-editorial/gotri";
import HeroWhatsAppForm from "@/components/HeroWhatsAppForm";
import { areaPath, type Area, type Service } from "@/lib/areas";
import { localKeywords } from "@/lib/area-content";
import { getStudioMedia } from "@/lib/studio-media";
import { AreaActions, AreaFooter, AreaMedia, AreaReading } from "@/app/areas/AreaPage";
import styles from "@/app/areas/areas.module.css";

export function areaServiceMetadata(area: Area, service: Service) {
  const path = areaPath(area, service);
  const gotri = area.slug === "gotri" && gotriPriority.includes(service.slug) ? gotriDetails[service.slug] : undefined;
  if (gotri) return { title: `${gotri.label} near Gotri, Vadodara | Detailing Xpertz`, description: gotri.summary, alternates: { canonical: path } };
  return {
    title: `${service.title} for ${area.name} | Detailing Xpertz`,
    description: `Explore ${service.title.toLowerCase()} for ${area.name} drivers, including quote factors and booking at our Vadodara studio.`,
    keywords: localKeywords(area, service),
    alternates: { canonical: path },
  };
}

export default function AreaServicePage({ area, service }: { area: Area; service: Service }) {
  const path = areaPath(area, service);
  const { hero } = getStudioMedia(service.slug);
  const gotri = area.slug === "gotri" && gotriPriority.includes(service.slug) ? gotriDetails[service.slug] : undefined;

  return (
    <div className={styles.page}>
      <div className="wrap">
        <header className={`hero-split-grid area-service-hero ${styles.projectHero}`}>
          <Image className={styles.projectBackdrop} src={hero.photo} alt="" fill sizes="100vw" />
          <div className={styles.hero}>
            <h1>{gotri ? `${gotri.label} near Gotri, Vadodara` : `${service.title} for ${area.name}`}</h1>
            <p>{gotri ? gotri.summary : `${service.tagline}. Appointments take place at our Vasna–Bhayli studio in Vadodara.`}</p>
            <AreaActions area={area} service={service} />
          </div>
          <HeroWhatsAppForm key={service.slug} initialService={service.title} />
        </header>
        {gotri && <section className={styles.reading}><p style={{ marginTop: 24 }}>Visiting from Gotri? Our workshop is opposite HP Petrol Pump near Nilamber Circle. <Link href="/gotri">View all Gotri car care options</Link> or <Link href={`/services/${service.slug}`}>explore the main service guide</Link>.</p></section>}
        <AreaMedia path={path} service={service} />
        <AreaReading path={path} area={area} service={service} />
        <AreaFooter area={area} current={service} />
      </div>
    </div>
  );
}
