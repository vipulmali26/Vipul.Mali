import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/personal';
import {
  GraduationCap,
  MapPin,
  Calendar,
  Compass,
  CheckCircle2,
  Code,
  Layers,
  Sparkles
} from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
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
            <span>About Me</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-neutral-900 dark:text-white"
          >
            Building Technology With Purpose
          </motion.h2>
        </div>

        {/* Grid Layout: Left Narrative & Interests, Right Education & Core Values */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Narrative & Areas of Interest */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-8 rounded-3xl bg-white/70 dark:bg-[#171717]/80 backdrop-blur-sm border border-neutral-200/80 dark:border-neutral-800/80 shadow-sm space-y-4 text-neutral-600 dark:text-neutral-300 leading-relaxed text-base sm:text-lg"
            >
              {personalInfo.longBio.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </motion.div>

            {/* Areas of Interest Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="p-8 rounded-3xl bg-white/70 dark:bg-[#171717]/80 backdrop-blur-sm border border-neutral-200/80 dark:border-neutral-800/80 shadow-sm"
            >
              <div className="flex items-center gap-2.5 mb-5 text-neutral-900 dark:text-white font-bold text-lg">
                <Sparkles className="w-5 h-5 text-purple-500" />
                <h3>Primary Technical Focus</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {personalInfo.focusAreas.map((focus, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2.5 p-3 rounded-xl bg-black/[0.02] dark:bg-white/[0.03] border border-black/[0.05] dark:border-white/[0.06] text-sm text-neutral-800 dark:text-neutral-200"
                  >
                    <CheckCircle2 className="w-4 h-4 text-purple-600 dark:text-purple-400 flex-shrink-0" />
                    <span className="font-medium">{focus}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Education Summary & Core Values */}
          <div className="lg:col-span-5 space-y-6">
            {/* Education Summary Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="p-8 rounded-3xl bg-gradient-to-br from-purple-500/10 via-cyan-500/5 to-transparent bg-white/70 dark:bg-[#171717]/80 backdrop-blur-sm border border-purple-500/20 dark:border-purple-500/20 shadow-sm"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-purple-600 dark:text-purple-400">
                  Academic Foundation
                </span>
                <GraduationCap className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              </div>

              <h4 className="text-lg font-bold text-neutral-900 dark:text-white mb-1">
                {personalInfo.degree}
              </h4>
              <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-4">
                {personalInfo.college}
              </p>

              <div className="space-y-2 text-xs text-neutral-500 dark:text-neutral-400 border-t border-neutral-200/80 dark:border-neutral-800/80 pt-4">
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-neutral-400" />
                  <span>{personalInfo.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-neutral-400" />
                  <span>Expected Graduation: {personalInfo.expectedGraduation} (Third-Year Student)</span>
                </div>
              </div>
            </motion.div>

            {/* Core Values / Philosophy Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="p-8 rounded-3xl bg-white/70 dark:bg-[#171717]/80 backdrop-blur-sm border border-neutral-200/80 dark:border-neutral-800/80 shadow-sm"
            >
              <div className="flex items-center gap-2.5 mb-5 text-neutral-900 dark:text-white font-bold text-lg">
                <Compass className="w-5 h-5 text-cyan-500" />
                <h3>Developer Philosophy</h3>
              </div>

              <div className="space-y-4">
                {personalInfo.coreValues.map((value, idx) => (
                  <div key={idx} className="group">
                    <div className="flex items-center gap-2 text-sm font-semibold text-neutral-900 dark:text-white mb-1 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                      <span>{value.title}</span>
                    </div>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 pl-3.5 leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
