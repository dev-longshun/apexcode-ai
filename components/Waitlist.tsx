"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export default function Waitlist() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <section id="waitlist" className="py-24 sm:py-32">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        <motion.h2
          variants={fadeInUp}
          className="text-3xl sm:text-4xl font-bold text-white mb-4"
        >
          Request Early Access
        </motion.h2>
        <motion.p variants={fadeInUp} className="text-gray-400 mb-10">
          ApexCode is currently in private beta. Please request an invite to get
          early access.
        </motion.p>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-surface-card border border-electric/30 rounded-2xl p-8"
          >
            <div className="text-electric mb-3">
              <svg
                className="w-10 h-10 mx-auto"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <p className="text-white font-medium mb-1">
              You&apos;re on the list!
            </p>
            <p className="text-sm text-gray-400">
              We&apos;ll reach out when your spot is ready.
            </p>
          </motion.div>
        ) : (
          <motion.form
            variants={fadeInUp}
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="flex-1 px-4 py-3 rounded-lg bg-surface-card border border-surface-border text-white placeholder-gray-500 text-sm focus:outline-none focus:border-electric/50 transition-colors"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-lg bg-electric hover:bg-electric-dark text-white font-medium text-sm transition-colors whitespace-nowrap"
            >
              Request Access
            </button>
          </motion.form>
        )}
      </motion.div>
    </section>
  );
}
