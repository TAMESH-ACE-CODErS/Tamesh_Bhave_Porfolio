# DARK APEX — Tamesh Bhave · Immersive 3D Interactive Portfolio

Silver-on-onyx portfolio for a full-stack & applied-AI engineer. Built as a
zero-cost static app: React + Vite + Three.js, with all motion, audio and data
layers running client-side.

## Identity
- **Name:** TAMESH BHAVE (formerly **TAMEESH** — तमीश · Sanskrit: *Lord of Darkness / God of Night / The Moon*)
- **Surname:** BHAVE (भाव) — Marathi, from Sanskrit *bhāva/bhava* — emotion, feeling, state of being, existence
- **Pet name:** SAMADHNYA / SAMADHANAYA (समाधानाय) — Sanskrit dative of *Samādhāna* (समाधान) → "for peace of mind / solution / deep focus and contentment"

## Stack
React 18 · TypeScript · Vite · Tailwind CSS · Framer Motion ·
`@react-three/fiber` + `@react-three/drei` (Three.js) · Web Audio API ·
`simple-icons` · xlsx

Typography: **Italiana** (editorial display) + **Space Grotesk** (telemetry),
with Great Vibes / Dancing Script for signatures and Calibri for body copy.

## Experience

### 1. Boot reel
- Exactly **5 seconds**, five narrative beats, no mute control.
- Full-bleed onyx/silver base from `t = 0`, so nothing behind the overlay can bleed through.
- 5.5 cm (~208 px) architectural tile choreography, scan line, apex monogram.
- Compulsory Web Audio score per theme; if the browser blocks autoplay, the reel runs silently and the score unlocks on the first gesture.
- Tap, click or any key skips the reel.

### 2. Navigation
- Scroll-spy active-section highlight with shared layout animation.
- Live scroll-progress bar and section telemetry (`code — label · %`).
- Mobile horizontal quick-jump strip.
- Theme toggle and a single skip link for keyboard users.

### 3. Hero — three zones
- **Left:** portrait / 3D stage. Tap cycles **Photo → 3D Face → 3D Body → Photo**.
- **Centre:** morphing identity, etymology badge, roles marquee, CTAs.
- **Right:** dedicated live 3D viewport with model tabs and telemetry.

Portrait interactions:
- Hover or horizontal swipe performs a **coin-toss flip** between `1wb / 2wb / 3wb` portraits.
- Auto-advances every 2.8 s until the user interacts.
- Tap advances the stage; buttons and arrow keys provide the same controls.

3D interactions:
- **Face:** cursor-following ~115 px lens reveals the raw wireframe inside a silver ring.
- **Body:** scroll rotates the model (down = clockwise, up = counter-clockwise), stays orbitable, and remains mounted as a floating **Body Companion** while the stage is set to body.
- GLTF scenes are cloned with `SkeletonUtils`, so the same cached model can render in several canvases safely.

### 4. Work, stack & skills
- Project cards, GitHub telemetry, resume viewer.
- Continuous tech marquee using official **Simple Icons** brand marks and colors (custom vectors only where no official mark exists: VS Code, OpenCode CLI, MCP, Agent Skills).
- Subtle per-icon float/pulse motion.
- Hover, focus or tap always keeps a full description card pinned: what it is, how Tamesh uses it, and an official docs/download link.
- Skills are grouped by capability, with roadmap badges.

### 5. Credentials, books & contact
- Credentials marquee auto-indexes both certificate folders; cards open a modal viewer. Dates are parsed from file names.
- Reading ledger renders real book-cover compositions: spine, foil frame, paper grain, status stamp, and a typographic fallback edition.
- Social matrix, quotes wall, and an xlsx/Sheets inquiry desk.

## Asset Conventions

### Portraits
Canonical files (preferred):
- `public/images/portraits/1wb.png`, `2wb.png`, `3wb.png` — background-free
- `public/images/portraits/1.jpg`, `2.jpg`, `3.png` — full-frame support

Legacy names remain supported as fallbacks:
- `public/images/portraits/portrait-{1,2,3}wb.png`
- `public/images/portraits/portrait-1.jpg`, `portrait-2.jpg`, `portrait-3.png`

The resolver is in `src/data/heroAssets.ts`; every candidate is tried in order
and a monogram fallback is shown if none load.

### 3D models
- `public/models/face-textured.glb`
- `public/models/face-raw.glb`
- `public/models/body-textured.glb`

### Book covers (optional)
Drop a cover into either location using the book slug:
- `src/images/books/<slug>.jpg` (bundled and hashed by Vite — preferred)
- `public/images/books/<slug>.jpg`

Supported: `jpg`, `jpeg`, `png`, `webp`, `avif`. Existing slugs: `deep-work`,
`atomic-habits`, `the-design-of-everyday-things`, `meditations`, `the-alchemist`.
If no file loads, the typographic composition is used — nothing breaks.

### Certificates
Both folders are unioned and auto-globbed:
- `src/assets/certificates/*` (preferred)
- `src/images/certificate , acknoledgement , offer , etc letters/*` (legacy)

Supported: `png`, `jpg`, `jpeg`, `webp`, `gif`. Include a month and/or year in
the filename (`AWS-Cloud-Practitioner-March-2025.png`) to populate the script date.
Resume/CV images in the legacy folder are filtered out of the certificate ledger.

### Resume
- Served from `public/resumes/tamesh-bhave-resume.pdf`; the source copy lives in
  `src/resume/Tamesh resume.pdf`. Replace both when the resume changes.

## Project Structure
```text
src/
  audio/          Web Audio reel + SFX synthesis
  components/
    hero/         Hero stage machine, portrait/face/body stages, companion
    layout/       TopNav, ambient dock, footer
    reels/        5-second intro reel
    tech/         Simple Icons brand marks
    ui/           Modal, script text
  data/           Identity, projects, skills, books, hero assets
  features/
    bookshelf/    Cover resolver + reading ledger
    credentials/  Certificate glob + ledger
    social/       Social matrix, contact desk, quotes
    work/         Projects, GitHub panel, tech dock, resume
  hooks/          Scroll spy
  3d/             Face/body Three.js stages, scene cloning
```

## Commands
```bash
npm install
npm run dev
npm run build
npm run preview
```

## Deployment
Static build, deployed on Vercel (`vercel.json` SPA rewrite).

Set `VITE_SHEETS_WEBHOOK_URL` to enable inquiry sync from the contact sheet
(xlsx remains the offline fallback). Without it, the form stays local.

## Accessibility & Performance
- Keyboard skip link, focus-visible rings and `aria-current` navigation.
- `prefers-reduced-motion` disables marquees, floats, scan lines and sheen.
- Missing images/models degrade gracefully to monograms, type and fallbacks.
- No external runtime services are required for the core experience.
