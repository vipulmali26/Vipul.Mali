import React from 'react';
import { Link } from 'react-router-dom';
import { personalInfo, impactMetrics } from '../data/personal';
import { skillCategories } from '../data/skills';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <>
      {/* About Header */}
      <section className="about-header">
        <div className="container">
          <div className="section-label">About Me</div>
          <h1 className="display-lg">
            Building Technology <em>With Purpose</em>
          </h1>
        </div>
      </section>

      {/* Main Narrative & Photo Grid */}
      <section className="section">
        <div className="container">
          <div className="about-grid">
            {/* Left Content */}
            <div className="about-content">
              {personalInfo.longBio.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}

              {/* Editorial Quote */}
              <div className="philosophy-quote">
                <blockquote>
                  "I believe in continuous learning, experimentation, and building technology that creates meaningful value."
                </blockquote>
                <cite>— Vipul Mali, Developer Philosophy</cite>
              </div>

              {/* Core Values */}
              <div style={{ marginTop: '36px' }}>
                <h3 className="serif" style={{ fontSize: '22px', marginBottom: '16px', color: 'var(--ink)' }}>
                  Guiding Principles
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {personalInfo.coreValues.map((val, idx) => (
                    <div key={idx} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-1" />
                      <div>
                        <strong style={{ color: 'var(--ink)', fontSize: '15px' }}>{val.title}: </strong>
                        <span className="body-sm">{val.description}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Photo */}
            <div className="about-photo-wrap">
              <img
                src="/profile.jpg"
                alt="Vipul Mali"
                className="about-photo"
              />
              <p className="about-photo-caption">
                Vipul Mali · Dhule, Maharashtra, India
              </p>

              <div className="card" style={{ padding: '20px', marginTop: '20px' }}>
                <div className="status-badge" style={{ marginBottom: '10px' }}>
                  <span className="status-dot"></span>
                  <span>Active Student Developer</span>
                </div>
                <div style={{ fontSize: '13px', color: 'var(--ink-70)', lineHeight: '1.6' }}>
                  Third-year Information Technology undergraduate at <strong>SVKM's IOT, Dhule</strong>. Open for placement &amp; internship opportunities.
                </div>
                <Link to="/contact" className="btn btn-dark btn-sm" style={{ width: '100%', justifyContent: 'center', marginTop: '16px' }}>
                  Let's Talk ↗
                </Link>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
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

      {/* Skills Section */}
      <section className="skills-section">
        <div className="container">
          <div className="section-label">Skills &amp; Tooling</div>
          <h2 className="display-md" style={{ marginBottom: '8px' }}>
            What I <em>work with</em>
          </h2>
          <p className="body-md" style={{ maxWidth: '600px' }}>
            A disciplined toolkit spanning AI architectures, foundational programming runtimes, backend APIs, and developer tools.
          </p>

          <div className="skills-grid-3">
            {/* Column 1: AI & ML */}
            <div>
              <div className="skill-group-title">AI &amp; Machine Learning</div>
              <ul className="skill-list">
                <li>Artificial Intelligence</li>
                <li>Machine Learning</li>
                <li>Generative AI</li>
                <li>RAG (Retrieval-Augmented Generation)</li>
                <li>AI Agents</li>
                <li>Pandas &amp; NumPy</li>
              </ul>
            </div>

            {/* Column 2: Full-Stack & Systems */}
            <div>
              <div className="skill-group-title">Languages &amp; Backend</div>
              <ul className="skill-list">
                <li>Python</li>
                <li>FastAPI</li>
                <li>MySQL Database</li>
                <li>Java</li>
                <li>C Language</li>
                <li>JavaScript / HTML / CSS</li>
              </ul>
            </div>

            {/* Column 3: Tooling & AI Ecosystem */}
            <div>
              <div className="skill-group-title">Tools &amp; AI Ecosystem</div>
              <ul className="skill-list">
                <li>Git &amp; GitHub</li>
                <li>VS Code</li>
                <li>Google Antigravity</li>
                <li>Gemini &amp; ChatGPT</li>
                <li>Claude &amp; Cursor</li>
                <li>GitHub Copilot</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Education & Recognition Section */}
      <section className="section" style={{ borderTop: '1px solid var(--border)', background: 'var(--bg-alt)' }}>
        <div className="container">
          <div className="section-label">Education &amp; Recognition</div>
          <h2 className="display-md" style={{ marginBottom: '32px' }}>
            Academic &amp; <em>Community Foundations</em>
          </h2>

          <div style={{ maxWidth: '820px' }}>
            {/* Education Card */}
            <div className="edu-card">
              <div>
                <h3 className="edu-name">
                  {personalInfo.college}
                </h3>
                <p className="edu-degree">
                  {personalInfo.degree} · Third-Year Undergraduate
                </p>
                <p className="body-sm" style={{ marginTop: '6px' }}>
                  Specializing in software engineering, algorithmic problem solving, artificial intelligence, and database architectures.
                </p>
              </div>
              <div className="edu-year">
                2024 – 2028 (Expected)
              </div>
            </div>

            {/* SIH Hackathon Card */}
            <div className="edu-card">
              <div>
                <h3 className="edu-name">
                  Smart India Hackathon (SIH) — Team Avinya
                </h3>
                <p className="edu-degree">
                  National Hackathon Participant · Core Developer
                </p>
                <p className="body-sm" style={{ marginTop: '6px' }}>
                  Developed the Jharkhand Crowdsourcing Platform concept for crowdsourcing regional societal problems and connecting citizens with university researchers.
                </p>
              </div>
              <div className="edu-year">
                National Milestone
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

