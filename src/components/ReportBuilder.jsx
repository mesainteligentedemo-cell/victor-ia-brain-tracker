/**
 * ReportBuilder.jsx
 * Custom report creation interface with metric selector, filters, chart preview
 * Luxury dark SaaS design, fully accessible (WCAG AA)
 */

import React, { useState, useCallback } from 'react';
import styles from './ReportBuilder.module.css';

const AVAILABLE_METRICS = [
  { id: 'users-active', label: 'Active Users', category: 'User Metrics' },
  { id: 'engagement-rate', label: 'Engagement Rate', category: 'User Metrics' },
  { id: 'feature-adoption', label: 'Feature Adoption', category: 'Feature Metrics' },
  { id: 'churn-risk', label: 'Churn Risk Score', category: 'Prediction' },
  { id: 'revenue-mrr', label: 'Monthly Recurring Revenue', category: 'Revenue' },
  { id: 'accessibility-usage', label: 'A11y Features Used', category: 'Accessibility' },
  { id: 'error-rate', label: 'Error Rate', category: 'Performance' },
  { id: 'session-duration', label: 'Avg Session Duration', category: 'User Metrics' },
];

const CHART_TYPES = [
  { id: 'line', label: 'Line Chart', icon: '📈' },
  { id: 'bar', label: 'Bar Chart', icon: '📊' },
  { id: 'pie', label: 'Pie Chart', icon: '🥧' },
  { id: 'area', label: 'Area Chart', icon: '🏔️' },
];

export function ReportBuilder() {
  const [selectedMetrics, setSelectedMetrics] = useState([]);
  const [chartType, setChartType] = useState('line');
  const [dateRange, setDateRange] = useState('30d');
  const [segments, setSegments] = useState('all');
  const [reportName, setReportName] = useState('');
  const [reportDescription, setReportDescription] = useState('');
  const [isScheduled, setIsScheduled] = useState(false);
  const [scheduleFrequency, setScheduleFrequency] = useState('weekly');
  const [saveLoading, setSaveLoading] = useState(false);
  const [previewLoading, setPreviewLoading] = useState(false);

  const handleMetricToggle = useCallback((metricId) => {
    setSelectedMetrics((prev) =>
      prev.includes(metricId)
        ? prev.filter((id) => id !== metricId)
        : [...prev, metricId]
    );
  }, []);

  const handleClearMetrics = useCallback(() => {
    setSelectedMetrics([]);
  }, []);

  const handleGeneratePreview = useCallback(async () => {
    if (selectedMetrics.length === 0) {
      alert('Please select at least one metric');
      return;
    }

    setPreviewLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log('Preview generated:', {
        metrics: selectedMetrics,
        chartType,
        dateRange,
        segments,
      });
    } catch (err) {
      console.error('Failed to generate preview:', err);
    } finally {
      setPreviewLoading(false);
    }
  }, [selectedMetrics, chartType, dateRange, segments]);

  const handleSaveReport = useCallback(async () => {
    if (!reportName.trim()) {
      alert('Please enter a report name');
      return;
    }

    if (selectedMetrics.length === 0) {
      alert('Please select at least one metric');
      return;
    }

    setSaveLoading(true);
    try {
      const payload = {
        name: reportName,
        description: reportDescription,
        metrics: selectedMetrics,
        chartType,
        dateRange,
        segments,
        scheduled: isScheduled,
        scheduleFrequency: isScheduled ? scheduleFrequency : null,
      };

      const res = await fetch('/api/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error('Failed to save report');

      const data = await res.json();
      console.log('Report saved:', data);
      alert(`Report "${reportName}" saved successfully!`);

      // Reset form
      setReportName('');
      setReportDescription('');
      setSelectedMetrics([]);
      setChartType('line');
      setDateRange('30d');
      setSegments('all');
      setIsScheduled(false);
    } catch (err) {
      console.error('Error saving report:', err);
      alert('Failed to save report. Please try again.');
    } finally {
      setSaveLoading(false);
    }
  }, [
    reportName,
    reportDescription,
    selectedMetrics,
    chartType,
    dateRange,
    segments,
    isScheduled,
    scheduleFrequency,
  ]);

  const groupedMetrics = AVAILABLE_METRICS.reduce((acc, metric) => {
    const category = metric.category;
    if (!acc[category]) acc[category] = [];
    acc[category].push(metric);
    return acc;
  }, {});

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Create Custom Report</h1>
          <p className={styles.subtitle}>
            Select metrics, configure filters, and schedule recurring reports
          </p>
        </div>
      </div>

      {/* Main Grid */}
      <div className={styles.grid}>
        {/* Left Panel - Report Configuration */}
        <div className={styles.configPanel}>
          {/* Report Name */}
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Report Details</h2>
            <div className={styles.formGroup}>
              <label htmlFor="reportName" className={styles.label}>
                Report Name
              </label>
              <input
                id="reportName"
                type="text"
                className={styles.input}
                placeholder="e.g., Monthly User Growth Report"
                value={reportName}
                onChange={(e) => setReportName(e.target.value)}
              />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="reportDesc" className={styles.label}>
                Description
              </label>
              <textarea
                id="reportDesc"
                className={styles.textarea}
                placeholder="Optional description of what this report tracks"
                rows="3"
                value={reportDescription}
                onChange={(e) => setReportDescription(e.target.value)}
              />
            </div>
          </div>

          {/* Metric Selector */}
          <div className={styles.section}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Select Metrics</h2>
              {selectedMetrics.length > 0 && (
                <button
                  className={styles.clearButton}
                  onClick={handleClearMetrics}
                  aria-label="Clear all selected metrics"
                >
                  Clear ({selectedMetrics.length})
                </button>
              )}
            </div>

            <div className={styles.metricsGrid}>
              {Object.entries(groupedMetrics).map(([category, metrics]) => (
                <div key={category} className={styles.metricCategory}>
                  <h3 className={styles.categoryLabel}>{category}</h3>
                  {metrics.map((metric) => (
                    <label
                      key={metric.id}
                      className={`${styles.metricCheckbox} ${
                        selectedMetrics.includes(metric.id)
                          ? styles.metricCheckboxActive
                          : ''
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={selectedMetrics.includes(metric.id)}
                        onChange={() => handleMetricToggle(metric.id)}
                        aria-label={`Select ${metric.label}`}
                      />
                      <span className={styles.metricLabel}>{metric.label}</span>
                    </label>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Chart Type */}
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Chart Type</h2>
            <div className={styles.chartTypeGrid}>
              {CHART_TYPES.map((chart) => (
                <button
                  key={chart.id}
                  className={`${styles.chartTypeBtn} ${
                    chartType === chart.id ? styles.chartTypeBtnActive : ''
                  }`}
                  onClick={() => setChartType(chart.id)}
                  title={chart.label}
                  aria-pressed={chartType === chart.id}
                >
                  <span className={styles.chartTypeIcon}>{chart.icon}</span>
                  <span className={styles.chartTypeLabel}>{chart.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Filters */}
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Filters</h2>
            <div className={styles.filterGroup}>
              <label htmlFor="dateRange" className={styles.label}>
                Date Range
              </label>
              <select
                id="dateRange"
                className={styles.select}
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
              >
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
                <option value="365d">Last year</option>
                <option value="custom">Custom range</option>
              </select>
            </div>

            <div className={styles.filterGroup}>
              <label htmlFor="segments" className={styles.label}>
                User Segment
              </label>
              <select
                id="segments"
                className={styles.select}
                value={segments}
                onChange={(e) => setSegments(e.target.value)}
              >
                <option value="all">All Users</option>
                <option value="premium">Premium Users</option>
                <option value="free">Free Users</option>
                <option value="new">New Users (7d)</option>
                <option value="active">Active (24h)</option>
              </select>
            </div>
          </div>

          {/* Schedule */}
          <div className={styles.section}>
            <div className={styles.scheduleHeader}>
              <h2 className={styles.sectionTitle}>Schedule Report</h2>
              <label className={styles.toggleLabel}>
                <input
                  type="checkbox"
                  checked={isScheduled}
                  onChange={(e) => setIsScheduled(e.target.checked)}
                  aria-label="Enable scheduled reports"
                />
                <span>Enable scheduling</span>
              </label>
            </div>

            {isScheduled && (
              <div className={styles.filterGroup}>
                <label htmlFor="scheduleFreq" className={styles.label}>
                  Frequency
                </label>
                <select
                  id="scheduleFreq"
                  className={styles.select}
                  value={scheduleFrequency}
                  onChange={(e) => setScheduleFrequency(e.target.value)}
                >
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly (Monday)</option>
                  <option value="biweekly">Bi-weekly</option>
                  <option value="monthly">Monthly</option>
                </select>
              </div>
            )}
          </div>
        </div>

        {/* Right Panel - Preview */}
        <div className={styles.previewPanel}>
          <div className={styles.previewHeader}>
            <h2 className={styles.previewTitle}>Live Preview</h2>
            <button
              className={styles.previewButton}
              onClick={handleGeneratePreview}
              disabled={selectedMetrics.length === 0 || previewLoading}
              aria-label="Generate chart preview"
            >
              {previewLoading ? '⏳ Generating...' : '👁️ Preview'}
            </button>
          </div>

          <div className={styles.chartPreview}>
            {selectedMetrics.length === 0 ? (
              <div className={styles.emptyState}>
                <div className={styles.emptyIcon}>📊</div>
                <p>Select metrics to see a preview</p>
              </div>
            ) : previewLoading ? (
              <div className={styles.loadingState}>
                <div className={styles.spinner} />
                <p>Generating preview...</p>
              </div>
            ) : (
              <div className={styles.chartPlaceholder}>
                <svg viewBox="0 0 400 250" className={styles.chartSvg}>
                  {/* Simple chart visualization */}
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="rgba(0, 217, 255, 0.3)" />
                      <stop offset="100%" stopColor="rgba(0, 217, 255, 0.05)" />
                    </linearGradient>
                  </defs>

                  {/* Grid */}
                  {[0, 1, 2, 3, 4].map((i) => (
                    <line
                      key={`h-${i}`}
                      x1="40"
                      y1={50 + i * 40}
                      x2="390"
                      y2={50 + i * 40}
                      stroke="rgba(255,255,255,0.05)"
                      strokeWidth="1"
                    />
                  ))}

                  {/* Area */}
                  <path
                    d="M 40 180 L 110 130 L 180 100 L 250 120 L 320 80 L 390 100 L 390 220 L 40 220 Z"
                    fill="url(#gradient)"
                  />

                  {/* Line */}
                  <polyline
                    points="40,180 110,130 180,100 250,120 320,80 390,100"
                    fill="none"
                    stroke="#00d9ff"
                    strokeWidth="2"
                  />

                  {/* Data points */}
                  {[
                    { x: 40, y: 180 },
                    { x: 110, y: 130 },
                    { x: 180, y: 100 },
                    { x: 250, y: 120 },
                    { x: 320, y: 80 },
                    { x: 390, y: 100 },
                  ].map((point, i) => (
                    <circle
                      key={i}
                      cx={point.x}
                      cy={point.y}
                      r="3"
                      fill="#00d9ff"
                    />
                  ))}

                  {/* Axes */}
                  <line x1="40" y1="220" x2="390" y2="220" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                  <line x1="40" y1="50" x2="40" y2="220" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                </svg>

                <div className={styles.chartStats}>
                  <div className={styles.stat}>
                    <span className={styles.statLabel}>Selected Metrics</span>
                    <span className={styles.statValue}>{selectedMetrics.length}</span>
                  </div>
                  <div className={styles.stat}>
                    <span className={styles.statLabel}>Chart Type</span>
                    <span className={styles.statValue}>{chartType}</span>
                  </div>
                  <div className={styles.stat}>
                    <span className={styles.statLabel}>Time Range</span>
                    <span className={styles.statValue}>{dateRange}</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Save Button */}
          <div className={styles.buttonGroup}>
            <button
              className={styles.saveButton}
              onClick={handleSaveReport}
              disabled={
                !reportName.trim() || selectedMetrics.length === 0 || saveLoading
              }
              aria-label="Save report"
            >
              {saveLoading ? '💾 Saving...' : '✅ Save Report'}
            </button>
            <button
              className={styles.secondaryButton}
              onClick={() => {
                setReportName('');
                setReportDescription('');
                setSelectedMetrics([]);
                setChartType('line');
                setDateRange('30d');
                setSegments('all');
                setIsScheduled(false);
              }}
              aria-label="Clear form"
            >
              🔄 Clear
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ReportBuilder;
