import React from 'react';
import { motion } from 'framer-motion';
import { impactMetrics } from '../data/personal';
import { Sparkles, Terminal, GraduationCap, Compass } from 'lucide-react';

const icons = [Terminal, Sparkles, GraduationCap, Compass];

export const AnimatedCounter: React.FC = () => {
  return (
    <div className="w-full py-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        {impactMetrics.map((metric, idx) => {
          const Icon = icons[idx % icons.length];
          return (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="relative group p-5 sm:p-6 rounded-2xl bg-white/70 dark:bg-[#171717]/80 backdrop-blur-sm border border-neutral-200/80 dark:border-neutral-800/80 shadow-sm hover:shadow-md hover:border-purple-500/30 dark:hover:border-purple-500/30 transition-all"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="w-8 h-8 rounded-lg bg-purple-500/10 dark:bg-purple-500/20 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </div>
                <span className="w-2 h-2 rounded-full bg-emerald-500/80 animate-pulse" />
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-neutral-900 dark:text-white mb-1">
                {metric.number}
              </div>
              <div className="text-xs sm:text-sm font-semibold text-neutral-700 dark:text-neutral-300">
                {metric.label}
              </div>
              <div className="text-[11px] sm:text-xs text-neutral-500 dark:text-neutral-400 mt-1 leading-relaxed">
                {metric.description}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
