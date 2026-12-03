import { linksFor } from "@/content/projects";
import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { CaseHero, CaseSection, NextFile } from "@/components/case/Case";
import SignalPath from "@/components/case/SignalPath";
import s from "@/components/case/case.module.css";
import DeviceShowcase from "@/components/devices/DeviceShowcase";
import c from "./gamemuseum.module.css";

export const metadata: Metadata = { title: "Game Museum Kiosk — Case File 003 · Aye Chan Moe" };

export default function GameMuseum() {
  return (
    <main>
      <CaseHero
        pixel
        file="003"
        links={linksFor("game-museum")}
        title="Game Museum Kiosk"
        tagline="Turning a visitor's phone into a game controller."
        meta={[
          { label: "Type", value: "Interactive physical–digital experience" },
          { label: "Hardware", value: "Raspberry Pi kiosk" },
          { label: "Controller", value: "Visitor's smartphone" },
          { label: "Tech", value: "WebSockets · Responsive pixel UI" },
          { label: "Operation", value: "Zero-touch" },
        ]}
      />

      <CaseSection code="Interaction challenge" pixel>
        <Reveal>
          <ul className={s.nos}>
            <li>
              No <span>controller.</span>
            </li>
            <li>
              No <span>app download.</span>
            </li>
            <li>
              No <span>complicated setup.</span>
            </li>
          </ul>
        </Reveal>
        <Reveal className={c.text}>
          <p className={c.lede}>
            Visitors needed to interact with a public gaming kiosk using something they already had — their smartphone.
          </p>
        </Reveal>
      </CaseSection>

      <CaseSection code="System" title="From a tap to a retro game" alt pixel>
        <div className={s.signalWrap}>
          <SignalPath
            nodes={[
              { label: "Phone", kind: "device" },
              { label: "Touch controls", kind: "signal" },
              { label: "WebSocket", kind: "signal" },
              { label: "Raspberry Pi", kind: "device" },
              { label: "Kiosk", kind: "device" },
              { label: "Retro game", kind: "device" },
            ]}
          />
          <Reveal className={c.text} delay={120}>
            <p className={c.lede}>
              The visitor&rsquo;s phone becomes the controller.
            </p>
            <p className={c.body}>
              Touch input travels over a WebSocket connection to the Raspberry Pi running the kiosk, which drives the
              retro game on screen.
            </p>
          </Reveal>
        </div>
      </CaseSection>

      <CaseSection code="Design decisions" title="Why a phone, not a controller" alt pixel>
        <div className={c.grid}>
          {[
            {
              title: "Use the phone people already carry",
              text: "Visitors already have a touchscreen in their pocket, so the kiosk doesn't need a physical controller.",
            },
            {
              title: "Nothing to install",
              text: "The controller runs in the phone's browser, so there is no app download and no setup before playing.",
            },
            {
              title: "Touch input in real time",
              text: "A WebSocket connection carries each touch to the Raspberry Pi, so the game responds as the visitor presses.",
            },
            {
              title: "One retro style on both screens",
              text: "The phone interface and the kiosk share the pixel style, so the experience feels like one game.",
            },
          ].map((d, i) => (
            <Reveal key={d.title} delay={i * 80} className={c.card}>
              <span className={c.cardNo}>{String(i + 1).padStart(2, "0")}</span>
              <h3 className={c.cardTitle}>{d.title}</h3>
              <p className={c.cardText}>{d.text}</p>
            </Reveal>
          ))}
        </div>
      </CaseSection>

      <CaseSection code="The resulting interaction" title="Pick up your phone. Press start." pixel>
        <DeviceShowcase
          variant="retro"
          screens={[
            { image: "/projects/game-museum/controller.png", label: "Controller", fit: "contain" },
            { image: "/projects/game-museum/pixel-ui.png", label: "Home" },
            { image: "/projects/game-museum/kiosk.png", label: "Gameplay" },
          ]}
        />
      </CaseSection>

      <NextFile slug="game-museum" />
    </main>
  );
}
