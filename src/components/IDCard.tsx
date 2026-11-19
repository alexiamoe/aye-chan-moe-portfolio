"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { site } from "@/content/site";
import MediaSlot from "./MediaSlot";
import styles from "./IDCard.module.css";

type Props = {
  variant?: "visitor" | "contact";
  /** id of the element to reveal after "ACCESS GRANTED" (shows the ENTER PORTFOLIO button) */
  enterTarget?: string;
  /** horizontal anchor position inside the rig, 0–1 */
  anchorX?: number;
  className?: string;
};

type Gate = "idle" | "verifying" | "verified" | "granted" | "exit";

/** Distance from the card's top edge up to where the lanyard attaches (matches .clip in CSS). */
const ATTACH = 34;
const ANCHOR_Y = -70;
const STRAP_TEXT = "AYE CHAN MOE · PRODUCT DESIGN × TECHNOLOGY · ".repeat(8);

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

export default function IDCard({ variant = "visitor", enterTarget, anchorX = 0.5, className = "" }: Props) {
  const rigRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const strapRef = useRef<SVGPathElement>(null);
  const flippedRef = useRef(false);
  const [flipped, setFlipped] = useState(false);
  const [gate, setGate] = useState<Gate>("idle");

  const sim = useRef({
    px: 0,
    py: 0,
    vx: 0,
    vy: 0,
    phi: 0,
    phiV: 0,
    tiltX: 0,
    tiltY: 0,
    tTiltX: 0,
    tTiltY: 0,
    twist: 0,
    ax: 0,
    L: 300,
    drag: null as null | {
      offX: number;
      offY: number;
      tx: number;
      ty: number;
      sx: number;
      sy: number;
      t0: number;
      moved: boolean;
    },
    reduced: false,
    visible: true,
    started: false,
  });

  const toggleFlip = () => {
    flippedRef.current = !flippedRef.current;
    setFlipped(flippedRef.current);
    // a flip gives the card a little rotational kick, like turning it over in your hand
    sim.current.phiV += flippedRef.current ? 40 : -40;
  };

  /* ---------------- physics loop ---------------- */
  useEffect(() => {
    const rig = rigRef.current;
    const card = cardRef.current;
    const strap = strapRef.current;
    if (!rig || !card || !strap) return;
    const s = sim.current;
    s.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const measure = () => {
      const rh = rig.clientHeight;
      const ch = card.offsetHeight;
      s.ax = rig.clientWidth * anchorX;
      // hang the card so its bottom edge sits comfortably inside the rig
      s.L = clamp(rh - ch - 40 - ANCHOR_Y - ATTACH - 30, 110, 460);
    };
    measure();

    if (s.reduced) {
      s.px = 0;
      s.py = s.L;
    } else if (!s.started) {
      // drop in from above the viewport with a slight sideways offset
      s.px = 70;
      s.py = -card.offsetHeight - 60;
      s.vx = -40;
    }
    s.started = true;

    const ro = new ResizeObserver(measure);
    ro.observe(rig);
    const io = new IntersectionObserver(([e]) => (s.visible = e.isIntersecting), { rootMargin: "120px" });
    io.observe(rig);

    const step = (dt: number) => {
      const g = s.L * 16; // keeps the swing period ~1.6s regardless of size
      let fx = 0;
      let fy = g;

      if (s.drag) {
        const k = 700;
        const c = 2 * Math.sqrt(k);
        fx += k * (s.drag.tx - s.px) - c * s.vx;
        fy += k * (s.drag.ty - s.py) - c * s.vy;
      }

      // elastic lanyard: only pulls when taut
      const d = Math.hypot(s.px, s.py) || 1e-6;
      if (d > s.L) {
        const ux = s.px / d;
        const uy = s.py / d;
        const vr = s.vx * ux + s.vy * uy;
        const f = -1400 * (d - s.L) - 55 * vr;
        fx += f * ux;
        fy += f * uy;
      }

      // air resistance
      fx -= 0.7 * s.vx;
      fy -= 0.7 * s.vy;

      s.vx += fx * dt;
      s.vy += fy * dt;
      const sp = Math.hypot(s.vx, s.vy);
      if (sp > 3600) {
        s.vx *= 3600 / sp;
        s.vy *= 3600 / sp;
      }
      s.px += s.vx * dt;
      s.py += s.vy * dt;

      // the strap can only stretch so far
      const d2 = Math.hypot(s.px, s.py);
      const max = s.L + 46;
      if (d2 > max) {
        const ux = s.px / d2;
        const uy = s.py / d2;
        s.px = ux * max;
        s.py = uy * max;
        const vr = s.vx * ux + s.vy * uy;
        if (vr > 0) {
          s.vx -= vr * ux;
          s.vy -= vr * uy;
        }
      }

      // the card body follows the lanyard angle through its own spring → natural secondary sway
      const target = s.py > -20 ? (-Math.atan2(s.px, Math.max(s.py, 1)) * 180) / Math.PI : s.phi;
      s.phiV += (160 * (target - s.phi) - 11 * s.phiV) * dt;
      s.phi += s.phiV * dt;

      const twistTarget = clamp(-s.vx * 0.018, -32, 32);
      s.twist += (twistTarget - s.twist) * Math.min(1, dt * 5);
      s.tiltX += (s.tTiltX - s.tiltX) * Math.min(1, dt * 7);
      s.tiltY += (s.tTiltY - s.tiltY) * Math.min(1, dt * 7);
    };

    const render = () => {
      const x = s.ax + s.px;
      const y = ANCHOR_Y + s.py;
      card.style.transform =
        `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) translate(-50%, ${ATTACH}px) perspective(1400px) ` +
        `rotate(${s.phi.toFixed(3)}deg) rotateX(${s.tiltX.toFixed(2)}deg) rotateY(${(s.tiltY + s.twist).toFixed(2)}deg)`;
      card.style.setProperty("--gx", `${50 + (s.tiltY + s.twist) * 2.2}%`);
      card.style.setProperty("--gy", `${50 - s.tiltX * 3}%`);

      const d = Math.hypot(s.px, s.py);
      let path: string;
      if (d < s.L - 1) {
        // slack strap sags
        const sag = Math.sqrt(s.L * s.L - d * d) * 0.55;
        const mx = s.ax + s.px / 2;
        const my = ANCHOR_Y + s.py / 2 + sag;
        path = `M ${s.ax} ${ANCHOR_Y} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
      } else {
        path = `M ${s.ax} ${ANCHOR_Y} L ${x.toFixed(1)} ${y.toFixed(1)}`;
      }
      strap.setAttribute("d", path);
      card.style.opacity = "1";
    };

    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const frame = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!s.visible) return;
      if (s.reduced) {
        s.px = 0;
        s.py = s.L;
        s.phi = 0;
      } else {
        const sub = 4;
        for (let i = 0; i < sub; i++) step(frame / sub);
      }
      render();
    };
    raf = requestAnimationFrame(loop);

    /* pointer tilt + brushing past the card nudges it */
    const hoverable = window.matchMedia("(hover: hover)").matches;
    const onMove = (e: PointerEvent) => {
      if (!hoverable || s.drag || e.pointerType !== "mouse") return;
      const r = card.getBoundingClientRect();
      const nx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      const ny = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      const dist = Math.max(Math.abs(nx), Math.abs(ny));
      const influence = dist < 1 ? 1 : Math.max(0, 1 - (dist - 1) / 1.6);
      s.tTiltX = clamp(-ny, -1, 1) * 4 * influence;
      s.tTiltY = clamp(nx, -1, 1) * 6 * influence;
      if (dist < 1 && !s.reduced) s.vx += clamp(e.movementX * 1.2, -30, 30);
    };
    const onLeave = () => {
      s.tTiltX = 0;
      s.tTiltY = 0;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [anchorX]);

  /* ---------------- drag / click ---------------- */
  const local = (e: React.PointerEvent) => {
    const r = rigRef.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const s = sim.current;
    const p = local(e);
    e.currentTarget.setPointerCapture(e.pointerId);
    s.tTiltX = 0;
    s.tTiltY = 0;
    s.drag = {
      offX: s.ax + s.px - p.x,
      offY: ANCHOR_Y + s.py - p.y,
      tx: s.px,
      ty: s.py,
      sx: e.clientX,
      sy: e.clientY,
      t0: performance.now(),
      moved: false,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = sim.current;
    if (!s.drag || s.reduced) {
      if (s.drag && Math.hypot(e.clientX - s.drag.sx, e.clientY - s.drag.sy) > 6) s.drag.moved = true;
      return;
    }
    const p = local(e);
    const w = rigRef.current!.clientWidth;
    s.drag.tx = clamp(p.x + s.drag.offX - s.ax, -w * 0.7, w * 0.7);
    s.drag.ty = p.y + s.drag.offY - ANCHOR_Y;
    if (Math.hypot(e.clientX - s.drag.sx, e.clientY - s.drag.sy) > 6) s.drag.moved = true;
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = sim.current;
    if (!s.drag) return;
    const click = !s.drag.moved && performance.now() - s.drag.t0 < 450;
    s.drag = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
    if (click && e.type === "pointerup") toggleFlip();
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    const s = sim.current;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleFlip();
    } else if (e.key === "ArrowLeft") {
      s.vx -= 300;
    } else if (e.key === "ArrowRight") {
      s.vx += 300;
    }
  };

  /* ---------------- access sequence ---------------- */
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const enter = () => {
    if (gate !== "idle" || !enterTarget) return;
    const at = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms));
    setGate("verifying");
    at(900, () => setGate("verified"));
    at(1800, () => setGate("granted"));
    at(2700, () => {
      document.getElementById(enterTarget)?.scrollIntoView({ behavior: "instant", block: "start" });
      setGate("exit");
      flippedRef.current = false;
      setFlipped(false);
    });
    at(3500, () => setGate("idle"));
  };

  const isContact = variant === "contact";

  return (
    <div ref={rigRef} className={`${styles.rig} ${className}`}>
      <svg className={styles.lanyard} aria-hidden>
        <defs>
          <path id={`strap-${variant}`} ref={strapRef} d="M 0 0" />
        </defs>
        <use href={`#strap-${variant}`} className={styles.strapBase} />
        <use href={`#strap-${variant}`} className={styles.strapEdge} />
        <text className={styles.strapText}>
          <textPath href={`#strap-${variant}`} startOffset="40">
            {STRAP_TEXT}
          </textPath>
        </text>
      </svg>

      <div
        ref={cardRef}
        className={styles.card}
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={`ID card for ${site.name}. Press to flip${flipped ? " to the front" : " to the back"}.`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
      >
        <span className={styles.clip} aria-hidden>
          <span className={styles.ring} />
          <span className={styles.clamp} />
        </span>

        <div className={`${styles.flipper} ${flipped ? styles.isFlipped : ""}`}>
          {/* ---------- FRONT ---------- */}
          <div className={`${styles.face} ${styles.front}`} inert={flipped}>
            <span className={styles.slot} />
            <div className={styles.head}>
              <span className={styles.pass}>{isContact ? "Let's work together" : "Visitor access"}</span>
              <span>Portfolio pass</span>
            </div>

            <div className={styles.photo}>
              <MediaSlot src={site.portrait} alt={`Portrait of ${site.name}`} kind="Portrait" />
            </div>

            <div>
              <h2 className={styles.name}>{site.name}</h2>
              <p className={styles.discipline}>{site.discipline}</p>
            </div>

            <div className={styles.edu}>
              <span>{site.degree}</span>
              <span>{site.school}</span>
            </div>

            <dl className={styles.meta}>
              <div>
                <dt>Designer ID</dt>
                <dd>{site.designerId}</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>
                  <i className={styles.dot} />
                  {site.status}
                </dd>
              </div>
            </dl>

            <div className={styles.foot}>
              <span>{site.location}</span>
              <span className={styles.barcode} />
            </div>
            <span className={styles.sheen} />
          </div>

          {/* ---------- BACK ---------- */}
          <div className={`${styles.face} ${styles.back}`} inert={!flipped}>
            <span className={styles.slot} />
            <div className={styles.head}>
              <span className={styles.pass}>My workspace</span>
              <span>{site.designerId}</span>
            </div>

            <ul className={styles.tools}>
              {site.workspace.map((t, i) => (
                <li key={t}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {t}
                </li>
              ))}
            </ul>

            <div className={styles.loop}>
              Design <b>→</b> Build <b>→</b> Iterate
            </div>

            {enterTarget && !isContact ? (
              <button className={styles.enter} onPointerDown={(e) => e.stopPropagation()} onClick={enter}>
                Enter portfolio <span>→</span>
              </button>
            ) : (
              <div className={styles.open}>
                <i className={styles.dot} /> Access: open
              </div>
            )}
            <span className={styles.sheen} />
          </div>
        </div>
      </div>

      <p className={styles.hint} aria-hidden>
        <span className={styles.hintMouse}>Drag · Click to flip</span>
        <span className={styles.hintTouch}>Drag · Tap to flip</span>
      </p>

      {gate !== "idle" &&
        createPortal(
          <div
            className={`${styles.gate} ${gate === "exit" ? styles.gateExit : ""}`}
            role="status"
            aria-live="assertive"
          >
            <div className={styles.gateInner}>
              <div className={styles.scanner}>
                <span className={styles.scanCard} />
                <span className={`${styles.scanBeam} ${gate === "verifying" ? styles.scanning : ""}`} />
              </div>
              <p className={styles.gateSmall}>
                {gate === "verifying" ? "Verifying identity…" : `${site.designerId} · ${site.name}`}
              </p>
              <p className={`${styles.gateBig} ${gate === "verifying" ? "" : styles.gateBigOn}`}>
                {gate === "verifying" ? " " : gate === "verified" ? "Identity verified" : "Access granted"}
              </p>
              <p className={`${styles.gateStatus} ${gate === "granted" || gate === "exit" ? styles.gateStatusOn : ""}`}>
                <i className={styles.dot} /> Authorized project files unlocked
              </p>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
