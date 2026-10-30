import React from 'react';
import { Layers, Flame, Clock, Globe } from 'lucide-react';

export default function StatsBar() {
  const stats = [
    {
      icon: <Layers size={22} color="var(--primary)" />,
      value: "4+",
      unit: "Years",
      label: "CS & Engineering Education",
      detail: "Van Lang University (2022 – 2026)"
    },
    {
      icon: <Flame size={22} color="#10b981" />,
      value: "~45%",
      unit: "Tuned",
      label: "Query Latency Reduction",
      detail: "SQL Server Non-Clustered Indexes"
    },
    {
      icon: <Clock size={22} color="#00eeff" />,
      value: "<150ms",
      unit: "Latency",
      label: "Hardware IoT Sync",
      detail: "Serial / Socket Communication"
    },
    {
      icon: <Globe size={22} color="#f59e0b" />,
      value: "5.5",
      unit: "IELTS",
      label: "Technical English",
      detail: "Documentation & Working Specs"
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
