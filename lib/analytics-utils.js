/**
 * Analytics Utilities
 * Export, reporting, and data processing functions
 */

import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

/**
 * Generate PDF Report
 */
export function generatePDFReport(analyticsData, period) {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  // Header
  doc.setFontSize(20);
  doc.text('Brain Tracker Analytics Report', 10, 15);

  doc.setFontSize(11);
  doc.setTextColor(100, 100, 100);
  doc.text(`Period: ${period} | Generated: ${new Date().toLocaleDateString()}`, 10, 25);

  let yPos = 35;

  // Executive Summary
  doc.setFontSize(14);
  doc.setTextColor(0, 0, 0);
  doc.text('Executive Summary', 10, yPos);
  yPos += 8;

  doc.setFontSize(10);
  const summary = [
    `Active Users: ${analyticsData.users.activeUsers.toLocaleString()}`,
    `Engagement Rate: ${analyticsData.users.engagementRate}%`,
    `Total Sessions: ${analyticsData.users.sessions.toLocaleString()}`,
    `New Users: ${analyticsData.users.newUsers.toLocaleString()}`,
    `Error Count: ${analyticsData.errors.total}`,
    `Avg Session Duration: ${analyticsData.users.avgSessionDuration.toFixed(2)} min`
  ];

  summary.forEach(line => {
    doc.text(line, 15, yPos);
    yPos += 6;
  });

  yPos += 6;

  // Key Metrics Table
  doc.setFontSize(12);
  doc.text('Key Metrics by Source', 10, yPos);
  yPos += 8;

  const sourceData = Object.entries(analyticsData.users.sources).map(([source, data]) => [
    source.charAt(0).toUpperCase() + source.slice(1),
    data.users.toLocaleString(),
    data.sessions.toLocaleString(),
    `${data.change > 0 ? '+' : ''}${data.change}%`
  ]);

  autoTable(doc, {
    head: [['Source', 'Users', 'Sessions', 'Change']],
    body: sourceData,
    startY: yPos,
    styles: {
      fontSize: 9,
      cellPadding: 4
    },
    headStyles: {
      fillColor: [59, 130, 246],
      textColor: 255
    }
  });

  yPos = doc.lastAutoTable.finalY + 10;

  // Feature Adoption
  doc.setFontSize(12);
  doc.text('Feature Adoption Rates', 10, yPos);
  yPos += 8;

  const featureData = Object.entries(analyticsData.features).map(([feature, adoption]) => [
    feature,
    `${adoption}%`,
    getAdoptionBar(adoption)
  ]);

  autoTable(doc, {
    head: [['Feature', 'Adoption', 'Progress']],
    body: featureData,
    startY: yPos,
    styles: {
      fontSize: 9,
      cellPadding: 4
    },
    headStyles: {
      fillColor: [168, 85, 247],
      textColor: 255
    }
  });

  yPos = doc.lastAutoTable.finalY + 10;

  // Error Summary
  doc.setFontSize(12);
  doc.text('Error Summary', 10, yPos);
  yPos += 8;

  const errorData = [
    ['Critical', analyticsData.errors.critical.toString()],
    ['Warning', analyticsData.errors.warning.toString()],
    ['Info', analyticsData.errors.info.toString()],
    ['Total', analyticsData.errors.total.toString()]
  ];

  autoTable(doc, {
    head: [['Severity', 'Count']],
    body: errorData,
    startY: yPos,
    styles: {
      fontSize: 9,
      cellPadding: 4
    },
    headStyles: {
      fillColor: [239, 68, 68],
      textColor: 255
    }
  });

  // Footer
  doc.setFontSize(8);
  doc.setTextColor(150, 150, 150);
  doc.text('Brain Tracker © 2026 - Confidential', 10, pageHeight - 10);

  return doc;
}

/**
 * Generate CSV Data
 */
export function generateCSV(analyticsData) {
  let csv = 'Brain Tracker Analytics Export\n';
  csv += `Generated: ${new Date().toISOString()}\n\n`;

  csv += 'KEY METRICS\n';
  csv += 'Metric,Value\n';
  csv += `Active Users,${analyticsData.users.activeUsers}\n`;
  csv += `Engagement Rate,${analyticsData.users.engagementRate}%\n`;
  csv += `Sessions,${analyticsData.users.sessions}\n`;
  csv += `Total Users,${analyticsData.users.totalUsers}\n`;
  csv += `New Users,${analyticsData.users.newUsers}\n`;
  csv += `Avg Session Duration,${analyticsData.users.avgSessionDuration}\n\n`;

  csv += 'TRAFFIC SOURCES\n';
  csv += 'Source,Users,Sessions,Change %\n';
  Object.entries(analyticsData.users.sources).forEach(([source, data]) => {
    csv += `${source},${data.users},${data.sessions},${data.change}\n`;
  });

  csv += '\nFEATURE ADOPTION\n';
  csv += 'Feature,Adoption %\n';
  Object.entries(analyticsData.features).forEach(([feature, adoption]) => {
    csv += `${feature},${adoption}\n`;
  });

  csv += '\nERROR SUMMARY\n';
  csv += 'Severity,Count\n';
  csv += `Critical,${analyticsData.errors.critical}\n`;
  csv += `Warning,${analyticsData.errors.warning}\n`;
  csv += `Info,${analyticsData.errors.info}\n`;
  csv += `Total,${analyticsData.errors.total}\n`;

  return csv;
}

/**
 * Download CSV File
 */
export function downloadCSV(data, filename = 'analytics.csv') {
  const blob = new Blob([data], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Download PDF Report
 */
export function downloadPDF(doc, filename = 'analytics-report.pdf') {
  doc.save(filename);
}

/**
 * Format large numbers
 */
export function formatNumber(num) {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'k';
  }
  return num.toString();
}

/**
 * Calculate percentage change
 */
export function calculateChange(current, previous) {
  if (previous === 0) return 0;
  return Math.round(((current - previous) / previous) * 100);
}

/**
 * Get adoption progress bar (for PDF)
 */
function getAdoptionBar(percentage) {
  const filled = Math.round(percentage / 10);
  return '[' + '█'.repeat(filled) + '░'.repeat(10 - filled) + ']';
}

/**
 * Prepare data for Google Sheets export
 */
export function prepareForGoogleSheets(analyticsData) {
  return {
    values: [
      ['Brain Tracker Analytics', new Date().toISOString()],
      [],
      ['Key Metrics'],
      ['Metric', 'Value', 'Change %'],
      ['Active Users', analyticsData.users.activeUsers, '+12'],
      ['Engagement Rate', analyticsData.users.engagementRate + '%', '+5'],
      ['Sessions', analyticsData.users.sessions, '+8'],
      [],
      ['Traffic Sources'],
      ['Source', 'Users', 'Sessions', 'Change %'],
      ...Object.entries(analyticsData.users.sources).map(([source, data]) => [
        source,
        data.users,
        data.sessions,
        data.change
      ]),
      [],
      ['Feature Adoption'],
      ['Feature', 'Adoption %'],
      ...Object.entries(analyticsData.features).map(([feature, adoption]) => [
        feature,
        adoption
      ]),
      [],
      ['Errors'],
      ['Severity', 'Count'],
      ['Critical', analyticsData.errors.critical],
      ['Warning', analyticsData.errors.warning],
      ['Info', analyticsData.errors.info],
      ['Total', analyticsData.errors.total]
    ]
  };
}

/**
 * Schedule automatic daily report email
 */
export async function scheduleAutoReport(email, time = '09:00') {
  try {
    const response = await fetch('/api/analytics/schedule-report', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email,
        time,
        enabled: true
      })
    });

    return await response.json();
  } catch (error) {
    console.error('Schedule report error:', error);
    throw error;
  }
}

/**
 * Get data insights with AI
 */
export async function getDataInsights(analyticsData) {
  try {
    const response = await fetch('/api/analytics/insights', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(analyticsData)
    });

    return await response.json();
  } catch (error) {
    console.error('Insights fetch error:', error);
    return null;
  }
}

/**
 * Generate synthetic insights (fallback)
 */
export function generateSyntheticInsights(analyticsData) {
  const insights = [];

  // User growth insight
  if (analyticsData.users.newUsers > 100) {
    insights.push({
      type: 'positive',
      title: 'Strong User Growth',
      description: `${analyticsData.users.newUsers} new users this period. Keep promoting your best features.`,
      metric: 'newUsers'
    });
  }

  // Engagement insight
  if (analyticsData.users.engagementRate > 60) {
    insights.push({
      type: 'positive',
      title: 'High Engagement',
      description: `${analyticsData.users.engagementRate}% engagement rate indicates strong product-market fit.`,
      metric: 'engagement'
    });
  }

  // Error insight
  if (analyticsData.errors.total > 5) {
    insights.push({
      type: 'warning',
      title: 'Monitor Error Trends',
      description: `${analyticsData.errors.critical} critical errors detected. Review Sentry for details.`,
      metric: 'errors'
    });
  }

  // Accessibility insight
  const avgAdoption = Object.values(analyticsData.features).reduce((a, b) => a + b, 0) / Object.values(analyticsData.features).length;
  if (avgAdoption < 50) {
    insights.push({
      type: 'info',
      title: 'Improve Feature Adoption',
      description: `Average feature adoption is ${avgAdoption.toFixed(0)}%. Consider user education campaigns.`,
      metric: 'features'
    });
  }

  return insights;
}

/**
 * Compare periods
 */
export function comparePeriods(currentData, previousData) {
  return {
    activeUsers: {
      current: currentData.users.activeUsers,
      previous: previousData.users.activeUsers,
      change: calculateChange(currentData.users.activeUsers, previousData.users.activeUsers)
    },
    engagement: {
      current: currentData.users.engagementRate,
      previous: previousData.users.engagementRate,
      change: calculateChange(currentData.users.engagementRate, previousData.users.engagementRate)
    },
    errors: {
      current: currentData.errors.total,
      previous: previousData.errors.total,
      change: calculateChange(currentData.errors.total, previousData.errors.total)
    }
  };
}
