"use client";

import { useRef, useState } from "react";
import styles from "./CoveredVideo.module.css";

let activeProjectVideo: HTMLVideoElement | null = null;

export function CoveredVideo({ src, poster, label, captions, coverTitle, credit, portrait = true }: {
  src: string;
  poster: string;
  label: string;
  captions?: string;
  coverTitle?: string;
  credit?: string;
  portrait?: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  return (
    <div className={`${styles.player}${portrait ? ` ${styles.portrait}` : ""}${coverTitle && !started ? ` ${styles.coverPreview}` : ""}`}>
      <video
        ref={videoRef}
        aria-label={label}
        controls={started || !coverTitle}
        playsInline
        preload="none"
        src={src}
        poster={poster}
        tabIndex={0}
        onPlay={(event) => {
          const current = event.currentTarget;
          if (activeProjectVideo !== current) {
            activeProjectVideo?.pause();
            activeProjectVideo = current;
          }
        }}
        onPause={(event) => {
          if (activeProjectVideo === event.currentTarget) activeProjectVideo = null;
        }}
        onPlaying={() => setStarted(true)}
        onEnded={() => setStarted(false)}
      >
        {captions && <track kind="captions" src={captions} srcLang="en" label="English" default />}
      </video>
      {!started && coverTitle && <span className={styles.coverTitle} aria-hidden="true">{coverTitle}</span>}
      {!started && credit && <span className="project-credit project-credit-overlay">{credit}</span>}
      {!started && (
        <button className={styles.play} type="button" aria-label={`Play ${label}`} onClick={async () => {
          const video = videoRef.current;
          if (!video) return;
          try {
            await video.play();
            video.focus();
          } catch {
            // Keep the cover button and native controls available if playback could not start.
          }
        }}>
          <span aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
