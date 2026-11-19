import { linksFor } from "@/content/projects";
import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import TiltCards from "@/components/TiltCards";
import { CaseHero, CaseSection, NextFile } from "@/components/case/Case";
import s from "@/components/case/case.module.css";
import DeviceShowcase from "@/components/devices/DeviceShowcase";
import c from "./itinera.module.css";

export const metadata: Metadata = { title: "Itinera — Case File 004 · Aye Chan Moe" };

type Item = { title: string; items: string[] };

/* ---------- content (from the CP3406 Mobile Computing presentation) ---------- */

const painPoints = [
  "Flight, hotel and activity bookings are spread across different apps and spreadsheets.",
  "The result is stress, missed activities and overspending.",
  "Planning drains the excitement out of the trip itself.",
  "Bookings are easy to forget when tracking is poor.",
];

const whyNow = [
  {
    title: "Separate apps for everything",
    items: ["Travellers use a different app for every travel task."],
  },
  {
    title: "Expectation of one app",
    items: ["Travellers increasingly expect one all-in-one app to manage their whole trip."],
  },
  {
    title: "Calm and clarity",
    items: [
      "Cross-platform planning tools like Itinera bring structure to modern travel, which has grown rapidly since the post-pandemic era.",
    ],
  },
];

const users: Item[] = [
  {
    title: "Independent travellers",
    items: ["Plan their own trips.", "Aged roughly 25 to 45, mainly for leisure or short getaways."],
  },
  {
    title: "Tech-savvy travellers",
    items: ["Use mobile apps daily to manage their travel."],
  },
  {
    title: "Business travellers",
    items: ["Managing tight schedules and last-minute bookings."],
  },
  {
    title: "Families planning vacations",
    items: ["Need better coordination across the whole group."],
  },
];

const personas = [
  {
    name: "Suzy Gomez",
    meta: "29 · Sales Manager",
    behaviour:
      "Plans two to three trips a year with her partner, using several apps for flights, hotels and expenses. She enjoys planning but often feels disorganized.",
    obstacles: "Uses too many apps, misses bookings and struggles to track expenses.",
    goal: "A stress-free, well-organized planning app that includes every feature she needs.",
  },
  {
    name: "Peter Fisher",
    meta: "45 · Product Manager",
    behaviour:
      "Travels often for business and family trips. Books flights and hotels on different platforms and forgets to save confirmations.",
    obstacles: "Busy schedules lead to last-minute bookings, date confusion and lost receipts.",
    goal: "A simple tool that keeps booking details and expenses organized automatically.",
  },
];

const competitors = [
  {
    name: "Wanderlog",
    strengths: [
      "Travel suggestions, including ones made by other travellers.",
      "Local transport and food recommendations.",
    ],
    weaknesses: [
      "Offline access is only available in the paid version.",
      "The interface can feel cluttered for new users.",
    ],
    gap: [
      "Offline PDF downloads of itineraries for free users.",
      "Easy navigation with a minimal, distraction-free interface.",
    ],
  },
  {
    name: "TripIt",
    strengths: [
      "Itineraries generated automatically from confirmation emails and calendar integration.",
      "PIN-protected document storage.",
    ],
    weaknesses: [
      "No local attraction information (sights, cuisine, transport).",
      "Many features are only available on the Pro plan.",
    ],
    gap: [
      "Travel discovery and budget planning.",
      "Free team itinerary collaboration.",
    ],
  },
];

const keyFeatures: Item[] = [
  {
    title: "Smart travel management",
    items: [
      "Coordinated group planning.",
      "Safe lockups for passports, tickets and visas.",
      "Booking and deadline reminders.",
    ],
  },
  {
    title: "Financial clarity",
    items: [
      "Built-in expense tracker and trip budgeting.",
      "Visualise and categorise spending.",
      "Keeps travel expenses transparent and controlled.",
    ],
  },
  {
    title: "Discovery and assistance",
    items: [
      "Itineraries and guides shared by other travellers.",
      "Recommendations on food and attractions.",
      "Live notifications and map features to navigate.",
    ],
  },
  {
    title: "User experience",
    items: ["Simple, user-friendly navigation.", "Download itineraries as PDFs to use offline."],
  },
];

const screens = [
  {
    label: "Home",
    text: "Everything in one calm dashboard: trip overview, quick actions, today's schedule, trip budget and travel documents.",
  },
  {
    label: "Itinerary",
    text: "Plan day by day with clear actions. Add flights, hotels and activities to a daily timeline, then export to PDF or Word.",
  },
  {
    label: "Wallet",
    text: "Stay on budget as you travel: budget against spending, add expenses, see the category breakdown, and export CSV or PDF.",
  },
];

const componentTrees: Item[] = [
  {
    title: "Home screen",
    items: [
      "Scaffold → LazyColumn",
      "TripSummaryCard (Row: Text + Badge)",
      "QuickActionsCard (LazyRow of action chips)",
      "TodayScheduleCard (Column of schedule items)",
      "TripBudgetCard (Texts + progress indicator + LazyRow)",
      "TravelDocsCard (document rows + Open buttons)",
    ],
  },
  {
    title: "Itinerary screen",
    items: [
      "Scaffold → LazyColumn",
      "AddItemCard (type menu, title, date and time pickers, location, confirmation, notes, Add Item)",
      "DaySection (repeated): section header + ItineraryItemCard",
      "ItineraryItemCard: texts + action chips (Map, Ticket, Done, Delete)",
    ],
  },
  {
    title: "Wallet screen",
    items: [
      "Scaffold → LazyColumn",
      "BudgetCard (spent vs budget, currency dropdown, progress bar)",
      "AddExpenseCard (amount, category, date, note, Add Expense)",
      "CategoryBreakdownCard (LazyRow of category circles)",
      "RecentExpensesCard (expense rows + CSV and PDF export)",
    ],
  },
];

const challenges: Item[] = [
  {
    title: "Date and time pickers",
    items: ["Keep the UI clean, but add extra state management."],
  },
  {
    title: "Long lists",
    items: ["LazyColumn gives smoother scrolling and reduces animation."],
  },
  {
    title: "Keeping form input",
    items: ["rememberSaveable and ViewModel keep form inputs when switching tabs."],
  },
  {
    title: "Currency precision",
    items: ["Amounts are stored in cents for precision, with a little extra setup work."],
  },
  {
    title: "Brand colours",
    items: ["A fixed palette gives a stronger identity but is less flexible than dynamic colour."],
  },
  {
    title: "Exporting files",
    items: ["PDF and CSV export runs in the background, so the UI stays responsive, but the code is more complex."],
  },
];

const timeline = [
  { week: "Week 1", focus: "Android and Kotlin fundamentals", text: "Set up Android Studio, created the base project and explored Jetpack Compose with simple UI elements." },
  { week: "Week 2", focus: "Jetpack Compose basics", text: "Built the early layouts for the Home, Itinerary and Wallet screens using Column, Row and Card." },
  { week: "Week 3", focus: "Material Design and UI planning", text: "Finalised the colour palette, fonts and icons in Figma, with attention to accessibility and visual balance." },
  { week: "Week 4", focus: "App architecture and navigation", text: "Linked all screens with Compose Navigation and structured composables for clean code." },
  { week: "Week 5", focus: "Feature development: Itinerary", text: "Added trip input fields, date and time pickers, and a daily timeline for activities and bookings." },
  { week: "Week 6", focus: "Feature development: Wallet", text: "Implemented budget tracking and expense categories with a progress bar and currency handling." },
  { week: "Week 7", focus: "Local storage and data handling", text: "Simulated a Room database with mock trip and expense data to test the data flow." },
  { week: "Week 8", focus: "Debugging and optimisation", text: "Tested layouts on different devices, fixed spacing and alignment, and improved performance." },
  { week: "Week 9", focus: "Export and security features", text: "Built PDF and CSV export and added PIN-based protection for travel documents." },
  { week: "Week 10", focus: "App showcase and final review", text: "Completed final debugging and code cleanup, and checked that the main features work smoothly." },
];

const branches = [
  { name: "main", use: "Final build" },
  { name: "ui-design", use: "Styling updates" },
  { name: "expense-tracker", use: "Wallet and budget features" },
  { name: "debug-fixes", use: "Debugging and bug fixes" },
];

const plannedFeatures = [
  "Encryption for stored travel documents (the MVP uses a local PIN lock)",
  "Live notifications and map navigation",
  "Recommendations from other travellers' itineraries and guides",
];

function toCards(list: Item[]) {
  return list.map((it, i) => ({ code: String(i + 1).padStart(2, "0"), title: it.title, items: it.items }));
}

export default function Itinera() {
  return (
    <main>
      <CaseHero
        file="004"
        links={linksFor("itinera")}
        title="Itinera"
        tagline="Your journey, organized. Planning the day and the budget in one travel experience."
        meta={[
          { label: "Type", value: "Mobile travel planning application" },
          { label: "Platform", value: "Android" },
          { label: "Built with", value: "Kotlin · Jetpack Compose · Material Design" },
          { label: "Context", value: "CP3406 Mobile Computing · Assessment 1" },
          { label: "Focus", value: "Home · Itinerary · Wallet" },
        ]}
      />

      <CaseSection code="Problem" title="Travellers feel overwhelmed">
        <Reveal className={c.text}>
          <p className={c.lede}>
            Trip details are scattered across apps and spreadsheets, so planning a trip creates more stress than
            excitement.
          </p>
        </Reveal>
        <Reveal>
          <ul className={c.problems}>
            {painPoints.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </Reveal>
      </CaseSection>

      <CaseSection code="Why it matters" title="From chaos to clarity" alt>
        <div className={c.grid}>
          {whyNow.map((w, i) => (
            <Reveal key={w.title} delay={i * 80} className={c.card}>
              <span className={c.cardNo}>{String(i + 1).padStart(2, "0")}</span>
              <h3 className={c.cardTitle}>{w.title}</h3>
              <p className={c.cardMeta}>{w.items[0]}</p>
            </Reveal>
          ))}
        </div>
      </CaseSection>

      <CaseSection code="Target users" title="Who it is designed for">
        <div className={c.tilt}>
          <TiltCards cards={toCards(users)} />
        </div>
        <Reveal>
          <p className={c.label}>Common pain points</p>
          <ul className={c.bullets}>
            <li>Struggle to organize bookings across different apps.</li>
            <li>Forget bookings and activities because tracking is poor.</li>
            <li>Feel stressed while organizing all the travel activities.</li>
          </ul>
        </Reveal>
      </CaseSection>

      <CaseSection code="Personas" title="Two people I designed for" alt>
        <div className={c.grid}>
          {personas.map((p, i) => (
            <Reveal key={p.name} delay={i * 80} className={c.card}>
              <span className={c.cardNo}>Persona {i + 1}</span>
              <h3 className={c.cardTitle}>{p.name}</h3>
              <p className={c.cardMeta}>{p.meta}</p>
              <p className={s.note}>
                <strong>Behaviour.</strong> {p.behaviour}
              </p>
              <p className={s.note}>
                <strong>Obstacles.</strong> {p.obstacles}
              </p>
              <p className={s.note}>
                <strong>Goal.</strong> {p.goal}
              </p>
            </Reveal>
          ))}
        </div>
      </CaseSection>

      <CaseSection code="Competitor analysis" title="Where existing apps fall short">
        <Reveal className={c.text}>
          <p className={c.body}>
            I compared two popular travel apps, Wanderlog and TripIt. Both make planning easier, but neither fully
            brings together itinerary, expense tracking and offline access. Itinera aims to fill those gaps in one
            platform.
          </p>
        </Reveal>
        <div className={c.grid}>
          {competitors.map((k, i) => (
            <Reveal key={k.name} delay={i * 80} className={c.card}>
              <span className={c.cardNo}>Competitor {i + 1}</span>
              <h3 className={c.cardTitle}>{k.name}</h3>
              <p className={c.subhead}>Strengths</p>
              <ul className={c.bullets}>
                {k.strengths.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <p className={c.subhead}>Weaknesses</p>
              <ul className={c.bullets}>
                {k.weaknesses.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <p className={c.subhead}>How Itinera fills the gap</p>
              <ul className={c.bullets}>
                {k.gap.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </CaseSection>

      <CaseSection code="Key features" title="Four areas of Itinera" alt>
        <div className={c.tilt}>
          <TiltCards cards={toCards(keyFeatures)} />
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
          {screens.map((sc, i) => (
            <Reveal key={sc.label} delay={i * 80} className={c.card}>
              <span className={c.cardNo}>{sc.label}</span>
              <p className={c.cardMeta}>{sc.text}</p>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className={s.note}>
            Changes made to itineraries and expenses are reflected across the connected Home, Itinerary and Wallet
            screens.
          </p>
        </Reveal>
        <Reveal>
          <div className={s.state} aria-label="Home, Itinerary and Wallet share one state">
            <div className={s.stateNode}>
              Home <i />
            </div>
            <div className={s.stateNode}>
              Itinerary <i />
            </div>
            <div className={s.stateNode}>
              Wallet <i />
            </div>
            <div className={s.stateBus}>Shared state · reusable Compose components</div>
          </div>
        </Reveal>
      </CaseSection>

      <CaseSection code="Architecture" title="How each screen is built" alt>
        <Reveal className={c.text}>
          <p className={c.body}>
            Each screen is a Scaffold around a LazyColumn, split into small composable cards. This keeps the code
            easier to read and reuse.
          </p>
        </Reveal>
        <div className={c.tilt}>
          <TiltCards cards={toCards(componentTrees)} />
        </div>
      </CaseSection>

      <CaseSection code="Challenges and trade-offs" title="Decisions I had to weigh">
        <div className={c.tilt}>
          <TiltCards cards={toCards(challenges)} />
        </div>
      </CaseSection>

      <CaseSection code="Timeline" title="Ten weeks, from setup to showcase" alt>
        <ol className={c.timeline}>
          {timeline.map((t, i) => (
            <Reveal as="li" key={t.week} delay={i * 40} className={c.week}>
              <span className={c.weekNo}>{t.week}</span>
              <span className={c.weekFocus}>{t.focus}</span>
              <p className={c.weekText}>{t.text}</p>
            </Reveal>
          ))}
        </ol>
        <Reveal>
          <p className={c.label}>Milestones</p>
          <ul className={c.milestones}>
            <li>Wireframe ready · Week 3</li>
            <li>MVP completed · Week 6</li>
            <li>Testing completed · Week 8</li>
          </ul>
        </Reveal>
      </CaseSection>

      <CaseSection code="Version control" title="How I organised the code">
        <Reveal className={c.text}>
          <p className={c.body}>
            I used a separate branch for each area of work, and committed regularly with clear messages so progress was
            easy to follow.
          </p>
        </Reveal>
        <Reveal>
          <ul className={c.branches}>
            {branches.map((b) => (
              <li key={b.name}>
                <code>{b.name}</code>
                <span>{b.use}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </CaseSection>

      <CaseSection code="Outcome" title="A working MVP and what comes next" alt>
        <Reveal className={c.text}>
          <p className={c.lede}>
            The MVP covers the three core screens, budget tracking, PDF and CSV export, and PIN protection for travel
            documents.
          </p>
        </Reveal>
        <Reveal>
          <p className={c.label}>Planned features, as listed in the project presentation</p>
          <ul className={c.chips}>
            {plannedFeatures.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </Reveal>
      </CaseSection>

      <NextFile slug="itinera" />
    </main>
  );
}
