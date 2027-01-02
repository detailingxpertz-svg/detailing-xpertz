import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import HomeHeroMedia from "@/components/HomeHeroMedia";
import ServicesSlider from "@/components/ServicesSlider";
import HeroWhatsAppForm from "@/components/HeroWhatsAppForm";
import VehicleProjectCards from "@/components/VehicleProjectCards";

import { ADDRESS, BRAND_NAME, EMAIL, MAPS_URL, PHONE, PHONE_HREF, REVIEWS, SITE_URL, WHATSAPP_HREF } from "@/lib/data";

export const metadata = {
  title: "Car Detailing & Car Wash in Vadodara | Detailing Xpertz",
  description: "Book car wash, car detailing, ceramic coating, PPF and car accessories at Detailing Xpertz on Vasna–Bhayli Road near Gotri, Vadodara. Request a quote or directions.",
  alternates: { canonical: "/" },
};

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "AutomotiveBusiness",
  "@id": `${SITE_URL}/#studio`,
  name: BRAND_NAME,
  url: SITE_URL,
  image: `${SITE_URL}/images/logo-white.png`,
  email: EMAIL,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Gopal Nagar, Vasna–Bhayli Main Road, opposite HP Petrol Pump, near Nilamber Circle",
    addressLocality: "Vadodara",
    addressRegion: "Gujarat",
    addressCountry: "IN",
  },
  areaServed: [{ "@type": "City", name: "Vadodara" }, { "@type": "Place", name: "Gotri, Vadodara" }],
  hasMap: MAPS_URL,
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness).replace(/</g, "\\u003c") }} />
      {/* HERO SECTION WITH APPLE GLASS LEAD FORM */}
      <section className="hero">
        <HomeHeroMedia />
        <div className="hero-vignette" />

        <div className="hero-content">
          <div className="hero-split-grid">
            {/* Left side: Pure White Luxury Titles & Badges */}
            <div>
              <div className="hero-badge">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="#ff525a" style={{ display: "inline-block" }}>
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
                <span>CAR CARE IN VADODARA</span>
              </div>

              <h1>
                DETAIL, PROTECT &amp; <strong>UPGRADE YOUR CAR</strong>
              </h1>

              <p style={{ maxWidth: 620, fontSize: "clamp(16px, 1.4vw, 20px)", lineHeight: 1.55, color: "#e5e5eb" }}>
                Book coatings, paint protection film, Garware Suncontrol sun film, car upgrades, bodywork, mechanical service, or cleaning at our Vasna–Bhayli studio.
              </p>

              <div className="hero-actions" style={{ marginTop: 28 }}>
                <Link href="/book-your-cars" className="btn outline">
                  BOOK YOUR CAR’S <span className="arrow">→</span>
                </Link>
                <a href={PHONE_HREF} className="btn outline" style={{ border: "1px solid rgba(255,255,255,0.2)" }}>
                  CALL STUDIO
                </a>
              </div>
            </div>

            {/* Right side: Apple Glossy Lead Form */}
            <div>
              <HeroWhatsAppForm />
            </div>
          </div>
        </div>
      </section>

      {/* BRAND HIGHLIGHTS STRIP */}
      <section className="brands-strip">
        <div className="wrap brands-strip-inner">
          <div className="strip-item">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="var(--red)">
              <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/>
            </svg>
            <span>5–10 Yr PPF Warranty</span>
          </div>
          <div className="strip-item">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="var(--red)">
              <path d="M19 3H5L2 9l10 12L22 9l-3-6z"/>
            </svg>
            <span>3,000+ Cars Coated</span>
          </div>
          <div className="strip-item">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="var(--red)">
              <path d="M12 2l2.4 7.2h7.6l-6 4.8 2.4 7.2-6.4-4.8-6.4 4.8 2.4-7.2-6-4.8h7.6z"/>
            </svg>
            <span>4+ Years in Business</span>
          </div>
          <div className="strip-item">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="var(--red)">
              <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/>
            </svg>
            <span>1,000+ PPF Installations</span>
          </div>
        </div>
      </section>

      {/* SIGNATURE SERVICES */}
      <section className="services-section" id="services">
        <div className="section-head">
          <span className="section-tag">ELITE AUTOMOTIVE SERVICES</span>
          <h2>
            Explore Our <span className="text-gradient-red">Car Services</span>
          </h2>
          <p>
            From paint protection and rubbing &amp; polishing to audio upgrades, denting &amp; painting, general service, and interior deep cleaning.
          </p>
        </div>

        <Suspense fallback={<div style={{ minHeight: 600 }} />}>
          <ServicesSlider />
        </Suspense>

        <div className="wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 40, flexWrap: "wrap", gap: 20 }}>
          <Link href="/gallery" className="btn-arrow">
            Explore All Completed Projects
          </Link>
          <Link href="/book-your-cars" className="btn outline-red">
            REQUEST CUSTOM QUOTATION
          </Link>
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: 36, paddingBottom: 36 }}>
        <h2 style={{ fontSize: "clamp(24px, 3vw, 38px)" }}>Looking for car detailing near Gotri?</h2>
        <p>Visit our Vasna–Bhayli Road workshop near Nilamber Circle for car washing, interior cleaning, paint protection and accessories. Explore the local service guide for directions and quotes.</p>
        <Link href="/gotri" className="btn outline-red">CAR CARE NEAR GOTRI</Link>
      </section>

      {/* RECENT WORK GALLERY */}
      <section className="recent" style={{ background: "#050507", padding: "110px 0 80px" }}>
        <div className="wrap" style={{ textAlign: "center", marginBottom: 50 }}>
          <span className="section-tag">CRAFTED FOR PERFECTION</span>
          <h2>
            Recent <span className="text-gradient-red">Masterpieces</span>
          </h2>
          <p style={{ maxWidth: 650, margin: "0 auto" }}>
            See Detailing Xpertz in action — protecting luxury brands from Porsche, BMW, Mercedes-Benz, Land Rover to Audi in our state-of-the-art studio.
          </p>
        </div>

        <div className="wrap"><VehicleProjectCards /></div>

        <div style={{ textAlign: "center", marginTop: 50, display: "flex", justifyContent: "center", gap: 16, flexWrap: "wrap" }}>
          <Link href="/gallery" className="btn outline">
            VIEW FULL GALLERY
          </Link>
          <Link href="/book-your-cars" className="btn">
            BOOK AN APPOINTMENT
          </Link>
        </div>
      </section>

      {/* GOOGLE REVIEWS SECTION */}
      <section className="reviews-section">
        <div className="wrap">
          <div className="section-head">
            <span className="section-tag">GOOGLE VERIFIED REVIEWS</span>
            <h2>
              What Car Enthusiasts <span className="text-gradient-red">Say About Us</span>
            </h2>
            <p>Read customer feedback and current ratings on our Google Business Profile.</p>
          </div>

          <div className="reviews-grid">
            {REVIEWS.map((r, i) => (
              <div key={i} className="review-card">
                <div className="review-stars">{"★".repeat(r.rating)}</div>
                <p className="review-text">&ldquo;{r.text}&rdquo;</p>
                <div className="review-author">
                  <div>
                    <div className="review-name">{r.author}</div>
                    <div className="review-car">{r.car}</div>
                  </div>
                  <span style={{ fontSize: "12px", color: "#666" }}>{r.date}</span>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: 40 }}>
            <a
              href="https://share.google/qh8c1AK35M5AdDyJ2"
              target="_blank"
              rel="noreferrer"
              className="btn outline"
              style={{ fontSize: "11px" }}
            >
              READ ALL GOOGLE REVIEWS ↗
            </a>
          </div>
        </div>
      </section>

      {/* STATE OF THE ART FACILITY */}
      <section className="facility-section">
        <div className="facility-inner">
          <span className="section-tag">ADVANCED AUTOMOTIVE WORKSHOP</span>
          <h2>
            STATE OF THE ART <span className="text-gradient-red">DETAILING STUDIO</span>
          </h2>
          <p style={{ fontSize: "20px", color: "#e2e2ec", maxWidth: 750, margin: "0 auto 30px" }}>
            Climate-controlled dust-free installation bays, surgical hex-lighting arrays, computerized film-plotters, and European steam equipment in Vadodara.
          </p>
          <p style={{ color: "var(--red)", fontWeight: 600, fontSize: "18px" }}>
            📍 {ADDRESS}
          </p>
          <div style={{ marginTop: 30 }}>
            <a href={MAPS_URL} target="_blank" rel="noreferrer" className="btn">
              GET DIRECTIONS ON GOOGLE MAPS 📍
            </a>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE DETAILING XPERTZ */}
      <section className="why-section">
        <div className="wrap">
          <div className="section-head">
            <span className="section-tag">THE DETAILING XPERTZ ADVANTAGE</span>
            <h2>
              Why Luxury Owners Choose <span className="text-gradient-red">{BRAND_NAME}</span>?
            </h2>
            <p>
              We treat every vehicle like a piece of art. Here is what sets our craftsmanship apart from conventional car washes.
            </p>
          </div>

          <div className="features-grid">
            <div className="feature-box">
              <div className="feature-icon-wrap">
                <Image src="/images/industry-certified-professionals.png" alt="Certified Master Technicians" width={38} height={38} />
              </div>
              <h3>Certified Master Installers</h3>
              <p>
                Our crew has undergone rigorous factory certification for edge-wrapping, bulk-fit TPU PPF application, and paint leveling.
              </p>
            </div>

            <div className="feature-box">
              <div className="feature-icon-wrap">
                <Image src="/images/exceptional-quality.png" alt="Pure Optical Materials" width={38} height={38} />
              </div>
              <h3>100% Genuine Top-Tier Films</h3>
              <p>
                We exclusively utilize optical-grade TPU PPF and certified 10H ceramic formulations with verified manufacturer warranties.
              </p>
            </div>

            <div className="feature-box">
              <div className="feature-icon-wrap">
                <Image src="/images/swift-service.png" alt="Surgical Dust-Free Studio" width={38} height={38} />
              </div>
              <h3>Dust-Free Climate Controlled Bay</h3>
              <p>
                Controlled air filtration, temperature regulation, and high CRI inspection lighting to guarantee zero trapped contaminants.
              </p>
            </div>
          </div>

          <div style={{ textAlign: "center", marginTop: 50 }}>
            <Link href="/book-your-cars" className="btn outline-red">
              BOOK YOUR CAR&#39;S INSPECTION
            </Link>
          </div>
        </div>
      </section>

      {/* 3-STEP SIGNATURE PROCESS */}
      <section className="process-section">
        <div className="wrap">
          <div className="section-head">
            <span className="section-tag">HOW WE WORK</span>
            <h2 style={{ color: "#ffffff", fontWeight: 800 }}>
              Our 3-Step Precision Workflow
            </h2>
            <p style={{ color: "#dcdce8", fontSize: "17px" }}>From checking your vehicle to walking you through the completed work.</p>
          </div>

          <div className="process-grid">
            <div className="process-step">
              <div className="process-num">01</div>
              <h3>Vehicle Inspection</h3>
              <p>
                Tell us which service you need. We check your vehicle and discuss the scope, estimate, and turnaround with you.
              </p>
            </div>
            <div className="process-step">
              <div className="process-num">02</div>
              <h3>Service &amp; Installation</h3>
              <p>
                We carry out the agreed work, from cleaning or polishing to fitting upgrades, repairing damage, or servicing the vehicle.
              </p>
            </div>
            <div className="process-step">
              <div className="process-num">03</div>
              <h3>Final Check &amp; Handover</h3>
              <p>
                We check the completed work and explain any care instructions or follow-up before you collect your car.
              </p>
            </div>
          </div>

          <div style={{ textAlign: "center" }}>
            <Link href="/book-your-cars" className="btn">
              GET A CUSTOM PACKAGE ESTIMATE
            </Link>
          </div>
        </div>
      </section>

      {/* CONTACT & QUOTE FORM */}
      <section className="contact-section" id="contact">
        <div className="contact-grid">
          <div className="contact-info">
            <span className="section-tag">GET IN TOUCH</span>
            <h2 style={{ marginBottom: 20 }}>
              Book Your Car&#39;s <span className="text-gradient-red">Transformation</span>
            </h2>
            <p>
              Choose a service and share your vehicle details for a quote from our Vadodara studio.
            </p>
            <ul style={{ marginTop: 30 }}>
              <li>
                <Image src="/images/icon-phone.png" alt="" width={24} height={24} />
                <div>
                  <a href={PHONE_HREF} style={{ fontWeight: 700, fontSize: "19px", color: "#fff" }}>
                    {PHONE}
                  </a>
                  <div style={{ fontSize: "13px", color: "#a0a0ab" }}>Direct Line &amp; Consultations</div>
                </div>
              </li>
              <li>
                <Image src="/images/icon-email.png" alt="" width={24} height={24} />
                <div>
                  <a href={`mailto:${EMAIL}`} style={{ color: "#fff" }}>{EMAIL}</a>
                  <div style={{ fontSize: "13px", color: "#a0a0ab" }}>Send your custom inquiries</div>
                </div>
              </li>
              <li>
                <Image src="/images/icon-address.png" alt="" width={24} height={24} />
                <div>
                  <a href={MAPS_URL} target="_blank" rel="noreferrer" style={{ color: "#fff" }}>
                    {ADDRESS}
                  </a>
                  <div style={{ fontSize: "13px", color: "var(--red)" }}>Opp. HP Petrol Pump, Vasna Road</div>
                </div>
              </li>
            </ul>
          </div>
          <div style={{ width: "100%", maxWidth: "460px", marginLeft: "auto" }}><HeroWhatsAppForm /></div>
        </div>
      </section>
    </>
  );
}
