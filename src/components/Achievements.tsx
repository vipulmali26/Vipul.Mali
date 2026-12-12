import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Users, Lightbulb, Sparkles } from 'lucide-react';

export const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="py-24 relative overflow-hidden">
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
            <span>Milestones</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-neutral-900 dark:text-white"
          >
            Achievements &amp; Highlights
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 mt-4 leading-relaxed"
          >
            Honest, verified highlights from national hackathon initiatives and collaborative engineering challenges.
          </motion.p>
        </div>

        {/* Minimal Highlight Card */}
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-purple-500/10 via-cyan-500/5 to-transparent bg-white/80 dark:bg-[#171717]/80 backdrop-blur-sm border border-purple-500/20 shadow-sm"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-purple-500/15 text-purple-600 dark:text-purple-400 flex items-center justify-center flex-shrink-0">
                <Trophy className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
                    National Hackathon
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-neutral-300 dark:bg-neutral-700" />
                  <span className="text-xs text-neutral-500">SIH Initiative</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white">
                  Smart India Hackathon Participation
                </h3>
                <div className="flex items-center gap-2 text-sm font-medium text-purple-600 dark:text-purple-400">
                  <Users className="w-4 h-4" />
                  <span>Team Avinya</span>
                </div>
                <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed pt-2">
                  Collaborated as a core developer with Team Avinya to design and architect the Jharkhand Crowdsourcing Platform, tackling grassroots societal challenges by bridging citizens, regional academic institutions, and administrative problem-solvers.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
