import Image from "next/image";
import { ProjectVideo } from "./ServiceProjectVideos";
import projects from "@/lib/seat-cover-photos.json";

export default function SeatCoverPortfolio() {
  return (
    <section id="seat-covers" className="wrap" aria-labelledby="seat-cover-projects" style={{ paddingBlock: 48, scrollMarginTop: 110 }}>
      <h2 id="seat-cover-projects">Seat Covers</h2>
      <h3>Škoda Kushaq seat covers</h3>
      <ProjectVideo
        src="/PORTFOLIO/SEAT%20COVERS/Kushaq%20seat%20covers/kushaq-seat-covers.mp4"
        label="Škoda Kushaq seat cover walkthrough"
      />
      {projects.map(({ title, photos }) => (
        <details key={title} style={{ marginTop: 20 }}>
          <summary style={{ cursor: "pointer" }}>{title} ({photos.length} photos)</summary>
          <div className="gallery-grid" style={{ marginTop: 16 }}>
            {photos.map((photo, index) => (
              <a key={photo} href={photo} target="_blank" rel="noreferrer">
                <Image
                  src={photo}
                  alt={`${title}, photo ${index + 1}`}
                  width={480}
                  height={360}
                  sizes="(max-width: 990px) 50vw, 25vw"
                />
              </a>
            ))}
          </div>
        </details>
      ))}
    </section>
  );
}
