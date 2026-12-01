import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { areas, areaPath, getArea } from "@/lib/areas";
import { editorialPage, overviewKeywords } from "@/lib/area-content";
import { AreaActions, AreaFooter, AreaMedia, AreaReading } from "../AreaPage";
import styles from "../areas.module.css";

type Props = { params: Promise<{ area: string }> };

export function generateStaticParams() {
  return areas.filter((area) => area.overview).map(({ slug }) => ({ area: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const area = getArea((await params).area);
  if (!area?.overview) notFound();
  const path = areaPath(area);
  return {
    title: `Car Detailing & Service for ${area.name} | Detailing Xpertz`,
    description: `Explore car detailing, paint protection, upgrades and maintenance for ${area.name} drivers. Book at the Vasna–Bhayli studio in Vadodara.`,
    keywords: overviewKeywords(area.name),
    alternates: { canonical: `https://detailingxpertz.com${path}` },
    robots: { index: editorialPage(path)?.index === true, follow: true },
  };
}

export default async function AreaOverviewPage({ params }: Props) {
  const area = getArea((await params).area);
  if (!area?.overview) notFound();
  const path = areaPath(area);

  return (
    <div className={styles.page}>
      <div className="wrap">
        <header className={styles.hero}>
          <h1>Car detailing and service for {area.name}</h1>
          <p>Explore the 16 services available to {area.name} drivers at our Vasna–Bhayli studio in Vadodara.</p>
          <AreaActions area={area} />
        </header>
        <AreaMedia path={path} />
        <AreaReading path={path} area={area} />
        <AreaFooter area={area} />
      </div>
    </div>
  );
}
