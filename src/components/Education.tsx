import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Calendar, BookOpen, Award } from 'lucide-react';
import { personalInfo } from '../data/personal';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-24 relative overflow-hidden bg-black/[0.015] dark:bg-white/[0.01]">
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
            <span>Academic Background</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-neutral-900 dark:text-white"
          >
            Education &amp; Credentials
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 mt-4 leading-relaxed"
          >
            Formal curriculum grounding in Information Technology, computational systems, and algorithmic thinking.
          </motion.p>
        </div>

        {/* Education Timeline / Card */}
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative p-8 sm:p-10 rounded-3xl bg-white/80 dark:bg-[#171717]/80 backdrop-blur-sm border border-neutral-200/80 dark:border-neutral-800/80 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-purple-500/10 dark:bg-purple-500/20 text-purple-600 dark:text-purple-400 flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <span className="inline-block text-xs font-semibold uppercase tracking-wider text-purple-600 dark:text-purple-400 mb-1">
                    Undergraduate Degree
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white">
                    {personalInfo.degree}
                  </h3>
                  <p className="text-sm sm:text-base font-medium text-neutral-700 dark:text-neutral-300 mt-1">
                    {personalInfo.college}
                  </p>
                </div>
              </div>

              <div className="flex sm:flex-col items-center sm:items-end gap-2 text-xs text-neutral-500 dark:text-neutral-400">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 font-semibold border border-purple-500/20">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>2024 – 2028</span>
                </span>
                <span className="text-[11px] text-neutral-500 font-medium">
                  Expected Graduation: {personalInfo.expectedGraduation}
                </span>
              </div>
            </div>

            <div className="space-y-3 pt-6 border-t border-neutral-200/60 dark:border-neutral-800/60 text-xs sm:text-sm text-neutral-600 dark:text-neutral-300">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-purple-500 flex-shrink-0" />
                <span>{personalInfo.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-cyan-500 flex-shrink-0" />
                <span>Current Status: Third-Year IT Engineering Student</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
