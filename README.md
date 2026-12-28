# Moonriders Motorsports — JECRC Foundation, Jaipur

Interactive 3D web showcase for Moonriders Motorsports, built with **Next.js 15**, **React 19**, **TypeScript**, **Three.js** (`@react-three/fiber` / `@react-three/drei`), **Framer Motion**, **Lenis**, and **Tailwind CSS**.

## Preview

![Moonriders Hero Preview](docs/hero-preview.png)

## Features & Architecture

- **Procedural 3D ATV (`components/ThreeATV.tsx`):** Interactive Three.js scene built from primitives (tubular roll cage, chassis, spinning spoked wheels, suspension arms, headlights/taillights, and spark particles) with pointer-driven tilt, client-only dynamic import (`ssr: false`), and an error boundary fallback.
- **Motion & Scroll Choreography (`Preloader.tsx`, `SectionDivider.tsx`, `CustomCursor.tsx`, `ParticleBackground.tsx`):** Lenis smooth scrolling paired with Framer Motion entrance animations and scroll-triggered section reveals.
- **Motorsports Showcase (`Vehicles.tsx`, `Achievements.tsx`, `CampusEvents.tsx`, `Gallery.tsx`, `Team.tsx`, `Contact.tsx`):** Tabbed vehicle specifications (`MR-XII Phantom`, `MR-IX Scorpion`, `MR-V Thunder`), competition history cards, campus event timeline, filterable gallery lightbox, and team/contact sections.

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework & Language** | Next.js 15, React 19, TypeScript |
| **3D Graphics** | Three.js, `@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing` |
| **Styling & Motion** | Tailwind CSS, Framer Motion, Lenis, Lucide React |
| **Typography** | Orbitron (display headings), Inter (body) |

## Quick Start

### Prerequisites
- Node.js 18+ (20 LTS recommended)
- npm

### Install & Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

## Project Structure

```text
Moonriders/
├── app/
│   ├── globals.css            # Global styles, animations, utilities
│   ├── layout.tsx             # Root layout and SEO metadata
│   ├── not-found.tsx          # Custom 404 page
│   └── page.tsx               # Main page orchestrator
├── components/
│   ├── Navbar.tsx             # Fixed navigation bar with mobile menu
│   ├── Hero.tsx               # Full-viewport hero with 3D ATV showcase
│   ├── ThreeATV.tsx           # Procedural Three.js ATV model
│   ├── ParticleBackground.tsx # Three.js particle backdrop
│   ├── CustomCursor.tsx       # Custom neon cursor trail
│   ├── Preloader.tsx          # Wheel ignition preloader
│   ├── About.tsx              # Team overview and stats
│   ├── Achievements.tsx       # Competition cards with 3D tilt
│   ├── Vehicles.tsx           # Tabbed vehicle showcase and specs
│   ├── Gallery.tsx            # Filterable gallery with lightbox
│   ├── CampusEvents.tsx       # Campus events timeline
│   ├── Team.tsx               # Team members grid
│   ├── Contact.tsx            # Contact form and details
│   ├── SectionDivider.tsx     # Animated tire-track section divider
│   └── Footer.tsx             # Footer with links and socials
├── docs/
│   └── hero-preview.png       # Desktop hero screenshot
├── lib/
│   └── utils.ts               # Tailwind class-merge utility
├── public/
│   └── images/                # Static image assets
├── next.config.mjs
├── tailwind.config.ts
└── package.json
```

## Design Tokens

| Token | Value | Usage |
| :--- | :--- | :--- |
| `--mr-black` | `#050505` | Page background |
| `--mr-dark` | `#0a0a0a` | Cards and inputs |
| `--mr-red` | `#e63939` | Primary accent |
| `--mr-orange` | `#f77f00` | Secondary accent |
| `--mr-gray` | `#1a1a1a` | Borders and subtle surfaces |
| `--mr-light` | `#f0f0f0` | Primary text |
