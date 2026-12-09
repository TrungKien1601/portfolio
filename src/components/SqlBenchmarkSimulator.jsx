import React, { useState } from 'react';
import { Play, AlertTriangle, CheckCircle2, Database, Sparkles } from 'lucide-react';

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
              SQL Server Query & Index Simulation
            </h4>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              Interactive execution plan playground comparing Table Scan vs Covering Index Seek
            </span>
          </div>
        </div>

        {/* Toggle Switch */}
        <div className="mz-sql-toggle-wrap">
          <span style={{ fontSize: '0.82rem', fontWeight: 600, color: indexEnabled ? 'var(--primary)' : 'var(--text-muted)' }}>
            Covering Index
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
            <span className="syntax-keyword">SELECT</span> o.OrderId, o.Status, i.AvailableStock <br />
            <span className="syntax-keyword">FROM</span> dbo.Orders o <br />
            <span className="syntax-keyword">INNER JOIN</span> dbo.Inventory i <span className="syntax-keyword">ON</span> o.SkuId = i.SkuId <br />
            <span className="syntax-keyword">WHERE</span> o.WarehouseId = <span className="syntax-string">@WarehouseId</span> <br />
            <span className="syntax-keyword">ORDER BY</span> o.CreatedAt <span className="syntax-keyword">DESC</span>;
          </code>
        </pre>
        {indexEnabled && (
          <div className="mz-index-applied-notice">
            <Sparkles size={14} color="#10b981" />
            <span>Applied: CREATE NONCLUSTERED INDEX IX_Orders_Warehouse_CreatedAt ON dbo.Orders(WarehouseId, CreatedAt DESC) INCLUDE(Status, SkuId);</span>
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
          <span>{isRunning ? 'Simulating Execution...' : 'Run Simulation'}</span>
        </button>

        {benchmarked && (
          <div className="mz-benchmark-results">
            {indexEnabled ? (
              <div className="mz-bench-badge emerald">
                <CheckCircle2 size={16} />
                <span>
                  <strong>Index Seek</strong> &middot; Reduced logical reads &amp; lower lock contention
                </span>
              </div>
            ) : (
              <div className="mz-bench-badge amber">
                <AlertTriangle size={16} />
                <span>
                  <strong>Table Scan</strong> &middot; High I/O cost &amp; lock contention risk
                </span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
