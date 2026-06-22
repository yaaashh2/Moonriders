"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Trophy, Medal, Award, Star, MapPin, Calendar } from "lucide-react";

const achievements = [
  {
    year: "2011",
    title: "FSAE Italy — 1st Prize",
    description:
      "Moonriders became the first team from Rajasthan to win 1st place at Formula SAE Italy, competing against 100+ international university teams. A landmark moment in JECRC history.",
    icon: Trophy,
    color: "from-yellow-500 to-amber-600",
    highlight: true,
  },
  {
    year: "2023",
    title: "BAJA SAE India — AIR 12",
    description:
      "Secured All India Rank 12 at BAJA SAE India, Pithampur. Outstanding performance in endurance, acceleration, and design evaluation rounds.",
    icon: Medal,
    color: "from-mr-red to-red-700",
  },
  {
    year: "2022",
    title: "Enduro Student India — AIR 8",
    description:
      "Ranked 8th nationally at Enduro Student India for our ATV's performance in grueling off-road terrain challenges over 4 hours of continuous racing.",
    icon: Award,
    color: "from-mr-orange to-orange-700",
  },
  {
    year: "2022",
    title: "Mega ATV Championship — AIR 5",
    description:
      "Achieved All India Rank 5 in the Mega ATV Championship. Top honors in suspension design and hill climb events.",
    icon: Star,
    color: "from-emerald-500 to-green-600",
  },
  {
    year: "2020",
    title: "BAJA SAE India — AIR 18",
    description:
      "Strong showing at BAJA SAE India with All India Rank 18 among 400+ registered teams. Best-in-class CVT design award.",
    icon: Medal,
    color: "from-blue-500 to-blue-700",
  },
  {
    year: "2019",
    title: "BAJA SAE India — AIR 15",
    description:
      "Consistent top-20 performance at BAJA SAE India. Recognized for innovation in chassis design and cost analysis.",
    icon: Medal,
    color: "from-purple-500 to-purple-700",
  },
  {
    year: "2018",
    title: "Enduro Student India — AIR 10",
    description:
      "All India Rank 10 with a redesigned lightweight chassis and improved drivetrain. Special mention for safety innovations.",
    icon: Award,
    color: "from-cyan-500 to-cyan-700",
  },
  {
    year: "2017",
    title: "BAJA SAE India — Design Award",
    description:
      "Won the Best Design Award at BAJA SAE India for our innovative roll cage geometry and ergonomic driver cockpit layout.",
    icon: Trophy,
    color: "from-pink-500 to-pink-700",
  },
];

export default function Achievements() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section
      id="achievements"
      ref={ref}
      className="relative py-24 md:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 bg-mr-black" />
      <div className="absolute inset-0 grid-overlay opacity-15" />

      {/* Large decorative text */}
      <div className="absolute top-10 -right-10 font-orbitron font-black text-[10rem] md:text-[16rem] text-white/[0.015] leading-none select-none pointer-events-none">
        WINS
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="section-subheading mb-4">Hall of Fame</p>
          <h2 className="section-heading">
            Our
            <br />
            <span className="text-white">Achievements</span>
          </h2>
          <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
            From the muddy tracks of India to the tarmac of Italy — Moonriders
            has left tire marks on every podium.
          </p>
        </motion.div>

        {/* Achievement Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {achievements.map((achievement, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40, rotateX: 10 }}
              animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{
                delay: i * 0.1,
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
              }}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`card-3d group relative ${
                achievement.highlight ? "md:col-span-2 lg:col-span-2" : ""
              }`}
            >
              <div
                className={`card-3d-inner h-full glass p-6 transition-all duration-500 ${
                  hoveredIndex === i
                    ? "border-mr-red/50 shadow-[0_0_30px_rgba(230,57,57,0.2)] scale-[1.02]"
                    : ""
                }`}
                style={{
                  transform:
                    hoveredIndex === i
                      ? "perspective(1000px) rotateY(-3deg) rotateX(3deg)"
                      : "perspective(1000px) rotateY(0deg) rotateX(0deg)",
                }}
              >
                {/* Year badge */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3 h-3 text-gray-600" />
                    <span className="font-orbitron text-[10px] text-gray-500 uppercase tracking-wider">
                      {achievement.year}
                    </span>
                  </div>
                  <div
                    className={`w-10 h-10 rounded-full bg-gradient-to-br ${achievement.color} flex items-center justify-center shadow-lg`}
                  >
                    <achievement.icon className="w-5 h-5 text-white" />
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-orbitron font-bold text-sm md:text-base text-white uppercase tracking-wide mb-3 group-hover:text-mr-red transition-colors">
                  {achievement.title}
                </h3>

                {/* Description */}
                <p className="text-xs text-gray-400 leading-relaxed">
                  {achievement.description}
                </p>

                {/* Bottom accent line */}
                <div className="mt-4 pt-4 border-t border-white/5">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-mr-red/50" />
                    <span className="text-[9px] font-orbitron text-gray-600 uppercase tracking-wider">
                      {achievement.title.includes("Italy")
                        ? "Varano, Italy"
                        : "India"}
                    </span>
                  </div>
                </div>

                {/* Confetti-style particles on hover */}
                {hoveredIndex === i && (
                  <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    {Array.from({ length: 6 }).map((_, j) => (
                      <motion.div
                        key={j}
                        initial={{
                          opacity: 0,
                          x: "50%",
                          y: "50%",
                          scale: 0,
                        }}
                        animate={{
                          opacity: [0, 1, 0],
                          x: `${Math.random() * 100}%`,
                          y: `${Math.random() * 100}%`,
                          scale: [0, 1, 0.5],
                        }}
                        transition={{
                          duration: 0.8,
                          delay: j * 0.05,
                        }}
                        className={`absolute w-1.5 h-1.5 rounded-full ${
                          j % 2 === 0 ? "bg-mr-red" : "bg-mr-orange"
                        }`}
                      />
                    ))}
                  </div>
                )}

                {/* Highlight badge for FSAE */}
                {achievement.highlight && (
                  <div className="absolute -top-1 -right-1">
                    <div className="px-3 py-1 bg-gradient-to-r from-yellow-500 to-amber-500 font-orbitron text-[8px] font-bold uppercase tracking-wider text-black">
                      LEGENDARY
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
