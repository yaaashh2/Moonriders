"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function SectionDivider() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div ref={ref} className="relative py-8 overflow-hidden">
      {/* Main skid mark */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={isInView ? { scaleX: 1, opacity: 0.6 } : {}}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="origin-left"
      >
        <div className="tire-skid mx-auto max-w-5xl" />
      </motion.div>

      {/* Decorative elements */}
      <div className="flex items-center justify-center mt-4 gap-2">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: 60 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="h-[1px] bg-gradient-to-r from-transparent to-mr-red/40"
        />
        <motion.div
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : {}}
          transition={{ duration: 0.3, delay: 0.6 }}
          className="w-1.5 h-1.5 rotate-45 bg-mr-red/60"
        />
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: 60 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="h-[1px] bg-gradient-to-l from-transparent to-mr-red/40"
        />
      </div>
    </div>
  );
}
