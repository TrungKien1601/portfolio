import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  Mail, 
  Phone,
  Sparkles, 
  Code2, 
  Database, 
  Layout, 
  Server, 
  User, 
  Terminal as TerminalIcon, 
  Zap,
  Briefcase,
  Award
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { portfolioData } from '../data/portfolioData';
import TerminalMockup from './TerminalMockup';

export default function Hero() {
  const roles = portfolioData.personal.secondaryRoles;

  // True Typewriter Effect (MZCode01 Signature)
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [heroView, setHeroView] = useState('avatar'); // 'avatar' or 'terminal'

  useEffect(() => {
    const fullText = roles[currentRoleIndex];
    let speed = isDeleting ? 45 : 95;

    if (!isDeleting && currentText === fullText) {
      speed = 2200; // Pause when word is complete
      const timer = setTimeout(() => setIsDeleting(true), speed);
      return () => clearTimeout(timer);
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
      speed = 350;
    }

    const timer = setTimeout(() => {
      setCurrentText((prev) =>
        isDeleting ? fullText.substring(0, prev.length - 1) : fullText.substring(0, prev.length + 1)
      );
    }, speed);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentRoleIndex, roles]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="section hero-section">
      <div className="container">
        <div className="hero-grid">
          
          {/* ================= LEFT COLUMN: Text & CTAs ================= */}
          <div className="hero-content">
            {/* Top Status Pill */}
            <div className="mz-greeting-badge">
              <span className="mz-pulse-dot"></span>
              <span>{portfolioData.personal.status}</span>
            </div>

            {/* Main Headline */}
            <div className="hero-headings">
              <h3 className="mz-hero-subgreeting">Hello, It's Me</h3>
              <h1 className="mz-hero-name">
                {portfolioData.personal.name}
              </h1>

              {/* Typewriter Line */}
              <div className="mz-typewriter-container">
                <span className="mz-typewriter-prefix">And I'm a </span>
                <span className="mz-typewriter-text">{currentText}</span>
                <span className="mz-typewriter-cursor">|</span>
              </div>
            </div>

            {/* CV-Aligned Bio Paragraph */}
            <p className="hero-description">
              Junior Software Engineer with <strong>7 months</strong> of hands-on experience developing and optimizing web applications, RESTful APIs, and database-driven features using <strong>Node.js, TypeScript, and ReactJS</strong>. Solid foundation in relational/NoSQL data modeling, SQL query optimization, and integrating Generative AI APIs.
            </p>

            {/* Circular Social Media Icons */}
            <div className="mz-social-bar">
              <a 
                href={portfolioData.personal.github} 
                target="_blank" 
                rel="noopener noreferrer"
                className="mz-social-btn"
                aria-label="GitHub Profile"
                title="View GitHub Profile"
              >
                <GithubIcon size={19} />
              </a>

              <a 
                href={portfolioData.personal.linkedin} 
                target="_blank" 
                rel="noopener noreferrer"
                className="mz-social-btn"
                aria-label="LinkedIn Profile"
                title="View LinkedIn Profile"
              >
                <LinkedinIcon size={19} />
              </a>

              <a 
                href={`mailto:${portfolioData.personal.email}`}
                className="mz-social-btn"
                aria-label="Send Email"
                title={`Send Email to ${portfolioData.personal.email}`}
              >
                <Mail size={19} />
              </a>

              <a 
                href={`tel:${portfolioData.personal.phone.replace(/[^+\d]/g, '')}`}
                className="mz-social-btn"
                aria-label="Call Phone"
                title={`Call / Phone: ${portfolioData.personal.phone}`}
              >
                <Phone size={19} />
              </a>
            </div>

            {/* Pill Shaped CTA Buttons */}
            <div className="mz-cta-group">
              <button
                className="btn btn-pill btn-neon-primary"
                onClick={() => scrollToSection('contact')}
              >
                <Mail size={18} />
                <span>Hire Me & Contact</span>
              </button>

              <button
                className="btn btn-pill btn-neon-outline"
                onClick={() => scrollToSection('projects')}
              >
                <span>View Projects</span>
                <ArrowRight size={18} />
              </button>
            </div>

            {/* Tech Badges Footer */}
            <div className="hero-tech-pills">
              <span className="tech-pill">
                <Server size={14} color="#00eeff" />
                <span>Node.js & Express.js</span>
              </span>
              <span className="tech-pill">
                <Code2 size={14} color="#00eeff" />
                <span>TypeScript</span>
              </span>
              <span className="tech-pill">
                <Layout size={14} color="#00eeff" />
                <span>ReactJS & Tailwind</span>
              </span>
              <span className="tech-pill">
                <Database size={14} color="#10b981" />
                <span>PostgreSQL & SQL Server</span>
              </span>
              <span className="tech-pill">
                <Sparkles size={14} color="#f59e0b" />
                <span>MongoDB & Redis</span>
              </span>
            </div>
          </div>

          {/* ================= RIGHT COLUMN: Glowing Avatar & Badges ================= */}
          <div className="hero-visual-col">
            
            {/* View Mode Switcher */}
            <div className="mz-view-switcher">
              <button 
                className={`mz-switch-btn ${heroView === 'avatar' ? 'active' : ''}`}
                onClick={() => setHeroView('avatar')}
              >
                <User size={14} />
                <span>Profile Avatar</span>
              </button>
              <button 
                className={`mz-switch-btn ${heroView === 'terminal' ? 'active' : ''}`}
                onClick={() => setHeroView('terminal')}
              >
                <TerminalIcon size={14} />
                <span>Live Terminal</span>
              </button>
            </div>

            {heroView === 'avatar' ? (
              <div className="mz-avatar-container">
                {/* Outer Orbit Ring */}
                <div className="mz-avatar-orbit"></div>

                {/* Concentric Glowing Neon Rings */}
                <div className="mz-avatar-glow-ring">
                  <img
                    src="/avatar.png"
                    alt={portfolioData.personal.name}
                    className="mz-avatar-img"
                    onError={(e) => { e.currentTarget.src = "/avatar.jpg"; }}
                  />
                </div>

                {/* Floating Badge 1: Top Right */}
                <div className="mz-floating-badge badge-top-right">
                  <div className="badge-icon-box cyan-glow">
                    <Zap size={18} color="#00eeff" />
                  </div>
                  <div>
                    <div className="badge-title">Node.js / Full-Stack</div>
                    <div className="badge-sub">TypeScript, Express & ReactJS</div>
                  </div>
                </div>

                {/* Floating Badge 2: Bottom Left */}
                <div className="mz-floating-badge badge-bottom-left">
                  <div className="badge-icon-box emerald-glow">
                    <Briefcase size={18} color="#10b981" />
                  </div>
                  <div>
                    <div className="badge-title">7 Months Experience</div>
                    <div className="badge-sub">Golden Lotus & Valley Campus</div>
                  </div>
                </div>

                {/* Floating Badge 3: Bottom Right */}
                <div className="mz-floating-badge badge-bottom-right">
                  <div className="badge-icon-box amber-glow">
                    <Award size={18} color="#f59e0b" />
                  </div>
                  <div>
                    <div className="badge-title">Van Lang University</div>
                    <div className="badge-sub">B.Eng. Software Engineering</div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="hero-terminal-wrapper">
                <TerminalMockup />
              </div>
            )}

          </div>
        </div>
      </div>
    </section>
  );
}
