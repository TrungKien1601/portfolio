import React from 'react';
import { 
  GraduationCap, 
  Award, 
  Server, 
  Database, 
  Layout, 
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
      icon: <Layout size={32} />,
      title: "Fullstack Web Development",
      subtitle: "End-to-End Product Architecture",
      desc: "Architecting responsive, accessible client interfaces with React & TypeScript backed by robust, high-throughput ASP.NET Core and Node.js services.",
      highlight: "React.js & .NET Core"
    },
    {
      icon: <Server size={32} />,
      title: "Scalable Backend & APIs",
      subtitle: "Clean Architecture & Microservices",
      desc: "Building maintainable server architectures adhering to SOLID principles, Dependency Injection, JWT authentication, and structured RESTful contracts.",
      highlight: ".NET 9 & C#"
    },
    {
      icon: <Database size={32} />,
      title: "Database Performance Tuning",
      subtitle: "Execution Plans & Index Optimization",
      desc: "Refactoring relational queries, establishing covering non-clustered indexes in SQL Server, and configuring in-memory cache to reduce fullstack latency.",
      highlight: "SQL Server & PostgreSQL"
    },
    {
      icon: <Sparkles size={32} />,
      title: "AI Integration & IoT Cloud",
      subtitle: "Smart Gemini API & Hardware Streams",
      desc: "Bridging real-time industrial hardware telemetry streams and multimodal generative AI capabilities into modern, interactive web dashboards.",
      highlight: "Cloud, AI & IoT Sync"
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
            <span>Profile & Fullstack Foundation</span>
          </div>
          <h2 className="section-title">
            About Me & <span className="mz-neon-text">Technical Foundation</span>
          </h2>
          <p className="section-subtitle">
            Fullstack Developer dedicated to architecting stable, high-performance, and responsive end-to-end web applications.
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
                  I'm <span className="mz-neon-text">{portfolioData.personal.name}</span>, a Fullstack Developer focused on End-to-End Modern Web Systems.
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
              Fullstack <span className="mz-neon-text">Areas of Expertise</span>
            </h2>
            <p className="section-subtitle">
              Comprehensive client-to-server engineering capabilities applied across modern commercial products.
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
