"use client";

import { useState } from "react";
import styles from "./TiltCards.module.css";

type Card = { code: string; title: string; items: string[] };

/** The three "skill clearance" cards in About — tilt toward the pointer, tap/click to pin open. */
export default function TiltCards({ cards }: { cards: Card[] }) {
  const [open, setOpen] = useState<number | null>(null);

  const onMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--rx", `${(-y * 8).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(x * 10).toFixed(2)}deg`);
    el.style.setProperty("--mx", `${((x + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${((y + 0.5) * 100).toFixed(1)}%`);
  };

  const onLeave = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };

  return (
    <div className={styles.grid}>
      {cards.map((c, i) => (
        <button
          key={c.title}
          type="button"
          className={`${styles.card} ${open === i ? styles.open : ""}`}
          aria-expanded={open === i}
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          onClick={() => setOpen(open === i ? null : i)}
        >
          <span className={styles.top}>
            <span>{c.code}</span>
            <span className={styles.plus} aria-hidden>
              +
            </span>
          </span>
          <span className={styles.title}>{c.title}</span>
          <span className={styles.items}>
            {c.items.map((it, j) => (
              <span key={it} className={styles.item} style={{ "--j": j } as React.CSSProperties}>
                {it}
              </span>
            ))}
          </span>
          <span className={styles.glow} aria-hidden />
        </button>
      ))}
    </div>
  );
}
