import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { nextProject, type ProjectLink } from "@/content/projects";
import Reveal from "../Reveal";
import s from "./case.module.css";

export function CaseHero({
  file,
  title,
  tagline,
  meta,
  pixel = false,
  links = [],
}: {
  file: string;
  title: string;
  tagline: string;
  meta: { label: string; value: string }[];
  pixel?: boolean;
  links?: ProjectLink[];
}) {
  return (
    <header className={`wrap ${s.hero}`}>
      <Reveal>
        <Link href="/#work" className={s.back}>
          ← Project files
        </Link>
      </Reveal>
      <Reveal delay={60}>
        <p className={`${s.file} ${pixel ? s.pixel : ""}`}>
          Case file {file}
          <span className={s.cleared}>● Cleared</span>
        </p>
      </Reveal>
      <Reveal delay={120}>
        <h1 className={`display ${s.title}`}>{title}</h1>
      </Reveal>
      <Reveal delay={180}>
        <p className={s.tagline}>{tagline}</p>
      </Reveal>
      <Reveal delay={240}>
        <dl className={s.meta}>
          {meta.map((m, i) => (
            <div key={m.label} style={{ "--m": i } as CSSProperties}>
              <dt>{m.label}</dt>
              <dd>{m.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
      {links.length > 0 && (
        <Reveal delay={300} className={s.projectLinks}>
          {links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="btn btn--ghost">
              {l.label} <span className="arrow">↗</span>
            </a>
          ))}
        </Reveal>
      )}
    </header>
  );
}

export function CaseSection({
  code,
  title,
  children,
  alt = false,
  pixel = false,
  id,
}: {
  code: string;
  title?: ReactNode;
  children: ReactNode;
  alt?: boolean;
  pixel?: boolean;
  id?: string;
}) {
  return (
    <section id={id} className={`${s.section} ${alt ? s.alt : ""}`}>
      <div className="wrap">
        <Reveal className={s.sectionHead}>
          <p className={`eyebrow ${pixel ? s.pixel : ""}`}>{code}</p>
          {title && <h2 className={`display ${s.sectionTitle}`}>{title}</h2>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}

export function Prose({ children }: { children: ReactNode }) {
  return <Reveal className={s.prose}>{children}</Reveal>;
}

/** Horizontal step flow (wraps on small screens). */
export function FlowSteps({ steps }: { steps: string[] }) {
  return (
    <ol className={s.flow}>
      {steps.map((step, i) => (
        <Reveal as="li" key={step} delay={i * 90} className={s.flowStep}>
          <span className={s.flowNo}>{String(i + 1).padStart(2, "0")}</span>
          <span className={s.flowLabel}>{step}</span>
          {i < steps.length - 1 && (
            <span className={s.flowArrow} aria-hidden>
              →
            </span>
          )}
        </Reveal>
      ))}
    </ol>
  );
}

export function Iterations({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ol className={s.iterations}>
      {items.map((it, i) => (
        <Reveal as="li" key={it.title} delay={i * 110} className={s.iteration}>
          <span className={s.iterNode} aria-hidden />
          <span className={s.iterNo}>Iteration {String(i + 1).padStart(2, "0")}</span>
          <span className={s.iterTitle}>{it.title}</span>
          {it.text && <span className={s.iterText}>{it.text}</span>}
        </Reveal>
      ))}
    </ol>
  );
}

export function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className={s.stat}>
      <b>{value}</b>
      <span>{label}</span>
    </div>
  );
}

export function StatRow({ children }: { children: ReactNode }) {
  return <Reveal className={s.statRow}>{children}</Reveal>;
}

export function NextFile({ slug }: { slug: string }) {
  const next = nextProject(slug);
  return (
    <section className={s.next}>
      <Link href={`/work/${next.slug}`} className={`wrap ${s.nextLink}`}>
        <span className="eyebrow">Next file / {next.file}</span>
        <span className={`display ${s.nextTitle}`}>
          {next.title} <span className={s.nextArrow}>→</span>
        </span>
        <span className={s.nextKind}>{next.kind}</span>
      </Link>
      <div className={`wrap ${s.eof}`}>
        <span>End of case file</span>
        <Link href="/#contact">Contact →</Link>
      </div>
    </section>
  );
}
