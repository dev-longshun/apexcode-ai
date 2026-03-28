"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import CodeBlock from "./CodeBlock";

export default function ApiIntegration() {
  return (
    <section id="api" className="py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          <motion.div variants={fadeInUp}>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Integrate in Minutes
            </h2>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Our TypeScript SDK makes it effortless to add AI-powered code
              intelligence to your CI/CD pipeline, IDE, or custom tooling.
            </p>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-electric flex-shrink-0" />
                Install with a single npm command
              </li>
              <li className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-electric flex-shrink-0" />
                Authenticate with your API key
              </li>
              <li className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-electric flex-shrink-0" />
                Run reviews, audits, and doc generation in one call
              </li>
            </ul>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <CodeBlock />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
