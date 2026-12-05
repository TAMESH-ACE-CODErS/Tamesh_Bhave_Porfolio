# DARK APEX — Tamesh Bhave · Immersive 3D Interactive Portfolio

## Identity
- **Name:** TAMESH BHAVE (formerly **TAMEESH** — तमीश · Sanskrit: *Lord of Darkness / God of Night / The Moon*)
- **Surname:** BHAVE (भाव) — Marathi, from Sanskrit *bhāva/bhava* — emotion, feeling, state of being, existence
- **Pet name:** SAMADHNYA / SAMADHANAYA (समाधानाय) — Sanskrit dative of *Samādhāna* (समाधान) → "for peace of mind / solution / deep focus and contentment"

## Stack
React 18 · TypeScript · Vite · Tailwind CSS · Framer Motion · `@react-three/fiber` + `@react-three/drei` (Three.js) · Web Audio API · xlsx

## Features
- Animated intro reels (Cyberpunk `DARK APEX` for dark mode, Victory `THE CONQUEROR` for light mode) with compulsory Web Audio synthesis (sub-bass / fanfare).
- Hero with morphing name sequences, heritage etymology modal, scrolling marquee.
- Interactive 3D showcase: photo sequence → 3D face (cursor X-ray lens ~3cm / ~115px) → full-body 3D (scroll-driven rotation).
- Tech stack marquee with hover tooltips and brand-colored marks.
- Social / coding dock with live telemetry + 2-tap external redirect.
- Credentials certificate loop, books reading ledger, quotes wall, Excel/Sheets inquiry desk.

## Asset Conventions
- Portraits: `public/images/portraits/portrait-{1,2,3}.jpg` (standard) and `public/images/portraits/portrait-{1,2,3}wb.png` (background-free) — background-free variants prioritized for seamless themed blending.
- 3D models: `public/models/face-textured.glb`, `public/models/face-raw.glb`, `public/models/body-textured.glb`
- Certificates: glob source `src/images/certificate , acknoledgement , offer , etc letters/*.{png,jpg,jpeg,webp,gif}`

## Commands
```bash
npm run dev
npm run build
npm run preview
```

## Deployment
Deployed on Vercel (`vercel.json` SPA rewrite). Set `VITE_SHEETS_WEBHOOK_URL` for the Sheets inquiry sync.
