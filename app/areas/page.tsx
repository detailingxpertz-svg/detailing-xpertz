import type { Metadata } from "next";
import Link from "next/link";
import { areas, areaPath } from "@/lib/areas";
import { overviewKeywords } from "@/lib/area-content";
import { services } from "@/lib/data";
import { AreaActions, AreaMedia, AreaReading } from "./AreaPage";
import styles from "./areas.module.css";

export const metadata: Metadata = {
  title: "Areas We Serve | Detailing Xpertz Vadodara",
  description: "Find automotive detailing, paint protection, upgrades and maintenance for Vadodara neighbourhoods and nearby towns. Book at our Vasna–Bhayli studio.",
  keywords: overviewKeywords("Vadodara"),
  alternates: { canonical: "https://detailingxpertz.com/areas" },
};

export default function AreasPage() {
  return (
    <div className={styles.page}>
      <div className="wrap">
        <header className={styles.hero}>
          <h1>Areas we serve</h1>
          <p>Book detailing, protection, repairs and upgrades at our Vasna–Bhayli studio in Vadodara. Choose your area to find services and plan the trip.</p>
          <AreaActions />
        </header>
        {[false, true].map((towns) => (
          <section key={String(towns)}>
            <h2>{towns ? "Nearby towns" : "Vadodara neighbourhoods"}</h2>
            <div className={styles.directory}>
              {areas.filter((area) => area.town === towns).map((area) => (
                area.overview ? (
                  <div className={styles.card} key={area.slug}>
                    <h2><Link href={areaPath(area)}>{area.name}</Link></h2>
                  </div>
                ) : (
                  <details className={styles.card} key={area.slug}>
                    <summary>{area.name}</summary>
                    <ul>
                      {services.map((service) => (
                        <li key={service.slug}><Link href={areaPath(area, service)}>{service.title}</Link></li>
                      ))}
                    </ul>
                  </details>
                )
              ))}
            </div>
          </section>
        ))}
        <AreaMedia path="/areas" />
        <AreaReading path="/areas" />
      </div>
    </div>
  );
}
