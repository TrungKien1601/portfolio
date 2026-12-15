import React, { useState } from 'react';
import { Play, Copy, Check } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function TerminalMockup() {
  const [activeTab, setActiveTab] = useState('node');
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
    if (activeTab === 'node') {
      textToCopy = `// Node.js + Express + TypeScript (MVC Endpoint)
import express, { Request, Response } from 'express';
import { authenticateJWT } from './middleware/auth';

const router = express.Router();

router.get('/api/v1/profile', authenticateJWT, async (req: Request, res: Response) => {
  return res.status(200).json({
    name: "Nguyen Trung Kien",
    role: "Junior Software Engineer (Node.js / Full-Stack)",
    stack: ["Node.js", "TypeScript", "Express.js", "ReactJS", "SQL Server", "Redis"]
  });
});`;
    } else if (activeTab === 'react') {
      textToCopy = `// ReactJS + TypeScript Full-Stack Client
export const EngineerCard: React.FC = () => {
  const { data } = useFetch<EngineerProfile>('/api/v1/profile');
  return (
    <section className="profile-card">
      <h2>{data?.name} — {data?.role}</h2>
      <p>ReactJS + Tailwind UI powered by Node.js REST APIs</p>
    </section>
  );
};`;
    } else {
      textToCopy = JSON.stringify({
        statusCode: 200,
        engineer: portfolioData.personal.name,
        role: portfolioData.personal.role,
        experience: "7 months (Golden Lotus, Valley Campus Sai Gon)",
        stack: ["Node.js", "TypeScript", "Express.js", "ReactJS", "PostgreSQL", "SQL Server", "MongoDB", "Redis"],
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
          node-ts :: ~/trungkien-fullstack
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
          className={`terminal-tab-btn ${activeTab === 'node' ? 'active' : ''}`}
          onClick={() => setActiveTab('node')}
        >
          server.ts (Node/Express)
        </button>
        <button
          className={`terminal-tab-btn ${activeTab === 'react' ? 'active' : ''}`}
          onClick={() => setActiveTab('react')}
        >
          App.tsx (ReactJS)
        </button>
        <button
          className={`terminal-tab-btn ${activeTab === 'api' ? 'active' : ''}`}
          onClick={() => setActiveTab('api')}
        >
          GET /api/v1/profile
        </button>
      </div>

      {/* Code Body */}
      <div className="terminal-body">
        {activeTab === 'node' && (
          <div>
            <div className="terminal-code-line">
              <span className="line-num">1</span>
              <span className="code-content"><span className="syntax-keyword">import</span> express, &#123; <span className="syntax-type">Request</span>, <span className="syntax-type">Response</span> &#125; <span className="syntax-keyword">from</span> <span className="syntax-string">'express'</span>;</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">2</span>
              <span className="code-content"><span className="syntax-keyword">import</span> &#123; redisCache &#125; <span className="syntax-keyword">from</span> <span className="syntax-string">'./config/redis'</span>;</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">3</span>
              <span className="code-content"></span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">4</span>
              <span className="code-content"><span className="syntax-comment">// MVC Controller Endpoint with Validation &amp; Caching</span></span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">5</span>
              <span className="code-content"><span className="syntax-keyword">const</span> app = <span className="syntax-func">express</span>();</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">6</span>
              <span className="code-content">app.<span className="syntax-func">get</span>(<span className="syntax-string">'/api/v1/profile'</span>, <span className="syntax-keyword">async</span> (req: <span className="syntax-type">Request</span>, res: <span className="syntax-type">Response</span>) =&gt; &#123;</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">7</span>
              <span className="code-content">&nbsp;&nbsp;<span className="syntax-keyword">const</span> cached = <span className="syntax-keyword">await</span> redisCache.<span className="syntax-func">get</span>(<span className="syntax-string">'profile:kien'</span>);</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">8</span>
              <span className="code-content">&nbsp;&nbsp;<span className="syntax-keyword">return</span> res.<span className="syntax-func">status</span>(200).<span className="syntax-func">json</span>(&#123;</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">9</span>
              <span className="code-content">&nbsp;&nbsp;&nbsp;&nbsp;name: <span className="syntax-string">"{portfolioData.personal.name}"</span>,</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">10</span>
              <span className="code-content">&nbsp;&nbsp;&nbsp;&nbsp;role: <span className="syntax-string">"Junior Software Engineer (Node.js / Full-Stack)"</span>,</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">11</span>
              <span className="code-content">&nbsp;&nbsp;&nbsp;&nbsp;dbs: [<span className="syntax-string">"PostgreSQL"</span>, <span className="syntax-string">"SQL Server"</span>, <span className="syntax-string">"MongoDB"</span>]</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">12</span>
              <span className="code-content">&nbsp;&nbsp;&#125;);</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">13</span>
              <span className="code-content">&#125;);</span>
            </div>
          </div>
        )}

        {activeTab === 'react' && (
          <div>
            <div className="terminal-code-line">
              <span className="line-num">1</span>
              <span className="code-content"><span className="syntax-keyword">import</span> React <span className="syntax-keyword">from</span> <span className="syntax-string">'react'</span>;</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">2</span>
              <span className="code-content"></span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">3</span>
              <span className="code-content"><span className="syntax-comment">// ReactJS + TypeScript Full-Stack View</span></span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">4</span>
              <span className="code-content"><span className="syntax-keyword">export const</span> <span className="syntax-func">EngineerProfile</span>: React.<span className="syntax-type">FC</span> = () =&gt; &#123;</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">5</span>
              <span className="code-content">&nbsp;&nbsp;<span className="syntax-keyword">const</span> &#123; data &#125; = <span className="syntax-func">useProfileQuery</span>(<span className="syntax-string">'/api/v1/profile'</span>);</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">6</span>
              <span className="code-content">&nbsp;&nbsp;<span className="syntax-keyword">return</span> (</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">7</span>
              <span className="code-content">&nbsp;&nbsp;&nbsp;&nbsp;&lt;<span className="syntax-type">main</span> <span className="syntax-keyword">className</span>=<span className="syntax-string">"rounded-xl bg-slate-900 p-6"</span>&gt;</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">8</span>
              <span className="code-content">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;<span className="syntax-type">h1</span>&gt;&#123;data?.name&#125;&lt;/<span className="syntax-type">h1</span>&gt;</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">9</span>
              <span className="code-content">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;<span className="syntax-type">Badge</span>&gt;Frontend: ReactJS, Tailwind CSS, Flutter&lt;/<span className="syntax-type">Badge</span>&gt;</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">10</span>
              <span className="code-content">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;<span className="syntax-type">Badge</span>&gt;Backend: Node.js, Express, TypeScript&lt;/<span className="syntax-type">Badge</span>&gt;</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">11</span>
              <span className="code-content">&nbsp;&nbsp;&nbsp;&nbsp;&lt;/<span className="syntax-type">main</span>&gt;</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">12</span>
              <span className="code-content">&nbsp;&nbsp;);</span>
            </div>
            <div className="terminal-code-line">
              <span className="line-num">13</span>
              <span className="code-content">&#125;;</span>
            </div>
          </div>
        )}

        {activeTab === 'api' && (
          <div>
            <div style={{ color: '#00eeff', marginBottom: '0.6rem' }}>
              &gt; curl -i -X GET https://trungkien-poforliio.vercel.app/api/v1/profile
            </div>
            <div style={{ color: '#10b981', marginBottom: '0.6rem' }}>
              HTTP/1.1 200 OK (Simulated Mock Response)
            </div>
            <pre style={{ margin: 0, fontFamily: 'inherit', color: '#e2e8f0' }}>
{JSON.stringify({
  statusCode: 200,
  timestamp: new Date().toISOString(),
  data: {
    fullName: portfolioData.personal.name,
    title: "Junior Software Engineer (Node.js / Full-Stack)",
    experienceMonths: 7,
    backendAndApis: [
      "Node.js & Express.js (MVC)",
      "TypeScript & RESTful APIs",
      "JWT / Bcrypt Authentication"
    ],
    frontendAndMobile: [
      "ReactJS & Tailwind CSS",
      "Flutter (Cross-Platform)"
    ],
    databasesAndCaching: [
      "PostgreSQL & SQL Server",
      "MongoDB, Mongoose & Redis"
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
          <span>Live Full-Stack Mock &middot; Node.js &amp; ReactJS</span>
        </div>
        <button
          className="btn btn-pill btn-neon-primary btn-sm"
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
