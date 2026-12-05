import React from 'react';
import { motion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../../data/profile';

export default function Skills() {
  return (
    <div className="max-w-5xl mx-auto space-y-6 sm:space-y-8 pb-4 sm:pb-10">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-2xl mx-auto px-2"
      >
        <p className="section-label mb-2 sm:mb-3">Technical Arsenal</p>
        <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-brand-heading tracking-tight mb-2 sm:mb-3">
          My <span className="gradient-text">Skill Map</span>
        </h3>
        <p className="text-brand-body text-sm sm:text-base leading-relaxed">
          The tools I use to take AI products from notebook to production.
        </p>
      </motion.div>

      {/* Grouped by area so every skill is readable at any screen size */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        {SKILL_CATEGORIES.map((cat, i) => (
          <motion.section
            key={cat.title}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 * i }}
            className="premium-card p-4 sm:p-5"
            aria-labelledby={`skill-cat-${i}`}
          >
            <h4 id={`skill-cat-${i}`} className="section-label mb-3">
              {cat.title}
            </h4>
            <ul className="flex flex-wrap gap-2">
              {cat.skills.map((skill) => (
                <li
                  key={skill.name}
                  className="px-3 py-1.5 rounded-full bg-brand-section border border-brand-border text-sm font-semibold text-brand-dark"
                >
                  {skill.name}
                </li>
              ))}
            </ul>
          </motion.section>
        ))}
      </div>
    </div>
  );
}
