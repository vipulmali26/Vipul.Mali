import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, ArrowRight, FileText, Download, ExternalLink } from 'lucide-react';
import { personalInfo, impactMetrics } from '../data/personal';
import { projects, Project } from '../data/projects';
import { PhotoCard3D } from '../components/PhotoCard3D';
import { HeroOrbit } from '../components/HeroOrbit';
import { CaseStudyModal } from '../components/CaseStudyModal';

export const WorkPage: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [hasResumePdf, setHasResumePdf] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/resume.pdf', { method: 'HEAD' })
      .then((res) => {
        const contentType = res.headers.get('content-type') || '';
        if (active && res.ok && contentType.toLowerCase().includes('pdf')) {
          setHasResumePdf(true);
        }
      })
      .catch(() => {
        if (active) setHasResumePdf(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      {/* Hero Section with Rotating Orbit Background */}
      <section
        className="section"
        style={{
          position: 'relative',
          overflow: 'hidden',
          paddingTop: 'calc(var(--nav-h) + 20px)',
          paddingBottom: '60px',
        }}
      >
        {/* Exact Rotating Circles with Orbiting Tech Elements */}
        <HeroOrbit />

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="hero">
            {/* Left Column */}
            <div className="hero-left">
              <div className="hero-badge">
                <div className="status-badge">
                  <span className="status-dot"></span>
                  <span>Open to Opportunities · Dhule, India</span>
                </div>
              </div>

              <h1 className="display-xl hero-title">
                I build <em>intelligent applications</em> that solve real-world problems.
              </h1>

              <p className="hero-desc">
                Third-year Information Technology engineering student passionate about Artificial Intelligence, software development, and building real-world applications.
              </p>

              <div className="hero-actions">
                <Link to="/projects" className="btn btn-dark">
                  <span>View My Work</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link to="/contact" className="btn btn-outline">
                  <span>Let's Connect</span>
                </Link>

                <div className="hero-social-row">
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="icon-link"
                    aria-label="GitHub Profile"
                    title="GitHub"
                  >
                    <Github className="w-4 h-4" />
                  </a>

                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="icon-link"
                    aria-label="LinkedIn Profile"
                    title="LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>

                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="icon-link"
                    aria-label="Email Me"
                    title="Email"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="hero-built-for">
                <span className="built-for-label">Core Focus</span>
                <div className="built-for-items">
                  <span>Generative AI</span>
                  <span className="built-for-dot">·</span>
                  <span>RAG Systems</span>
                  <span className="built-for-dot">·</span>
                  <span>AI Agents</span>
                  <span className="built-for-dot">·</span>
                  <span>Software Engineering</span>
                  <span className="built-for-dot">·</span>
                  <span>Database Engineering</span>
                </div>
              </div>
            </div>

            {/* Right Column: 3D Photo Card */}
            <div className="hero-right">
              <PhotoCard3D />
            </div>
          </div>

          {/* Stats / Impact Metrics Grid */}
          <div className="stats-grid">
            {impactMetrics.map((stat, idx) => (
              <div key={idx} className="stat-item">
                <div className="stat-num">{stat.number}</div>
                <div className="stat-label">
                  <strong style={{ display: 'block', color: 'var(--ink)' }}>{stat.label}</strong>
                  <span>{stat.description}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Work Section */}
      <section className="section" style={{ borderTop: '1px solid var(--border)', background: 'var(--bg-alt)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '40px', flexWrap: 'wrap', gap: '20px' }}>
            <div>
              <div className="section-label">Selected Work</div>
              <h2 className="display-md">
                Flagship <em>systems built</em>
              </h2>
            </div>
            <Link to="/projects" className="btn btn-outline btn-sm">
              All Projects →
            </Link>
          </div>

          {/* Selected Work Grid */}
          <div className="selected-work-grid">
            {projects.map((project) => (
              <div
                key={project.id}
                className="project-card"
                onClick={() => setSelectedProject(project)}
              >
                <div className="project-eyebrow">
                  {project.category.split('/')[0]}
                </div>
                <h3 className="project-name">
                  {project.title}
                </h3>
                <p className="project-desc">
                  {project.description}
                </p>

                <div className="chips-row project-stack" style={{ marginBottom: '20px' }}>
                  {project.tags.slice(0, 4).map((tag) => (
                    <span key={tag} className="chip">
                      {tag}
                    </span>
                  ))}
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '16px', borderTop: '1px solid var(--border)' }}>
                  <span style={{ fontSize: '12px', fontWeight: 500, color: 'var(--ink)' }}>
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

      {/* Venture & Community Highlight Section */}
      <section className="section">
        <div className="container">
          <div style={{ maxWidth: '680px', marginBottom: '44px' }}>
            <div className="section-label">Initiatives &amp; Recognition</div>
            <h2 className="display-md" style={{ marginBottom: '16px' }}>
              Smart India Hackathon &amp; <em>Collaborative Craft</em>
            </h2>
            <p className="body-md">
              Solving real societal challenges through engineering teams. From crowdsourcing platforms to domain-specific AI research platforms, every project is anchored in practical utility.
            </p>
          </div>

          <div className="initiatives-grid">
            <div className="card" style={{ padding: '32px' }}>
              <div className="chip" style={{ marginBottom: '16px' }}>
                National Hackathon
              </div>
              <h3 className="serif" style={{ fontSize: '20px', marginBottom: '8px', color: 'var(--ink)' }}>
                Smart India Hackathon — Team Avinya
              </h3>
              <p className="body-sm" style={{ marginBottom: '20px' }}>
                Collaborated as a core developer to design the Jharkhand Crowdsourcing Platform, connecting grassroots citizens with engineering students and institutions to solve local infrastructure and public challenges.
              </p>
              <div className="chips-row">
                <span className="chip">Crowdsourcing</span>
                <span className="chip">Social Innovation</span>
                <span className="chip">SIH</span>
              </div>
            </div>

            <div className="card" style={{ padding: '32px' }}>
              <div className="chip" style={{ marginBottom: '16px' }}>
                AYURLEX Platform
              </div>
              <h3 className="serif" style={{ fontSize: '20px', marginBottom: '8px', color: 'var(--ink)' }}>
                Ayurveda IPR &amp; Regulatory RAG
              </h3>
              <p className="body-sm" style={{ marginBottom: '20px' }}>
                Pioneering evidence-grounded research for Ayurveda Intellectual Property Rights, leveraging vector search with PostgreSQL/pgvector and asynchronous FastAPI architectures to prevent biopiracy.
              </p>
              <div className="chips-row">
                <span className="chip">RAG Systems</span>
                <span className="chip">pgvector</span>
                <span className="chip">FastAPI</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Resume Section */}
      <section id="resume" className="section" style={{ borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <div className="resume-banner-card card">
            <div style={{ maxWidth: '580px' }}>
              <div className="section-label">Resume</div>
              <h2 className="display-md" style={{ marginBottom: '12px' }}>
                Curriculum Vitae &amp; <em>Background</em>
              </h2>
              <p className="body-md" style={{ marginBottom: '20px' }}>
                {personalInfo.degree} at {personalInfo.college} (Expected {personalInfo.expectedGraduation}). Focused on Generative AI, RAG pipelines, FastAPI backends, and software engineering.
              </p>
              <div className="chips-row">
                <span className="chip">Python &amp; FastAPI</span>
                <span className="chip">RAG &amp; AI Agents</span>
                <span className="chip">MySQL</span>
                <span className="chip">SIH Team Avinya</span>
              </div>
            </div>

            <div className="resume-banner-actions">
              <Link to="/resume" className="btn btn-dark">
                <FileText className="w-4 h-4" />
                <span>View Resume Section</span>
              </Link>
              {hasResumePdf && (
                <>
                  <a
                    href="/resume.pdf"
                    download="Vipul_Mali_Resume.pdf"
                    className="btn btn-outline"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download PDF</span>
                  </a>
                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline btn-sm"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open PDF</span>
                  </a>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="section-sm" style={{ borderTop: '1px solid var(--border)', background: 'var(--bg-alt)' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '640px' }}>
          <h2 className="display-md" style={{ marginBottom: '16px' }}>
            Let's build <em>something meaningful together</em>.
          </h2>
          <p className="body-md" style={{ marginBottom: '28px' }}>
            Open to internships, technical placements, and software engineering collaborations.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center' }}>
            <Link to="/contact" className="btn btn-dark">
              Get In Touch ↗
            </Link>
            <a href={`mailto:${personalInfo.email}`} className="btn btn-outline">
              Email Me Directly
            </a>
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
