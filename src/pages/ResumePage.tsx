import React from 'react';
import { Link } from 'react-router-dom';
import {
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  Trophy,
  Code2,
  Briefcase,
  Award,
  Users,
} from 'lucide-react';
import { personalInfo } from '../data/personal';
import { projects } from '../data/projects';

export const ResumePage: React.FC = () => {
  return (
    <>
      {/* Header */}
      <section className="about-header">
        <div className="container">
          <div className="section-label">Curriculum Vitae</div>
          <h1 className="display-lg">
            Resume &amp; <em>Credentials</em>
          </h1>
          <p className="body-lg" style={{ maxWidth: '680px', marginTop: '16px' }}>
            Third-year B.Tech IT student (graduating {personalInfo.expectedGraduation}) with strong fundamentals in Data Structures &amp; Algorithms, Object-Oriented Design, Java, and AI systems. GDG Technical Lead seeking a Software Development Engineer internship.
          </p>

          <div className="resume-header-actions">
            <a
              href="/resume.pdf"
              download="Vipul_Mali_Resume.pdf"
              className="btn btn-dark btn-sm"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume (PDF)</span>
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline btn-sm"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Open PDF in New Tab</span>
            </a>
          </div>
        </div>
      </section>

      {/* PDF Document Viewer Section */}
      <section className="section-sm" style={{ borderBottom: '1px solid var(--border)', background: 'var(--bg-alt)' }}>
        <div className="container">
          <div className="section-label">Document Preview</div>

          <div className="resume-viewer-card card">
            <div className="resume-viewer-bar">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <FileText className="w-4 h-4" style={{ color: 'var(--ink-70)' }} />
                <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--ink)' }}>
                  Vipul_Mali_Resume.pdf
                </span>
              </div>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-sm"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>View Full Screen</span>
                </a>
                <a
                  href="/resume.pdf"
                  download="Vipul_Mali_Resume.pdf"
                  className="btn btn-dark btn-sm"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </a>
              </div>
            </div>

            {/* Desktop / Tablet inline PDF Viewer */}
            <div className="resume-iframe-wrap">
              <iframe
                src="/resume.pdf#view=FitH"
                title="Vipul Mali Resume PDF"
                className="resume-iframe"
              />
            </div>

            {/* Mobile-friendly PDF actions */}
            <div className="resume-mobile-note">
              <p className="body-sm" style={{ marginBottom: '12px' }}>
                Tap below to view or download the full Resume PDF on your device:
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-sm"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Open PDF</span>
                </a>
                <a
                  href="/resume.pdf"
                  download="Vipul_Mali_Resume.pdf"
                  className="btn btn-dark btn-sm"
                >
                  <Download className="w-4 h-4" />
                  <span>Download PDF</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Structured Resume Summary */}
      <section className="section">
        <div className="container">
          <div className="resume-summary-grid">
            {/* Education */}
            <div className="card" style={{ padding: '28px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
                <GraduationCap className="w-5 h-5" style={{ color: 'var(--ink-70)' }} />
                <h2 className="serif" style={{ fontSize: '20px', color: 'var(--ink)' }}>
                  Education
                </h2>
              </div>
              <h3 style={{ fontSize: '15px', fontWeight: 600, color: 'var(--ink)', marginBottom: '4px' }}>
                B.Tech in Information Technology
              </h3>
              <p className="body-sm" style={{ color: 'var(--ink-70)', marginBottom: '4px' }}>
                SVKM&apos;s Institute of Technology, Dhule (DBATU)
              </p>
              <p className="body-sm" style={{ marginBottom: '10px' }}>
                2024 – 2028 · CGPA: 6.92 / 10
              </p>
              <p className="body-sm" style={{ marginBottom: '10px' }}>
                <strong style={{ color: 'var(--ink)' }}>Coursework:</strong> Data Structures &amp; Algorithms, OOP, Operating Systems, DBMS, Computer Networks, Software Engineering
              </p>
              <p className="body-sm">
                <strong style={{ color: 'var(--ink)' }}>HSC &amp; SSC:</strong> 12th: 65.00% · 10th: 83.50%
              </p>
            </div>

            {/* Leadership & Achievements */}
            <div className="card" style={{ padding: '28px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
                <Users className="w-5 h-5" style={{ color: 'var(--ink-70)' }} />
                <h2 className="serif" style={{ fontSize: '20px', color: 'var(--ink)' }}>
                  Leadership &amp; Achievements
                </h2>
              </div>
              <h3 style={{ fontSize: '15px', fontWeight: 600, color: 'var(--ink)', marginBottom: '4px' }}>
                Technical Lead — GDG on Campus
              </h3>
              <p className="body-sm" style={{ color: 'var(--ink-70)', marginBottom: '10px' }}>
                Google Developer Group (GDG) on Campus, SVKM&apos;s Institute of Technology
              </p>
              <ul className="skill-list" style={{ marginBottom: '14px' }}>
                <li>Lead technical sessions and hands-on workshops for fellow students</li>
                <li>Science Day Participation — Academic &amp; Technical Showcase</li>
                <li>Smart India Hackathon Participation — Team Avinya</li>
              </ul>
              <div className="status-badge">
                <span className="status-dot"></span>
                <span>Seeking SDE Internship</span>
              </div>
            </div>

            {/* Certifications */}
            <div className="card" style={{ padding: '28px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
                <Award className="w-5 h-5" style={{ color: 'var(--ink-70)' }} />
                <h2 className="serif" style={{ fontSize: '20px', color: 'var(--ink)' }}>
                  Certifications
                </h2>
              </div>
              <ul className="skill-list">
                <li>
                  <strong style={{ color: 'var(--ink)' }}>Digital Skills: Artificial Intelligence</strong> — Accenture
                </li>
                <li>
                  <strong style={{ color: 'var(--ink)' }}>Artificial Intelligence Certification</strong> — Coursera
                </li>
              </ul>
            </div>

            {/* Core Technical Skills */}
            <div className="card" style={{ padding: '28px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
                <Code2 className="w-5 h-5" style={{ color: 'var(--ink-70)' }} />
                <h2 className="serif" style={{ fontSize: '20px', color: 'var(--ink)' }}>
                  Technical Skills
                </h2>
              </div>
              <div className="chips-row">
                {[
                  'Java',
                  'Python',
                  'SQL',
                  'HTML / CSS',
                  'Data Structures & Algorithms',
                  'Object-Oriented Design',
                  'Operating Systems',
                  'DBMS',
                  'Computer Networks',
                  'Complexity Analysis',
                  'Git & GitHub',
                  'Agile / SDLC',
                  'Software Engineering',
                  'NumPy',
                  'Pandas',
                  'Matplotlib',
                  'Seaborn',
                ].map((skill) => (
                  <span key={skill} className="chip">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Key Projects */}
            <div className="card" style={{ padding: '28px', gridColumn: '1 / -1' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
                <Briefcase className="w-5 h-5" style={{ color: 'var(--ink-70)' }} />
                <h2 className="serif" style={{ fontSize: '20px', color: 'var(--ink)' }}>
                  Key Projects
                </h2>
              </div>
              <ul className="skill-list">
                {projects.map((p) => (
                  <li key={p.id}>
                    <strong style={{ color: 'var(--ink)' }}>{p.title}:</strong> {p.subtitle}
                  </li>
                ))}
              </ul>
              <div style={{ marginTop: '16px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <Link to="/projects" className="btn btn-outline btn-sm">
                  View Full Case Studies →
                </Link>
                <Link to="/contact" className="btn btn-dark btn-sm">
                  Get In Touch ↗
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
