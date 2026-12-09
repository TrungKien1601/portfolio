import React from 'react';
import { ArrowUp, Mail, Phone, Heart } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          {/* Brand & Tagline */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.4rem' }}>
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.35rem', fontWeight: 800 }}>
                {portfolioData.personal.name}
              </span>
              <span className="mz-neon-dot" style={{ fontSize: '1.35rem', fontWeight: 800 }}>.dev</span>
            </div>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              Junior Software Engineer (Node.js / Full-Stack) &middot; TypeScript, Express.js, ReactJS, SQL Server &amp; PostgreSQL.
            </p>
          </div>

          {/* Social Links & Back to top button */}
          <div className="footer-social-links">
            <a
              href={portfolioData.personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mz-footer-circle-btn"
              aria-label="GitHub Profile"
              title="GitHub"
            >
              <GithubIcon size={18} />
            </a>

            <a
              href={portfolioData.personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mz-footer-circle-btn"
              aria-label="LinkedIn Profile"
              title="LinkedIn"
            >
              <LinkedinIcon size={18} />
            </a>

            <a
              href={`mailto:${portfolioData.personal.email}`}
              className="mz-footer-circle-btn"
              aria-label="Send Email"
              title="Send Email"
            >
              <Mail size={18} />
            </a>

            <a
              href={`tel:${portfolioData.personal.phone.replace(/[^+\d]/g, '')}`}
              className="mz-footer-circle-btn"
              aria-label="Call Phone"
              title="Call Phone"
            >
              <Phone size={18} />
            </a>

            {/* Back to top button */}
            <button
              onClick={scrollToTop}
              className="mz-footer-circle-btn mz-back-to-top"
              aria-label="Back to top"
              title="Back to top"
            >
              <ArrowUp size={18} />
            </button>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div
          style={{
            borderTop: '1px solid var(--border-subtle)',
            marginTop: '2rem',
            paddingTop: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.8rem',
            fontSize: '0.85rem',
            color: 'var(--text-muted)'
          }}
        >
          <div>
            &copy; {new Date().getFullYear()} {portfolioData.personal.name}. All rights reserved.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            Built with React & Vite &middot; Designed with <Heart size={14} color="var(--primary)" fill="var(--primary)" /> & Neon Cyber Aesthetic
          </div>
        </div>
      </div>
    </footer>
  );
}
