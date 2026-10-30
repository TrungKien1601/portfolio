import React from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle2, Building2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <Briefcase size={14} />
            <span>Work Experience & Track Record</span>
          </div>
          <h2 className="section-title">
            Enterprise & <span className="mz-neon-text">Industry Experience</span>
          </h2>
          <p className="section-subtitle">
            Hands-on engineering experience developing backend services, optimizing relational databases, and integrating IoT hardware in commercial environments.
          </p>
        </div>

        {/* Timeline */}
        <div className="timeline-container">
          <div className="timeline-line"></div>

          {portfolioData.experiences.map((exp) => (
            <div key={exp.id} className="timeline-item">
              <div className="timeline-dot"></div>

              <div className="glass-card mz-timeline-card">
                {/* Header */}
                <div className="timeline-card-header">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                    <div className="mz-company-icon-box">
                      <Building2 size={22} />
                    </div>
                    <div>
                      <h3 className="timeline-role-title">{exp.role}</h3>
                      <div className="timeline-company">{exp.company}</div>
                    </div>
                  </div>

                  <div className="timeline-period-badge">
                    <Calendar size={13} />
                    <span>{exp.period}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1.2rem', paddingLeft: '3.6rem' }}>
                  <MapPin size={13} />
                  <span>{exp.location} &middot; <strong style={{ color: 'var(--primary)' }}>{exp.type}</strong></span>
                </div>

                {/* Bullet Points */}
                <ul className="timeline-highlights">
                  {exp.highlights.map((h, hIdx) => (
                    <li key={hIdx} className="timeline-highlight-item">
                      <CheckCircle2 size={16} className="timeline-highlight-bullet" />
                      <div>
                        <strong style={{ color: 'var(--text-primary)' }}>{h.title}: </strong>
                        <span>{h.desc}</span>
                      </div>
                    </li>
                  ))}
                </ul>

                {/* Skills used */}
                <div className="timeline-skills-row">
                  {exp.skills.map((skill, sIdx) => (
                    <span key={sIdx} className="mz-tech-tag">
                      #{skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
