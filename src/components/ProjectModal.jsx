import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, CheckCircle2, AlertCircle, Lightbulb } from 'lucide-react';
import { GithubIcon } from './SocialIcons';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  return createPortal(
    <div
      className="modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        {/* Modal Header */}
        <div style={{ paddingRight: '2.75rem' }}>
          <span className="mz-card-badge">{project.categoryLabel}</span>
          <h2 id="project-modal-title" style={{ fontSize: '1.75rem', marginTop: '0.45rem', marginBottom: '0.35rem' }}>
            {project.title}
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
            Timeline: {project.period}
          </p>
        </div>

        {/* Key Metrics Grid */}
        <div className="modal-metrics-grid">
          {project.metrics.map((m, idx) => (
            <div key={idx} className="modal-metric-card">
              <div className="modal-metric-val">{m.value}</div>
              <div className="modal-metric-lbl">{m.label}</div>
            </div>
          ))}
        </div>

        {/* Problem Statement */}
        <div style={{ marginBottom: '1.4rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#f87171', fontWeight: 600, marginBottom: '0.4rem', fontSize: '0.95rem' }}>
            <AlertCircle size={18} />
            <span>The Engineering Problem</span>
          </div>
          <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
            {project.problem}
          </p>
        </div>

        {/* Solution Implemented */}
        <div style={{ marginBottom: '1.6rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#10b981', fontWeight: 600, marginBottom: '0.4rem', fontSize: '0.95rem' }}>
            <Lightbulb size={18} />
            <span>The Implemented Solution</span>
          </div>
          <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
            {project.solution}
          </p>
        </div>

        {/* Technical Highlights */}
        <div style={{ marginBottom: '1.6rem' }}>
          <h4 style={{ fontSize: '1rem', marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
            Key Technical Implementations &amp; Results:
          </h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            {project.highlights.map((h, idx) => (
              <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                <CheckCircle2 size={16} color="#10b981" style={{ flexShrink: 0, marginTop: '3px' }} />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech Badges */}
        <div style={{ marginBottom: '1.8rem' }}>
          <h4 style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
            Technologies &amp; Frameworks:
          </h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
            {project.technologies.map((t, idx) => (
              <span key={idx} className="mz-tech-tag">
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="modal-actions-row">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-pill btn-neon-outline"
            style={{ flex: 1 }}
          >
            <GithubIcon size={17} />
            <span>View Source on GitHub</span>
          </a>
          <button className="btn btn-pill btn-neon-primary" onClick={onClose} style={{ flex: 1 }}>
            <span>Close Window</span>
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
