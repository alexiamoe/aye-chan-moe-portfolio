import { linksFor } from "@/content/projects";
import type { Metadata } from "next";
import MediaSlot from "@/components/MediaSlot";
import Reveal from "@/components/Reveal";
import { CaseHero, CaseSection, Iterations, NextFile, Stat, StatRow } from "@/components/case/Case";
import pc from "./pikfolio.module.css";
import s from "@/components/case/case.module.css";
import BrowserMockup from "@/components/devices/BrowserMockup";
import DeviceShowcase from "@/components/devices/DeviceShowcase";

export const metadata: Metadata = { title: "Pikfolio — Case File 001 · Aye Chan Moe" };

const scope = [
  "Authentication",
  "Photo upload",
  "Album management",
  "Public portfolios",
  "Explore",
  "Likes / Comments",
  "Bookmarks",
  "Map",
  "Spotify",
  "Donations",
];

export default function Pikfolio() {
  return (
    <main>
      <CaseHero
        file="001"
        links={linksFor("pikfolio")}
        title="Pikfolio"
        tagline="A photography portfolio that gives creators more control over how their work is presented."
        meta={[
          { label: "Role", value: "Full-stack development / product contribution" },
          { label: "Project type", value: "Team project" },
          { label: "Platform", value: "Responsive web" },
          { label: "Process", value: "Agile / Scrum" },
          { label: "Tools", value: "Next.js · TypeScript · Supabase · Tailwind CSS" },
        ]}
      />

      <div className="wrap">
        <Reveal>
          <BrowserMockup url="pikfolio">
            <MediaSlot src="/projects/pikfolio/desktop-hero.png" alt="Pikfolio on desktop" kind="Desktop screen" />
          </BrowserMockup>
        </Reveal>
      </div>

      <CaseSection code="The challenge">
        <Reveal>
          <p className={s.quote}>
            A camera roll stores photographs. <em>It doesn&rsquo;t tell their story.</em>
          </p>
        </Reveal>
        <Reveal className={pc.text}>
          <p className={pc.body}>
            Pikfolio was built as a photography portfolio platform where creators could organize their work into albums,
            publish portfolios, personalize their profiles, and interact with an audience.
          </p>
        </Reveal>
      </CaseSection>

      <CaseSection code="Product scope" title="What we built" alt>
        <Reveal>
          <ol className={s.scope}>
            {scope.map((item, i) => (
              <li key={item} className={s.scopeItem}>
                <span className={s.scopeNo}>{String(i + 1).padStart(2, "0")}</span>
                <span className={s.scopeLabel}>{item}</span>
                <span className={s.scopeSquare} aria-hidden />
              </li>
            ))}
          </ol>
        </Reveal>
      </CaseSection>

      <CaseSection code="Iteration" title="From MVP to a larger product">
        <Iterations
          items={[
            { title: "Core creator experience", text: "" },
            { title: "Presentation & usability improvements", text: "" },
            { title: "Discovery & engagement", text: "" },
            { title: "Product maturity", text: "" },
          ]}
        />
        <StatRow>
          <Stat value="4" label="Agile iterations" />
          <Stat value="74" label="User stories" />
        </StatRow>
        <Reveal className={pc.text}>
          <p className={pc.body}>
            The project was delivered across 4 Agile iterations and 74 user stories, allowing the product to evolve from
            a basic portfolio MVP into a larger creator ecosystem.
          </p>
        </Reveal>
      </CaseSection>

      <CaseSection code="Screens" title="The creator experience" alt>
        <DeviceShowcase
          screens={[
            { image: "/projects/pikfolio/dashboard.png", label: "Travel map" },
            { image: "/projects/pikfolio/portfolio.png", label: "Public portfolio" },
            { image: "/projects/pikfolio/explore.png", label: "Explore" },
            { image: "/projects/pikfolio/donations.jpg", label: "Donations" },
          ]}
        />
      </CaseSection>

      <NextFile slug="pikfolio" />
    </main>
  );
}
