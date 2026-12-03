import Link from "next/link";
import IDCard from "@/components/IDCard";
import MediaSlot from "@/components/MediaSlot";
import Reveal from "@/components/Reveal";
import SectionHead from "@/components/SectionHead";
import TiltCards from "@/components/TiltCards";
import BrowserMockup from "@/components/devices/BrowserMockup";
import { projects, type ProjectSummary } from "@/content/projects";
import { site } from "@/content/site";
import s from "./home.module.css";

const disciplines = ["UI/UX Design", "Product Thinking", "Frontend", "Full-Stack"];

/** One project shown in the same card design: copy on the left, cover in a browser frame on the right. */
function ProjectCard({ p, first = false }: { p: ProjectSummary; first?: boolean }) {
  return (
    <Link href={`/work/${p.slug}`} className={s.featured}>
      <div className={s.featuredInfo}>
        <div className={s.fileRow}>
          <span>Case file {p.file}</span>
          {first && <span className={s.fileTag}>Featured</span>}
        </div>
        <h3 className={`display ${s.featuredTitle}`}>{p.title}</h3>
        <p className={s.kind}>{p.kind}</p>
        <p className={s.tagline}>{p.tagline}</p>
        <div className={s.tags}>
          {p.tags.map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
        </div>
        <span className={s.open}>
          Open file <span className="arrow">→</span>
        </span>
      </div>
      <div className={s.featuredMedia}>
        <BrowserMockup url={p.slug}>
          <MediaSlot src={p.cover} alt={`${p.title} cover`} kind="Cover" />
        </BrowserMockup>
      </div>
    </Link>
  );
}

const process = [
  { no: "01", title: "Understand", text: "Requirements, users and the problem." },
  { no: "02", title: "Structure", text: "Turn complexity into journeys and flows." },
  { no: "03", title: "Design", text: "Explore interfaces and interactions." },
  { no: "04", title: "Build", text: "Work with or directly implement the technology." },
  { no: "05", title: "Test", text: "Check functionality and usability." },
  { no: "06", title: "Iterate", text: "Improve what doesn't work." },
];

const clearance = [
  {
    code: "Clearance / 01",
    title: "Design",
    items: ["Figma", "UI/UX", "Responsive interfaces", "Digital content design"],
  },
  {
    code: "Clearance / 02",
    title: "Product",
    items: ["User requirements", "User journeys", "Agile iteration", "Feature development"],
  },
  {
    code: "Clearance / 03",
    title: "Technology",
    items: ["JavaScript", "Python", "Kotlin", "Jetpack Compose", "Supabase", "APIs"],
  },
];

const people = [
  { org: "ID8", role: "Head of PR / Secretary", stats: [{ v: "+120%", l: "Social reach & engagement" }] },
  {
    org: "EMAS",
    role: "Peer Tutor",
    stats: [
      { v: "15+", l: "Students" },
      { v: "20+", l: "Sessions" },
    ],
  },
  {
    org: "Student Council",
    role: "Logistics / Finance",
    stats: [
      { v: "10+", l: "Events" },
      { v: "SGD 500+", l: "Budgets" },
    ],
  },
];

export default function Home() {
  return (
    <main>
      {/* ================= HERO ================= */}
      <section className={s.hero}>
        <div className={s.heroText}>
          <Reveal>
            <p className="eyebrow">{site.discipline}</p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className={`display ${s.heroTitle}`}>
              I design digital experiences <em>and understand how they&rsquo;re built.</em>
            </h1>
          </Reveal>
          <Reveal delay={160} className={s.heroCopy}>
            <p>
              Hi, I&rsquo;m {site.name}, an Information Technology graduate interested in the intersection of UI/UX,
              product design, and technology.
            </p>
            <p>
              I enjoy turning requirements and complex workflows into digital products that feel clear, useful, and
              intuitive — while understanding the technical decisions required to bring them to life.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <ul className={s.disciplines}>
              {disciplines.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={300} className={s.heroCtas}>
            <Link href="#work" className="btn">
              Explore my work <span className="arrow">→</span>
            </Link>
            <Link href="#about" className="btn btn--ghost">
              About me
            </Link>
          </Reveal>
        </div>

        <div className={s.heroRig}>
          <IDCard enterTarget="work" />
        </div>
      </section>

      {/* ================= WORK ================= */}
      <section id="work" className={s.section}>
        <div className="wrap">
          <SectionHead align="stack" code="01 / Authorized project files" title="Selected work">
            <p>
              Products and interactive systems I&rsquo;ve designed, developed, and helped bring from idea to working
              experience.
            </p>
          </SectionHead>

          <div className={s.cardStack}>
            {projects.map((p, i) => (
              <Reveal key={p.slug} delay={i * 70}>
                <ProjectCard p={p} first={i === 0} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PROCESS ================= */}
      <section id="process" className={`${s.section} ${s.sectionAlt}`}>
        <div className="wrap">
          <SectionHead
            align="stack"
            code="02 / Process"
            title={
              <>
                Design <em>→</em> build <em>→</em> iterate.
              </>
            }
          >
            <p>
              Not a rigid methodology — a loop I return to on every project, from understanding the problem through to
              improving what&rsquo;s shipped.
            </p>
          </SectionHead>

          <ol className={s.steps}>
            {process.map((p, i) => (
              <Reveal as="li" key={p.no} delay={i * 60} className={s.step}>
                <span className={s.stepNo}>{p.no}</span>
                <span className={s.stepTitle}>{p.title}</span>
                <span className={s.stepText}>{p.text}</span>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section id="about" className={s.section}>
        <div className="wrap">
          <div className={s.about}>
            <Reveal>
              <p className="eyebrow">03 / Personnel file / {site.initials}</p>
              <h2 className={`display ${s.aboutTitle}`}>
                Designer&rsquo;s curiosity. <em>Developer&rsquo;s foundation.</em>
              </h2>
            </Reveal>
            <Reveal delay={100} className={s.aboutCopy}>
              <p>
                I studied Information Technology, but the part of building digital products that interested me most was
                understanding how people experience them.
              </p>
              <p>
                My technical background means I naturally think about both sides of a product: what the user should
                experience and how that experience can realistically be implemented.
              </p>
              <p>
                Today, I&rsquo;m particularly interested in opportunities where design, product thinking and technology
                overlap.
              </p>
            </Reveal>
          </div>

          <Reveal>
            <TiltCards cards={clearance} />
          </Reveal>

          <div className={s.people}>
            <Reveal className={s.peopleHead}>
              <p className="eyebrow">Beyond the screen</p>
              <h3 className={`display ${s.peopleTitle}`}>
                Products are built <em>with people.</em>
              </h3>
            </Reveal>
            <div className={s.peopleGrid}>
              {people.map((p, i) => (
                <Reveal key={p.org} delay={i * 70} className={s.person}>
                  <span className={s.personOrg}>{p.org}</span>
                  <span className={s.personRole}>{p.role}</span>
                  <span className={s.personStats}>
                    {p.stats.map((st) => (
                      <span key={st.l}>
                        <b>{st.v}</b>
                        {st.l}
                      </span>
                    ))}
                  </span>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= PLAYGROUND ================= */}
      <section id="playground" className={`${s.section} ${s.sectionAlt}`}>
        <div className="wrap">
          <SectionHead align="stack" code="04 / Playground" title="Side quests">
            <p>Exploring beyond product interfaces.</p>
          </SectionHead>

          <div className={s.quests}>
            <Reveal className={s.quest}>
              <div className={s.questTop}>
                <span>Quest 01</span>
                <span>AI / Deep learning</span>
              </div>
              <h3 className={s.questTitle}>Wildlife Image Classification</h3>
              <div className={s.questMedia}>
                <MediaSlot
                  src="/playground/wildlife-classification.png"
                  alt="Wildlife image classification results"
                  kind="Results"
                />
              </div>
              <div className={s.questStats}>
                <div>
                  <b>10</b>
                  <span>architectures benchmarked</span>
                </div>
                <div>
                  <b>
                    1.9483 <i>→</i> 1.6262
                  </b>
                  <span>ResNet50 log-loss improvement</span>
                </div>
              </div>
            </Reveal>

            <Reveal className={s.quest} delay={80}>
              <div className={s.questTop}>
                <span>Quest 02</span>
                <span>3D / Animation</span>
              </div>
              <h3 className={s.questTitle}>Finding Me</h3>
              <div className={s.questMedia}>
                <iframe
                  src="https://www.youtube-nocookie.com/embed/U24iVzk1tVw?start=255"
                  title="Finding Me render preview"
                  loading="lazy"
                  allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  style={{ width: "100%", aspectRatio: "16 / 9", border: 0, borderRadius: 12, display: "block" }}
                />
              </div>
              <div className={s.questStats}>
                <div>
                  <b>16+</b>
                  <span>environment assets</span>
                </div>
              </div>
              <div className={s.tags}>
                {["Modeling", "Rigging", "Textures", "UV Mapping", "Animation"].map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section id="contact" className={s.contact}>
        <div className={`wrap ${s.contactGrid}`}>
          <div className={s.contactText}>
            <Reveal>
              <p className="eyebrow">05 / Contact</p>
              <h2 className={`display ${s.contactTitle}`}>
                Have a product problem <em>worth solving?</em>
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="lede">
                I&rsquo;m currently exploring opportunities across Product Design, UI/UX, Product, and
                technology-focused roles.
              </p>
            </Reveal>
            <Reveal delay={160} className={s.contactBtns}>
              <a className="btn" href={`mailto:${site.links.email}`}>
                Email
              </a>
              <a className="btn btn--ghost" href={site.links.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a className="btn btn--ghost" href={site.links.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a className="btn btn--ghost" href={site.links.resume} download>
                Resume <span className="arrow">↓</span>
              </a>
            </Reveal>
            <Reveal delay={220}>
              <p className={s.contactEmail}>{site.links.email}</p>
            </Reveal>
          </div>
          <div className={s.contactRig}>
            <IDCard variant="contact" />
          </div>
        </div>

        <footer className={`wrap ${s.footer}`}>
          <span>End of file</span>
          <span>© 2026 {site.name}</span>
          <span className={s.footerOpen}>
            <i /> Access: open
          </span>
        </footer>
      </section>
    </main>
  );
}
