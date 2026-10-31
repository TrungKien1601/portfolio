import React, { useState } from 'react';
import { 
  FolderGit2, 
  Sparkles, 
  Server, 
  Cpu, 
  ArrowUpRight
} from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { portfolioData } from '../data/portfolioData';
import ProjectModal from './ProjectModal';
import SqlBenchmarkSimulator from './SqlBenchmarkSimulator';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const filterOptions = [
    { id: 'all', label: 'All Fullstack Projects' },
    { id: 'dotnet', label: 'Fullstack .NET & React' },
    { id: 'mobile-ai', label: 'Fullstack Mobile & AI' },
    { id: 'iot-systems', label: 'Fullstack IoT & Systems' }
  ];

  const filteredProjects = activeFilter === 'all'
    ? portfolioData.projects
    : portfolioData.projects.filter((p) => p.category === activeFilter);

  const getProjectIcon = (category) => {
    switch (category) {
      case 'mobile-ai':
        return <Sparkles size={28} color="#f59e0b" />;
      case 'dotnet':
        return <Server size={28} color="var(--primary)" />;
      case 'iot-systems':
        return <Cpu size={28} color="#10b981" />;
      default:
        return <FolderGit2 size={28} color="var(--primary)" />;
    }
  };

  return (
    <section id="projects" className="section mz-section-darker">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <FolderGit2 size={14} />
            <span>Case Studies & Systems</span>
          </div>
          <h2 className="section-title">
            Featured Fullstack & <span className="mz-neon-text">Case Studies</span>
          </h2>
          <p className="section-subtitle">
            Production-grade fullstack software solutions demonstrating modern client interfaces, scalable server APIs, and database performance tuning.
          </p>
        </div>

        {/* Featured Interactive Benchmark Lab */}
        <div style={{ marginBottom: '3rem' }}>
          <SqlBenchmarkSimulator />
        </div>

        {/* Filter Bar */}
        <div className="projects-filter-bar">
          {filterOptions.map((f) => (
            <button
              key={f.id}
              className={`filter-btn ${activeFilter === f.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(f.id)}
            >
              <span>{f.label}</span>
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="mz-projects-grid">
          {filteredProjects.map((project) => (
            <div key={project.id} className="glass-card mz-project-card">
              {/* Card Banner */}
              <div className="mz-project-banner">
                <div className="mz-project-header-icon">
                  {getProjectIcon(project.category)}
                </div>
              </div>

              {/* Card Body */}
              <div className="project-content">
                <span className="mz-card-badge">{project.categoryLabel}</span>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-subtitle">{project.subtitle}</p>
                <p className="project-summary">{project.summary}</p>

                {/* Tech tags */}
                <div className="project-tags-cloud">
                  {project.technologies.slice(0, 4).map((tech, idx) => (
                    <span key={idx} className="mz-tech-tag">
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className="mz-tech-tag" style={{ color: 'var(--primary)', borderColor: 'var(--border-highlight)' }}>
                      +{project.technologies.length - 4} more
                    </span>
                  )}
                </div>

                {/* Actions */}
                <div className="project-footer-actions">
                  <button
                    className="btn btn-pill btn-neon-primary btn-sm"
                    onClick={() => setSelectedProject(project)}
                  >
                    <span>View Case Study</span>
                    <ArrowUpRight size={15} />
                  </button>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mz-github-circle-btn"
                    title="View Source on GitHub"
                  >
                    <GithubIcon size={17} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Project Case Study Modal */}
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </div>
    </section>
  );
}
