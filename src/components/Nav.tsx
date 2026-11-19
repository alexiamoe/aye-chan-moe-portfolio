"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { nav, site } from "@/content/site";
import styles from "./Nav.module.css";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`${styles.bar} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.inner}>
        <Link href="/" className={styles.mark} onClick={() => setOpen(false)}>
          <span className={styles.badge}>{site.initials}</span>
          <span className={styles.markText}>{site.name}</span>
        </Link>

        <nav className={`${styles.links} ${open ? styles.open : ""}`} aria-label="Primary">
          {nav.map((item) => (
            <Link key={item.no} href={item.href} className={styles.link} onClick={() => setOpen(false)}>
              <span className={styles.no}>{item.no}</span>
              <span className={styles.slash}>/</span>
              {item.label}
            </Link>
          ))}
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
