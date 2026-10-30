import React, { useState } from 'react';
import { Play, Zap, AlertTriangle, CheckCircle2, Database, Sparkles } from 'lucide-react';

export default function SqlBenchmarkSimulator() {
  const [indexEnabled, setIndexEnabled] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [benchmarked, setBenchmarked] = useState(false);

  const handleRun = () => {
    setIsRunning(true);
    setBenchmarked(false);

    const waitTime = indexEnabled ? 200 : 850;
    setTimeout(() => {
      setIsRunning(false);
      setBenchmarked(true);
    }, waitTime);
  };

  return (
    <div className="glass-card mz-sql-simulator-card">
      {/* Header */}
      <div className="mz-sql-sim-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <div className="mz-sql-sim-icon">
            <Database size={20} color="var(--primary)" />
          </div>
          <div>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 700, margin: 0 }}>
              SQL Performance Benchmark Lab
            </h4>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              Simulating high-throughput query on 1,200,000 production records
            </span>
          </div>
        </div>

        {/* Toggle Switch */}
        <div className="mz-sql-toggle-wrap">
          <span style={{ fontSize: '0.82rem', fontWeight: 600, color: indexEnabled ? 'var(--primary)' : 'var(--text-muted)' }}>
            Non-Clustered Index
          </span>
          <button
            className={`mz-toggle-switch ${indexEnabled ? 'active' : ''}`}
            onClick={() => setIndexEnabled(!indexEnabled)}
            title="Toggle Indexing ON/OFF to compare execution plans"
          >
            <div className="mz-toggle-handle"></div>
          </button>
        </div>
      </div>

      {/* SQL Code Box */}
      <div className="mz-sql-code-box">
        <pre className="mz-sql-code">
          <code>
            <span className="syntax-keyword">SELECT</span> TotalAmount, CustomerStatus <br />
            <span className="syntax-keyword">FROM</span> dbo.Orders <br />
            <span className="syntax-keyword">WHERE</span> TenantId = <span className="syntax-string">'GL_VN_2025'</span> <br />
            &nbsp;&nbsp;<span className="syntax-keyword">AND</span> CreatedAt &gt;= <span className="syntax-string">'2025-01-01'</span> <br />
            <span className="syntax-keyword">ORDER BY</span> CreatedAt <span className="syntax-keyword">DESC</span>;
          </code>
        </pre>
        {indexEnabled && (
          <div className="mz-index-applied-notice">
            <Sparkles size={14} color="#10b981" />
            <span>Applied: CREATE NONCLUSTERED INDEX IX_Orders_Tenant_CreatedAt ON dbo.Orders(TenantId, CreatedAt DESC) INCLUDE(TotalAmount, CustomerStatus);</span>
          </div>
        )}
      </div>

      {/* Action Button & Live Results */}
      <div className="mz-sql-actions-row">
        <button
          className="btn btn-pill btn-neon-primary btn-sm"
          onClick={handleRun}
          disabled={isRunning}
        >
          <Play size={14} />
          <span>{isRunning ? 'Executing Query...' : 'Run Benchmark Test'}</span>
        </button>

        {benchmarked && (
          <div className="mz-benchmark-results">
            {indexEnabled ? (
              <div className="mz-bench-badge emerald">
                <CheckCircle2 size={16} />
                <span>
                  <strong>18ms</strong> (Index Seek &middot; ~46x faster than Table Scan)
                </span>
              </div>
            ) : (
              <div className="mz-bench-badge amber">
                <AlertTriangle size={16} />
                <span>
                  <strong>842ms</strong> (Table Scan &middot; Full scan of 1,200,000 unindexed rows)
                </span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
