import SeatCoverPortfolio from "@/components/SeatCoverPortfolio";
import VehicleProjectCards from "@/components/VehicleProjectCards";
import Link from "next/link";
import { BRAND_NAME, PHONE } from "@/lib/data";

export const metadata = {
  alternates: { canonical: "/gallery" },
  title: `Vehicle Projects & Gallery | ${BRAND_NAME}`,
  description: `See studio footage and results from coating, paint protection film, paint correction, and interior projects at ${BRAND_NAME} in Vadodara.`,
};

export default function GalleryPage() {
  return (
    <div className="gallery-page" style={{ paddingTop: 100 }}>
      <section style={{ padding: "60px 0 100px", background: "#050507" }}>
        <div className="wrap" style={{ textAlign: "center", marginBottom: 50 }}>
          <span className="section-tag">PORTFOLIO OF EXCELLENCE</span>
          <h1>
            Our Work <span className="text-gradient-red">Gallery</span>
          </h1>
          <p style={{ maxWidth: 700, margin: "0 auto", fontSize: "18px" }}>
            Experience the mirror gloss, wrapped edges, and showroom perfection delivered by {BRAND_NAME}. Every project is protected with pride and precision.
          </p>
          <a href="#seat-covers" className="btn outline" style={{ marginTop: 20 }}>View Seat Covers</a>
        </div>

        <div className="wrap"><VehicleProjectCards /></div>

        <SeatCoverPortfolio />

        <div style={{ textAlign: "center", marginTop: 60 }}>
          <Link href="/book-your-cars" className="btn">
            BOOK YOUR CAR&#39;S TRANSFORMATION <span className="arrow">→</span>
          </Link>
          <p style={{ marginTop: 16, fontSize: "14px" }}>
            Or call us directly at <a href={`tel:${PHONE}`} style={{ color: "var(--red)", fontWeight: "bold" }}>{PHONE}</a>
          </p>
        </div>
      </section>
    </div>
  );
}
