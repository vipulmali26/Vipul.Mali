import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Sparkles, Terminal, Code2, Network, Cpu } from 'lucide-react';
import { personalInfo } from '../data/personal';
import { AnimatedCounter } from './AnimatedCounter';

export const Hero: React.FC = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 flex flex-col justify-center overflow-hidden bg-grid-pattern"
    >
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-gradient-to-tr from-purple-600/15 via-indigo-600/10 to-cyan-500/15 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[350px] h-[350px] bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Eyebrow badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase bg-purple-500/10 dark:bg-purple-500/15 text-purple-700 dark:text-purple-300 border border-purple-500/20 mb-6 backdrop-blur-sm"
            >
              <span className="w-2 h-2 rounded-full bg-purple-500 animate-ping" />
              <span>AI &amp; FULL-STACK DEVELOPER · IT ENGINEERING STUDENT</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-neutral-900 dark:text-white leading-[1.12] mb-6"
            >
              I build <span className="bg-gradient-to-r from-purple-600 via-indigo-500 to-cyan-500 bg-clip-text text-transparent">intelligent applications</span> that solve real-world problems.
            </motion.h1>

            {/* Supporting paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 max-w-2xl leading-relaxed mb-8"
            >
              Passionate about AI, software engineering, and building innovative digital solutions. I combine modern development technologies with AI-powered workflows to create practical applications.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 mb-10 w-full sm:w-auto"
            >
              <button
                onClick={() => scrollTo('projects')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-purple-600 hover:bg-purple-500 dark:bg-purple-600 dark:hover:bg-purple-500 shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
              >
                <span>{personalInfo.mainCta}</span>
                <ArrowDown className="w-4 h-4" />
              </button>

              <button
                onClick={() => scrollTo('contact')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-neutral-800 dark:text-neutral-200 bg-black/[0.04] dark:bg-white/[0.06] hover:bg-black/[0.08] dark:hover:bg-white/[0.1] border border-black/[0.08] dark:border-white/[0.1] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
              >
                <span>{personalInfo.secondaryCta}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </motion.div>

            {/* Micro status badge */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex items-center gap-2.5 text-xs text-neutral-500 dark:text-neutral-400"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span>{personalInfo.status}</span>
            </motion.div>
          </div>

          {/* Right Column: Creative Abstract AI & Developer Visual */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative w-full max-w-[420px]"
            >
              {/* Outer decorative card frame */}
              <div className="relative rounded-3xl p-1 bg-gradient-to-b from-purple-500/30 via-cyan-500/20 to-transparent shadow-2xl">
                <div className="rounded-[22px] bg-white/95 dark:bg-[#121212]/95 backdrop-blur-xl border border-neutral-200/80 dark:border-neutral-800/80 p-6 sm:p-7 overflow-hidden">
                  {/* Card Header: Simulated IDE window */}
                  <div className="flex items-center justify-between pb-4 mb-5 border-b border-neutral-200/60 dark:border-neutral-800/60">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                      <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                      <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                    </div>
                    <span className="text-[11px] font-mono text-neutral-500 dark:text-neutral-400">
                      developer_matrix.py
                    </span>
                    <Terminal className="w-4 h-4 text-purple-500" />
                  </div>

                  {/* Code snippet & Neural schema */}
                  <div className="space-y-3 font-mono text-xs">
                    <div className="text-purple-600 dark:text-purple-400">
                      <span className="text-cyan-600 dark:text-cyan-400">class</span> VipulMali:
                    </div>
                    <div className="pl-4 space-y-1.5 text-neutral-600 dark:text-neutral-300">
                      <div>
                        role = <span className="text-emerald-600 dark:text-emerald-400">"{personalInfo.title}"</span>
                      </div>
                      <div>
                        focus = [
                        <span className="text-amber-600 dark:text-amber-400">"Generative AI"</span>,
                        <span className="text-amber-600 dark:text-amber-400"> "RAG"</span>,
                        <span className="text-amber-600 dark:text-amber-400"> "Full-Stack"</span>
                        ]
                      </div>
                      <div>
                        status = <span className="text-emerald-600 dark:text-emerald-400">"Open for Opportunities"</span>
                      </div>
                      <div>
                        grad_year = <span className="text-cyan-600 dark:text-cyan-400">2028</span>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-neutral-200/60 dark:border-neutral-800/60">
                      <div className="text-neutral-500 dark:text-neutral-400 text-[11px] mb-2">
                        // Active Pipelines
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-[11px]">
                        <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-700 dark:text-purple-300 flex items-center gap-1.5">
                          <Cpu className="w-3.5 h-3.5" />
                          <span>RAG Architecture</span>
                        </div>
                        <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-700 dark:text-cyan-300 flex items-center gap-1.5">
                          <Network className="w-3.5 h-3.5" />
                          <span>AI Agents</span>
                        </div>
                        <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                          <Code2 className="w-3.5 h-3.5" />
                          <span>FastAPI Backends</span>
                        </div>
                        <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-700 dark:text-amber-300 flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Modern React</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Interactive pulse badge */}
                  <div className="mt-5 p-3 rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                      <span className="text-xs font-medium text-neutral-800 dark:text-neutral-200">
                        SVKM's IOT, Dhule
                      </span>
                    </div>
                    <span className="text-[11px] font-mono text-neutral-500">
                      Third-Year IT
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Impact Counters Row */}
        <div className="mt-12 sm:mt-16 border-t border-neutral-200/80 dark:border-neutral-800/80">
          <AnimatedCounter />
        </div>
      </div>
    </section>
  );
};
