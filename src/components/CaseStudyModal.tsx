import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, ExternalLink, Cpu, CheckCircle2, Layers, Lightbulb, Workflow } from 'lucide-react';
import { Project } from '../data/projects';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/75 backdrop-blur-md"
        />

        {/* Modal Dialog */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#FAFAFA] dark:bg-[#141414] border border-neutral-200 dark:border-neutral-800 shadow-2xl p-5 sm:p-10 z-10 text-neutral-800 dark:text-neutral-200"
          role="dialog"
          aria-modal="true"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 rounded-full bg-neutral-200/80 dark:bg-neutral-800/80 hover:bg-neutral-300 dark:hover:bg-neutral-700 text-neutral-600 dark:text-neutral-300 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="mb-8 pr-10">
            <span className="text-xs font-semibold uppercase tracking-wider text-purple-600 dark:text-purple-400">
              {project.category}
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white mt-1 mb-2">
              {project.title}
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 font-medium">
              {project.subtitle}
            </p>

            {/* Links */}
            <div className="flex flex-wrap gap-3 mt-4">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-neutral-900 dark:bg-neutral-800 hover:bg-neutral-800 dark:hover:bg-neutral-700 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>View on GitHub</span>
                </a>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-neutral-500 bg-neutral-100 dark:bg-neutral-800/50">
                  <Github className="w-3.5 h-3.5" />
                  Repository Private / In Development
                </span>
              )}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-purple-600 hover:bg-purple-500 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          </div>

          {/* Content Sections */}
          <div className="space-y-8 text-sm sm:text-base">
            {/* 1. Project Overview */}
            <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#1a1a1a] border border-neutral-200/80 dark:border-neutral-800/80">
              <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-2">
                1. Project Overview
              </h3>
              <p className="leading-relaxed text-neutral-700 dark:text-neutral-300">
                {project.description}
              </p>
            </div>

            {/* 2 & 3: Problem Statement & Solution */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="p-5 sm:p-6 rounded-2xl bg-rose-500/5 border border-rose-500/20">
                <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400 font-bold mb-2">
                  <Lightbulb className="w-4 h-4" />
                  <h4>2. Problem Statement</h4>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                  {project.caseStudy.problemStatement}
                </p>
              </div>

              <div className="p-5 sm:p-6 rounded-2xl bg-purple-500/5 border border-purple-500/20">
                <div className="flex items-center gap-2 text-purple-600 dark:text-purple-400 font-bold mb-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <h4>3. The Solution</h4>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                  {project.caseStudy.solution}
                </p>
              </div>
            </div>

            {/* 4. Key Features */}
            <div>
              <h3 className="text-base font-bold text-neutral-900 dark:text-white mb-3 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-purple-500" />
                <span>4. Key Implemented Features</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {project.caseStudy.keyFeatures.map((feat, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-white dark:bg-[#1a1a1a] border border-neutral-200/80 dark:border-neutral-800/80 text-xs sm:text-sm"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 5. Architecture Overview */}
            <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#1a1a1a] border border-neutral-200/80 dark:border-neutral-800/80">
              <h3 className="text-base font-bold text-neutral-900 dark:text-white mb-2 flex items-center gap-2">
                <Layers className="w-4 h-4 text-cyan-500" />
                <span>5. System Architecture</span>
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                {project.caseStudy.architectureOverview}
              </p>
            </div>

            {/* 6. Technology Stack */}
            <div>
              <h3 className="text-base font-bold text-neutral-900 dark:text-white mb-3">
                6. Technology Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium bg-purple-500/10 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 border border-purple-500/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* 7. Development Process */}
            <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#1a1a1a] border border-neutral-200/80 dark:border-neutral-800/80">
              <h3 className="text-base font-bold text-neutral-900 dark:text-white mb-4 flex items-center gap-2">
                <Workflow className="w-4 h-4 text-purple-500" />
                <span>7. Development &amp; Engineering Process</span>
              </h3>
              <ol className="relative border-l border-neutral-200 dark:border-neutral-800 ml-3 space-y-4">
                {project.caseStudy.developmentProcess.map((step, idx) => (
                  <li key={idx} className="ml-4">
                    <span className="absolute -left-1.5 mt-1.5 w-3 h-3 rounded-full border-2 border-white dark:border-[#141414] bg-purple-500" />
                    <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
