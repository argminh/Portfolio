"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import { HiDownload, HiArrowDown } from "react-icons/hi";

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      {/* Background: dot grid fading out, plus a soft copper glow */}
      <div className="absolute inset-0 bg-dot-grid [mask-image:radial-gradient(ellipse_at_30%_40%,black_20%,transparent_70%)]" aria-hidden="true"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgb(var(--c-accent)/0.16),transparent_45%),radial-gradient(circle_at_5%_95%,rgb(var(--c-sage)/0.10),transparent_40%)]" aria-hidden="true"></div>

      <div className="max-w-6xl mx-auto px-4 md:px-8 z-10">
        <div className="grid md:grid-cols-[1.15fr_0.85fr] gap-12 md:gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.h1
              className="text-5xl md:text-7xl font-semibold leading-[1.05] mb-6 text-ink"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Hi, I&apos;m{" "}
              <span className="italic font-normal text-accent">Minh Nguyen</span>
            </motion.h1>

            <motion.p
              className="font-mono text-sm md:text-base uppercase tracking-[0.2em] text-sage mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Specialist Data Scientist
            </motion.p>

            <motion.p
              className="text-lg leading-relaxed text-muted mb-10 max-w-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              Passionate about applying machine learning, AI, and statistical methods to solve complex problems.
              Currently working as a Specialist Data Scientist at BHP, building reliability data products and asset performance analytics for mining operations.
            </motion.p>

            <motion.div
              className="flex flex-wrap items-center gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <a href="#projects">
                <Button variant="primary">View Projects</Button>
              </a>
              <a href="#contact">
                <Button variant="outline">Contact Me</Button>
              </a>
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                <Button variant="secondary">
                  <HiDownload className="inline mr-2" />
                  Download Resume
                </Button>
              </a>
            </motion.div>
          </motion.div>

          {/* Profile Image/Placeholder */}
          <motion.div
            className="hidden md:block"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <div className="relative w-full aspect-[4/5] max-w-sm mx-auto">
              <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] border border-accent/60" aria-hidden="true"></div>
              <div className="relative h-full rounded-[2rem] overflow-hidden border border-line bg-surface">
                <img
                  src="/profile.jpg"
                  alt="Minh Nguyen"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <a href="#about" className="text-muted hover:text-accent transition-colors">
          <HiArrowDown size={26} />
        </a>
      </motion.div>
    </section>
  );
}
