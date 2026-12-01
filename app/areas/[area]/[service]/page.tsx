import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { areas, areaPath, getArea, getAreaService } from "@/lib/areas";
import { editorialPage, localKeywords } from "@/lib/area-content";
import { services } from "@/lib/data";
import { AreaActions, AreaFooter, AreaMedia, AreaReading } from "../../AreaPage";
import styles from "../../areas.module.css";

type Props = { params: Promise<{ area: string; service: string }> };

export function generateStaticParams() {
  return areas.flatMap((area) => services.map((service) => ({
    area: area.slug,
    service: service.slug,
  })));
}

async function getPage(params: Props["params"]) {
  const { area: areaSlug, service: serviceSlug } = await params;
  const area = getArea(areaSlug);
  const service = getAreaService(serviceSlug);
  if (!area || !service) notFound();
  return { area, service, path: areaPath(area, service) };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { area, service, path } = await getPage(params);

  return {
    title: `${service.title} for ${area.name} | Detailing Xpertz`,
    description: `Explore ${service.title.toLowerCase()} for ${area.name} drivers, including quote factors and booking at our Vadodara studio.`,
    keywords: localKeywords(area, service),
    alternates: { canonical: `https://detailingxpertz.com${path}` },
    robots: { index: editorialPage(path)?.index === true, follow: true },
  };
}

export default async function AreaServicePage({ params }: Props) {
  const { area, service, path } = await getPage(params);

  return (
    <div className={styles.page}>
      <div className="wrap">
        <header className={styles.hero}>
          <h1>{service.title} for {area.name}</h1>
          <p>{service.tagline}. Appointments take place at our Vasna–Bhayli studio in Vadodara.</p>
          <AreaActions area={area} service={service} />
        </header>
        <AreaMedia path={path} service={service} />
        <AreaReading path={path} area={area} service={service} />
        <AreaFooter area={area} current={service} />
      </div>
    </div>
  );
}
