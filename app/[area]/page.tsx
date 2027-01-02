import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { gotriDetails, gotriHub, gotriPriority } from "@/lib/area-editorial/gotri";
import { services } from "@/lib/data";
import { notFound } from "next/navigation";
import { areaPagePaths, areaPath, getArea, getAreaService } from "@/lib/areas";
import AreaServicePage, { areaServiceMetadata } from "@/app/areas/AreaServicePage";
import { overviewKeywords } from "@/lib/area-content";
import { AreaActions, AreaFooter, AreaMedia, AreaReading } from "@/app/areas/AreaPage";
import { getStudioMedia } from "@/lib/studio-media";
import styles from "@/app/areas/areas.module.css";

type Props = { params: Promise<{ area: string }> };

export function generateStaticParams() {
  return areaPagePaths().map((path) => ({ area: path.slice(1).replace(/\/$/, "") }));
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
  if (area.slug === "gotri") return { title: gotriHub.title, description: gotriHub.description, alternates: { canonical: path } };
  return {
    title: `Car Detailing & Service for ${area.name} | Detailing Xpertz`,
    description: `Explore car detailing, paint protection, upgrades and maintenance for ${area.name} drivers. Book at the Vasna–Bhayli studio in Vadodara.`,
    keywords: overviewKeywords(area.name),
    alternates: { canonical: path },
  };
}

export default async function AreaOverviewPage({ params }: Props) {
  const { area, service } = await getPage(params);
  if (service) return <AreaServicePage area={area} service={service} />;
  const path = areaPath(area);
  const { hero } = getStudioMedia();
  const gotri = area.slug === "gotri";

  return (
    <div className={styles.page}>
      <div className="wrap">
        <header className={styles.projectHero}>
          <Image className={styles.projectBackdrop} src={hero.photo} alt="" fill sizes="100vw" />
          <div className={styles.hero}>
            <h1>{gotri ? gotriHub.heading : `Car detailing and service for ${area.name}`}</h1>
            <p>{gotri ? gotriHub.intro : `Explore the ${services.length} services available to ${area.name} drivers at our Vasna–Bhayli studio in Vadodara.`}</p>
            <AreaActions area={area} />
          </div>
        </header>
        {gotri && (
          <section style={{ marginTop: 40 }} aria-label="Popular services for Gotri car owners">
            <h2>Choose your car care service</h2>
            <div className={styles.directory}>
              {gotriPriority.map((slug) => {
                const item = services.find((service) => service.slug === slug)!;
                const detail = gotriDetails[slug];
                return <article className={styles.card} key={slug}><h2><Link href={areaPath(area, item)}>{detail.label}</Link></h2><p>{detail.summary}</p></article>;
              })}
            </div>
          </section>
        )}
        <AreaMedia path={path} />
        <AreaReading path={path} area={area} />
        <AreaFooter area={area} />
      </div>
    </div>
  );
}
