import React, { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import { Mail, Github, Linkedin, MapPin, Send, CheckCircle2, AlertCircle, Loader2, Server } from 'lucide-react';
import { personalInfo } from '../data/personal';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    honeypot: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [backendOnline, setBackendOnline] = useState<boolean>(false);

  const apiBase = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');
  const hasBackendTarget = import.meta.env.DEV || Boolean(apiBase);

  useEffect(() => {
    if (!hasBackendTarget) return;

    fetch(`${apiBase}/api/health`)
      .then(async (res) => {
        const contentType = res.headers.get('content-type') || '';
        if (!res.ok || !contentType.includes('application/json')) return;
        const data = await res.json();
        if (data?.status === 'ok') {
          setBackendOnline(true);
        }
      })
      .catch(() => setBackendOnline(false));
  }, [apiBase, hasBackendTarget]);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Please provide your name';
    if (!formData.email.trim()) {
      newErrors.email = 'Please provide your email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please provide a valid email address';
    }
    if (!formData.subject.trim()) newErrors.subject = 'Please provide a subject';
    if (!formData.message.trim() || formData.message.trim().length < 5) {
      newErrors.message = 'Please provide a message';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.honeypot) return;
    if (!validate()) return;

    setStatus('loading');
    setErrorMessage('');
    setSuccessMessage('');

    // 1. Try FastAPI backend when running locally or when VITE_API_BASE_URL is configured
    if (hasBackendTarget) {
      try {
        const response = await fetch(`${apiBase}/api/contact`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });

        const contentType = response.headers.get('content-type') || '';
        if (response.ok && contentType.includes('application/json')) {
          const data = await response.json();
          setStatus('success');
          setSuccessMessage(
            data?.message || `Thank you! Your message has been received and saved for ${personalInfo.email}.`
          );
          setFormData({ name: '', email: '', subject: '', message: '', honeypot: '' });
          return;
        }
        if (response.status >= 400 && response.status < 500 && contentType.includes('application/json')) {
          const errData = await response.json().catch(() => ({}));
          setStatus('error');
          setErrorMessage(errData?.detail || 'Please check your input fields and try again.');
          return;
        }
      } catch {
        // Backend unreachable; fall through to EmailJS / mailto
      }
    }

    // 2. Fallback to EmailJS or direct mailto
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (serviceId && templateId && publicKey) {
      try {
        const templateParams = {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
          to_name: 'Vipul Mali',
        };

        await emailjs.send(serviceId, templateId, templateParams, publicKey);
        setStatus('success');
        setSuccessMessage(`Thank you! Your message has been sent to ${personalInfo.email}.`);
        setFormData({ name: '', email: '', subject: '', message: '', honeypot: '' });
        return;
      } catch (err) {
        console.error(err);
      }
    }

    const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(`Hi Vipul,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`)}`;
    window.location.href = mailtoUrl;
    setStatus('success');
    setSuccessMessage(`Thank you! Your message has been prepared for ${personalInfo.email}.`);
    setFormData({ name: '', email: '', subject: '', message: '', honeypot: '' });
  };

  return (
    <>
      {/* Header */}
      <section className="contact-header">
        <div className="container">
          <div className="section-label">Contact</div>
          <h1 className="display-lg">
            Let's build <em>something meaningful</em>
          </h1>
          <p className="body-lg" style={{ maxWidth: '600px', marginTop: '16px' }}>
            Have an idea, opportunity, or project in mind? Reach out and let's explore how we can collaborate.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="section">
        <div className="container">
          <div className="contact-grid">
            {/* Left: Direct Channels */}
            <div>
              <div className="section-label">Direct Channels</div>
              <h2 className="display-md" style={{ marginBottom: '16px' }}>
                Reach me at
              </h2>
              <p className="body-md">
                I am currently open to internship, placement, and collaborative development opportunities in AI and software engineering.
              </p>

              <div className="contact-links">
                <a href={`mailto:${personalInfo.email}`} className="contact-row">
                  <Mail className="w-5 h-5" />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--ink-50)' }}>Email</div>
                    <div style={{ fontWeight: 500, color: 'var(--ink)', overflowWrap: 'anywhere' }}>{personalInfo.email}</div>
                  </div>
                </a>

                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="contact-row">
                  <Github className="w-5 h-5" />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--ink-50)' }}>GitHub</div>
                    <div style={{ fontWeight: 500, color: 'var(--ink)', overflowWrap: 'anywhere' }}>github.com/vipulmali26</div>
                  </div>
                </a>

                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="contact-row">
                  <Linkedin className="w-5 h-5" />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--ink-50)' }}>LinkedIn</div>
                    <div style={{ fontWeight: 500, color: 'var(--ink)', overflowWrap: 'anywhere' }}>linkedin.com/in/vipulmli26</div>
                  </div>
                </a>

                <div className="contact-row">
                  <MapPin className="w-5 h-5" />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--ink-50)' }}>Location</div>
                    <div style={{ fontWeight: 500, color: 'var(--ink)' }}>{personalInfo.location}</div>
                  </div>
                </div>
              </div>

              <div className="card" style={{ padding: '24px', marginTop: '28px' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
                  <div className="status-badge">
                    <span className="status-dot"></span>
                    <span>Availability</span>
                  </div>
                  {backendOnline && (
                    <div className="status-badge">
                      <Server className="w-3 h-3" style={{ color: 'var(--green)' }} />
                      <span>FastAPI Backend Connected</span>
                    </div>
                  )}
                </div>
                <div style={{ fontSize: '13px', color: 'var(--ink-70)', lineHeight: '1.6' }}>
                  Available for technical internships, hackathons, and innovative open-source contributions. Response time: within 24 hours.
                </div>
              </div>
            </div>

            {/* Right: Functional Form */}
            <div>
              <form onSubmit={handleSubmit} className="contact-form" noValidate>
                {/* Honeypot */}
                <div style={{ display: 'none' }} aria-hidden="true">
                  <input
                    type="text"
                    name="honeypot"
                    value={formData.honeypot}
                    onChange={handleChange}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="name">
                    Name <span style={{ color: 'var(--green)' }}>*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    className="form-input"
                    disabled={status === 'loading'}
                  />
                  {errors.name && (
                    <span style={{ fontSize: '12px', color: '#e11d48', marginTop: '4px', display: 'block' }}>
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="email">
                    Email Address <span style={{ color: 'var(--green)' }}>*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="form-input"
                    disabled={status === 'loading'}
                  />
                  {errors.email && (
                    <span style={{ fontSize: '12px', color: '#e11d48', marginTop: '4px', display: 'block' }}>
                      {errors.email}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="subject">
                    Subject <span style={{ color: 'var(--green)' }}>*</span>
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Opportunity / Collaboration / Project"
                    className="form-input"
                    disabled={status === 'loading'}
                  />
                  {errors.subject && (
                    <span style={{ fontSize: '12px', color: '#e11d48', marginTop: '4px', display: 'block' }}>
                      {errors.subject}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="message">
                    Message <span style={{ color: 'var(--green)' }}>*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project, idea, or role..."
                    className="form-textarea"
                    disabled={status === 'loading'}
                  />
                  {errors.message && (
                    <span style={{ fontSize: '12px', color: '#e11d48', marginTop: '4px', display: 'block' }}>
                      {errors.message}
                    </span>
                  )}
                </div>

                {/* Notifications */}
                {status === 'success' && (
                  <div style={{ padding: '14px', borderRadius: 'var(--radius-sm)', background: 'var(--green-bg)', color: 'var(--green)', fontSize: '13px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                    <span>{successMessage || `Thank you! Your message has been sent to ${personalInfo.email}. I will get back to you shortly!`}</span>
                  </div>
                )}

                {status === 'error' && (
                  <div style={{ padding: '14px', borderRadius: 'var(--radius-sm)', background: 'rgba(225, 29, 72, 0.1)', color: '#e11d48', fontSize: '13px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <AlertCircle className="w-4 h-4" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="btn btn-dark"
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message ↗</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

