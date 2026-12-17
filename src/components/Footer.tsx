import React from 'react';
import { Link } from 'react-router-dom';
import { personalInfo } from '../data/personal';

export const Footer: React.FC = () => {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-inner">
          <Link to="/" className="footer-logo">
            Vipul <em>Mali</em>
          </Link>

          <p className="footer-copy">
            © {new Date().getFullYear()} Vipul Mali · Built with curiosity, craft &amp; code.
          </p>

          <div className="footer-links">
            <Link to="/about" className="footer-copy">
              About
            </Link>
            <Link to="/projects" className="footer-copy">
              Projects
            </Link>
            <Link to="/resume" className="footer-copy">
              Resume
            </Link>
            <Link to="/contact" className="footer-copy">
              Contact
            </Link>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-copy"
            >
              GitHub ↗
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-copy"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
