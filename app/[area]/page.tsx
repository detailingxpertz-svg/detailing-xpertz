import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { areas, areaPath, getArea, getAreaService } from "@/lib/areas";
import { services } from "@/lib/data";
import AreaServicePage, { areaServiceMetadata } from "@/app/areas/AreaServicePage";
import { editorialPage, overviewKeywords } from "@/lib/area-content";
import { AreaActions, AreaFooter, AreaMedia, AreaReading } from "@/app/areas/AreaPage";
import { getStudioMedia } from "@/lib/studio-media";
import styles from "@/app/areas/areas.module.css";

type Props = { params: Promise<{ area: string }> };

export function generateStaticParams() {
  return areas.flatMap((area) => [
    ...(area.overview ? [{ area: area.slug }] : []),
    ...services.map((service) => ({ area: areaPath(area, service).slice(1, -1) })),
  ]);
}

async function getPage(params: Props["params"]) {
  const { area: slug } = await params;
  const [serviceSlug, areaSlug] = slug.split("-in-");
  const area = getArea(areaSlug ?? slug);
  const service = areaSlug ? getAreaService(serviceSlug) : undefined;
  if (!area || (areaSlug ? !service || areaPath(area, service) !== `/${slug}/` : !area.overview)) notFound();
  return { area, service };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { area, service } = await getPage(params);
  if (service) return areaServiceMetadata(area, service);
  const path = areaPath(area);
  return {
    title: `Car Detailing & Service for ${area.name} | Detailing Xpertz`,
    description: `Explore car detailing, paint protection, upgrades and maintenance for ${area.name} drivers. Book at the Vasna–Bhayli studio in Vadodara.`,
    keywords: overviewKeywords(area.name),
    alternates: { canonical: path },
    robots: { index: editorialPage(path)?.index === true, follow: true },
  };
}

export default async function AreaOverviewPage({ params }: Props) {
  const { area, service } = await getPage(params);
  if (service) return <AreaServicePage area={area} service={service} />;
  const path = areaPath(area);
  const { hero } = getStudioMedia();

  return (
    <div className={styles.page}>
      <div className="wrap">
        <header className={styles.projectHero}>
          <Image className={styles.projectBackdrop} src={hero.photo} alt="" fill sizes="100vw" />
          <div className={styles.hero}>
            <h1>Car detailing and service for {area.name}</h1>
            <p>Explore the 16 services available to {area.name} drivers at our Vasna–Bhayli studio in Vadodara.</p>
            <AreaActions area={area} />
          </div>
        </header>
        <AreaMedia path={path} />
        <AreaReading path={path} area={area} />
        <AreaFooter area={area} />
      </div>
    </div>
  );
}
