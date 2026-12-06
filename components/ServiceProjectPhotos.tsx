"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import styles from "./ServiceProjectVideos.module.css";

type Photo = { photo: string; title: string; credit?: string };

export default function ServiceProjectPhotos({ photos, showCaptions }: {
  photos: Photo[];
  showCaptions: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<Photo>();

  return (
    <>
      <div className={styles.photos}>
        {photos.map((item) => (
          <figure key={item.photo}>
            <button type="button" className={styles.photoButton} aria-label={`Open photo: ${item.title}${item.credit ? ` · ${item.credit}` : ""}`} onClick={() => {
              setSelected(item);
              dialog.current?.showModal();
            }}>
              <Image src={item.photo} alt={item.title} width={480} height={360} sizes="(max-width: 600px) 50vw, 25vw" />
              {item.credit && <span className="project-credit project-credit-overlay">{item.credit}</span>}
            </button>
            {showCaptions && <figcaption>{item.title}</figcaption>}
          </figure>
        ))}
      </div>
      <dialog ref={dialog} className={styles.photoDialog} aria-label={selected?.title ?? "Project photo"} onClose={() => setSelected(undefined)} onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}>
        <div className={styles.photoPreview}>
          <button type="button" className={styles.closePhoto} aria-label="Close photo" onClick={() => dialog.current?.close()}>×</button>
          {selected && (
            <>
              <Image src={selected.photo} alt={selected.title} width={900} height={700} sizes="(max-width: 760px) 92vw, 680px" />
              <p>{selected.credit && <><span className="project-credit">{selected.credit}</span>{" "}</>}{selected.title}</p>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
