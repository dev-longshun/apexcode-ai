"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-brand-500/10 rounded-full blur-[120px]" />
        <div className="absolute top-1/3 left-1/3 w-[400px] h-[400px] bg-electric/5 rounded-full blur-[100px]" />
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center pt-24"
      >
        <motion.div variants={fadeInUp} className="mb-6 flex flex-wrap items-center justify-center gap-3">
          <span className="inline-block text-xs font-medium tracking-widest uppercase text-amber-400 border border-amber-400/30 rounded-full px-4 py-1.5">
            Limited Private Beta
          </span>
          <span className="inline-block text-xs font-medium tracking-widest uppercase text-electric border border-electric/20 rounded-full px-4 py-1.5">
            Powered by Claude Opus 4.6
          </span>
        </motion.div>

        <motion.h1
          variants={fadeInUp}
          className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-white leading-[1.1] mb-6"
        >
          Elevate Your Codebase with{" "}
          <span className="bg-gradient-to-r from-electric via-brand-400 to-brand-300 bg-clip-text text-transparent">
            Claude-Powered
          </span>{" "}
          Intelligence.
        </motion.h1>

        <motion.p
          variants={fadeInUp}
          className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          ApexCode AI integrates seamlessly into your workflow to provide
          real-time architectural insights, automated refactoring, and secure
          code audits.
        </motion.p>

        {/* CTA */}
        <motion.div
          variants={fadeInUp}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#waitlist"
            className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-electric hover:bg-electric-dark text-white font-medium text-sm transition-colors"
          >
            Request Early Access
          </a>
          <a
            href="#api"
            className="w-full sm:w-auto px-8 py-3.5 rounded-lg border border-surface-border hover:border-gray-600 text-gray-300 hover:text-white font-medium text-sm transition-colors"
          >
            Read Documentation
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}