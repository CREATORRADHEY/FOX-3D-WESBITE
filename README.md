<div align="center">
  <h1 align="center">Fox 3D Website<br/>(React Agency Portfolio)</h1>
  <p align="center">
    An immersive, <strong>Awwwards-winning level</strong> digital experience operating at the intersection of design, physics, and creative technology.
  </p>
  <p align="center">
    <a href="https://react.dev">React 19</a> • 
    <a href="https://threejs.org/">Three.js</a> • 
    <a href="https://gsap.com/">GSAP</a> • 
    <a href="https://github.com/darkroomengineering/lenis">Lenis</a>
  </p>
</div>

<br/>

## 🏆 The Experience

This repository is a god-tier technical demonstration of a modern, monolithic web aesthetic. It moves past generic components and focuses entirely on physics-based choreography, WebGL distortions, and cinematic micro-interactions.

### God-Tier Features

- 🐾 **Reactive 3D Subject:** A full skeletal 3D model managed by React Three Fiber (R3F) that acts as the site's focal point. It mathematically tracks the user's cursor using `useFrame` interpolation, creating a "living" hero presence over a deep-space particle system.
- 💧 **WebGL Liquid Distortion:** Portfolio items trigger custom GLSL shader materials. On hover, project images are revealed through a sophisticated, 60fps liquid ripple-wipe distortion effect instead of standard CSS fades.
- 🧲 **Magnetic DOM Cursor Physics:** The default OS hardware cursor has been nuked. In its place is a highly performant `mix-blend-mode: difference` cursor entirely driven by GSAP's `quickTo` spring physics. Interactive UI elements (navigation rails, CTA pills) act as magnets, physically dragging themselves toward the cursor bounds as you approach them.
- ♾️ **Kinetic Smooth-Scroll Architecture:** The entire site is bound by `Lenis` smooth-scrolling physics. We employ infinite horizontal Marquee bands that track your scroll velocity; scrolling faster aggressively skews and accelerates the text band.
- 📖 **Scroll-Scrubbing Typography:** The Manifesto section features GSAP `SplitType` text reveals that are completely scrubbed to your scroll position. The characters physically light up pixel-by-pixel as you scroll down the page.
- 🗂️ **Immersive Overlay Modals:** Clicking a project halts the application's global scroll logic, and triggers a full-screen GSAP `clip-path` takeover, plunging you directly into the case study. 

<br/>

## ⚙️ The Tech Stack

This project was engineered to hit a locked 60/120 FPS on high-refresh-rate premium displays. 

- **Frontend Core:** React 19 + Vite
- **3D Pipeline:** Three.js, React Three Fiber (R3F), `@react-three/drei`
- **Animation & Physics:** GSAP (ScrollTrigger), Split-Type
- **Scroll Hijacking:** Lenis Smooth Scroll Engine

<br/>

## 🚀 Getting Started

If you want to spin up this experience locally, follow these steps.

**1. Clone the repository**
```bash
git clone https://github.com/CREATORRADHEY/FOX-3D-WESBITE.git
cd FOX-3D-WESBITE
```

**2. Install Dependencies**
```bash
npm install
```

**3. Launch the Server**
```bash
npm run dev
```
Navigate to `http://localhost:5173`. We highly recommend experiencing the site on a desktop environment with a capable discrete GPU to feel the full effects of the WebGL shaders and magnetic tracking.

<br/>

## 🐾 Easter Eggs

If you think you've seen everything, hover your mouse over the 3D Dog and click it three times rapidly. (We warned you about the physics).

---

<p align="center">
  <i>"We don't build websites; we architect immersive environments that breathe, listen, and react."</i>
</p>
