"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Calendar, MapPin, Users, Zap } from "lucide-react";

const events = [
  {
    title: "BAJA SAE India 2024",
    date: "February 2024",
    location: "Pithampur, Indore",
    description:
      "India's premier collegiate ATV design competition organized by SAE India. Teams design, build and race single-seat off-road vehicles. Technical inspection, design evaluation, cost analysis, and rigorous endurance events over 4 days.",
    highlights: [
      "400+ teams participated",
      "Endurance: 4-hour continuous off-road race",
      "Moonriders secured top-15 finish",
    ],
    color: "mr-red",
  },
  {
    title: "Enduro Student India 2023",
    date: "October 2023",
    location: "Bangalore",
    description:
      "Endurance-focused motorsport competition testing vehicle reliability and driver skill. Vehicles face mud pits, rock crawls, steep inclines, and water crossings across multiple stages.",
    highlights: [
      "Grueling 4-hour endurance challenge",
      "AIR 8 — Top 10 national rank",
      "Best suspension design commendation",
    ],
    color: "mr-orange",
  },
  {
    title: "Mega ATV Championship 2023",
    date: "March 2023",
    location: "Greater Noida",
    description:
      "India's largest ATV racing championship. Multi-stage format including drag race, mud run, sledge pull, and hill climb challenges. Strict technical scrutiny and safety compliance required.",
    highlights: [
      "150+ teams from across India",
      "AIR 5 overall",
      "Won Best Hill Climb stage",
    ],
    color: "mr-red",
  },
  {
    title: "JECRC Annual Techfest — UTSAV",
    date: "Every Year",
    location: "JECRC Campus, Jaipur",
    description:
      "Moonriders showcases the latest ATV to the entire JECRC community during the annual technical festival. Live demos, walkthrough sessions for freshers, and recruitment drives for the next batch of aspiring motorsport engineers.",
    highlights: [
      "Live ATV demo runs on campus",
      "500+ students attend showcase",
      "Recruitment for new team members",
    ],
    color: "mr-orange",
  },
];

export default function CampusEvents() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section
      id="events"
      ref={ref}
      className="relative py-24 md:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 carbon-bg" />
      <div className="absolute inset-0 grid-overlay opacity-15" />

      <div className="absolute top-10 -left-10 font-orbitron font-black text-[10rem] md:text-[16rem] text-white/[0.015] leading-none select-none pointer-events-none">
        EVENTS
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="section-subheading mb-4">Calendar</p>
          <h2 className="section-heading">
            Competitions &
            <br />
            <span className="text-white">Campus Events</span>
          </h2>
        </motion.div>

        {/* Events Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-mr-red/50 via-mr-orange/30 to-transparent" />

          <div className="space-y-12">
            {events.map((event, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  delay: i * 0.15,
                  duration: 0.6,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-mr-black border-2 border-mr-red z-10">
                  <div
                    className={`absolute inset-0 rounded-full bg-${event.color} animate-ping opacity-30`}
                  />
                </div>

                {/* Content card */}
                <div
                  className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${
                    i % 2 === 0 ? "md:pr-8" : "md:pl-8"
                  }`}
                >
                  <div className="glass p-6 group hover:border-mr-red/40 transition-all duration-500">
                    {/* Meta */}
                    <div className="flex flex-wrap items-center gap-4 mb-3">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3 h-3 text-mr-red" />
                        <span className="font-orbitron text-[10px] text-gray-400 uppercase tracking-wider">
                          {event.date}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3 h-3 text-mr-orange" />
                        <span className="font-orbitron text-[10px] text-gray-400 uppercase tracking-wider">
                          {event.location}
                        </span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="font-orbitron font-bold text-lg md:text-xl text-white uppercase tracking-wide mb-3 group-hover:text-mr-red transition-colors">
                      {event.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-gray-400 leading-relaxed mb-4">
                      {event.description}
                    </p>

                    {/* Highlights */}
                    <div className="space-y-2">
                      {event.highlights.map((h, j) => (
                        <div
                          key={j}
                          className="flex items-center gap-2 text-xs"
                        >
                          <Zap className="w-3 h-3 text-mr-orange flex-shrink-0" />
                          <span className="text-gray-300">{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Empty space for the other side */}
                <div className="hidden md:block md:w-[calc(50%-2rem)]" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
