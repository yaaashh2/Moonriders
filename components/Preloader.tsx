"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import Image from "next/image";

export default function Preloader() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShow(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="preloader"
        >
          {/* Logo */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              scale: { duration: 0.6, ease: "backOut" },
              opacity: { duration: 0.4 },
            }}
            className="relative mb-8"
          >
            <Image
              src="/images/logo.jpg"
              alt="MoonRiders JECRC Logo"
              width={280}
              height={90}
              className="h-24 md:h-28 w-auto object-contain drop-shadow-[0_0_20px_rgba(230,57,57,0.4)]"
              priority
            />
          </motion.div>

          {/* Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-center"
          >
            <p className="font-orbitron text-[10px] tracking-[0.5em] text-gray-500 mt-2 uppercase">
              Ignition Sequence
            </p>
          </motion.div>

          {/* Loading bar */}
          <motion.div className="w-48 h-[2px] bg-mr-gray mt-8 overflow-hidden rounded-full">
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "0%" }}
              transition={{ duration: 2.2, ease: "easeInOut" }}
              className="h-full bg-gradient-to-r from-mr-red to-mr-orange"
            />
          </motion.div>

          {/* RPM-style counter */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-4 font-orbitron text-xs text-mr-red/50 tabular-nums"
          >
            <Counter />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Counter() {
  const [val, setVal] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setVal((v) => {
        if (v >= 9999) return 9999;
        return v + Math.floor(Math.random() * 200 + 50);
      });
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return <span>{String(Math.min(val, 9999)).padStart(4, "0")} RPM</span>;
}
