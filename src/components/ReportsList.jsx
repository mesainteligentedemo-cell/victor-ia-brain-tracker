/**
 * ReportsList.jsx
 * Displays saved reports with scheduling status, controls
 * Includes table view with edit/delete/export actions
 */

import React, { useState, useEffect, useCallback } from 'react';
import styles from './ReportsList.module.css';

export function ReportsList() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sortBy, setSortBy] = useState('date-desc');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedReports, setSelectedReports] = useState(new Set());

  useEffect(() => {
    fetchReports();
  }, [sortBy, filterStatus]);

  async function fetchReports() {
    try {
      setLoading(true);
      const res = await fetch(`/api/reports?sort=${sortBy}&status=${filterStatus}`);
      if (!res.ok) throw new Error('Failed to fetch reports');
      const data = await res.json();
      setReports(data.reports || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const handleSelectReport = useCallback((reportId) => {
    setSelectedReports((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(reportId)) {
        newSet.delete(reportId);
      } else {
        newSet.add(reportId);
      }
      return newSet;
    });
  }, []);

  const handleSelectAll = useCallback(() => {
    if (selectedReports.size === reports.length) {
      setSelectedReports(new Set());
    } else {
      setSelectedReports(new Set(reports.map((r) => r.id)));
    }
  }, [reports, selectedReports.size]);

  const handleDeleteReport = useCallback(
    async (reportId) => {
      if (!window.confirm('Are you sure you want to delete this report?')) {
        return;
      }

      try {
        const res = await fetch(`/api/reports/${reportId}`, {
          method: 'DELETE',
        });
        if (!res.ok) throw new Error('Failed to delete report');
        setReports((prev) => prev.filter((r) => r.id !== reportId));
        selectedReports.delete(reportId);
      } catch (err) {
        console.error('Error deleting report:', err);
        alert('Failed to delete report');
      }
    },
    [selectedReports]
  );

  const handleExportReport = useCallback(async (reportId, format = 'pdf') => {
    try {
      const res = await fetch(`/api/reports/${reportId}/export?format=${format}`);
      if (!res.ok) throw new Error('Failed to export report');

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `report-${reportId}-${new Date().toISOString().split('T')[0]}.${format === 'pdf' ? 'pdf' : 'csv'}`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Error exporting report:', err);
      alert('Failed to export report');
    }
  }, []);

  const handleShareReport = useCallback(async (report) => {
    try {
      const shareUrl = `${window.location.origin}/reports/${report.id}`;
      if (navigator.share) {
        await navigator.share({
          title: report.name,
          text: report.description,
          url: shareUrl,
        });
      } else {
        // Fallback: copy to clipboard
        await navigator.clipboard.writeText(shareUrl);
        alert('Report link copied to clipboard');
      }
    } catch (err) {
      console.error('Error sharing report:', err);
    }
  }, []);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusBadgeClass = (status) => {
    return {
      active: styles.statusActive,
      paused: styles.statusPaused,
      failed: styles.statusFailed,
    }[status] || styles.statusActive;
  };

  const getNextRunLabel = (nextRun) => {
    if (!nextRun) return 'Never';
    const date = new Date(nextRun);
    const now = new Date();
    const diff = date.getTime() - now.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));

    if (hours < 1) return 'Soon';
    if (hours < 24) return `In ${hours}h`;
    const days = Math.floor(hours / 24);
    return `In ${days}d`;
  };

  if (error) {
    return (
      <div className={styles.container}>
        <div className={styles.error}>
          <div className={styles.errorIcon}>⚠️</div>
          <p>Error loading reports: {error}</p>
          <button className={styles.retryButton} onClick={() => fetchReports()}>
            🔄 Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Saved Reports</h1>
          <p className={styles.subtitle}>
            Manage your custom reports and scheduled deliveries
          </p>
        </div>
        <a href="/reports/create" className={styles.createButton}>
          ➕ Create Report
        </a>
      </div>

      {/* Controls */}
      <div className={styles.controls}>
        <div className={styles.filterGroup}>
          <label htmlFor="statusFilter" className={styles.label}>
            Status
          </label>
          <select
            id="statusFilter"
            className={styles.select}
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="all">All Reports</option>
            <option value="active">Active</option>
            <option value="paused">Paused</option>
            <option value="failed">Failed</option>
          </select>
        </div>

        <div className={styles.filterGroup}>
          <label htmlFor="sortBy" className={styles.label}>
            Sort By
          </label>
          <select
            id="sortBy"
            className={styles.select}
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="date-desc">Newest First</option>
            <option value="date-asc">Oldest First</option>
            <option value="name-asc">Name (A-Z)</option>
            <option value="name-desc">Name (Z-A)</option>
            <option value="usage-desc">Most Used</option>
          </select>
        </div>

        {selectedReports.size > 0 && (
          <div className={styles.bulkActions}>
            <span className={styles.selectionCount}>
              {selectedReports.size} selected
            </span>
            <button
              className={styles.deleteButton}
              onClick={() => {
                if (window.confirm('Delete selected reports?')) {
                  selectedReports.forEach((id) => handleDeleteReport(id));
                }
              }}
            >
              🗑️ Delete
            </button>
          </div>
        )}
      </div>

      {/* Reports Table */}
      {loading ? (
        <div className={styles.loadingState}>
          <div className={styles.spinner} />
          <p>Loading reports...</p>
        </div>
      ) : reports.length === 0 ? (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>📊</div>
          <h2>No reports yet</h2>
          <p>Create your first custom report to get started</p>
          <a href="/reports/create" className={styles.emptyButton}>
            Create Report
          </a>
        </div>
      ) : (
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th className={styles.checkboxColumn}>
                  <input
                    type="checkbox"
                    checked={selectedReports.size === reports.length && reports.length > 0}
                    onChange={handleSelectAll}
                    aria-label="Select all reports"
                  />
                </th>
                <th>Report Name</th>
                <th>Metrics</th>
                <th>Status</th>
                <th>Last Run</th>
                <th>Next Run</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((report) => (
                <tr key={report.id} className={styles.tableRow}>
                  <td className={styles.checkboxColumn}>
                    <input
                      type="checkbox"
                      checked={selectedReports.has(report.id)}
                      onChange={() => handleSelectReport(report.id)}
                      aria-label={`Select ${report.name}`}
                    />
                  </td>
                  <td className={styles.nameCell}>
                    <div className={styles.reportInfo}>
                      <a href={`/reports/${report.id}`} className={styles.reportName}>
                        {report.name}
                      </a>
                      {report.description && (
                        <p className={styles.reportDesc}>{report.description}</p>
                      )}
                    </div>
                  </td>
                  <td className={styles.metricsCell}>
                    <div className={styles.metricsTags}>
                      {report.metrics.slice(0, 2).map((metric) => (
                        <span key={metric} className={styles.metricTag}>
                          {metric}
                        </span>
                      ))}
                      {report.metrics.length > 2 && (
                        <span className={styles.metricMore}>
                          +{report.metrics.length - 2}
                        </span>
                      )}
                    </div>
                  </td>
                  <td>
                    <span className={`${styles.badge} ${getStatusBadgeClass(report.status)}`}>
                      {report.status}
                    </span>
                  </td>
                  <td className={styles.dateCell}>
                    {report.lastRun ? (
                      <div className={styles.timeInfo}>
                        <div>{formatDate(report.lastRun)}</div>
                        <div className={styles.timeSmall}>{formatTime(report.lastRun)}</div>
                      </div>
                    ) : (
                      <span className={styles.muted}>—</span>
                    )}
                  </td>
                  <td className={styles.dateCell}>
                    {report.nextRun ? (
                      <div className={styles.timeInfo}>
                        <div>{getNextRunLabel(report.nextRun)}</div>
                        <div className={styles.timeSmall}>{formatDate(report.nextRun)}</div>
                      </div>
                    ) : (
                      <span className={styles.muted}>—</span>
                    )}
                  </td>
                  <td className={styles.dateCell}>
                    <div className={styles.timeInfo}>
                      <div>{formatDate(report.createdAt)}</div>
                    </div>
                  </td>
                  <td>
                    <div className={styles.actions}>
                      <button
                        className={styles.actionBtn}
                        onClick={() => handleExportReport(report.id, 'pdf')}
                        title="Export as PDF"
                        aria-label={`Export ${report.name} as PDF`}
                      >
                        📄
                      </button>
                      <button
                        className={styles.actionBtn}
                        onClick={() => handleExportReport(report.id, 'csv')}
                        title="Export as CSV"
                        aria-label={`Export ${report.name} as CSV`}
                      >
                        📊
                      </button>
                      <button
                        className={styles.actionBtn}
                        onClick={() => handleShareReport(report)}
                        title="Share report"
                        aria-label={`Share ${report.name}`}
                      >
                        📤
                      </button>
                      <a
                        href={`/reports/${report.id}/edit`}
                        className={styles.actionBtn}
                        title="Edit report"
                      >
                        ✏️
                      </a>
                      <button
                        className={`${styles.actionBtn} ${styles.actionBtnDelete}`}
                        onClick={() => handleDeleteReport(report.id)}
                        title="Delete report"
                        aria-label={`Delete ${report.name}`}
                      >
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      {reports.length > 0 && (
        <div className={styles.footer}>
          <p className={styles.footerText}>
            Showing {reports.length} report{reports.length !== 1 ? 's' : ''}
          </p>
        </div>
      )}
    </div>
  );
}

export default ReportsList;
