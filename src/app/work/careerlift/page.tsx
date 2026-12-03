import { linksFor } from "@/content/projects";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Reveal from "@/components/Reveal";
import { CaseHero, CaseSection, NextFile } from "@/components/case/Case";
import s from "@/components/case/case.module.css";
import DeviceShowcase from "@/components/devices/DeviceShowcase";
import ProjectPhone from "@/components/devices/ProjectPhone";
import TiltCards from "@/components/TiltCards";
import c from "./careerlift.module.css";

export const metadata: Metadata = { title: "CareerLift — Case File 002 · Aye Chan Moe" };

type Item = { title: string; text: string };

/** Turns a list of { title, text } into the tilt-and-expand cards used across the site. */
const toCards = (items: Item[]) =>
  items.map((it, i) => ({
    code: String(i + 1).padStart(2, "0"),
    title: it.title,
    items: [it.text],
  }));

const hubFeatures = [
  "Personalized onboarding",
  "Job recommendations",
  "Compatibility indicators",
  "Job details",
  "Course recommendations",
  "Favourites",
];

const trackStages = [
  { name: "High-fidelity mobile concept and prototype", state: "Complete", done: true },
  { name: "Formal task-based usability testing", state: "Future step", done: false },
  { name: "Functional recommendation system", state: "Future step", done: false },
];

/** Overview diagram: jobs and courses meet in one platform. */
function Bridge() {
  return (
    <div className={c.bridge} aria-hidden>
      <div className={c.node}>Job opportunities</div>
      <div className={c.hubCore}>CareerLift</div>
      <div className={c.node}>Courses and skills</div>
    </div>
  );
}

/** Solution diagram: the core features orbit the platform. */
function Hub() {
  return (
    <div className={c.hubWrap}>
      <div className={c.hubCore}>CareerLift</div>
      {hubFeatures.map((f, i) => (
        <span key={f} className={c.spoke} style={{ "--i": i } as CSSProperties}>
          {f}
        </span>
      ))}
    </div>
  );
}

/** Outcome track: where the project stands now. */
function Track() {
  return (
    <ol className={c.track}>
      {trackStages.map((st) => (
        <li key={st.name} className={`${c.stage} ${st.done ? c.done : ""}`}>
          <span className={c.stageState}>{st.state}</span>
          <span className={c.stageName}>{st.name}</span>
        </li>
      ))}
    </ol>
  );
}

function Cards({ items }: { items: Item[] }) {
  return (
    <div className={c.tilt}>
      <TiltCards cards={toCards(items)} />
    </div>
  );
}

const audience: Item[] = [
  {
    title: "Students and fresh graduates",
    text: "Exploring career paths, preparing to enter the workforce, and identifying the skills they will need.",
  },
  {
    title: "Job seekers",
    text: "Looking for roles that match their interests, goals, and preferred working environments.",
  },
  {
    title: "Career switchers",
    text: "Considering other roles or industries and working out which skills a transition would require.",
  },
  {
    title: "Upskillers",
    text: "Looking for courses that support professional development and career progression.",
  },
];

const insights = [
  {
    insight: "Users struggle to navigate multiple platforms to find relevant career information.",
    response: "Centralized job and course discovery in one app.",
  },
  {
    insight: "Finding suitable opportunities is time-consuming.",
    response: "Personalized opportunity recommendations.",
  },
  {
    insight: "Personalized recommendations were important for engagement.",
    response: "Preference-based onboarding and job compatibility indicators.",
  },
  {
    insight: "Simple, structured interfaces support usability.",
    response: "A clear information hierarchy and consistent navigation.",
  },
];

const stages: Item[] = [
  {
    title: "Discover",
    text: "Surveys and user observations to understand needs, behaviours, and challenges during career discovery.",
  },
  {
    title: "Define",
    text: "Fragmented information, inefficient searching, navigation difficulties, and weak personalization as the core problems.",
  },
  {
    title: "Ideate",
    text: "Personalized onboarding, tailored recommendations, compatibility indicators, integrated course discovery, and saved opportunities.",
  },
  {
    title: "Design",
    text: "Mobile wireframes, user flows, and high-fidelity screens in Figma, focused on usability, visual hierarchy, and interaction clarity.",
  },
  {
    title: "Test and refine",
    text: "Refined the design through usability considerations and iterative improvements. Formal task-based usability testing is still a future step.",
  },
];

const features: Item[] = [
  {
    title: "Personalized onboarding",
    text: "Collects preferences, desired roles, professional interests, and preferred working environments.",
  },
  {
    title: "Work environment preferences",
    text: "Lets users choose the working environments they prefer, so recommendations reflect their needs.",
  },
  {
    title: "Desired job selection",
    text: "Lets users identify the roles or professional fields they want to pursue.",
  },
  {
    title: "Personalized recommendations",
    text: "Shows job opportunities based on the information given during onboarding, with promoted jobs highlighted.",
  },
  {
    title: "Job compatibility indicators",
    text: "A compatibility percentage that shows how closely a role matches a user's preferences. This is a conceptual interface feature; no matching algorithm was implemented.",
  },
  {
    title: "Job search and details",
    text: "Structured browsing of opportunities, with detailed job pages to support informed decisions.",
  },
  {
    title: "Course recommendations",
    text: "Suggests learning opportunities based on interests and aspirations, linking career exploration with skill development.",
  },
  {
    title: "Favourites",
    text: "Saves relevant opportunities so users can revisit and compare them without repeating their searches.",
  },
];

const decisions: Item[] = [
  {
    title: "Preference-based onboarding",
    text: "Understanding users' goals before presenting recommendations makes the results feel relevant from the start.",
  },
  {
    title: "Compatibility indicators",
    text: "A quick visual signal helps users judge how relevant an opportunity might be before opening it.",
  },
  {
    title: "Card-based job listings",
    text: "Cards make job information easy to scan and compare.",
  },
  {
    title: "Integrated course discovery",
    text: "Placing courses beside jobs connects where someone wants to go with the skills needed to get there.",
  },
  {
    title: "Favourites",
    text: "Saving opportunities supports decision-making, so users can come back and compare options later.",
  },
  {
    title: "Illustrated onboarding",
    text: "An approachable first impression that makes setting up preferences feel less like a form.",
  },
  {
    title: "Progressive disclosure",
    text: "Essential information comes first, with more detail available when someone wants it.",
  },
  {
    title: "Consistent bottom navigation",
    text: "A stable navigation bar reduces complexity and makes it easy to move between core features.",
  },
];

const problems = [
  "Navigating several career and educational platforms is difficult.",
  "Searching for relevant jobs takes a long time.",
  "Information is fragmented across different sources.",
  "Existing experiences offer little personalization.",
  "It is hard to find courses that match career interests.",
  "Comparing opportunities creates information overload.",
];

const journey = [
  "Open CareerLift",
  "Personalized onboarding",
  "Select work environment",
  "Select desired job and interests",
  "Personalized home page",
  "Discover jobs or courses",
  "Explore opportunity details",
  "Save relevant opportunities",
];

const palette = [
  { name: "Deep Purple", hex: "#30136B", bg: "#30136B", fg: "#FAF8E6" },
  { name: "Warm Orange", hex: "#D69A61", bg: "#D69A61", fg: "#29252B" },
  { name: "Cream", hex: "#FAF8E6", bg: "#FAF8E6", fg: "#29252B" },
  { name: "Muted Lavender", hex: "#D9D3F7", bg: "#D9D3F7", fg: "#29252B" },
  { name: "Dark Text", hex: "#29252B", bg: "#29252B", fg: "#FAF8E6" },
];

const futureWork = [
  "Formal task-based usability testing",
  "Onboarding completion and usability evaluation",
  "Validation of recommendation accuracy and relevance",
  "User trust in compatibility indicators",
  "Accessibility improvements",
  "How personalization affects confidence in career decisions",
  "A functional recommendation system",
  "Implementation as a fully functional application",
];

const skills = [
  "UI/UX Design",
  "Product Design",
  "User Research",
  "Design Thinking",
  "Research Synthesis",
  "Problem Definition",
  "Information Architecture",
  "Wireframing",
  "High-Fidelity UI",
  "Prototyping",
  "Mobile Application Design",
  "Interaction Design",
  "User Flows",
  "Personalization",
  "User-Centered Design",
];

export default function CareerLift() {
  return (
    <main>
      <CaseHero
        file="002"
        links={linksFor("careerlift")}
        title="CareerLift"
        tagline="Making career discovery feel personal, not overwhelming."
        meta={[
          { label: "Category", value: "UI/UX Design · Product Design · Mobile Application Design" },
          { label: "Role", value: "UI/UX Designer and Product Designer" },
          { label: "Tools", value: "Figma" },
          { label: "Status", value: "High-fidelity mobile application concept and prototype" },
        ]}
      />

      <div className={`wrap ${c.wrapCenter}`}>
        <Reveal>
          <ProjectPhone image="/projects/careerlift/home.png" label="Personalized home" />
        </Reveal>
      </div>

      <CaseSection code="Overview" title="Career discovery and learning, in one place">
        <Reveal className={c.text}>
          <p className={c.lede}>
            CareerLift is a personalized career discovery platform that helps people explore jobs and courses that match
            their interests, preferences, and goals.
          </p>
          <p className={c.body}>
            Most job-search platforms focus on listings. CareerLift connects career discovery with continuous learning
            and skill development. It is designed for job seekers, fresh graduates, career switchers, and people who want
            to upskill, not only students.
          </p>
          <Bridge />
        </Reveal>
      </CaseSection>

      <CaseSection code="The problem" title="Career information is scattered" alt>
        <Reveal>
          <p className={s.quote}>
            Career discovery is spread across <em>too many places.</em>
          </p>
        </Reveal>
        <Reveal>
          <ul className={c.problems}>
            {problems.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </Reveal>
      </CaseSection>

      <CaseSection code="Design challenge" title="How might we simplify career discovery?">
        <Reveal className={c.text}>
          <p className={c.lede}>
            How might we help people find relevant job opportunities and learning resources based on their interests,
            preferences, and professional goals?
          </p>
        </Reveal>
      </CaseSection>

      <CaseSection code="Target audience" title="Who it is for" alt>
        <Cards items={audience} />
      </CaseSection>

      <CaseSection code="User research" title="Four insights shaped the design">
        <Reveal className={c.text}>
          <p className={c.body}>
            The research used survey responses and user observations to understand the challenges of career discovery.
            Each insight led to a design response.
          </p>
        </Reveal>
        <div className={c.rows}>
          {insights.map((r, i) => (
            <Reveal key={r.insight} delay={i * 80} className={c.row}>
              <p className={c.insight}>{r.insight}</p>
              <span className={c.arrow} aria-hidden>
                →
              </span>
              <p className={c.response}>{r.response}</p>
            </Reveal>
          ))}
        </div>
      </CaseSection>

      <CaseSection code="Design process" title="Five stages, from discovery to refinement" alt>
        <Cards items={stages} />
      </CaseSection>

      <CaseSection code="Proposed solution" title="One platform for jobs and learning">
        <Reveal className={c.text}>
          <p className={c.lede}>
            CareerLift brings personalized job recommendations, course discovery, preference-based onboarding,
            compatibility indicators, and saved opportunities into one mobile experience.
          </p>
          <p className={c.body}>
            The aim is to reduce unnecessary searching and guide people toward opportunities that fit their aspirations.
          </p>
          <Hub />
        </Reveal>
      </CaseSection>

      <CaseSection code="User journey" title="From first open to saved opportunity" alt>
        <ol className={c.journey}>
          {journey.map((step, i) => (
            <Reveal as="li" key={step} delay={i * 60} className={c.journeyStep}>
              <span className={c.journeyNo}>{String(i + 1).padStart(2, "0")}</span>
              <span className={c.journeyLabel}>{step}</span>
            </Reveal>
          ))}
        </ol>
        <Reveal>
          <p className={s.note}>A reconstructed representation of the main user journey.</p>
        </Reveal>
      </CaseSection>

      <CaseSection code="Core features" title="What the app does">
        <Cards items={features} />
      </CaseSection>

      <CaseSection code="Screens" title="The interface" alt>
        <DeviceShowcase
          screens={[
            { image: "/projects/careerlift/home.png", label: "Promoted jobs" },
            { image: "/projects/careerlift/courses.png", label: "Course recommendations" },
            { image: "/projects/careerlift/job-details.png", label: "Job details" },
            { image: "/projects/careerlift/messaging.png", label: "Messaging" },
          ]}
        />
      </CaseSection>

      <CaseSection code="Design decisions" title="Why it is designed this way">
        <Cards items={decisions} />
      </CaseSection>

      <CaseSection code="Visual design" title="Warm, approachable, and youthful" alt>
        <Reveal className={c.text}>
          <p className={c.body}>
            The app uses rounded cards and buttons, illustrated onboarding screens, clear compatibility indicators, and a
            consistent bottom navigation bar. The palette below was reconstructed approximately from the original
            screenshots; it is not verified Figma design tokens.
          </p>
        </Reveal>
        <div className={c.palette}>
          {palette.map((p) => (
            <div key={p.name} className={c.swatch} style={{ background: p.bg, color: p.fg }}>
              <b>{p.name}</b>
              <span>{p.hex}</span>
            </div>
          ))}
        </div>
      </CaseSection>

      <CaseSection code="Outcome" title="A concept that connects jobs and learning">
        <Reveal className={c.text}>
          <p className={c.lede}>
            The final deliverable is a high-fidelity mobile application concept designed in Figma. It centralizes job and
            course discovery around each user&rsquo;s preferences.
          </p>
          <p className={c.body}>
            CareerLift is a research-informed design concept. It has not been launched, and no usability testing has been
            carried out yet.
          </p>
          <Track />
        </Reveal>
        <Reveal>
          <p className={c.label}>Future improvements</p>
          <ul className={c.chips}>
            {futureWork.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </Reveal>
        <Reveal>
          <p className={c.label}>Skills demonstrated</p>
          <ul className={c.chips}>
            {skills.map((k) => (
              <li key={k}>{k}</li>
            ))}
          </ul>
        </Reveal>
      </CaseSection>

      <NextFile slug="careerlift" />
    </main>
  );
}
