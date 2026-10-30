import React from 'react';
import { 
  GraduationCap, 
  Award, 
  Server, 
  Database, 
  Cpu, 
  Sparkles, 
  MapPin, 
  Calendar,
  ArrowRight,
  Code2,
  Zap
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function About() {
  const services = [
    {
      icon: <Server size={32} />,
      title: "Backend & .NET Architecture",
      subtitle: "Clean Architecture & Scalable APIs",
      desc: "Building modular backend services using ASP.NET Core with strict OOP/SOLID compliance, Dependency Injection, and layered enterprise design.",
      highlight: "ASP.NET Core 9 & C#"
    },
    {
      icon: <Database size={32} />,
      title: "SQL Performance Tuning",
      subtitle: "Execution Plans & Index Optimization",
      desc: "Analyzing SQL Server execution plans, designing non-clustered covering indexes, and restructuring queries to cut execution time by ~45%.",
      highlight: "SQL Server & PostgreSQL"
    },
    {
      icon: <Cpu size={32} />,
      title: "IoT & Real-time Sync",
      subtitle: "Hardware Socket Integration",
      desc: "Engineering real-time socket and serial pipelines connecting physical industrial scale devices to backend database servers with <150ms latency.",
      highlight: "Python, Serial & Sockets"
    },
    {
      icon: <Sparkles size={32} />,
      title: "AI Integration & Mobile",
      subtitle: "Smart Gemini API & Caching",
      desc: "Integrating Google Gemini Multimodal APIs into Flutter apps with in-memory caching policies to optimize token usage and achieve sub-1.2s response times.",
      highlight: "Flutter & Gemini API"
    }
  ];

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="about" className="section">
      <div className="container">
        
        {/* ================= SECTION 1: ABOUT ME ================= */}
        <div className="section-header">
          <div className="section-badge">
            <GraduationCap size={14} />
            <span>Profile & Engineering Foundation</span>
          </div>
          <h2 className="section-title">
            About Me & <span className="mz-neon-text">Technical Foundation</span>
          </h2>
          <p className="section-subtitle">
            Software Engineer dedicated to architecting stable, high-performance, and secure enterprise solutions.
          </p>
        </div>

        <div className="about-main-container">
          {/* Bio Glass Card */}
          <div className="glass-card mz-about-card">
            <div className="about-bio-layout">
              {/* Mini Avatar Glow */}
              <div className="about-avatar-wrapper">
                <img
                  src="/avatar.png"
                  alt={portfolioData.personal.name}
                  className="about-avatar-photo"
                  onError={(e) => { e.currentTarget.src = "/avatar.jpg"; }}
                />
              </div>

              {/* Bio Details */}
              <div className="about-bio-text">
                <h3 className="about-bio-title">
                  I'm <span className="mz-neon-text">{portfolioData.personal.name}</span>, a Software Engineer focused on Backend Systems.
                </h3>
                <p className="about-bio-desc">
                  {portfolioData.personal.bioEn}
                </p>
                <div className="about-meta-chips">
                  <span className="about-chip">
                    <MapPin size={14} color="var(--primary)" />
                    <span>{portfolioData.personal.location}</span>
                  </span>
                  <span className="about-chip">
                    <GraduationCap size={14} color="var(--primary)" />
                    <span>Van Lang University (2022 – 2026)</span>
                  </span>
                  <span className="about-chip">
                    <Zap size={14} color="#f59e0b" />
                    <span>IELTS 5.5 (Technical English)</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================= SECTION 2: MY SERVICES (MZCode01 SIGNATURE) ================= */}
        <div style={{ marginTop: '5.5rem' }}>
          <div className="section-header">
            <div className="section-badge">
              <Code2 size={14} />
              <span>Core Specializations</span>
            </div>
            <h2 className="section-title">
              Areas of <span className="mz-neon-text">Core Expertise</span>
            </h2>
            <p className="section-subtitle">
              Key engineering capabilities and production methodologies applied directly across enterprise systems.
            </p>
          </div>

          <div className="mz-services-grid">
            {services.map((svc, idx) => (
              <div key={idx} className="glass-card mz-service-card">
                <div className="mz-service-icon-box">
                  {svc.icon}
                </div>
                <div className="mz-service-tag">{svc.highlight}</div>
                <h3 className="mz-service-title">{svc.title}</h3>
                <h4 className="mz-service-subtitle">{svc.subtitle}</h4>
                <p className="mz-service-desc">{svc.desc}</p>
                <button 
                  className="mz-service-cta-btn"
                  onClick={() => scrollToSection('projects')}
                >
                  <span>Explore Case Studies</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* ================= SECTION 3: EDUCATION & CERTIFICATION ================= */}
        <div style={{ marginTop: '5rem' }}>
          <div className="edu-cert-dual-grid">
            {/* Education Card */}
            {portfolioData.education.map((edu, idx) => (
              <div key={idx} className="glass-card mz-edu-card">
                <div className="mz-edu-header">
                  <div className="mz-edu-icon-circle">
                    <GraduationCap size={22} />
                  </div>
                  <div>
                    <span className="mz-card-badge">Formal Education</span>
                    <h3 className="mz-edu-title">{edu.degree}</h3>
                    <div className="mz-edu-school">{edu.institution}</div>
                  </div>
                </div>

                <div className="mz-edu-meta">
                  <span><Calendar size={13} /> {edu.period}</span>
                  <span>&middot;</span>
                  <span><MapPin size={13} /> {edu.location}</span>
                </div>

                <div className="mz-coursework-title">Featured Core Coursework:</div>
                <div className="course-tags">
                  {edu.coursework.map((c, cIdx) => (
                    <span key={cIdx} className="course-tag">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            ))}

            {/* Certification Card */}
            {portfolioData.certifications.map((cert, idx) => (
              <div key={idx} className="glass-card mz-edu-card">
                <div className="mz-edu-header">
                  <div className="mz-edu-icon-circle emerald-circle">
                    <Award size={22} />
                  </div>
                  <div>
                    <span className="mz-card-badge emerald-badge">Professional Certification</span>
                    <h3 className="mz-edu-title">{cert.name}</h3>
                    <div className="mz-edu-school" style={{ color: '#10b981' }}>Issued by: {cert.issuer}</div>
                  </div>
                </div>

                <div className="mz-edu-meta">
                  <span><Calendar size={13} /> {cert.date}</span>
                  <span>&middot;</span>
                  <span style={{ color: '#10b981', fontWeight: 600 }}>{cert.badge}</span>
                </div>

                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '1rem', lineHeight: 1.6 }}>
                  Verified completion of intensive coursework covering software engineering methodologies, Agile team workflows, and robust architecture design on Coursera.
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
