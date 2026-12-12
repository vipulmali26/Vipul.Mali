import React from 'react';
import { motion } from 'framer-motion';
import { skillCategories } from '../data/skills';
import {
  Cpu,
  Code2,
  Layout,
  Server,
  Database,
  BarChart3,
  Wrench,
  LucideIcon
} from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  Cpu,
  Code2,
  Layout,
  Server,
  Database,
  BarChart3,
  Wrench
};

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-black/[0.015] dark:bg-white/[0.01]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-purple-600 dark:text-purple-400 bg-purple-500/10 border border-purple-500/20 mb-3"
          >
            <span>Technical Capabilities</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-neutral-900 dark:text-white"
          >
            Skills &amp; Technology Stack
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 mt-4 leading-relaxed"
          >
            A disciplined toolkit combining classical computer science, modern full-stack web engineering, and advanced AI systems.
          </motion.p>
        </div>

        {/* Skill Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => {
            const Icon = iconMap[category.iconName] || Code2;
            const isFeatured = idx === 0; // AI & Machine Learning gets special highlight

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className={`relative group p-6 sm:p-7 rounded-3xl bg-white/80 dark:bg-[#171717]/80 backdrop-blur-sm border transition-all duration-300 shadow-sm hover:shadow-xl ${
                  isFeatured
                    ? 'border-purple-500/40 dark:border-purple-500/40 lg:col-span-2 bg-gradient-to-br from-purple-500/5 via-transparent to-transparent'
                    : 'border-neutral-200/80 dark:border-neutral-800/80 hover:border-purple-500/30 dark:hover:border-purple-500/30'
                }`}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-purple-500/10 dark:bg-purple-500/20 text-purple-600 dark:text-purple-400 flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-neutral-900 dark:text-white">
                        {category.title}
                      </h3>
                      {isFeatured && (
                        <span className="text-[10px] uppercase font-semibold text-purple-600 dark:text-purple-400 tracking-wider">
                          Primary Domain
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-5 leading-relaxed">
                  {category.description}
                </p>

                {/* Skill Pills */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className={`inline-flex items-center px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                        skill.highlight
                          ? 'bg-purple-500/10 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 border border-purple-500/25'
                          : 'bg-black/[0.03] dark:bg-white/[0.04] text-neutral-700 dark:text-neutral-300 border border-black/[0.05] dark:border-white/[0.06] hover:border-neutral-300 dark:hover:border-neutral-700'
                      }`}
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
