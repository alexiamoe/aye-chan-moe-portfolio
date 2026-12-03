"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { nav, site } from "@/content/site";
import styles from "./Nav.module.css";

const ids = nav.map((item) => item.href.split("#")[1]);

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("");
  const [hoverId, setHoverId] = useState<string | null>(null);
  const [box, setBox] = useState<{ x: number; w: number } | null>(null);
  const [progress, setProgress] = useState(0);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  // the link the indicator sits on: the hovered one, otherwise the section in view
  const target = hoverId ?? activeId;

  // nav background + "back to top" state
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      if (window.scrollY < 120) setActiveId("");
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // highlight the link for the section currently in the middle of the screen
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActiveId(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // measure the target link so the sliding indicator can follow it
  useEffect(() => {
    const measure = () => {
      const el = target ? linkRefs.current[target] : null;
      setBox(el ? { x: el.offsetLeft, w: el.offsetWidth } : null);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [target]);

  const close = () => setOpen(false);

  return (
    <header className={`${styles.bar} ${scrolled ? styles.scrolled : ""}`}>
      <span className={styles.progress} aria-hidden style={{ transform: `scaleX(${progress})` }} />
      <div className={styles.pill}>
        <Link
          href="/"
          className={styles.mark}
          aria-label={`${site.name}, back to top`}
          onClick={(e) => {
            close();
            if (window.location.pathname === "/") {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
        >
          <span className={styles.idRow}>
            <span className={styles.idMain}>{site.initials}</span>
            <span className={styles.idSlash}>/</span>
            <span className={styles.idNo}>001</span>
            <span className={styles.idReveal} aria-hidden>
              <span className={styles.idName}>{site.name}</span>
              <span className={styles.idRole}>{site.discipline}</span>
            </span>
          </span>
        </Link>

        <nav
          className={`${styles.links} ${open ? styles.open : ""}`}
          aria-label="Primary"
          onMouseLeave={() => setHoverId(null)}
        >
          <span
            className={styles.indicator}
            aria-hidden
            style={{
              transform: `translateX(${box?.x ?? 0}px)`,
              width: box?.w ?? 0,
              opacity: box ? 1 : 0,
            }}
          />
          {nav.map((item, i) => {
            const id = item.href.split("#")[1];
            return (
              <Link
                key={item.href}
                href={item.href}
                ref={(el) => {
                  linkRefs.current[id] = el;
                }}
                className={`${styles.link} ${target === id ? styles.on : ""}`}
                style={{ "--i": i } as CSSProperties}
                aria-current={activeId === id ? "location" : undefined}
                onClick={close}
                onMouseEnter={() => setHoverId(id)}
                onFocus={() => setHoverId(id)}
                onBlur={() => setHoverId(null)}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className={styles.status} aria-label="Portfolio status">
          <span className={styles.dot} />
          Portfolio online
        </div>

        <button
          className={styles.toggle}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
