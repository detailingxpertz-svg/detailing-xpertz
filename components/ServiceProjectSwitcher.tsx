"use client";

import { useRef, useState, type ReactNode } from "react";
import styles from "./ServiceProjectVideos.module.css";

export default function ServiceProjectSwitcher({ videos, images }: { videos: ReactNode; images: ReactNode }) {
  const [view, setView] = useState<"videos" | "images">("videos");
  const videoPanel = useRef<HTMLElement>(null);

  return (
    <div className={`wrap ${styles.portfolio}`}>
      <div className={styles.switcher}>
        <h2>Projects</h2>
        <div className={styles.switchButtons} role="group" aria-label="Project media">
          <button type="button" aria-pressed={view === "videos"} aria-controls="project-videos-panel" onClick={() => setView("videos")}>Videos</button>
          <button type="button" aria-pressed={view === "images"} aria-controls="project-images-panel" onClick={() => {
            videoPanel.current?.querySelectorAll("video").forEach((video) => video.pause());
            setView("images");
          }}>Images</button>
        </div>
      </div>
      <section ref={videoPanel} id="project-videos-panel" hidden={view !== "videos"} aria-labelledby="project-videos-heading">
        <h3 id="project-videos-heading">Project Videos</h3>
        {videos}
      </section>
      <section id="project-images-panel" hidden={view !== "images"} aria-labelledby="project-images-heading">
        <h3 id="project-images-heading">Project Images</h3>
        {images}
      </section>
    </div>
  );
}
