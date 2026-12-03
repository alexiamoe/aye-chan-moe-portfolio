import { linksFor } from "@/content/projects";
import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import TiltCards from "@/components/TiltCards";
import { CaseHero, CaseSection, NextFile } from "@/components/case/Case";
import s from "@/components/case/case.module.css";
import DeviceShowcase from "@/components/devices/DeviceShowcase";
import c from "./itinera.module.css";

export const metadata: Metadata = { title: "Itinera — Case File 004 · Aye Chan Moe" };

const problems = [
  "Flights, hotels and activities are spread across different apps and spreadsheets.",
  "Scattered details lead to stress, missed activities and overspending.",
  "Bookings are easy to forget when there is no single place to track them.",
];

const features = [
  {
    code: "01",
    title: "Smart travel management",
    items: ["Coordinated group planning.", "Safe lockups for passports, tickets and visas.", "Booking and deadline reminders."],
  },
  {
    code: "02",
    title: "Financial clarity",
    items: ["Built-in expense tracker and trip budgeting.", "Visualise and categorise spending."],
  },
  {
    code: "03",
    title: "Discovery and assistance",
    items: ["Itineraries and guides shared by other travellers.", "Recommendations on food and attractions."],
  },
  {
    code: "04",
    title: "User experience",
    items: ["Simple, user-friendly navigation.", "Download itineraries as PDFs to use offline."],
  },
];

const screens = [
  {
    label: "Home",
    text: "One calm dashboard: trip overview, quick actions, today's schedule, budget and travel documents.",
  },
  {
    label: "Itinerary",
    text: "Plan day by day. Add flights, hotels and activities to a timeline, then export to PDF or Word.",
  },
  {
    label: "Wallet",
    text: "Budget against spending, add expenses, see the category breakdown, and export CSV or PDF.",
  },
];

export default function Itinera() {
  return (
    <main>
      <CaseHero
        file="004"
        links={linksFor("itinera")}
        title="Itinera"
        tagline="Your journey, organized. Planning the day and the budget in one travel experience."
        meta={[
          { label: "Type", value: "Mobile travel planning app" },
          { label: "Platform", value: "Android" },
          { label: "Built with", value: "Kotlin · Jetpack Compose" },
          { label: "Context", value: "CP3406 Mobile Computing" },
        ]}
      />

      <CaseSection code="Problem" title="Travel planning is scattered">
        <Reveal className={c.text}>
          <p className={c.lede}>
            Trips are planned across too many apps, so the planning itself becomes the stressful part of the trip.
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

      <CaseSection code="Solution" title="One app for the whole trip" alt>
        <div className={c.tilt}>
          <TiltCards
            cards={features.map((f) => ({ code: f.code, title: f.title, items: f.items }))}
          />
        </div>
      </CaseSection>

      <CaseSection code="Key screens" title="Home, Itinerary and Wallet">
        <DeviceShowcase
          screens={[
            { image: "/projects/itinera/home.png", label: "Home" },
            { image: "/projects/itinera/itinerary.png", label: "Itinerary" },
            { image: "/projects/itinera/wallet.png", label: "Wallet" },
          ]}
        />
        <div className={c.grid}>
          {screens.map((sc) => (
            <Reveal key={sc.label} className={c.card}>
              <span className={c.cardNo}>{sc.label}</span>
              <p className={c.cardMeta}>{sc.text}</p>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className={s.note}>
            Changes to itineraries and expenses are reflected across the Home, Itinerary and Wallet screens.
          </p>
        </Reveal>
      </CaseSection>

      <CaseSection code="Outcome" title="A working MVP" alt>
        <Reveal className={c.text}>
          <p className={c.body}>
            The MVP covers the three core screens, budget tracking, PDF and CSV export, and PIN protection for travel
            documents. Encryption of stored documents is the next step.
          </p>
        </Reveal>
      </CaseSection>

      <NextFile slug="itinera" />
    </main>
  );
}
