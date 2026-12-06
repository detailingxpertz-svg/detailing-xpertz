import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { guideFor } from "@/lib/area-service-guides";
import { servicePageSections } from "@/lib/service-page-content";
import styles from "./service-page.module.css";
import HeroWhatsAppForm from "@/components/HeroWhatsAppForm";
import ServiceProjectVideos from "@/components/ServiceProjectVideos";
import VehicleProjectCards from "@/components/VehicleProjectCards";
import { BRAND_NAME, PHONE, PHONE_HREF, services, WHATSAPP_HREF } from "@/lib/data";
import { getVehicleProjects } from "@/lib/vehicle-projects";
import { getStudioMedia } from "@/lib/studio-media";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: `${service.title} in Vadodara | ${BRAND_NAME}`,
    description: `${service.desc} Book at ${BRAND_NAME} in Vasna–Bhayli, Vadodara.`,
    keywords: guideFor(service).terms.map((term) => `${term} in Vadodara`),
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const studioProject = getVehicleProjects(service.slug)[0];
  const { hero, overview } = getStudioMedia(service.slug);

  return (
    <div className="service-page" style={{ paddingTop: 90 }}>
      {/* Hero Section */}
      <section className="service-hero" style={{ position: "relative", minHeight: "80vh", display: "flex", alignItems: "flex-end", overflow: "hidden", background: "#050507" }}>
        <Image src={hero.photo} alt={hero.title} fill preload sizes="100vw" style={{ objectFit: "cover" }} />

        <div className="hero-vignette" />

        <div className="hero-content">
          <div className="hero-split-grid">
            <div>
              <div className="hero-badge">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="#ff525a"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg> <span>{BRAND_NAME} SIGNATURE EXCELLENCE</span>
              </div>
              <h1>
                {service.title.split(" ")[0]}{" "}
                <strong className="text-gradient-red">
                  {service.title.split(" ").slice(1).join(" ")}
                </strong>
              </h1>
              <p style={{ maxWidth: 720, fontSize: "20px", color: "#e5e5eb" }}>
                {service.tagline}
              </p>
              <div className="hero-actions">
                <Link href="/book-your-cars" className="btn">
                  BOOK SERVICE SLOT <span className="arrow">→</span>
                </Link>
                <a href={WHATSAPP_HREF} target="_blank" rel="noreferrer" className="btn outline">
                  WHATSAPP INQUIRY
                </a>
              </div>
            </div>
            <HeroWhatsAppForm key={service.slug} initialService={service.title} />
          </div>
        </div>
      </section>

      {/* Overview & Detail Section */}
      <section style={{ padding: "100px 0", background: "#08080a" }}>
        <div className="wrap">
          <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: "60px", alignItems: "center" }}>
            <div>
              <span className="section-tag">SERVICE OVERVIEW</span>
              <h2 style={{ marginBottom: 20 }}>
                About <span className="text-gradient-red">{service.title}</span>
              </h2>
              <p style={{ fontSize: "18px", lineHeight: "1.7", color: "#d2d2dd", marginBottom: "24px" }}>
                {service.desc}
              </p>
              <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", marginTop: "20px" }}>
                <Link href="/book-your-cars" className="btn">
                  BOOK AN APPOINTMENT
                </Link>
                <a href={PHONE_HREF} className="btn outline">
                  CALL {PHONE}
                </a>
              </div>
            </div>

            <div style={{ position: "relative", height: "520px", borderRadius: "16px", overflow: "hidden", border: "1px solid var(--surface-border)", boxShadow: "0 20px 40px rgba(0,0,0,0.8)" }}>
              <Image
                src={overview.photo}
                alt={overview.title}
                fill
                sizes="(max-width: 800px) 100vw, 40vw"
                style={{ objectFit: "cover" }}
              />
            </div>
          </div>
        </div>
      </section>

      {studioProject && <div className="wrap"><VehicleProjectCards service={service.slug} /></div>}
      <ServiceProjectVideos service={service.slug} />

      <div className="wrap">
        <div className={styles.guide} data-service-guide>
          {servicePageSections(service).map(({ title, paragraphs }) => (
            <section key={title} className={styles.guideSection}>
              <h2>{title}</h2>
              <div className={styles.guideCopy}>
                {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
