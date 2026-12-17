import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Download, ExternalLink, FileText, GraduationCap, Trophy, Code2, Briefcase } from 'lucide-react';
import { personalInfo } from '../data/personal';
import { projects } from '../data/projects';

export const ResumePage: React.FC = () => {
  const [pdfAvailable, setPdfAvailable] = useState<boolean>(false);
  const [checkingPdf, setCheckingPdf] = useState<boolean>(true);

  useEffect(() => {
    let active = true;
    fetch('/resume.pdf', { method: 'HEAD' })
      .then((res) => {
        const contentType = res.headers.get('content-type') || '';
        if (active && res.ok && contentType.toLowerCase().includes('pdf')) {
          setPdfAvailable(true);
        }
      })
      .catch(() => {
        if (active) setPdfAvailable(false);
      })
      .finally(() => {
        if (active) setCheckingPdf(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      {/* Header */}
      <section className="about-header">
        <div className="container">
          <div className="section-label">Curriculum Vitae</div>
          <h1 className="display-lg">
            Resume &amp; <em>Credentials</em>
          </h1>
          <p className="body-lg" style={{ maxWidth: '640px', marginTop: '16px' }}>
            {personalInfo.title} · {personalInfo.degree} at {personalInfo.college} (Expected {personalInfo.expectedGraduation}).
          </p>

          <div className="resume-header-actions">
            {pdfAvailable ? (
              <>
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
              </>
            ) : (
              <Link to="/contact" className="btn btn-dark btn-sm">
                <span>Request Resume via Contact ↗</span>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* PDF Document Viewer Section */}
      <section className="section-sm" style={{ borderBottom: '1px solid var(--border)', background: 'var(--bg-alt)' }}>
        <div className="container">
          <div className="section-label">Document Preview</div>

          {checkingPdf ? (
            <div className="card" style={{ padding: '32px', textAlign: 'center' }}>
              <p className="body-sm">Checking resume document...</p>
            </div>
          ) : pdfAvailable ? (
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

              {/* Mobile-friendly fallback note */}
              <div className="resume-mobile-note">
                <p className="body-sm" style={{ marginBottom: '12px' }}>
                  For the best reading experience on mobile screens, open or download the PDF directly:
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
          ) : (
            <div className="card" style={{ padding: '32px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
                <FileText className="w-5 h-5 flex-shrink-0 mt-1" style={{ color: 'var(--ink-50)' }} />
                <div>
                  <h3 className="serif" style={{ fontSize: '20px', color: 'var(--ink)', marginBottom: '6px' }}>
                    Resume PDF Ready to Attach
                  </h3>
                  <p className="body-sm" style={{ maxWidth: '580px' }}>
                    The interactive PDF viewer and direct download button will activate automatically once <code style={{ fontFamily: 'monospace' }}>resume.pdf</code> is added. In the meantime, a complete verified summary is available below.
                  </p>
                </div>
              </div>
            </div>
          )}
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
                {personalInfo.degree}
              </h3>
              <p className="body-sm" style={{ color: 'var(--ink-70)', marginBottom: '6px' }}>
                {personalInfo.college}
              </p>
              <p className="body-sm">
                {personalInfo.location} · Expected Graduation: {personalInfo.expectedGraduation}
              </p>
            </div>

            {/* Achievements & Status */}
            <div className="card" style={{ padding: '28px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
                <Trophy className="w-5 h-5" style={{ color: 'var(--ink-70)' }} />
                <h2 className="serif" style={{ fontSize: '20px', color: 'var(--ink)' }}>
                  Highlights &amp; Status
                </h2>
              </div>
              <h3 style={{ fontSize: '15px', fontWeight: 600, color: 'var(--ink)', marginBottom: '4px' }}>
                Smart India Hackathon — Team Avinya
              </h3>
              <p className="body-sm" style={{ marginBottom: '10px' }}>
                Participated with Team Avinya designing the Jharkhand Crowdsourcing Platform concept for collaborative societal problem-solving.
              </p>
              <div className="status-badge">
                <span className="status-dot"></span>
                <span>Open to Internships &amp; Placements</span>
              </div>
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
                  'Python',
                  'Java',
                  'C',
                  'JavaScript',
                  'HTML / CSS',
                  'FastAPI',
                  'MySQL',
                  'Generative AI',
                  'RAG',
                  'AI Agents',
                  'Machine Learning',
                  'Pandas',
                  'NumPy',
                  'Git & GitHub',
                ].map((skill) => (
                  <span key={skill} className="chip">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Key Projects */}
            <div className="card" style={{ padding: '28px' }}>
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
              <div style={{ marginTop: '16px' }}>
                <Link to="/projects" className="btn btn-outline btn-sm">
                  View Full Case Studies →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
