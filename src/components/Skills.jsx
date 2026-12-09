import React, { useState } from 'react';
import { 
  Code2, 
  Database, 
  Server, 
  Layers, 
  Cpu, 
  Globe, 
  Terminal, 
  FileCode, 
  Smartphone, 
  Box, 
  Binary, 
  GitBranch, 
  Send, 
  Layout, 
  Wrench,
  CheckCircle2,
  Zap,
  Shield,
  Cloud,
  Braces
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const getIconComponent = (iconName) => {
  const map = {
    Server: <Server size={20} />,
    Code2: <Code2 size={20} />,
    Database: <Database size={20} />,
    Layers: <Layers size={20} />,
    Cpu: <Cpu size={20} />,
    Globe: <Globe size={20} />,
    Terminal: <Terminal size={20} />,
    FileCode: <FileCode size={20} />,
    Smartphone: <Smartphone size={20} />,
    Box: <Box size={20} />,
    Binary: <Binary size={20} />,
    GitBranch: <GitBranch size={20} />,
    Send: <Send size={20} />,
    Layout: <Layout size={20} />,
    Zap: <Zap size={20} />,
    Shield: <Shield size={20} />,
    Cloud: <Cloud size={20} />,
    Braces: <Braces size={20} />,
    CheckCircle2: <CheckCircle2 size={20} />
  };
  return map[iconName] || <Code2 size={20} />;
};

export default function Skills() {
  const [activeTab, setActiveTab] = useState('all');

  const categoriesToDisplay = activeTab === 'all'
    ? portfolioData.skills.categories
    : portfolioData.skills.categories.filter((c) => c.id === activeTab);

  return (
    <section id="skills" className="section mz-section-darker">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <Wrench size={14} />
            <span>Technical Skills</span>
          </div>
          <h2 className="section-title">
            Technical <span className="mz-neon-text">Ecosystem & Stack</span>
          </h2>
          <p className="section-subtitle">
            Core languages, frameworks, databases, and DevOps tools applied across production and academic projects.
          </p>
        </div>

        {/* Categories Tab Bar */}
        <div className="skills-tabs">
          <button
            className={`skill-tab-btn ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            <span>All Skills</span>
          </button>
          {portfolioData.skills.categories.map((cat) => (
            <button
              key={cat.id}
              className={`skill-tab-btn ${activeTab === cat.id ? 'active' : ''}`}
              onClick={() => setActiveTab(cat.id)}
            >
              <span>{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Grouped Skills View */}
        <div className="mz-skills-groups">
          {categoriesToDisplay.map((category) => (
            <div key={category.id} className="mz-skill-category-block">
              <div className="mz-skill-category-header">
                <h3 className="mz-skill-category-title">{category.name}</h3>
                <span className="mz-skill-category-count">{category.skills.length} skills</span>
              </div>

              <div className="mz-skills-grid">
                {category.skills.map((skill, idx) => (
                  <div key={idx} className="glass-card mz-skill-card">
                    <div className="mz-skill-top">
                      <div className="mz-skill-icon-circle">
                        {getIconComponent(skill.icon)}
                      </div>
                      <span className="mz-skill-badge">{skill.tag}</span>
                    </div>

                    <div className="mz-skill-content">
                      <h4 className="mz-skill-title">{skill.name}</h4>
                      <div className="mz-skill-status">
                        <CheckCircle2 size={14} color="var(--primary)" />
                        <span>Applied in Projects</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
