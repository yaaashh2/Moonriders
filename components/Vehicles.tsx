"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  Gauge,
  Weight,
  Cog,
  Fuel,
  ArrowRight,
} from "lucide-react";

const vehicles = [
  {
    name: "MR-XII PHANTOM",
    year: "2024",
    type: "BAJA ATV",
    tagline: "Latest beast. Track-proven dominance.",
    specs: [
      { icon: Gauge, label: "Top Speed", value: "60 km/h" },
      { icon: Weight, label: "Kerb Weight", value: "185 kg" },
      { icon: Cog, label: "Transmission", value: "CVT + Gearbox" },
      { icon: Fuel, label: "Engine", value: "Briggs & Stratton 10HP" },
    ],
    features: [
      "Tubular space-frame chassis with FEA-optimized roll cage",
      "Double wishbone front, trailing arm rear suspension",
      "Custom-tuned CVT with 3.5:1 final drive ratio",
      "4-wheel hydraulic disc brakes with proportioning valve",
      "Integrated telemetry system with live data logging",
    ],
    color: "mr-red",
    image: "/images/vehicle-phantom.jpg",
  },
  {
    name: "MR-IX SCORPION",
    year: "2022",
    type: "ENDURO ATV",
    tagline: "Built for endurance. Forged in fire.",
    specs: [
      { icon: Gauge, label: "Top Speed", value: "55 km/h" },
      { icon: Weight, label: "Kerb Weight", value: "195 kg" },
      { icon: Cog, label: "Transmission", value: "CVT" },
      { icon: Fuel, label: "Engine", value: "Briggs & Stratton 10HP" },
    ],
    features: [
      "Reinforced chromoly steel chassis",
      "MacPherson strut front suspension",
      "Heavy-duty half-shafts and CV joints",
      "Mud-terrain tires with beadlock wheels",
      "Quick-release steering hub for safety",
    ],
    color: "mr-orange",
    image: "/images/vehicle-scorpion.jpg",
  },
  {
    name: "MR-V THUNDER",
    year: "2018",
    type: "FORMULA CAR",
    tagline: "The one that conquered Italy.",
    specs: [
      { icon: Gauge, label: "Top Speed", value: "120 km/h" },
      { icon: Weight, label: "Kerb Weight", value: "230 kg" },
      { icon: Cog, label: "Transmission", value: "Sequential" },
      { icon: Fuel, label: "Engine", value: "KTM 390 Single" },
    ],
    features: [
      "Monocoque-assisted tubular space frame",
      "Push-rod actuated double wishbone suspension all round",
      "KTM 390cc single-cylinder engine with custom intake",
      "Paddle-shift sequential gearbox with flat-shift",
      "Full composite body panels with aero package",
    ],
    color: "mr-red",
    image: "/images/vehicle-thunder.jpg",
  },
];

export default function Vehicles() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [activeVehicle, setActiveVehicle] = useState(0);

  const vehicle = vehicles[activeVehicle];

  return (
    <section
      id="vehicles"
      ref={ref}
      className="relative py-24 md:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 carbon-bg" />
      <div className="absolute inset-0 grid-overlay opacity-15" />

      <div className="absolute top-10 -left-10 font-orbitron font-black text-[10rem] md:text-[16rem] text-white/[0.015] leading-none select-none pointer-events-none">
        GARAGE
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="section-subheading mb-4">The Garage</p>
          <h2 className="section-heading">
            Our
            <br />
            <span className="text-white">Machines</span>
          </h2>
        </motion.div>

        {/* Vehicle Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {vehicles.map((v, i) => (
            <button
              key={i}
              onClick={() => setActiveVehicle(i)}
              className={`px-6 py-3 font-orbitron text-[10px] uppercase tracking-widest transition-all duration-300 border ${
                activeVehicle === i
                  ? "border-mr-red bg-mr-red/10 text-mr-red neon-border-red"
                  : "border-white/10 text-gray-500 hover:border-mr-red/30 hover:text-gray-300"
              }`}
              style={{
                clipPath:
                  "polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))",
              }}
            >
              {v.name}
            </button>
          ))}
        </motion.div>

        {/* Vehicle Display */}
        <motion.div
          key={activeVehicle}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="grid lg:grid-cols-2 gap-10"
        >
          {/* Left: Image */}
          <div className="relative aspect-[16/10] overflow-hidden group glass">
            <div className="absolute inset-0 bg-gradient-to-br from-mr-gray to-mr-dark flex items-center justify-center">
              <div className="text-center">
                <Cog className="w-16 h-16 text-mr-red/30 mx-auto mb-4 animate-spin-slow" />
                <p className="font-orbitron text-xs text-gray-500 uppercase tracking-wider">
                  {vehicle.name}
                </p>
                <p className="text-[10px] text-gray-600 mt-1">
                  Replace: {vehicle.image}
                </p>
              </div>
            </div>
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-mr-black/80 via-transparent to-transparent" />
            {/* Corner accents */}
            <div className="absolute top-0 left-0 w-12 h-12 border-l-2 border-t-2 border-mr-red/30 group-hover:border-mr-red/60 transition-colors" />
            <div className="absolute bottom-0 right-0 w-12 h-12 border-r-2 border-b-2 border-mr-red/30 group-hover:border-mr-red/60 transition-colors" />
            {/* Badge */}
            <div className="absolute top-4 right-4">
              <div className="px-3 py-1 bg-mr-red/90 font-orbitron text-[8px] font-bold uppercase tracking-wider text-white">
                {vehicle.year}
              </div>
            </div>
          </div>

          {/* Right: Details */}
          <div className="space-y-6">
            {/* Title */}
            <div>
              <span className="font-orbitron text-[10px] text-mr-orange uppercase tracking-widest">
                {vehicle.type}
              </span>
              <h3 className="font-orbitron font-black text-3xl md:text-4xl text-white mt-1">
                {vehicle.name}
              </h3>
              <p className="text-gray-400 mt-2 italic">
                &ldquo;{vehicle.tagline}&rdquo;
              </p>
            </div>

            {/* Specs grid */}
            <div className="grid grid-cols-2 gap-3">
              {vehicle.specs.map((spec, i) => (
                <div
                  key={i}
                  className="glass p-4 group/spec hover:border-mr-red/40 transition-all duration-300"
                >
                  <spec.icon className="w-4 h-4 text-mr-red mb-1.5 group-hover/spec:text-mr-orange transition-colors" />
                  <div className="font-orbitron font-bold text-base text-white">
                    {spec.value}
                  </div>
                  <div className="font-orbitron text-[8px] uppercase tracking-wider text-gray-500">
                    {spec.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Features list */}
            <div>
              <h4 className="font-orbitron text-xs uppercase tracking-wider text-mr-red mb-3">
                Key Features
              </h4>
              <ul className="space-y-2">
                {vehicle.features.map((feature, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 + 0.3 }}
                    className="flex items-start gap-2 text-sm text-gray-400"
                  >
                    <ArrowRight className="w-3 h-3 text-mr-red mt-1 flex-shrink-0" />
                    {feature}
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
