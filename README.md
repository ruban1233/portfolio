# portfolio

Cinematic interactive AI developer portfolio for **SHANTHASHRUBAN T (Santhas — Developer 2.0)** built with Next.js App Router, TypeScript, Tailwind CSS, and GSAP ScrollTrigger.

## Highlights

- **Cinematic Scroll Homepage (`/`):** Multi-scene synchronized laboratory-to-portal progression, interactive skills & project modules, automatic 8s AI introduction overlay, and synchronous `"Watch Intro"` replay.
- **Interactive About Experience (`/about`):** Centered holographic developer profile with 8 clickable Magic Box modules (About Me, Technical Skills, Experience, Interests, Education, Projects, NCC & Achievements, Contact), bottom-sheet mobile layout, accessible Escape/backdrop dismissal, and downloadable résumé PDF.
- **Persistent Global Audio Engine:** Centralized `AudioContext` (`ai_assistant_sound_enabled` in `localStorage`) synchronizing `<AudioToggle />` across routes, auto-intro, modals, and Magic Box sound effects while respecting real browser autoplay policies.

## Local Development

```bash
npm install
npm run dev
```

For a production build:

```bash
npm run build
npm run start
```
