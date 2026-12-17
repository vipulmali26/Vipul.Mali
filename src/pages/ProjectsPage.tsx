import React, { useState } from 'react';
import { Github, ExternalLink, ArrowRight, Layers } from 'lucide-react';
import { projects, moreProjects, Project } from '../data/projects';
import { CaseStudyModal } from '../components/CaseStudyModal';

export const ProjectsPage: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const flagship = projects[0]; // AYURLEX
  const otherProjects = [...projects.slice(1), ...moreProjects];

  return (
    <>
      {/* Header */}
      <section className="projects-header">
        <div className="container">
          <div className="section-label">Selected Portfolio</div>
          <h1 className="display-lg">
            Engineering <em>Works &amp; Systems</em>
          </h1>
          <p className="body-lg" style={{ maxWidth: '640px', marginTop: '16px' }}>
            A curated collection of AI research tools, collaborative platforms, and computational pipelines architected with modern software standards.
          </p>
        </div>
      </section>

      {/* Flagship Project Section */}
      <section className="section-sm">
        <div className="container">
          <div className="section-label">Flagship Project</div>

          <div
            className="project-card featured"
            onClick={() => setSelectedProject(flagship)}
          >
            <div>
              <div className="project-eyebrow">
                {flagship.category}
              </div>
              <h2 className="project-name" style={{ fontSize: 'clamp(24px, 4vw, 32px)' }}>
                {flagship.title} — <em>{flagship.subtitle}</em>
              </h2>
              <p className="project-desc" style={{ fontSize: '15px' }}>
                {flagship.description}
              </p>

              <div className="chips-row" style={{ marginTop: '20px', marginBottom: '24px' }}>
                {flagship.tags.map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
                <button
                  type="button"
                  className="btn btn-dark btn-sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedProject(flagship);
                  }}
                >
                  <span>Explore Case Study</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {flagship.githubUrl && (
                  <a
                    href={flagship.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="btn btn-outline btn-sm"
                  >
                    <Github className="w-4 h-4" />
                    <span>View GitHub ↗</span>
                  </a>
                )}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', background: 'var(--surface)', padding: '28px', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
              <h4 className="serif" style={{ fontSize: '18px', color: 'var(--ink)', marginBottom: '12px' }}>
                Key Technical Highlights
              </h4>
              <ul className="skill-list" style={{ marginBottom: '20px' }}>
                {flagship.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
              <div style={{ fontSize: '13px', color: 'var(--ink-50)', lineHeight: '1.6' }}>
                Built on decoupled async endpoints with FastAPI and pgvector cosine search to safeguard traditional knowledge prior art.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other Projects Grid */}
      <section className="section" style={{ borderTop: '1px solid var(--border)', background: 'var(--bg-alt)' }}>
        <div className="container">
          <div className="section-label">All Systems &amp; Explorations</div>
          <h2 className="display-md">
            Platforms &amp; <em>Architectures</em>
          </h2>

          <div className="projects-grid">
            {otherProjects.map((project) => (
              <div
                key={project.id}
                className="project-card"
                onClick={() => setSelectedProject(project)}
              >
                <div className="project-eyebrow">
                  {project.category}
                </div>
                <h3 className="project-name">
                  {project.title}
                </h3>
                <p className="project-desc">
                  {project.description}
                </p>

                <div className="chips-row" style={{ marginBottom: '20px' }}>
                  {project.tags.map((tag) => (
                    <span key={tag} className="chip">
                      {tag}
                    </span>
                  ))}
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '16px', borderTop: '1px solid var(--border)', marginTop: 'auto' }}>
                  <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--ink)' }}>
                    Read Case Study →
                  </span>
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="icon-link"
                      style={{ width: '32px', height: '32px' }}
                      title="View GitHub"
                    >
                      <Github className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study Modal */}
      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
};

