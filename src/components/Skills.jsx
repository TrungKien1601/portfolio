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
  Coffee, 
  Box, 
  Binary, 
  GitBranch, 
  Send, 
  Layout, 
  Languages, 
  MessageSquare,
  Wrench,
  CheckCircle2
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
    Coffee: <Coffee size={20} />,
    Box: <Box size={20} />,
    Binary: <Binary size={20} />,
    GitBranch: <GitBranch size={20} />,
    Send: <Send size={20} />,
    Layout: <Layout size={20} />,
    Languages: <Languages size={20} />,
    MessageSquare: <MessageSquare size={20} />
  };
  return map[iconName] || <Code2 size={20} />;
};

export default function Skills() {
  const [activeTab, setActiveTab] = useState(portfolioData.skills.categories[0].id);

  const currentCategory = portfolioData.skills.categories.find(
    (c) => c.id === activeTab
  ) || portfolioData.skills.categories[0];

  return (
    <section id="skills" className="section mz-section-darker">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <Wrench size={14} />
            <span>Tech Stack & Competencies</span>
          </div>
          <h2 className="section-title">
            Technical <span className="mz-neon-text">Ecosystem & Stack</span>
          </h2>
          <p className="section-subtitle">
            Battle-tested technologies and engineering methodologies applied across real-world enterprise systems.
          </p>
        </div>

        {/* Categories Tab Bar */}
        <div className="skills-tabs">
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

        {/* Modern Skills Grid */}
        <div className="mz-skills-grid">
          {currentCategory.skills.map((skill, idx) => (
            <div key={idx} className="glass-card mz-skill-card">
              <div className="mz-skill-top">
                <div className="mz-skill-icon-circle">
                  {getIconComponent(skill.icon)}
                </div>
                <span className="mz-skill-badge">{skill.tag}</span>
              </div>

              <div className="mz-skill-content">
                <h3 className="mz-skill-title">{skill.name}</h3>
                <div className="mz-skill-status">
                  <CheckCircle2 size={14} color="var(--primary)" />
                  <span>Production Ready</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
