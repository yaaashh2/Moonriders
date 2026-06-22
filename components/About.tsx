"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Target, Wrench, Trophy, Users } from "lucide-react";

const stats = [
  { icon: Trophy, value: "20+", label: "Competitions" },
  { icon: Users, value: "50+", label: "Active Members" },
  { icon: Wrench, value: "10+", label: "Vehicles Built" },
  { icon: Target, value: "15+", label: "Years of Legacy" },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute inset-0 carbon-bg" />
      <div className="absolute inset-0 grid-overlay opacity-20" />

      {/* Large decorative text */}
      <div className="absolute top-10 -left-10 font-orbitron font-black text-[12rem] md:text-[18rem] text-white/[0.015] leading-none select-none pointer-events-none">
        ABOUT
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Section header */}
          <motion.div variants={itemVariants} className="mb-16">
            <p className="section-subheading mb-4">Who We Are</p>
            <h2 className="section-heading">
              Born From
              <br />
              <span className="text-white">Grease & Grit</span>
            </h2>
          </motion.div>

          {/* Content grid */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            {/* Left: Text */}
            <motion.div variants={itemVariants} className="space-y-6">
              <p className="text-lg md:text-xl text-gray-300 leading-relaxed font-light">
                <span className="text-mr-red font-semibold">
                  Moonriders Motorsports Club
                </span>{" "}
                is the official motorsports team of{" "}
                <span className="text-white font-medium">
                  Jaipur Engineering College and Research Centre (JECRC
                  Foundation)
                </span>
                , Jaipur. Established in 2009, we are a passionate group of
                engineering students who design, fabricate, and race
                high-performance all-terrain vehicles (ATVs) and formula-style
                cars.
              </p>
              <p className="text-gray-400 leading-relaxed">
                Our team brings together minds from Mechanical, Electrical,
                Electronics, and Computer Science engineering to build
                competition-winning machines. From conceptual design and CAD
                modeling to welding roll cages and tuning CVT transmissions — we
                do it all from scratch in our campus workshop.
              </p>
              <p className="text-gray-400 leading-relaxed">
                We have represented JECRC at prestigious national and
                international competitions including{" "}
                <span className="text-mr-orange font-medium">
                  BAJA SAE India
                </span>
                ,{" "}
                <span className="text-mr-orange font-medium">FSAE Italy</span>,{" "}
                <span className="text-mr-orange font-medium">
                  Enduro Student India
                </span>
                , and{" "}
                <span className="text-mr-orange font-medium">
                  Mega ATV Championship
                </span>{" "}
                — consistently ranking among the top teams in the country.
              </p>

              {/* Values tags */}
              <div className="flex flex-wrap gap-3 pt-4">
                {[
                  "Innovation",
                  "Teamwork",
                  "Precision Engineering",
                  "Speed",
                  "Endurance",
                  "Passion",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-1.5 text-xs font-orbitron uppercase tracking-wider border border-mr-red/20 text-mr-red/70 bg-mr-red/5 hover:bg-mr-red/10 hover:border-mr-red/40 transition-all duration-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Right: Stats + Image placeholder */}
            <motion.div variants={itemVariants} className="space-y-8">
              {/* Image placeholder */}
              <div className="relative aspect-[4/3] overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-mr-gray to-mr-dark border border-mr-red/10 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-mr-red/10 flex items-center justify-center">
                      <Wrench className="w-8 h-8 text-mr-red" />
                    </div>
                    <p className="font-orbitron text-xs text-gray-500 uppercase tracking-wider">
                      Team Photo
                    </p>
                    <p className="text-[10px] text-gray-600 mt-1">
                      Replace: /images/about-team.jpg
                    </p>
                  </div>
                </div>
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-mr-red/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                {/* Corner accents */}
                <div className="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 border-mr-red/40" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-mr-red/40" />
              </div>

              {/* Stats grid */}
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={
                      isInView ? { opacity: 1, scale: 1 } : {}
                    }
                    transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
                    className="glass p-5 group hover:border-mr-red/40 transition-all duration-300"
                  >
                    <stat.icon className="w-5 h-5 text-mr-red mb-2 group-hover:text-mr-orange transition-colors" />
                    <div className="font-orbitron font-black text-2xl text-white">
                      {stat.value}
                    </div>
                    <div className="font-orbitron text-[9px] uppercase tracking-wider text-gray-500">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
