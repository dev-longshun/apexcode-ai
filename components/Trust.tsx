"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const badges = [
  {
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "SOC 2 Type II Compliant",
    description: "Independently audited security controls and processes.",
  },
  {
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    title: "Enterprise-Grade Encryption",
    description: "AES-256 encryption at rest, TLS 1.3 in transit.",
  },
];

export default function Trust() {
  return (
    <section id="trust" className="py-24 sm:py-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h2
            variants={fadeInUp}
            className="text-3xl sm:text-4xl font-bold text-white mb-4"
          >
            Enterprise-Grade Security
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-gray-400 mb-12 max-w-lg mx-auto"
          >
            Your code never leaves your infrastructure. All data is encrypted in
            transit and at rest.
          </motion.p>

          <motion.div
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {badges.map((b) => (
              <motion.div
                key={b.title}
                variants={fadeInUp}
                className="bg-surface-card border border-surface-border rounded-2xl p-8 text-center"
              >
                <div className="text-electric mb-4 flex justify-center">
                  {b.icon}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {b.title}
                </h3>
                <p className="text-sm text-gray-400">{b.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
