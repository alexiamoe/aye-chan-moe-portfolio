"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./MediaSlot.module.css";

type Props = {
  src: string;
  alt: string;
  /** Placeholder heading, e.g. "SCREEN" → "SCREEN / COMING SOON" */
  kind?: string;
  video?: boolean;
  poster?: string;
  tone?: "light" | "dark" | "retro";
  className?: string;
  fit?: "cover" | "contain";
};

/**
 * Renders the real image/video when the file exists at `src`;
 * otherwise an intentional, labelled empty slot.
 * To fill a slot, drop the file at that path inside /public.
 */
export default function MediaSlot({
  src,
  alt,
  kind = "Screen",
  video = false,
  poster,
  tone = "light",
  className = "",
  fit = "cover",
}: Props) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // An image can fail before hydration attaches onError — check its state once mounted.
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete) {
      if (img.naturalWidth === 0) setFailed(true);
      else setLoaded(true);
    }
    const vid = videoRef.current;
    if (vid && (vid.error || vid.networkState === HTMLMediaElement.NETWORK_NO_SOURCE)) setFailed(true);
  }, []);

  if (failed) {
    return (
      <div className={`${styles.slot} ${styles[tone]} ${className}`} role="img" aria-label={`${alt} (coming soon)`}>
        <span className={styles.corner} data-pos="tl" />
        <span className={styles.corner} data-pos="tr" />
        <span className={styles.corner} data-pos="bl" />
        <span className={styles.corner} data-pos="br" />
        <div className={styles.label}>
          <span className={styles.kind}>{kind}</span>
          <span className={styles.soon}>/ Coming soon</span>
        </div>
        <code className={styles.path}>{src}</code>
      </div>
    );
  }

  if (video) {
    return (
      <video
        ref={videoRef}
        className={`${styles.media} ${className}`}
        style={{ objectFit: fit }}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        autoPlay
        aria-label={alt}
        onError={() => setFailed(true)}
      />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element -- slots must accept any file dropped into /public
    <img
      ref={imgRef}
      className={`${styles.media} ${loaded ? styles.loaded : ""} ${className}`}
      style={{ objectFit: fit }}
      src={src}
      alt={alt}
      loading="lazy"
      draggable={false}
      onLoad={() => setLoaded(true)}
      onError={() => setFailed(true)}
    />
  );
}
