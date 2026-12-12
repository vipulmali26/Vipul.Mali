import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, ArrowRight, Sparkles, Terminal } from 'lucide-react';
import { Project } from '../data/projects';

interface ProjectCardProps {
  project: Project;
  onOpenCaseStudy: (project: Project) => void;
  index: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onOpenCaseStudy,
  index
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      className="group relative flex flex-col justify-between rounded-3xl bg-white/80 dark:bg-[#171717]/80 backdrop-blur-sm border border-neutral-200/80 dark:border-neutral-800/80 shadow-sm hover:shadow-xl hover:border-purple-500/40 dark:hover:border-purple-500/40 transition-all duration-300 overflow-hidden"
    >
      {/* Visual Mockup Header */}
      <div className={`relative h-48 sm:h-52 w-full p-6 flex flex-col justify-between bg-gradient-to-br ${project.accentColor} border-b border-neutral-200/60 dark:border-neutral-800/60 overflow-hidden`}>
        {/* Subtle decorative grid/circles */}
        <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
        <div className="relative z-10 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-black/40 text-white backdrop-blur-md border border-white/10">
            <Sparkles className="w-3 h-3 text-purple-300" />
            <span>{project.category.split('/')[0]}</span>
          </span>

          {project.featured && (
            <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-purple-500 text-white">
              Featured
            </span>
          )}
        </div>

        {/* Mockup Center Element */}
        <div className="relative z-10 p-3 rounded-xl bg-black/50 backdrop-blur-md border border-white/10 text-white/90">
          <div className="flex items-center justify-between text-[11px] font-mono text-purple-300 mb-1">
            <span className="flex items-center gap-1.5">
              <Terminal className="w-3 h-3 text-cyan-400" />
              <span>{project.id}.system</span>
            </span>
            <span className="text-[10px] text-neutral-400">v1.0.0</span>
          </div>
          <div className="text-xs font-semibold truncate text-white">
            {project.subtitle}
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 sm:p-7 flex flex-col flex-grow justify-between">
        <div>
          <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
            {project.title}
          </h3>
          <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-6 line-clamp-3">
            {project.description}
          </p>

          {/* Highlights */}
          <div className="mb-6 space-y-1.5">
            {project.highlights.slice(0, 3).map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-xs text-neutral-700 dark:text-neutral-300">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                <span className="truncate">{item}</span>
              </div>
            ))}
          </div>

          {/* Tech Stack Badges */}
          <div className="flex flex-wrap gap-1.5 mb-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-black/[0.03] dark:bg-white/[0.04] text-neutral-700 dark:text-neutral-300 border border-black/[0.05] dark:border-white/[0.06]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-4 border-t border-neutral-200/60 dark:border-neutral-800/60 flex items-center justify-between gap-3">
          <button
            onClick={() => onOpenCaseStudy(project)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 transition-colors"
          >
            <span>Read Case Study</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </button>

          <div className="flex items-center gap-2">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white bg-black/[0.03] dark:bg-white/[0.05] hover:bg-black/[0.08] dark:hover:bg-white/[0.1] transition-colors"
                aria-label={`View ${project.title} on GitHub`}
                title="View Source on GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
            ) : null}

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white bg-black/[0.03] dark:bg-white/[0.05] hover:bg-black/[0.08] dark:hover:bg-white/[0.1] transition-colors"
                aria-label={`View ${project.title} live demo`}
                title="Live Demo"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
