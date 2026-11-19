"use client";

import { useEffect, useRef, useState } from "react";
import s from "./case.module.css";

type Node = { label: string; kind: "device" | "signal" };

/**
 * Vertical system diagram whose connecting line draws itself as the
 * visitor scrolls; each node lights up once the line reaches it.
 */
export default function SignalPath({ nodes }: { nodes: Node[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the top hits 75% of the viewport, 1 when the bottom reaches 55%
      const start = vh * 0.75;
      const end = vh * 0.55;
      const p = (start - r.top) / (r.height + start - end);
      setProgress(Math.min(1, Math.max(0, p)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <ol ref={ref} className={s.signal} style={{ "--p": progress } as React.CSSProperties}>
      <span className={s.signalTrack} aria-hidden />
      <span className={s.signalFill} aria-hidden>
        <span className={s.signalPacket} />
      </span>
      {nodes.map((n, i) => {
        const on = progress >= i / (nodes.length - 1) - 0.001;
        return (
          <li
            key={n.label}
            className={`${s.signalNode} ${n.kind === "signal" ? s.signalSoft : ""} ${on ? s.signalOn : ""}`}
          >
            <span className={s.signalDot} aria-hidden />
            <span className={s.signalLabel}>{n.label}</span>
          </li>
        );
      })}
    </ol>
  );
}
