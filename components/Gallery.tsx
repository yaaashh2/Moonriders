"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";

const galleryImages = [
  {
    src: "/images/gallery/img-01.jpg",
    caption: "BAJA SAE India 2023 — On the track at Pithampur",
    category: "Competition",
  },
  {
    src: "/images/gallery/img-02.jpg",
    caption: "MR-XII Phantom — Final assembly in the JECRC workshop",
    category: "Build",
  },
  {
    src: "/images/gallery/img-03.jpg",
    caption: "FSAE Italy 2011 — 1st Place trophy moment",
    category: "Competition",
  },
  {
    src: "/images/gallery/img-04.jpg",
    caption: "Roll cage welding — Precision TIG on chromoly steel",
    category: "Build",
  },
  {
    src: "/images/gallery/img-05.jpg",
    caption: "Endurance race — 4 hours of non-stop action",
    category: "Competition",
  },
  {
    src: "/images/gallery/img-06.jpg",
    caption: "Team Moonriders — Full squad at BAJA SAE 2022",
    category: "Team",
  },
  {
    src: "/images/gallery/img-07.jpg",
    caption: "Suspension testing — Double wishbone setup",
    category: "Build",
  },
  {
    src: "/images/gallery/img-08.jpg",
    caption: "Hill climb event — Maximum traction mode",
    category: "Competition",
  },
  {
    src: "/images/gallery/img-09.jpg",
    caption: "Campus showcase — JECRC Annual Techfest",
    category: "Campus",
  },
  {
    src: "/images/gallery/img-10.jpg",
    caption: "CVT transmission assembly — Custom tuned for torque",
    category: "Build",
  },
  {
    src: "/images/gallery/img-11.jpg",
    caption: "Design evaluation — Presenting to BAJA judges",
    category: "Competition",
  },
  {
    src: "/images/gallery/img-12.jpg",
    caption: "Night testing at JECRC ground — Headlights blazing",
    category: "Team",
  },
];

const categories = ["All", "Competition", "Build", "Team", "Campus"];

export default function Gallery() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    activeCategory === "All"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const nextImage = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filtered.length);
    }
  };
  const prevImage = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex(
        (lightboxIndex - 1 + filtered.length) % filtered.length
      );
    }
  };

  return (
    <section
      id="gallery"
      ref={ref}
      className="relative py-24 md:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 bg-mr-black" />
      <div className="absolute inset-0 grid-overlay opacity-10" />

      <div className="absolute top-10 -right-10 font-orbitron font-black text-[10rem] md:text-[16rem] text-white/[0.015] leading-none select-none pointer-events-none">
        SHOTS
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center"
        >
          <p className="section-subheading mb-4">The Archive</p>
          <h2 className="section-heading">
            Gallery
          </h2>
          <p className="mt-4 text-gray-500 max-w-xl mx-auto">
            Moments of glory, grease, and pure adrenaline captured across years
            of Moonriders history.
          </p>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 font-orbitron text-[10px] uppercase tracking-widest transition-all duration-300 border ${
                activeCategory === cat
                  ? "border-mr-red bg-mr-red/10 text-mr-red"
                  : "border-white/10 text-gray-500 hover:border-mr-red/30"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
          {filtered.map((img, i) => (
            <motion.div
              key={img.src}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              className="break-inside-avoid group relative overflow-hidden cursor-pointer"
              onClick={() => openLightbox(i)}
            >
              <div
                className={`relative bg-mr-gray border border-white/5 overflow-hidden ${
                  i % 3 === 0
                    ? "aspect-[4/5]"
                    : i % 3 === 1
                    ? "aspect-[4/3]"
                    : "aspect-square"
                }`}
              >
                {/* Placeholder */}
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-mr-gray to-mr-dark">
                  <div className="text-center p-4">
                    <ZoomIn className="w-8 h-8 text-mr-red/20 mx-auto mb-2" />
                    <p className="text-[9px] font-orbitron text-gray-600 uppercase tracking-wider">
                      {img.category}
                    </p>
                    <p className="text-[8px] text-gray-700 mt-1">
                      Replace: {img.src}
                    </p>
                  </div>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-mr-black via-mr-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end">
                  <div className="p-4 w-full">
                    <p className="text-xs text-white font-medium">
                      {img.caption}
                    </p>
                    <p className="text-[9px] text-mr-red/70 font-orbitron uppercase mt-1">
                      {img.category}
                    </p>
                  </div>
                </div>

                {/* Hover scale effect */}
                <div className="absolute inset-0 group-hover:scale-110 transition-transform duration-700" />

                {/* Border glow on hover */}
                <div className="absolute inset-0 border border-transparent group-hover:border-mr-red/30 transition-colors duration-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── LIGHTBOX ── */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] bg-mr-black/95 backdrop-blur-xl flex items-center justify-center"
            onClick={closeLightbox}
          >
            {/* Close button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center text-white hover:text-mr-red transition-colors z-50"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Navigation */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                prevImage();
              }}
              className="absolute left-4 md:left-8 w-12 h-12 flex items-center justify-center glass text-white hover:text-mr-red transition-colors z-50"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
              className="absolute right-4 md:right-8 w-12 h-12 flex items-center justify-center glass text-white hover:text-mr-red transition-colors z-50"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Image display */}
            <motion.div
              key={lightboxIndex}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="max-w-4xl w-full mx-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="aspect-video bg-mr-gray border border-mr-red/20 flex items-center justify-center">
                <div className="text-center">
                  <ZoomIn className="w-12 h-12 text-mr-red/30 mx-auto mb-3" />
                  <p className="font-orbitron text-sm text-gray-400">
                    {filtered[lightboxIndex]?.caption}
                  </p>
                  <p className="text-[10px] text-gray-600 mt-2">
                    Image: {filtered[lightboxIndex]?.src}
                  </p>
                </div>
              </div>
              <div className="mt-4 text-center">
                <p className="text-sm text-gray-300">
                  {filtered[lightboxIndex]?.caption}
                </p>
                <p className="text-[10px] font-orbitron text-mr-red/50 uppercase tracking-wider mt-1">
                  {lightboxIndex + 1} / {filtered.length}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
