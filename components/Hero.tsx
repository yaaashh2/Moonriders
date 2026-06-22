"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import dynamic from "next/dynamic";

const ThreeATV = dynamic(() => import("@/components/ThreeATV"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="wheel-spin" />
    </div>
  ),
});

export default function Hero() {
  const scrollToAbout = () => {
    const el = document.querySelector("#about");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative w-full h-screen overflow-hidden flex items-center justify-center"
    >
      {/* ── VIDEO BACKGROUND ── */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="video-bg"
        >
          {/* Free stock racing video — replace with your own */}
          <source
            src="https://cdn.pixabay.com/video/2020/07/30/45349-445042677_large.mp4"
            type="video/mp4"
          />
        </video>
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-mr-black/80 via-mr-black/60 to-mr-black z-10" />
        {/* Red tint */}
        <div className="absolute inset-0 bg-gradient-to-tr from-mr-red/10 via-transparent to-mr-orange/5 z-10" />
      </div>

      {/* ── GRID OVERLAY ── */}
      <div className="absolute inset-0 grid-overlay z-10 opacity-30" />

      {/* ── CONTENT ── */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center justify-between gap-8">
        {/* Left: Text content */}
        <div className="flex-1 text-center lg:text-left">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.8, duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 border border-mr-red/30 bg-mr-red/5 rounded-full"
          >
            <span className="w-2 h-2 rounded-full bg-mr-red animate-pulse" />
            <span className="font-orbitron text-[10px] uppercase tracking-widest text-mr-red">
              JECRC Foundation, Jaipur
            </span>
          </motion.div>

          {/* Main title */}
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="font-orbitron font-black text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl uppercase leading-none"
          >
            <span
              className="text-glitch neon-red block"
              data-text="MOON"
            >
              MOON
            </span>
            <span
              className="text-glitch block bg-gradient-to-r from-mr-red to-mr-orange bg-clip-text text-transparent"
              data-text="RIDERS"
            >
              RIDERS
            </span>
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.3, duration: 0.6 }}
            className="mt-4 font-orbitron text-xs sm:text-sm uppercase tracking-[0.3em] text-gray-400"
          >
            Built to Conquer. Born to Race.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.5, duration: 0.6 }}
            className="mt-2 text-sm md:text-base text-gray-500 max-w-lg mx-auto lg:mx-0"
          >
            The premier motorsports team of Jaipur Engineering College &
            Research Centre — designing, fabricating, and racing
            championship-winning ATVs since 2009.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.7, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 mt-8 justify-center lg:justify-start"
          >
            <a href="#achievements" className="btn-primary text-center">
              OUR LEGACY
            </a>
            <a href="#contact" className="btn-secondary text-center">
              JOIN THE CREW
            </a>
          </motion.div>

          {/* Stats strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 4, duration: 0.8 }}
            className="flex gap-8 mt-10 justify-center lg:justify-start"
          >
            {[
              { value: "15+", label: "Years" },
              { value: "50+", label: "Members" },
              { value: "20+", label: "Competitions" },
              { value: "1st", label: "FSAE Italy" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="font-orbitron font-black text-2xl md:text-3xl text-mr-red">
                  {stat.value}
                </div>
                <div className="font-orbitron text-[9px] uppercase tracking-widest text-gray-500">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: 3D ATV */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 3.2, duration: 1, ease: "easeOut" }}
          className="flex-1 w-full h-[400px] md:h-[500px] lg:h-[600px] relative"
        >
          {/* Glow ring behind ATV */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[300px] h-[300px] md:w-[400px] md:h-[400px] rounded-full bg-mr-red/5 blur-3xl animate-pulse-glow" />
          </div>
          <ThreeATV />
        </motion.div>
      </div>

      {/* ── SCROLL INDICATOR ── */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4.2 }}
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2 group"
      >
        <span className="font-orbitron text-[9px] uppercase tracking-widest text-gray-600 group-hover:text-mr-red transition-colors">
          Scroll Down
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ChevronDown className="w-5 h-5 text-mr-red" />
        </motion.div>
      </motion.button>

      {/* ── DECORATIVE CORNER ELEMENTS ── */}
      <div className="absolute top-20 left-6 w-16 h-16 border-l-2 border-t-2 border-mr-red/20 z-20" />
      <div className="absolute bottom-20 right-6 w-16 h-16 border-r-2 border-b-2 border-mr-red/20 z-20" />
    </section>
  );
}
