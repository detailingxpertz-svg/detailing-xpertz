"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

/** Render the still immediately. Only desktop/larger screens with normal motion
 * preferences load the existing video after hydration. */
export default function HomeHeroMedia() {
  const [playVideo, setPlayVideo] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    const update = () => {
      const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
      setPlayVideo(query.matches && !connection?.saveData);
    };
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return (
    <>
      <Image src="/video/homepage-hero.poster.jpg" alt="" fill sizes="100vw" preload style={{ objectFit: "cover", zIndex: 0 }} />
      {playVideo && (
        <video autoPlay muted loop playsInline preload="none" src="/video/homepage-hero.mp4" poster="/video/homepage-hero.poster.jpg" aria-hidden="true" />
      )}
    </>
  );
}
