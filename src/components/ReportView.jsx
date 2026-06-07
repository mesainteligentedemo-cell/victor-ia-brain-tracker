/**
 * ReportView.jsx
 * Full-screen report dashboard with interactive charts
 * Includes export (PDF, CSV), share, and scheduling controls
 */

import React, { useState, useEffect } from 'react';
import styles from './ReportView.module.css';

export function ReportView({ reportId }) {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [exportLoading, setExportLoading] = useState(false);
  const [chartInteractive, setChartInteractive] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);
  const [dateRange, setDateRange] = useState('30d');

  useEffect(() => {
    fetchReport();
  }, [reportId, dateRange]);

  async function fetchReport() {
    try {
      setLoading(true);
      const res = await fetch(`/api/reports/${reportId}?dateRange=${dateRange}`);
      if (!res.ok) throw new Error('Failed to fetch report');
      const data = await res.json();
      setReport(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const handleExport = async (format) => {
    setExportLoading(true);
    try {
      const res = await fetch(`/api/reports/${reportId}/export?format=${format}`);
      if (!res.ok) throw new Error('Export failed');

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${report.name}-${new Date().toISOString().split('T')[0]}.${
        format === 'pdf' ? 'pdf' : 'csv'
      }`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Export error:', err);
      alert('Failed to export report');
    } finally {
      setExportLoading(false);
    }
  };

  const handleShare = async () => {
    try {
      const url = `${window.location.origin}/reports/${reportId}`;
      if (navigator.share) {
        await navigator.share({
          title: report.name,
          text: report.description,
          url,
        });
      } else {
        await navigator.clipboard.writeText(url);
        alert('Report link copied to clipboard');
      }
    } catch (err) {
      console.error('Share error:', err);
    }
  };

  const toggleFullscreen = async () => {
    try {
      if (!fullscreen) {
        if (document.documentElement.requestFullscreen) {
          await document.documentElement.requestFullscreen();
          setFullscreen(true);
        }
      } else {
        if (document.fullscreenElement) {
          await document.exitFullscreen();
          setFullscreen(false);
        }
      }
    } catch (err) {
      console.error('Fullscreen error:', err);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  if (error) {
    return (
      <div className={styles.container}>
        <div className={styles.error}>
          <h2>Error Loading Report</h2>
          <p>{error}</p>
          <button onClick={() => window.history.back()}>Go Back</button>
        </div>
      </div>
    );
  }

  if (loading || !report) {
    return (
      <div className={styles.container}>
        <div className={styles.loadingState}>
          <div className={styles.spinner} />
          <p>Loading report...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <div>
            <h1 className={styles.title}>{report.name}</h1>
            {report.description && (
              <p className={styles.description}>{report.description}</p>
            )}
          </div>
          <div className={styles.meta}>
            <span>Updated {formatDate(report.updatedAt)}</span>
          </div>
        </div>

        {/* Controls */}
        <div className={styles.controls}>
          <div className={styles.dateRangeControl}>
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className={styles.select}
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
              <option value="365d">Last year</option>
            </select>
          </div>

          <button
            className={styles.controlBtn}
            onClick={handleShare}
            title="Share report"
            aria-label="Share report"
          >
            📤
          </button>

          <div className={styles.exportMenu}>
            <button
              className={styles.controlBtn}
              title="Export report"
              aria-label="Export report"
            >
              ⬇️
            </button>
            <div className={styles.dropdown}>
              <button
                onClick={() => handleExport('pdf')}
                disabled={exportLoading}
              >
                📄 PDF
              </button>
              <button
                onClick={() => handleExport('csv')}
                disabled={exportLoading}
              >
                📊 CSV
              </button>
            </div>
          </div>

          <button
            className={styles.controlBtn}
            onClick={toggleFullscreen}
            title="Toggle fullscreen"
            aria-label="Toggle fullscreen"
          >
            {fullscreen ? '🔽' : '🔼'}
          </button>

          <a
            href={`/reports/${reportId}/edit`}
            className={styles.controlBtn}
            title="Edit report"
            aria-label="Edit report"
          >
            ✏️
          </a>
        </div>
      </div>

      {/* KPI Cards */}
      <div className={styles.kpis}>
        {report.kpis?.map((kpi) => (
          <div key={kpi.id} className={styles.kpiCard}>
            <div className={styles.kpiLabel}>{kpi.label}</div>
            <div className={styles.kpiValue}>{kpi.value}</div>
            <div className={styles.kpiDelta} data-trend={kpi.trend}>
              {kpi.delta}
            </div>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className={styles.chartsGrid}>
        {report.charts?.map((chart, idx) => (
          <div key={idx} className={styles.chartCard}>
            <div className={styles.chartHeader}>
              <h2 className={styles.chartTitle}>{chart.title}</h2>
              <div className={styles.chartActions}>
                <button
                  className={styles.chartActionBtn}
                  onClick={() => handleExport('csv')}
                  title={`Download ${chart.title} data`}
                  aria-label={`Download ${chart.title} data`}
                >
                  💾
                </button>
              </div>
            </div>

            <div className={styles.chartContainer}>
              {/* Placeholder Chart */}
              <svg viewBox="0 0 600 300" className={styles.chartSvg}>
                <defs>
                  <linearGradient
                    id={`gradient-${idx}`}
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop
                      offset="0%"
                      stopColor="rgba(0, 217, 255, 0.3)"
                    />
                    <stop
                      offset="100%"
                      stopColor="rgba(0, 217, 255, 0.05)"
                    />
                  </linearGradient>
                </defs>

                {/* Grid */}
                {[0, 1, 2, 3, 4].map((i) => (
                  <line
                    key={`h-${i}`}
                    x1="60"
                    y1={40 + i * 52}
                    x2="580"
                    y2={40 + i * 52}
                    stroke="rgba(255,255,255,0.05)"
                    strokeWidth="1"
                  />
                ))}

                {/* Area under curve */}
                <path
                  d={`M 60 200 L 140 160 L 220 120 L 300 100 L 380 110 L 460 80 L 540 120 L 580 100 L 580 280 L 60 280 Z`}
                  fill={`url(#gradient-${idx})`}
                />

                {/* Line */}
                <polyline
                  points="60,200 140,160 220,120 300,100 380,110 460,80 540,120 580,100"
                  fill="none"
                  stroke="#00d9ff"
                  strokeWidth="2"
                />

                {/* Data points */}
                {[
                  { x: 60, y: 200 },
                  { x: 140, y: 160 },
                  { x: 220, y: 120 },
                  { x: 300, y: 100 },
                  { x: 380, y: 110 },
                  { x: 460, y: 80 },
                  { x: 540, y: 120 },
                  { x: 580, y: 100 },
                ].map((point, i) => (
                  <circle
                    key={i}
                    cx={point.x}
                    cy={point.y}
                    r="4"
                    fill="#00d9ff"
                    className={styles.dataPoint}
                  />
                ))}

                {/* Axes */}
                <line
                  x1="60"
                  y1="280"
                  x2="580"
                  y2="280"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="1"
                />
                <line
                  x1="60"
                  y1="40"
                  x2="60"
                  y2="280"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="1"
                />
              </svg>
            </div>

            <div className={styles.chartFooter}>
              <p className={styles.chartNote}>{chart.note}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Metadata */}
      <div className={styles.footer}>
        <div className={styles.metadata}>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>Chart Type</span>
            <span className={styles.metaValue}>{report.chartType}</span>
          </div>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>Metrics</span>
            <span className={styles.metaValue}>{report.metrics?.length || 0}</span>
          </div>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>Status</span>
            <span className={`${styles.metaValue} ${styles[`status-${report.status}`]}`}>
              {report.status}
            </span>
          </div>
          {report.nextRun && (
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Next Run</span>
              <span className={styles.metaValue}>
                {formatDate(report.nextRun)}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ReportView;
