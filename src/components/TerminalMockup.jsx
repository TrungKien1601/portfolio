import React, { useState } from 'react';
import { Play, Copy, Check, Terminal as TerminalIcon } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function TerminalMockup() {
  const [activeTab, setActiveTab] = useState('react');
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
    if (activeTab === 'react') {
      textToCopy = `// React 18 + TypeScript Client Component
export const FullstackProfile: React.FC = () => {
  const { data: kien, isLoading } = useQuery(['profile'], fetchFullstackProfile);
  return (
    <div className="fullstack-card">
      <h2>{kien?.name} - {kien?.role}</h2>
      <p>Bridging React UI with ASP.NET Core 9 APIs</p>
    </div>
  );
};`;
    } else if (activeTab === 'csharp') {
      textToCopy = `// ASP.NET Core 9 Minimal API
var app = WebApplication.CreateBuilder(args).Build();

app.MapGet("/api/v1/fullstack", () => Results.Ok(new {
    Name = "Nguyen Trung Kien",
    Role = "Fullstack Developer",
    Stack = "React + TypeScript + .NET 9 + SQL Server",
    Status = "Ready for Production"
}));

app.Run();`;
    } else {
      textToCopy = JSON.stringify({
        statusCode: 200,
        engineer: portfolioData.personal.name,
        role: "Fullstack Developer",
        frontend: ["React.js", "TypeScript", "CSS Architecture", "Flutter"],
        backend: [".NET 9 / C#", "Node.js", "SQL Server", "PostgreSQL"],
        hiringStatus: "Open for Opportunities"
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
          fullstack-env :: node & dotnet-runtime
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
          className={`terminal-tab-btn ${activeTab === 'react' ? 'active' : ''}`}
          onClick={() => setActiveTab('react')}
        >
          App.tsx (React UI)
        </button>
        <button
          className={`terminal-tab-btn ${activeTab === 'csharp' ? 'active' : ''}`}
          onClick={() => setActiveTab('csharp')}
        >
          Program.cs (.NET 9)
        </button>
        <button
          className={`terminal-tab-btn ${activeTab === 'api' ? 'active' : ''}`}
          onClick={() => setActiveTab('api')}
        >
          GET /api/fullstack (JSON)
        </button>
      </div>

      {/* Code Body */}
      <div className="terminal-body">
        {activeTab === 'react' && (
          <div>
            <div className="terminal-code-line">
              <span className="line-num">1</span>
              <span className="code-content"><span className="syntax-keyword">import</span> React <span className="syntax-keyword">from</span> <span className="syntax-string">'react'</span>;</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">2</span>
              <span className="code-content"><span className="syntax-keyword">import</span> &#123; useQuery &#125; <span className="syntax-keyword">from</span> <span className="syntax-string">'@tanstack/react-query'</span>;</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">3</span>
              <span className="code-content"></span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">4</span>
              <span className="code-content"><span className="syntax-comment">// Fullstack Client Component</span></span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">5</span>
              <span className="code-content"><span className="syntax-keyword">export const</span> <span className="syntax-func">FullstackProfile</span> = () =&gt; &#123;</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">6</span>
              <span className="code-content">&nbsp;&nbsp;<span className="syntax-keyword">const</span> &#123; data, isLoading &#125; = <span className="syntax-func">useQuery</span>([<span className="syntax-string">'profile'</span>], fetchApi);</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">7</span>
              <span className="code-content">&nbsp;&nbsp;<span className="syntax-keyword">return</span> (</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">8</span>
              <span className="code-content">&nbsp;&nbsp;&nbsp;&nbsp;&lt;<span className="syntax-type">div</span> <span className="syntax-keyword">className</span>=<span className="syntax-string">"fullstack-app"</span>&gt;</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">9</span>
              <span className="code-content">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;<span className="syntax-type">h1</span>&gt;&#123;data?.name&#125; - &#123;data?.role&#125;&lt;/<span className="syntax-type">h1</span>&gt;</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">10</span>
              <span className="code-content">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;<span className="syntax-type">Badge</span>&gt;Frontend: React + TypeScript&lt;/<span className="syntax-type">Badge</span>&gt;</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">11</span>
              <span className="code-content">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;<span className="syntax-type">Badge</span>&gt;Backend: .NET 9 + SQL Server&lt;/<span className="syntax-type">Badge</span>&gt;</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">12</span>
              <span className="code-content">&nbsp;&nbsp;&nbsp;&nbsp;&lt;/<span className="syntax-type">div</span>&gt;</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">13</span>
              <span className="code-content">&nbsp;&nbsp;);</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">14</span>
              <span className="code-content">&#125;;</span>
            </div>
          </div>
        )}

        {activeTab === 'csharp' && (
          <div>
            <div className="terminal-code-line">
              <span className="line-num">1</span>
              <span className="code-content"><span className="syntax-keyword">var</span> builder = WebApplication.CreateBuilder(args);</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">2</span>
              <span className="code-content">builder.Services.AddCors(opt =&gt; opt.AddDefaultPolicy(p =&gt; p.AllowAnyOrigin()));</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">3</span>
              <span className="code-content">builder.Services.AddScoped&lt;<span className="syntax-type">IFullstackDev</span>, <span className="syntax-type">NguyenTrungKien</span>&gt;();</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">4</span>
              <span className="code-content"><span className="syntax-keyword">var</span> app = builder.Build();</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">5</span>
              <span className="code-content"></span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">6</span>
              <span className="code-content">app.<span className="syntax-func">MapGet</span>(<span className="syntax-string">"/api/v1/fullstack"</span>, (<span className="syntax-type">IFullstackDev</span> kien) =&gt;</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">7</span>
              <span className="code-content">&nbsp;&nbsp;&nbsp;&nbsp;Results.<span className="syntax-func">Ok</span>(<span className="syntax-keyword">new</span> &#123;</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">8</span>
              <span className="code-content">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Name = <span className="syntax-string">"{portfolioData.personal.name}"</span>,</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">9</span>
              <span className="code-content">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Role = <span className="syntax-string">"Fullstack Developer"</span>,</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">10</span>
              <span className="code-content">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Frontend = <span className="syntax-string">"React, TypeScript, CSS Systems"</span>,</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">11</span>
              <span className="code-content">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Backend = <span className="syntax-string">"ASP.NET Core 9, SQL Server, Node.js"</span></span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">12</span>
              <span className="code-content">&nbsp;&nbsp;&nbsp;&nbsp;&#125;));</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">13</span>
              <span className="code-content">app.<span className="syntax-func">Run</span>();</span>
            </div>
          </div>
        )}

        {activeTab === 'api' && (
          <div>
            <div style={{ color: '#00eeff', marginBottom: '0.6rem' }}>
              &gt; curl -i -X GET https://api.trungkien.dev/v1/fullstack
            </div>
            <div style={{ color: '#10b981', marginBottom: '0.6rem' }}>
              HTTP/1.1 200 OK (Latency: 22ms)
            </div>
            <pre style={{ margin: 0, fontFamily: 'inherit', color: '#e2e8f0' }}>
{JSON.stringify({
  statusCode: 200,
  timestamp: new Date().toISOString(),
  data: {
    fullName: portfolioData.personal.name,
    title: "Fullstack Developer",
    frontend: [
      "React.js & TypeScript",
      "CSS Architecture & Responsive UX",
      "Flutter (Mobile Client)"
    ],
    backend: [
      "ASP.NET Core 9 / C#",
      "Node.js & Express",
      "RESTful API & Clean Architecture"
    ],
    databases: [
      "SQL Server (Index Tuning)",
      "PostgreSQL & MongoDB"
    ],
    openForHiring: true,
    requestsServed: ranCount
  }
}, null, 2)}
            </pre>
          </div>
        )}
      </div>

      {/* Terminal Action Bar */}
      <div className="terminal-action-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#64748b', fontSize: '0.75rem' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10b981', display: 'inline-block' }}></span>
          <span>Live Fullstack Mock &middot; Client & API</span>
        </div>
        <button
          className="btn btn-primary btn-sm"
          onClick={handleRun}
          disabled={isRunning}
          style={{ padding: '0.35rem 0.85rem', fontSize: '0.78rem' }}
        >
          <Play size={12} />
          <span>{isRunning ? 'Executing...' : 'Execute Fullstack Call'}</span>
        </button>
      </div>
    </div>
  );
}
