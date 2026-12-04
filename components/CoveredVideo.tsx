"use client";

import { useRef, useState } from "react";
import styles from "./CoveredVideo.module.css";

export function CoveredVideo({ src, poster, label, captions, portrait = true }: {
  src: string;
  poster: string;
  label: string;
  captions?: string;
  portrait?: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  return (
    <div className={portrait ? `${styles.player} ${styles.portrait}` : styles.player}>
      <video
        ref={videoRef}
        aria-label={label}
        controls
        playsInline
        preload="none"
        src={src}
        poster={poster}
        tabIndex={0}
        onPlaying={() => setStarted(true)}
        onEnded={() => setStarted(false)}
      >
        {captions && <track kind="captions" src={captions} srcLang="en" label="English" default />}
      </video>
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
