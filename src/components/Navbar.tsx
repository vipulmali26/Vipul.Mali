import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { personalInfo } from '../data/personal';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container">
          {/* Logo */}
          <Link to="/" className="nav-logo">
            <img
              src="/profile.jpg"
              alt="Vipul Mali"
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                objectFit: 'cover',
                border: '1px solid var(--border-strong)',
              }}
            />
            <span>
              Vipul <em>Mali</em>
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="nav-center">
            <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
              Work
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => (isActive ? 'active' : '')}>
              About
            </NavLink>
            <NavLink to="/projects" className={({ isActive }) => (isActive ? 'active' : '')}>
              Projects
            </NavLink>
            <NavLink to="/resume" className={({ isActive }) => (isActive ? 'active' : '')}>
              Resume
            </NavLink>
            <NavLink to="/contact" className={({ isActive }) => (isActive ? 'active' : '')}>
              Contact
            </NavLink>
          </nav>

          {/* Right Controls */}
          <div className="nav-right">
            <div className="status-badge hidden sm:inline-flex">
              <span className="status-dot"></span>
              <span>Open to Roles</span>
            </div>

            <ThemeToggle />

            <Link to="/contact" className="nav-cta hidden sm:inline-flex">
              <span>Get In Touch</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="nav-mobile-btn md:hidden"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Nav Overlay */}
      <div className={`mobile-nav-overlay ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <NavLink to="/" end onClick={() => setMobileMenuOpen(false)}>
            Work
          </NavLink>
          <NavLink to="/about" onClick={() => setMobileMenuOpen(false)}>
            About
          </NavLink>
          <NavLink to="/projects" onClick={() => setMobileMenuOpen(false)}>
            Projects
          </NavLink>
          <NavLink to="/resume" onClick={() => setMobileMenuOpen(false)}>
            Resume
          </NavLink>
          <NavLink to="/contact" onClick={() => setMobileMenuOpen(false)}>
            Contact
          </NavLink>
          <div style={{ marginTop: '24px', display: 'flex', gap: '12px', alignItems: 'center' }}>
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="btn btn-dark btn-sm"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              Get In Touch ↗
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};
