# 🏁 Moonriders Motorsports — JECRC Foundation, Jaipur

> Interactive 3D college motorsports showcase featuring a procedural Three.js ATV model, telemetry/achievements sections, and smooth scroll choreography.
> Built with Next.js 15, React 19, TypeScript, Tailwind CSS, Framer Motion, Three.js & Lenis.

![Moonriders](https://img.shields.io/badge/MOONRIDERS-JECRC-e63939?style=for-the-badge&logo=data:image/svg+xml;base64,...)

## 📸 Preview

![Moonriders Hero Preview](docs/hero-preview.png)

---

## 🚀 Quick Start

### Prerequisites
- **Node.js 18+** (recommended: 20 LTS)
- **npm** or **pnpm**

### Install & Run

```bash
# 1. Install dependencies
npm install

# 2. Start dev server (with Turbopack)
npm run dev

# 3. Open in browser
# → http://localhost:3000
```

### Build for Production

```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
moonriders-website/
├── app/
│   ├── globals.css          # Global styles, animations, utilities
│   ├── layout.tsx           # Root layout with SEO metadata
│   └── page.tsx             # Main page orchestrator
├── components/
│   ├── Navbar.tsx            # Fixed navigation with mobile menu
│   ├── Hero.tsx              # Full-viewport hero with 3D ATV + video bg
│   ├── ThreeATV.tsx          # Interactive procedural 3D ATV model
│   ├── ParticleBackground.tsx # Floating particle system (Three.js)
│   ├── CustomCursor.tsx      # Glowing neon cursor with trail
│   ├── Preloader.tsx         # Spinning wheel preloader
│   ├── About.tsx             # About section with stats
│   ├── Achievements.tsx      # Achievement cards with 3D tilt + confetti
│   ├── Vehicles.tsx          # Vehicle showcase with tabs & specs
│   ├── Gallery.tsx           # Masonry grid gallery with lightbox
│   ├── CampusEvents.tsx      # Timeline-style events
│   ├── Team.tsx              # Team members grid
│   ├── Contact.tsx           # Contact form + info
│   ├── SectionDivider.tsx    # Animated tire skid marks
│   └── Footer.tsx            # Full footer with socials
├── lib/
│   └── utils.ts              # cn() utility for Tailwind class merging
├── public/
│   └── images/               # ← ADD YOUR IMAGES HERE
├── next.config.mjs
├── tailwind.config.ts
├── tsconfig.json
├── postcss.config.mjs
└── package.json
```

---

## 🖼️ Adding Your Images

Replace placeholder images in the `public/images/` directory:

```
public/
└── images/
    ├── hero-poster.jpg              # Hero section fallback poster
    ├── og-image.jpg                 # Open Graph image (1200×630)
    ├── favicon.ico                  # Site favicon
    ├── about-team.jpg               # About section team photo
    ├── vehicle-phantom.jpg          # MR-XII Phantom ATV photo
    ├── vehicle-scorpion.jpg         # MR-IX Scorpion ATV photo
    ├── vehicle-thunder.jpg          # MR-V Thunder formula car photo
    ├── gallery/
    │   ├── img-01.jpg through img-12.jpg   # Gallery images
    └── team/
        ├── dr-manoj-gupta.jpg
        ├── virendra-singh.jpg
        ├── akhilesh-barnala.jpg
        └── placeholder.jpg          # Default team member avatar
```

**Image recommendations:**
- Hero poster: 1920×1080, dark, dramatic
- Gallery images: minimum 800px wide, JPG/WebP
- Team photos: square aspect ratio, 400×400+
- OG image: exactly 1200×630

---

## 🎮 Adding a Real 3D GLTF Model

The current ATV is built procedurally with Three.js primitives. To use a real `.glb`/`.gltf` model:

1. **Export your model** from Blender/SolidWorks as `.glb` (binary GLTF)
2. **Place it** in `public/models/atv.glb`
3. **Update `components/ThreeATV.tsx`:**

```tsx
import { useGLTF } from "@react-three/drei";

function ATVModel() {
  const { scene } = useGLTF("/models/atv.glb");
  const groupRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y =
        state.clock.elapsedTime * 0.3 + pointer.x * 0.5;
      groupRef.current.rotation.x = pointer.y * 0.15;
    }
  });

  return (
    <group ref={groupRef}>
      <primitive object={scene} scale={1.5} />
    </group>
  );
}

// Preload
useGLTF.preload("/models/atv.glb");
```

4. **Optimize** with [gltf-transform](https://gltf-transform.donmccurdy.com/) or [glTF Pipeline](https://github.com/CesiumGS/gltf-pipeline) to reduce file size.

---

## 🚀 Deploy to Vercel

### One-Click Deploy
1. Push this project to a GitHub repository
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your repository
4. Framework: **Next.js** (auto-detected)
5. Click **Deploy**

### CLI Deploy
```bash
npm i -g vercel
vercel
```

### Environment Variables (if needed)
No environment variables required for the static version. If you add a backend contact form, add:
```
SMTP_HOST=...
SMTP_USER=...
SMTP_PASS=...
```

---

## 🎨 Design System

| Token | Value | Usage |
|-------|-------|-------|
| `--mr-black` | `#050505` | Background |
| `--mr-dark` | `#0a0a0a` | Cards, inputs |
| `--mr-red` | `#e63939` | Primary accent |
| `--mr-orange` | `#f77f00` | Secondary accent |
| `--mr-gray` | `#1a1a1a` | Borders, subtle bg |
| `--mr-light` | `#f0f0f0` | Text |

**Typography:**
- Headings: **Orbitron** (Google Fonts)
- Body: **Inter** (Google Fonts)

---

## ⚡ Performance

- **Turbopack** dev server for instant HMR
- **Dynamic imports** for Three.js components (no SSR)
- **Lenis** smooth scrolling at 60fps
- **Framer Motion** scroll-triggered animations with `useInView`
- **Image optimization** via Next.js `<Image>` (when using real images)
- Custom scrollbar, cursor, and effects are GPU-accelerated

---

## 📄 License

This project is built for **Moonriders Motorsports Club, JECRC Foundation, Jaipur**.
All rights reserved.

---

<p align="center">
  Made with ❤️🔥 and 200+ horsepower
</p>
