# Aye Chan Moe — Product Portfolio

Next.js (App Router) + TypeScript + CSS Modules. No UI libraries.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Before publishing

Edit `src/content/site.ts` — email, LinkedIn and GitHub are placeholders (`TODO`).

## Media slots

Every image/video is an intentional empty slot that shows **SCREEN / COMING SOON**
until a file exists at its path. Drop files into `public/` with these names — no code changes needed.

| Where | Path |
|---|---|
| ID card portrait | `/portrait.jpg` |
| Résumé download | `/resume.pdf` |
| Work list covers | `/projects/{pikfolio,pastaria,game-museum,itinera}/cover.png` |
| Pikfolio desktop | `/projects/pikfolio/desktop-hero.png` |
| Pikfolio phones | `/projects/pikfolio/{dashboard,portfolio,explore}.png` |
| Pastaria phones | `/projects/pastaria/{menu,details,cart,checkout}.png` |
| Game Museum handhelds | `/projects/game-museum/{controller,pixel-ui,kiosk}.png` |
| Itinera phones | `/projects/itinera/{home,itinerary,add-activity,wallet}.png` |
| Finding Me render | `/playground/finding-me.mp4` (+ optional `finding-me-poster.jpg`) |

Phone screenshots fill the screen with `object-fit: cover` — portrait images around 9:19.5 (e.g. 1170×2532) fit best.

## Key components

- `components/IDCard.tsx` — hanging lanyard card: spring/gravity physics, drag + throw, pointer tilt,
  flip, and the IDENTITY VERIFIED → ACCESS GRANTED transition. `variant="contact"` for the contact page.
- `components/devices/` — `PhoneMockup` (modern / retro), `BrowserMockup`, `ProjectPhone`, `DeviceShowcase`
  (fanned phones on desktop, swipe carousel on mobile).
- `components/MediaSlot.tsx` — image/video with the labelled placeholder fallback.
- `components/case/` — case-study building blocks (header, flows, iteration timeline, scroll-drawn signal path).
- `content/` — site details and project list.
