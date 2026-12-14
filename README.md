# SVK-01 · Deep Field — Saketh Varma Kandakatla

A deep-space portfolio voyage. Scrolling flies the camera through a shader
nebula and starfield past ten stations: homeworld, Luna (About), a ringed
gas giant (Skills), three project planets, an asteroid belt
(Certifications), a nebula nursery (Education), the Sun (Resume) and a
black hole (Contact).

**Live:** https://saketh-varma06.github.io/saketh-varma-deep-field/

## Tech

- React + TypeScript + Vite
- Three.js — custom GLSL planet/nebula/sun/accretion-disk shaders,
  instanced asteroid belt, twinkling starfield, UnrealBloom post-processing
- GSAP ScrollTrigger + Lenis smooth scrolling
- One damped scroll value drives the camera along a single curve, synced
  to DOM station anchors — no competing timelines, no camera shake
- Recruiter view (press `R`) for a fast one-page professional sheet
- Reduced-motion support, WebGL fallback, mobile-specific composition

## Develop

```bash
npm install
npm run dev
npm run build
```

All content (projects, skills, certifications, education, links) lives in
`src/data.ts` and is verified against the original portfolio.
