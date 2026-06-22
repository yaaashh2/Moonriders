"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Linkedin, Mail, Phone } from "lucide-react";

interface TeamMember {
  name: string;
  role: string;
  department: string;
  image: string;
  phone?: string;
  email?: string;
}

interface TeamCategory {
  title: string;
  members: TeamMember[];
}

const teamCategories: TeamCategory[] = [
  {
    title: "Faculty Coordinators",
    members: [
      {
        name: "Dr. Manoj Gupta",
        role: "Faculty Advisor — Moonriders",
        department: "Professor, Mechanical Engineering, JECRC",
        image: "/images/team/dr-manoj-gupta.jpg",
      },
    ],
  },
  {
    title: "Team Coordinators",
    members: [
      {
        name: "Virendra Singh",
        role: "Team Captain & Technical Lead",
        department: "Mechanical Engineering, JECRC",
        phone: "+91-XXXXXXXXXX",
        email: "virendra@moonriders-jecrc.com",
        image: "/images/team/virendra-singh.jpg",
      },
      {
        name: "Akhilesh Barnala",
        role: "Vice Captain & Operations Head",
        department: "Mechanical Engineering, JECRC",
        phone: "+91-XXXXXXXXXX",
        email: "akhilesh@moonriders-jecrc.com",
        image: "/images/team/akhilesh-barnala.jpg",
      },
    ],
  },
  {
    title: "Technical Heads",
    members: [
      {
        name: "Design Head",
        role: "CAD/CAE & Simulation Lead",
        department: "Chassis, Suspension & Drivetrain design in SolidWorks/ANSYS",
        image: "/images/team/placeholder.jpg",
      },
      {
        name: "Fabrication Head",
        role: "Manufacturing & Assembly Lead",
        department: "Welding, machining, assembly of roll cage and components",
        image: "/images/team/placeholder.jpg",
      },
      {
        name: "Powertrain Head",
        role: "Engine & Transmission Lead",
        department: "CVT tuning, engine mapping, drivetrain optimization",
        image: "/images/team/placeholder.jpg",
      },
      {
        name: "Electronics Head",
        role: "Electrical Systems Lead",
        department: "Wiring harness, telemetry, data acquisition systems",
        image: "/images/team/placeholder.jpg",
      },
      {
        name: "Marketing Head",
        role: "Sponsorship & Media Lead",
        department: "Sponsorship proposals, social media, event coordination",
        image: "/images/team/placeholder.jpg",
      },
      {
        name: "Driver",
        role: "Primary Race Driver",
        department: "Endurance, acceleration, maneuverability events",
        image: "/images/team/placeholder.jpg",
      },
    ],
  },
];

export default function Team() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  return (
    <section
      id="team"
      ref={ref}
      className="relative py-24 md:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 bg-mr-black" />
      <div className="absolute inset-0 grid-overlay opacity-15" />

      <div className="absolute top-10 -right-10 font-orbitron font-black text-[10rem] md:text-[16rem] text-white/[0.015] leading-none select-none pointer-events-none">
        CREW
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="section-subheading mb-4">The People Behind the Machine</p>
          <h2 className="section-heading">
            Our
            <br />
            <span className="text-white">Team</span>
          </h2>
          <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
            50+ dedicated engineers, designers, and strategists who pour their
            sweat and soul into every bolt, every weld, every race.
          </p>
        </motion.div>

        {/* Team Categories */}
        {teamCategories.map((category, catIndex) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: catIndex * 0.15, duration: 0.6 }}
            className="mb-16 last:mb-0"
          >
            {/* Category title */}
            <div className="flex items-center gap-4 mb-8">
              <div className="h-[2px] flex-1 bg-gradient-to-r from-mr-red/30 to-transparent" />
              <h3 className="font-orbitron font-bold text-sm uppercase tracking-widest text-mr-red">
                {category.title}
              </h3>
              <div className="h-[2px] flex-1 bg-gradient-to-l from-mr-red/30 to-transparent" />
            </div>

            {/* Members grid */}
            <div
              className={`grid gap-5 ${
                category.members.length === 1
                  ? "md:grid-cols-1 max-w-md mx-auto"
                  : category.members.length === 2
                  ? "md:grid-cols-2 max-w-2xl mx-auto"
                  : "md:grid-cols-2 lg:grid-cols-3"
              }`}
            >
              {category.members.map((member, i) => {
                const cardId = `${catIndex}-${i}`;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={
                      isInView ? { opacity: 1, y: 0, scale: 1 } : {}
                    }
                    transition={{
                      delay: catIndex * 0.15 + i * 0.08,
                      duration: 0.5,
                    }}
                    onMouseEnter={() => setHoveredCard(cardId)}
                    onMouseLeave={() => setHoveredCard(null)}
                    className="group"
                  >
                    <div
                      className={`glass p-6 h-full transition-all duration-500 ${
                        hoveredCard === cardId
                          ? "border-mr-red/50 shadow-[0_0_25px_rgba(230,57,57,0.15)] -translate-y-1"
                          : ""
                      }`}
                    >
                      {/* Avatar placeholder */}
                      <div className="relative w-20 h-20 mx-auto mb-4 rounded-full overflow-hidden border-2 border-mr-red/20 group-hover:border-mr-red/50 transition-colors">
                        <div className="absolute inset-0 bg-gradient-to-br from-mr-gray to-mr-dark flex items-center justify-center">
                          <span className="font-orbitron font-bold text-xl text-mr-red/40">
                            {member.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </span>
                        </div>
                        {/* Glow ring on hover */}
                        {hoveredCard === cardId && (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="absolute inset-0 rounded-full shadow-[0_0_20px_rgba(230,57,57,0.5)]"
                          />
                        )}
                      </div>

                      {/* Info */}
                      <div className="text-center">
                        <h4 className="font-orbitron font-bold text-sm text-white uppercase tracking-wide group-hover:text-mr-red transition-colors">
                          {member.name}
                        </h4>
                        <p className="text-xs text-mr-orange mt-1 font-medium">
                          {member.role}
                        </p>
                        <p className="text-[10px] text-gray-500 mt-1">
                          {member.department}
                        </p>

                        {/* Contact icons */}
                        <div className="flex items-center justify-center gap-3 mt-4">
                          {member.email && (
                            <a
                              href={`mailto:${member.email}`}
                              className="w-8 h-8 rounded-full bg-mr-red/10 flex items-center justify-center hover:bg-mr-red/20 transition-colors"
                            >
                              <Mail className="w-3.5 h-3.5 text-mr-red" />
                            </a>
                          )}
                          {member.phone && (
                            <a
                              href={`tel:${member.phone}`}
                              className="w-8 h-8 rounded-full bg-mr-red/10 flex items-center justify-center hover:bg-mr-red/20 transition-colors"
                            >
                              <Phone className="w-3.5 h-3.5 text-mr-red" />
                            </a>
                          )}
                          <a
                            href="#"
                            className="w-8 h-8 rounded-full bg-mr-red/10 flex items-center justify-center hover:bg-mr-red/20 transition-colors"
                          >
                            <Linkedin className="w-3.5 h-3.5 text-mr-red" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
