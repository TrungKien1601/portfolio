import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  Download, 
  Mail, 
  Sparkles, 
  Code2, 
  Database, 
  Smartphone, 
  Cpu, 
  User, 
  Terminal as TerminalIcon, 
  Zap,
  Flame,
  Award
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { portfolioData } from '../data/portfolioData';
import TerminalMockup from './TerminalMockup';

export default function Hero() {
  const roles = [
    "Software Engineer",
    ".NET / C# Backend Developer",
    "Database Query Optimizer",
    "Fullstack & AI Explorer",
    "Hardware IoT Integrator"
  ];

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
  }, [currentText, isDeleting, currentRoleIndex]);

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
              <span>Available for Software Engineering Roles</span>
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

            {/* English Bio Paragraph */}
            <p className="hero-description">
              Software Engineer graduated from <strong>Van Lang University</strong> with a solid foundation in Object-Oriented Programming (OOP) and high-performance backend systems. 
              Specializing in <strong>.NET / C#</strong> architecture, <strong>SQL Server</strong> database query optimization, real-time IoT hardware synchronization, and intelligent AI integration.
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
                href={`tel:${portfolioData.personal.phone}`}
                className="mz-social-btn"
                aria-label="Call Phone"
                title={`Call / Phone: ${portfolioData.personal.phone}`}
              >
                <Smartphone size={19} />
              </a>
            </div>

            {/* Pill Shaped CTA Buttons */}
            <div className="mz-cta-group">
              <button
                className="btn btn-pill btn-neon-primary"
                onClick={() => scrollToSection('contact')}
              >
                <Download size={18} />
                <span>Download CV & Contact</span>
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
                <Code2 size={14} color="#00eeff" />
                <span>.NET 9 / C#</span>
              </span>
              <span className="tech-pill">
                <Database size={14} color="#00eeff" />
                <span>SQL Server & Indexing</span>
              </span>
              <span className="tech-pill">
                <Smartphone size={14} color="#00eeff" />
                <span>Flutter (Mobile)</span>
              </span>
              <span className="tech-pill">
                <Sparkles size={14} color="#f59e0b" />
                <span>Google Gemini AI</span>
              </span>
              <span className="tech-pill">
                <Cpu size={14} color="#10b981" />
                <span>Hardware IoT Sync</span>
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
                    <div className="badge-title">.NET / C# Specialist</div>
                    <div className="badge-sub">High Performance Backend</div>
                  </div>
                </div>

                {/* Floating Badge 2: Bottom Left */}
                <div className="mz-floating-badge badge-bottom-left">
                  <div className="badge-icon-box emerald-glow">
                    <Flame size={18} color="#10b981" />
                  </div>
                  <div>
                    <div className="badge-title">~45% Query Latency</div>
                    <div className="badge-sub">SQL Server Index Tuning</div>
                  </div>
                </div>

                {/* Floating Badge 3: Bottom Right */}
                <div className="mz-floating-badge badge-bottom-right">
                  <div className="badge-icon-box amber-glow">
                    <Award size={18} color="#f59e0b" />
                  </div>
                  <div>
                    <div className="badge-title">Van Lang University</div>
                    <div className="badge-sub">B.S. Software Engineering</div>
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
