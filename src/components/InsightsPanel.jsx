/**
 * InsightsPanel.jsx
 * Displays AI-generated insights + predictions on the dashboard
 * Cards with title, description, metric, action button
 */

import React, { useEffect, useState } from 'react';
import styles from './InsightsPanel.module.css';

export function InsightsPanel() {
  const [insights, setInsights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchInsights();
    // Refresh every 5 minutes (300s)
    const interval = setInterval(fetchInsights, 300000);
    return () => clearInterval(interval);
  }, [filter]);

  async function fetchInsights() {
    try {
      setLoading(true);
      const res = await fetch(`/api/insights?type=${filter}`);
      if (!res.ok) throw new Error('Failed to fetch insights');
      const data = await res.json();
      setInsights(data.insights || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function getSeverityColor(severity) {
    const colors = {
      critical: '#FF4444',
      warning: '#FFB800',
      info: '#4169E1',
    };
    return colors[severity] || '#999';
  }

  function handleAction(insight) {
    // Action handlers for each insight type
    console.log('Insight action:', insight);
    // e.g., open Sentry, send re-engagement email, etc.
  }

  function handleShare(insight) {
    const text = `${insight.title}: ${insight.description}`;
    if (navigator.share) {
      navigator.share({ title: 'Brain Tracker Insight', text });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(text);
      alert('Insight copied to clipboard');
    }
  }

  function handleExport() {
    const csv = insights
      .map((i) => `"${i.title}","${i.description}","${i.severity}","${i.type}"`)
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `insights-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  }

  if (error) {
    return (
      <div className={styles.panel}>
        <div className={styles.error}>Error loading insights: {error}</div>
      </div>
    );
  }

  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <h2>AI Insights & Predictions</h2>
        <div className={styles.controls}>
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All Insights</option>
            <option value="churn-risk">Churn Risk</option>
            <option value="feature-adoption">Feature Adoption</option>
          </select>
          <button onClick={handleExport} title="Export as CSV">
            📥 Export
          </button>
        </div>
      </div>

      {loading ? (
        <div className={styles.loading}>Loading insights...</div>
      ) : insights.length === 0 ? (
        <div className={styles.empty}>No insights available</div>
      ) : (
        <div className={styles.cards}>
          {insights.map((insight, idx) => (
            <InsightCard
              key={insight.id || idx}
              insight={insight}
              onAction={() => handleAction(insight)}
              onShare={() => handleShare(insight)}
              severityColor={getSeverityColor(insight.severity)}
            />
          ))}
        </div>
      )}

      <div className={styles.footer}>
        <p>Last updated: {new Date().toLocaleTimeString()}</p>
        <p>Insights refresh every 5 minutes</p>
      </div>
    </div>
  );
}

/**
 * InsightCard — individual insight display
 */
function InsightCard({ insight, onAction, onShare, severityColor }) {
  return (
    <div
      className={`${styles.card} ${styles[`card--${insight.type}`]}`}
      style={{ borderLeftColor: severityColor }}
    >
      <div className={styles.cardHeader}>
        <h3>{insight.title}</h3>
        <span className={styles.badge} style={{ backgroundColor: severityColor }}>
          {insight.severity}
        </span>
      </div>

      <p className={styles.description}>{insight.description}</p>

      <div className={styles.metric}>
        <span>Metric:</span> <strong>{insight.metric}</strong>
      </div>

      <div className={styles.actions}>
        {insight.actionable && (
          <button className={styles.btn} onClick={onAction}>
            🎯 Take Action
          </button>
        )}
        <button className={styles.btn} onClick={onShare}>
          📤 Share
        </button>
      </div>
    </div>
  );
}

export default InsightsPanel;
