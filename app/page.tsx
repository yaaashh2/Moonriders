"use client";

import { useEffect, useState, Component, type ReactNode, type ErrorInfo } from "react";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Achievements from "@/components/Achievements";
import Vehicles from "@/components/Vehicles";
import Gallery from "@/components/Gallery";
import CampusEvents from "@/components/CampusEvents";
import Team from "@/components/Team";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Preloader from "@/components/Preloader";
import SectionDivider from "@/components/SectionDivider";
import CustomCursor from "@/components/CustomCursor";
import Lenis from "lenis";

// Error boundary to prevent Three.js / WebGL crashes from killing the page
class ErrorBoundary extends Component<
  { children: ReactNode; fallback?: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode; fallback?: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("ErrorBoundary caught:", error, info);
  }
  render() {
    if (this.state.hasError) return this.props.fallback ?? null;
    return this.props.children;
  }
}

// Dynamically import particle background (heavy, client-only)
const ParticleBackground = dynamic(
  () => import("@/components/ParticleBackground"),
  { ssr: false }
);

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Preloader timeout
    const timer = setTimeout(() => setLoading(false), 2800);

    return () => {
      lenis.destroy();
      clearTimeout(timer);
    };
  }, []);

  if (!mounted) {
    return (
      <div className="fixed inset-0 bg-mr-black z-[99999] flex items-center justify-center">
        <div className="wheel-spin" />
      </div>
    );
  }

  return (
    <>
      {loading && <Preloader />}
      <CustomCursor />
      <ErrorBoundary>
        <ParticleBackground />
      </ErrorBoundary>
      <Navbar />
      <main>
        <ErrorBoundary>
          <Hero />
        </ErrorBoundary>
        <SectionDivider />
        <About />
        <SectionDivider />
        <Achievements />
        <SectionDivider />
        <Vehicles />
        <SectionDivider />
        <Gallery />
        <SectionDivider />
        <CampusEvents />
        <SectionDivider />
        <Team />
        <SectionDivider />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
