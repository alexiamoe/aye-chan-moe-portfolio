"use client";

import { useRef, useState } from "react";
import ProjectPhone from "./ProjectPhone";
import styles from "./devices.module.css";

export type Screen = { image: string; label: string; fit?: "cover" | "contain" };

type Props = {
  screens: Screen[];
  variant?: "modern" | "retro";
};

/**
 * Desktop: phones fanned and slightly overlapped; hovering one lifts it,
 * straightens it and pushes its neighbours outward, revealing its caption.
 * Mobile: horizontal swipe carousel.
 */
export default function DeviceShowcase({ screens, variant = "modern" }: Props) {
  const [active, setActive] = useState<number | null>(null);
  const [page, setPage] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const n = screens.length;
  const c = (n - 1) / 2;
  const tilt = n > 3 ? 4 : 5;

  const onScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const first = el.children[0] as HTMLElement | undefined;
    if (!first) return;
    const step = first.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0");
    setPage(Math.max(0, Math.min(n - 1, Math.round(el.scrollLeft / step))));
  };

  return (
    <div className={`${styles.showcase} ${variant === "retro" ? styles.showcaseRetro : ""}`}>
      <div
        ref={trackRef}
        className={styles.stage}
        style={{ "--n": n } as React.CSSProperties}
        onMouseLeave={() => setActive(null)}
        onScroll={onScroll}
      >
        {screens.map((s, i) => {
          const d = i - c;
          let x = d * 0.78;
          let y = Math.abs(d) * Math.abs(d) * 0.05;
          let r = d * tilt;
          let scale = 1;
          let z = 10 - Math.round(Math.abs(d) * 2);

          if (active !== null) {
            if (i === active) {
              y -= 0.12;
              r = 0;
              scale = 1.04;
              z = 20;
            } else {
              x += Math.sign(i - active) * 0.2;
              scale = 0.97;
            }
          }

          return (
            <figure
              key={s.image}
              className={`${styles.item} ${active === i ? styles.itemActive : ""}`}
              style={
                {
                  "--x": x,
                  "--y": y,
                  "--r": `${r}deg`,
                  "--s": scale,
                  zIndex: z,
                } as React.CSSProperties
              }
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              tabIndex={0}
            >
              <ProjectPhone image={s.image} label={s.label} variant={variant} fit={s.fit} />
              <figcaption className={styles.caption}>
                <span className={styles.captionNo}>{String(i + 1).padStart(2, "0")}</span>
                <span className={styles.captionSlash}>/</span>
                {s.label}
              </figcaption>
            </figure>
          );
        })}
      </div>

      <div className={styles.pager} aria-hidden>
        {screens.map((s, i) => (
          <span key={s.image} className={i === page ? styles.pagerOn : ""} />
        ))}
        <span className={styles.pagerCount}>
          {String(page + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}
