import React, { useState } from 'react';
import { Play, Copy, Check, Terminal as TerminalIcon } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function TerminalMockup() {
  const [activeTab, setActiveTab] = useState('csharp');
  const [copied, setCopied] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [ranCount, setRanCount] = useState(1);

  const handleRun = () => {
    setIsRunning(true);
    setTimeout(() => {
      setIsRunning(false);
      setRanCount((prev) => prev + 1);
      setActiveTab('api');
    }, 450);
  };

  const handleCopy = () => {
    let textToCopy = '';
    if (activeTab === 'csharp') {
      textToCopy = `// ASP.NET Core Minimal API
app.MapGet("/api/v1/engineer", () => Results.Ok(new {
    Name = "Nguyen Trung Kien",
    Role = "Software Engineer",
    Ecosystem = ".NET / C#",
    Status = "Ready for Opportunities"
}));`;
    } else {
      textToCopy = JSON.stringify({
        status: 200,
        engineer: portfolioData.personal.name,
        role: portfolioData.personal.role,
        skills: ["C#", "ASP.NET Core", "SQL Server", "Flutter", "Python", "MongoDB"]
      }, null, 2);
    }

    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="terminal-window">
      {/* Terminal Top Bar */}
      <div className="terminal-header">
        <div className="terminal-dots">
          <div className="terminal-dot dot-red"></div>
          <div className="terminal-dot dot-yellow"></div>
          <div className="terminal-dot dot-green"></div>
        </div>
        <div className="terminal-title">
          dotnet-runtime :: bash ~/trungkien-api
        </div>
        <button
          onClick={handleCopy}
          style={{ color: '#94a3b8', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px' }}
          title="Copy code"
        >
          {copied ? <Check size={14} color="#10b981" /> : <Copy size={14} />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="terminal-tabs">
        <button
          className={`terminal-tab-btn ${activeTab === 'csharp' ? 'active' : ''}`}
          onClick={() => setActiveTab('csharp')}
        >
          Program.cs (.NET 8/9)
        </button>
        <button
          className={`terminal-tab-btn ${activeTab === 'api' ? 'active' : ''}`}
          onClick={() => setActiveTab('api')}
        >
          GET /api/v1/profile (JSON)
        </button>
        <button
          className={`terminal-tab-btn ${activeTab === 'sql' ? 'active' : ''}`}
          onClick={() => setActiveTab('sql')}
        >
          SqlOptimization.sql
        </button>
      </div>

      {/* Code Body */}
      <div className="terminal-body">
        {activeTab === 'csharp' && (
          <div>
            <div className="terminal-code-line">
              <span className="line-num">1</span>
              <span className="code-content"><span className="syntax-keyword">var</span> builder = WebApplication.CreateBuilder(args);</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">2</span>
              <span className="code-content"><span className="syntax-comment">// Register Services & High-Performance DB Context</span></span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">3</span>
              <span className="code-content">builder.Services.AddScoped&lt;<span className="syntax-type">ISoftwareEngineer</span>, <span className="syntax-type">NguyenTrungKien</span>&gt;();</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">4</span>
              <span className="code-content">builder.Services.AddMemoryCache();</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">5</span>
              <span className="code-content"><span className="syntax-keyword">var</span> app = builder.Build();</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">6</span>
              <span className="code-content"></span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">7</span>
              <span className="code-content">app.<span className="syntax-func">MapGet</span>(<span className="syntax-string">"/api/v1/profile"</span>, (<span className="syntax-type">ISoftwareEngineer</span> kien) =&gt;</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">8</span>
              <span className="code-content">&nbsp;&nbsp;&nbsp;&nbsp;Results.<span className="syntax-func">Ok</span>(<span className="syntax-keyword">new</span> &#123;</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">9</span>
              <span className="code-content">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Name = <span className="syntax-string">"{portfolioData.personal.name}"</span>,</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">10</span>
              <span className="code-content">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Role = <span className="syntax-string">"Software Engineer"</span>,</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">11</span>
              <span className="code-content">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Ecosystem = <span className="syntax-string">".NET / C# / Web & Cloud"</span>,</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">12</span>
              <span className="code-content">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Status = <span className="syntax-string">"Ready to Build High-Performance Systems"</span></span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">13</span>
              <span className="code-content">&nbsp;&nbsp;&nbsp;&nbsp;&#125;));</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">14</span>
              <span className="code-content">app.<span className="syntax-func">Run</span>();</span>
            </div>
          </div>
        )}

        {activeTab === 'api' && (
          <div>
            <div style={{ color: '#38bdf8', marginBottom: '0.6rem' }}>
              &gt; curl -i -X GET https://api.trungkien.dev/v1/profile
            </div>
            <div style={{ color: '#10b981', marginBottom: '0.6rem' }}>
              HTTP/1.1 200 OK (Latency: 28ms)
            </div>
            <pre style={{ margin: 0, fontFamily: 'inherit', color: '#e2e8f0' }}>
{JSON.stringify({
  statusCode: 200,
  timestamp: new Date().toISOString(),
  data: {
    fullName: portfolioData.personal.name,
    title: "Software Engineer",
    specializations: [
      ".NET / C# Architecture",
      "SQL Server Query Optimization",
      "Cross-Platform Mobile (Flutter)",
      "Generative AI Integration"
    ],
    experience: [
      "Golden Lotus (.NET / SQL Server)",
      "Valley Campus Sài Gòn (Python / IoT)"
    ],
    openForHiring: true,
    requestsServed: ranCount
  }
}, null, 2)}
            </pre>
          </div>
        )}

        {activeTab === 'sql' && (
          <div>
            <div className="terminal-code-line">
              <span className="line-num">1</span>
              <span className="code-content"><span className="syntax-comment">-- SQL Server Indexing & Execution Plan Tuning</span></span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">2</span>
              <span className="code-content"><span className="syntax-keyword">CREATE NONCLUSTERED INDEX</span> IX_Orders_Tenant_CreatedAt</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">3</span>
              <span className="code-content"><span className="syntax-keyword">ON</span> dbo.Orders (TenantId, CreatedAt <span className="syntax-keyword">DESC</span>)</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">4</span>
              <span className="code-content"><span className="syntax-keyword">INCLUDE</span> (TotalAmount, CustomerStatus);</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">5</span>
              <span className="code-content"></span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">6</span>
              <span className="code-content"><span className="syntax-comment">-- Result: Index Seek instead of Table Scan</span></span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">7</span>
              <span className="code-content"><span className="syntax-comment">-- Query execution time reduced from 840ms -&gt; 32ms</span></span>
            </div>
          </div>
        )}
      </div>

      {/* Terminal Action Bar */}
      <div className="terminal-action-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#64748b', fontSize: '0.75rem' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10b981', display: 'inline-block' }}></span>
          <span>Live API Mock &middot; Port 5001</span>
        </div>
        <button
          className="btn btn-primary btn-sm"
          onClick={handleRun}
          disabled={isRunning}
          style={{ padding: '0.35rem 0.85rem', fontSize: '0.78rem' }}
        >
          <Play size={12} />
          <span>{isRunning ? 'Executing...' : 'Execute Request'}</span>
        </button>
      </div>
    </div>
  );
}
