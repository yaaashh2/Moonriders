"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Instagram,
  Linkedin,
  Send,
  CheckCircle2,
} from "lucide-react";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormState({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="relative py-24 md:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 carbon-bg" />
      <div className="absolute inset-0 grid-overlay opacity-15" />

      <div className="absolute top-10 -left-10 font-orbitron font-black text-[10rem] md:text-[16rem] text-white/[0.015] leading-none select-none pointer-events-none">
        HIT US
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="section-subheading mb-4">Get In Touch</p>
          <h2 className="section-heading">
            Contact
            <br />
            <span className="text-white">Moonriders</span>
          </h2>
          <p className="mt-4 text-gray-500 max-w-xl mx-auto">
            Want to join the team, sponsor us, or just talk cars? Hit us up.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="space-y-8"
          >
            {/* Contact cards */}
            <div className="space-y-4">
              {[
                {
                  icon: Mail,
                  label: "Email",
                  value: "moonriders@jecrc.ac.in",
                  href: "mailto:moonriders@jecrc.ac.in",
                },
                {
                  icon: Phone,
                  label: "Virendra Singh (Captain)",
                  value: "+91-XXXXXXXXXX",
                  href: "tel:+91XXXXXXXXXX",
                },
                {
                  icon: Phone,
                  label: "Akhilesh Barnala (Vice Captain)",
                  value: "+91-XXXXXXXXXX",
                  href: "tel:+91XXXXXXXXXX",
                },
                {
                  icon: MapPin,
                  label: "Workshop Address",
                  value:
                    "Moonriders Workshop, JECRC Foundation, Shri Ram Ki Nangal, via Sitapura RIICO, Tonk Road, Jaipur — 302 022, Rajasthan",
                  href: "https://maps.google.com/?q=JECRC+Foundation+Jaipur",
                },
              ].map((contact, i) => (
                <motion.a
                  key={i}
                  href={contact.href}
                  target={contact.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    contact.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                  className="glass p-5 flex items-start gap-4 group hover:border-mr-red/40 transition-all duration-300 block"
                >
                  <div className="w-10 h-10 rounded-full bg-mr-red/10 flex items-center justify-center flex-shrink-0 group-hover:bg-mr-red/20 transition-colors">
                    <contact.icon className="w-4 h-4 text-mr-red" />
                  </div>
                  <div>
                    <p className="font-orbitron text-[10px] uppercase tracking-wider text-gray-500">
                      {contact.label}
                    </p>
                    <p className="text-sm text-gray-300 mt-0.5 group-hover:text-white transition-colors">
                      {contact.value}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7, duration: 0.5 }}
            >
              <p className="font-orbitron text-xs uppercase tracking-wider text-gray-500 mb-4">
                Follow Us
              </p>
              <div className="flex gap-3">
                <a
                  href="https://instagram.com/moonriders_jecrc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass w-12 h-12 flex items-center justify-center group hover:border-mr-red/40 transition-all duration-300"
                >
                  <Instagram className="w-5 h-5 text-gray-400 group-hover:text-mr-red transition-colors" />
                </a>
                <a
                  href="https://linkedin.com/company/moonriders-jecrc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass w-12 h-12 flex items-center justify-center group hover:border-mr-red/40 transition-all duration-300"
                >
                  <Linkedin className="w-5 h-5 text-gray-400 group-hover:text-mr-red transition-colors" />
                </a>
                <a
                  href="mailto:moonriders@jecrc.ac.in"
                  className="glass w-12 h-12 flex items-center justify-center group hover:border-mr-red/40 transition-all duration-300"
                >
                  <Mail className="w-5 h-5 text-gray-400 group-hover:text-mr-red transition-colors" />
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <form
              onSubmit={handleSubmit}
              className="glass p-8 space-y-5 relative overflow-hidden"
            >
              {/* Success overlay */}
              {submitted && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute inset-0 z-20 bg-mr-black/95 flex flex-col items-center justify-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", damping: 10 }}
                  >
                    <CheckCircle2 className="w-16 h-16 text-green-500 mb-4" />
                  </motion.div>
                  <h4 className="font-orbitron font-bold text-lg text-white">
                    Message Sent!
                  </h4>
                  <p className="text-sm text-gray-400 mt-2">
                    We&apos;ll get back to you faster than our 0-60.
                  </p>
                </motion.div>
              )}

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="font-orbitron text-[10px] uppercase tracking-wider text-gray-500 mb-2 block">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) =>
                      setFormState({ ...formState, name: e.target.value })
                    }
                    placeholder="Your name"
                    className="w-full bg-mr-dark border border-white/10 px-4 py-3 text-sm text-white placeholder:text-gray-600 focus:border-mr-red/50 focus:outline-none focus:shadow-[0_0_15px_rgba(230,57,57,0.1)] transition-all duration-300"
                  />
                </div>
                <div>
                  <label className="font-orbitron text-[10px] uppercase tracking-wider text-gray-500 mb-2 block">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) =>
                      setFormState({ ...formState, email: e.target.value })
                    }
                    placeholder="your@email.com"
                    className="w-full bg-mr-dark border border-white/10 px-4 py-3 text-sm text-white placeholder:text-gray-600 focus:border-mr-red/50 focus:outline-none focus:shadow-[0_0_15px_rgba(230,57,57,0.1)] transition-all duration-300"
                  />
                </div>
              </div>

              <div>
                <label className="font-orbitron text-[10px] uppercase tracking-wider text-gray-500 mb-2 block">
                  Subject
                </label>
                <select
                  value={formState.subject}
                  onChange={(e) =>
                    setFormState({ ...formState, subject: e.target.value })
                  }
                  className="w-full bg-mr-dark border border-white/10 px-4 py-3 text-sm text-white focus:border-mr-red/50 focus:outline-none transition-all duration-300"
                >
                  <option value="">Select a topic</option>
                  <option value="join">Join the Team</option>
                  <option value="sponsor">Sponsorship Inquiry</option>
                  <option value="collab">Collaboration</option>
                  <option value="media">Media / Press</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="font-orbitron text-[10px] uppercase tracking-wider text-gray-500 mb-2 block">
                  Message
                </label>
                <textarea
                  required
                  rows={5}
                  value={formState.message}
                  onChange={(e) =>
                    setFormState({ ...formState, message: e.target.value })
                  }
                  placeholder="Tell us what's on your mind..."
                  className="w-full bg-mr-dark border border-white/10 px-4 py-3 text-sm text-white placeholder:text-gray-600 focus:border-mr-red/50 focus:outline-none focus:shadow-[0_0_15px_rgba(230,57,57,0.1)] transition-all duration-300 resize-none"
                />
              </div>

              <button type="submit" className="btn-primary w-full group">
                <span className="flex items-center justify-center gap-2">
                  SEND MESSAGE
                  <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>

              <p className="text-[10px] text-gray-600 text-center">
                We typically respond within 24 hours.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
