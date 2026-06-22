"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Instagram, Linkedin, Mail, Heart, ChevronUp } from "lucide-react";
import Image from "next/image";

export default function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-30px" });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer ref={ref} className="relative overflow-hidden">
      {/* Top separator */}
      <div className="h-[1px] bg-gradient-to-r from-transparent via-mr-red/30 to-transparent" />

      <div className="relative carbon-bg py-16">
        <div className="absolute inset-0 grid-overlay opacity-10" />

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            {/* Main footer content */}
            <div className="grid md:grid-cols-3 gap-12 mb-12">
              {/* Brand */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <Image
                    src="/images/logo.jpg"
                    alt="MoonRiders JECRC Logo"
                    width={160}
                    height={50}
                    className="h-10 w-auto object-contain drop-shadow-[0_0_8px_rgba(230,57,57,0.3)]"
                  />
                </div>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">
                  The premier motorsports team of Jaipur Engineering College and
                  Research Centre. Designing, fabricating, and racing
                  championship-winning ATVs since 2009.
                </p>
                <div className="flex gap-2">
                  <a
                    href="https://instagram.com/moonriders_jecrc"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-mr-red/20 transition-colors"
                  >
                    <Instagram className="w-4 h-4 text-gray-400 hover:text-mr-red" />
                  </a>
                  <a
                    href="https://linkedin.com/company/moonriders-jecrc"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-mr-red/20 transition-colors"
                  >
                    <Linkedin className="w-4 h-4 text-gray-400 hover:text-mr-red" />
                  </a>
                  <a
                    href="mailto:moonriders@jecrc.ac.in"
                    className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-mr-red/20 transition-colors"
                  >
                    <Mail className="w-4 h-4 text-gray-400 hover:text-mr-red" />
                  </a>
                </div>
              </div>

              {/* Quick Links */}
              <div>
                <h4 className="font-orbitron text-xs uppercase tracking-widest text-mr-red mb-4">
                  Quick Links
                </h4>
                <ul className="space-y-2">
                  {[
                    { name: "About Us", href: "#about" },
                    { name: "Achievements", href: "#achievements" },
                    { name: "Our Vehicles", href: "#vehicles" },
                    { name: "Gallery", href: "#gallery" },
                    { name: "Team", href: "#team" },
                    { name: "Contact", href: "#contact" },
                  ].map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className="text-sm text-gray-500 hover:text-mr-red transition-colors font-medium"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact info */}
              <div>
                <h4 className="font-orbitron text-xs uppercase tracking-widest text-mr-red mb-4">
                  Contact
                </h4>
                <div className="space-y-3 text-sm text-gray-500">
                  <p>
                    <span className="text-gray-400">Email:</span>{" "}
                    <a
                      href="mailto:moonriders@jecrc.ac.in"
                      className="hover:text-mr-red transition-colors"
                    >
                      moonriders@jecrc.ac.in
                    </a>
                  </p>
                  <p>
                    <span className="text-gray-400">Instagram:</span>{" "}
                    <a
                      href="https://instagram.com/moonriders_jecrc"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-mr-red transition-colors"
                    >
                      @moonriders_jecrc
                    </a>
                  </p>
                  <p>
                    <span className="text-gray-400">LinkedIn:</span>{" "}
                    <a
                      href="https://linkedin.com/company/moonriders-jecrc"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-mr-red transition-colors"
                    >
                      Moonriders JECRC
                    </a>
                  </p>
                  <p className="text-xs text-gray-600 mt-4">
                    JECRC Foundation, Shri Ram Ki Nangal,
                    <br />
                    via Sitapura RIICO, Tonk Road,
                    <br />
                    Jaipur — 302 022, Rajasthan
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom bar */}
            <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-xs text-gray-600 text-center md:text-left">
                © {new Date().getFullYear()} Moonriders Motorsports Club, JECRC
                Foundation. All rights reserved.
              </p>
              <p className="text-xs text-gray-600 flex items-center gap-1">
                Made with{" "}
                <Heart className="w-3 h-3 text-mr-red fill-mr-red inline" />{" "}
                🔥 and 200+ horsepower
              </p>
              <button
                onClick={scrollToTop}
                className="w-10 h-10 rounded-full bg-mr-red/10 flex items-center justify-center hover:bg-mr-red/20 transition-colors group"
              >
                <ChevronUp className="w-4 h-4 text-mr-red group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
