import React from 'react';
import { Briefcase, Sparkles, Cpu, GraduationCap } from 'lucide-react';

export default function StatsBar() {
  const stats = [
    {
      icon: <Briefcase size={22} color="var(--primary)" />,
      value: "7 Mos",
      unit: "Hands-On",
      label: "Industry Experience",
      detail: "Golden Lotus & Valley Campus Sai Gon"
    },
    {
      icon: <Sparkles size={22} color="#10b981" />,
      value: "~80%",
      unit: "Gemini AI",
      label: "Vision Ingredient Accuracy",
      detail: "Hybrid Indexed MongoDB + LLM"
    },
    {
      icon: <Cpu size={22} color="#00eeff" />,
      value: "RS-232",
      unit: "Real-Time",
      label: "Serial & Batch Pipelines",
      detail: "Python, Electronic Scales & PostgreSQL"
    },
    {
      icon: <GraduationCap size={22} color="#f59e0b" />,
      value: "B.Eng.",
      unit: "2022–2026",
      label: "Software Engineering",
      detail: "Van Lang University (Ho Chi Minh City)"
    }
  ];

  return (
    <div className="container" style={{ marginBottom: '3.5rem' }}>
      <div className="mz-hud-grid">
        {stats.map((item, idx) => (
          <div key={idx} className="glass-card mz-hud-card">
            <div className="mz-hud-top">
              <div className="mz-hud-icon-wrap">
                {item.icon}
              </div>
              <span className="mz-hud-badge">{item.unit}</span>
            </div>
            <div className="mz-hud-value">{item.value}</div>
            <div className="mz-hud-label">{item.label}</div>
            <div className="mz-hud-detail">{item.detail}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
