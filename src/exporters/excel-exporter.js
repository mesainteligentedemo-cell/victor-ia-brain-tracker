/**
 * Excel Exporter Module
 * Exports Brain Tracker data to Excel with formatting, charts, and pivot tables
 * Uses: ExcelJS for formatting + formulas
 */

class ExcelExporter {
  constructor() {
    this.ExcelJS = null;
  }

  /**
   * Initialize ExcelJS dynamically (lazy load)
   */
  async init() {
    if (!this.ExcelJS) {
      try {
        this.ExcelJS = require('exceljs');
      } catch (e) {
        throw new Error('ExcelJS not installed. Run: npm install exceljs');
      }
    }
  }

  /**
   * Main export function
   * @param {Object} data - { entries: [], stats: {}, insights: {} }
   * @param {Object} options - { includeCharts: true, includePivot: true, dateRange: null }
   * @returns {Promise<Buffer>} Excel file buffer
   */
  async export(data, options = {}) {
    await this.init();

    const defaults = {
      includeCharts: true,
      includePivot: true,
      dateRange: null,
    };

    const opts = { ...defaults, ...options };

    const workbook = new this.ExcelJS.Workbook();

    // Sheet 1: Raw Data
    this._createDataSheet(workbook, data.entries);

    // Sheet 2: Summary Stats
    this._createSummarySheet(workbook, data.stats, data.insights);

    // Sheet 3: Charts (if enabled)
    if (opts.includeCharts) {
      this._createChartsSheet(workbook, data.entries, data.stats);
    }

    // Sheet 4: Pivot Table (if enabled)
    if (opts.includePivot) {
      this._createPivotSheet(workbook, data.entries);
    }

    // Generate and return buffer
    const buffer = await workbook.xlsx.writeBuffer();
    return buffer;
  }

  /**
   * Create Data sheet with all raw entries
   */
  _createDataSheet(workbook, entries) {
    const sheet = workbook.addWorksheet('Data', {
      properties: { defaultColWidth: 15 },
    });

    // Headers
    const headers = [
      'Date',
      'Mood',
      'Attention',
      'Sleep Quality',
      'Exercise',
      'Medication',
      'Notes',
      'Tags',
    ];

    sheet.addRow(headers);
    const headerRow = sheet.getRow(1);
    headerRow.fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FF1a1a1a' },
    };
    headerRow.font = { bold: true, color: { argb: 'FFFFFFFF' } };
    headerRow.alignment = { horizontal: 'center', vertical: 'center' };

    // Data rows
    entries.forEach((entry) => {
      sheet.addRow([
        entry.date ? new Date(entry.date).toISOString().split('T')[0] : '',
        entry.mood || '',
        entry.attention || '',
        entry.sleepQuality || '',
        entry.exercise ? 'Yes' : 'No',
        entry.medication ? 'Yes' : 'No',
        entry.notes || '',
        entry.tags ? entry.tags.join('; ') : '',
      ]);
    });

    // Autofit columns
    sheet.columns.forEach((col) => {
      col.width = Math.min(Math.max(col.header.length, 12), 30);
    });

    // Freeze header row
    sheet.freezePane = 'A2';
  }

  /**
   * Create Summary sheet with stats and insights
   */
  _createSummarySheet(workbook, stats, insights) {
    const sheet = workbook.addWorksheet('Summary');

    const data = [
      ['Brain Tracker — Export Report', '', ''],
      ['', '', ''],
      ['STATISTICS', '', ''],
      ['Total Entries', stats.totalEntries || 0, ''],
      ['Average Mood', `${(stats.avgMood || 0).toFixed(1)}/10`, ''],
      ['Average Attention', `${(stats.avgAttention || 0).toFixed(1)}/10`, ''],
      ['Average Sleep Quality', `${(stats.avgSleepQuality || 0).toFixed(1)}/10`, ''],
      ['Medication Compliance', `${(stats.medicationCompliance || 0).toFixed(1)}%`, ''],
      ['Exercise Days', stats.exerciseDays || 0, ''],
      ['', '', ''],
      ['INSIGHTS', '', ''],
      [
        'Best Day',
        insights.bestDay
          ? new Date(insights.bestDay.date).toLocaleDateString()
          : 'N/A',
        '',
      ],
      [
        'Worst Day',
        insights.worstDay
          ? new Date(insights.worstDay.date).toLocaleDateString()
          : 'N/A',
        '',
      ],
      ['Trend', insights.trend || 'Stable', ''],
      ['', '', ''],
      ['CORRELATIONS', '', ''],
      ['Sleep vs Mood', `${(insights.sleepMoodCorr || 0).toFixed(2)}`, ''],
      ['Exercise vs Energy', `${(insights.exerciseEnergyCorr || 0).toFixed(2)}`, ''],
      ['Medication vs Mood', `${(insights.medicationMoodCorr || 0).toFixed(2)}`, ''],
    ];

    sheet.addRows(data);

    // Format title
    sheet.getRow(1).font = { bold: true, size: 16 };
    sheet.getRow(1).fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FF2a9d8f' },
    };
    sheet.getRow(1).font.color = { argb: 'FFFFFFFF' };

    // Format section headers
    [3, 11, 16].forEach((rowNum) => {
      sheet.getRow(rowNum).font = { bold: true, size: 12 };
      sheet.getRow(rowNum).fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FFe9ecef' },
      };
    });

    // Autofit columns
    sheet.columns[0].width = 25;
    sheet.columns[1].width = 25;
  }

  /**
   * Create Charts sheet with embedded analysis
   */
  _createChartsSheet(workbook, entries, stats) {
    const sheet = workbook.addWorksheet('Analysis');

    // Add summary data for charts
    sheet.addRow(['MOOD TREND (Last 30 days)']);
    sheet.addRow(['Date', 'Mood Value']);

    const last30 = entries.slice(-30);
    last30.forEach((entry) => {
      sheet.addRow([
        entry.date ? new Date(entry.date).toISOString().split('T')[0] : '',
        entry.mood || 5,
      ]);
    });

    // Line chart for mood trend
    const moodChart = workbook.addChart(this.ExcelJS.LineChart);
    moodChart.title = 'Mood Trend (Last 30 Days)';
    moodChart.addSeries({
      name: 'Mood',
      ref: `'Analysis'!B3:B${Math.min(33, last30.length + 2)}`,
      xAxisRef: `'Analysis'!A3:A${Math.min(33, last30.length + 2)}`,
    });
    moodChart.setSize({ width: 600, height: 300 });
    moodChart.yAxis.scaling = { minVal: 0, maxVal: 10 };

    sheet.addChart(moodChart, 'A35');

    // Distribution stats
    const startRow = Math.min(40, last30.length + 35);
    sheet.addRow([]);
    sheet.addRow(['MOOD DISTRIBUTION']);
    sheet.addRow(['Range', 'Count']);

    const moodRanges = {
      'Very Low (1-3)': entries.filter((e) => e.mood <= 3).length,
      'Low (4-5)': entries.filter((e) => e.mood > 3 && e.mood <= 5).length,
      'Medium (6-7)': entries.filter((e) => e.mood > 5 && e.mood <= 7).length,
      'High (8-9)': entries.filter((e) => e.mood > 7 && e.mood <= 9).length,
      'Very High (10)': entries.filter((e) => e.mood === 10).length,
    };

    Object.entries(moodRanges).forEach(([range, count]) => {
      sheet.addRow([range, count]);
    });

    sheet.columns[0].width = 20;
    sheet.columns[1].width = 15;
  }

  /**
   * Create Pivot Table sheet (summary by mood level)
   */
  _createPivotSheet(workbook, entries) {
    const sheet = workbook.addWorksheet('Pivot Summary');

    sheet.addRow(['Mood Level', 'Count', 'Avg Attention', 'Avg Sleep', 'Exercise %']);

    const moods = [
      { label: 'Very Low (1-3)', min: 1, max: 3 },
      { label: 'Low (4-5)', min: 4, max: 5 },
      { label: 'Medium (6-7)', min: 6, max: 7 },
      { label: 'High (8-9)', min: 8, max: 9 },
      { label: 'Very High (10)', min: 10, max: 10 },
    ];

    moods.forEach((mood) => {
      const filtered = entries.filter(
        (e) => e.mood >= mood.min && e.mood <= mood.max
      );

      if (filtered.length === 0) {
        sheet.addRow([mood.label, 0, 0, 0, 0]);
        return;
      }

      const avgAttention =
        filtered.reduce((sum, e) => sum + (e.attention || 0), 0) / filtered.length;
      const avgSleep =
        filtered.reduce((sum, e) => sum + (e.sleepQuality || 0), 0) /
        filtered.length;
      const exerciseCount = filtered.filter((e) => e.exercise).length;
      const exercisePercent = (exerciseCount / filtered.length) * 100;

      sheet.addRow([
        mood.label,
        filtered.length,
        avgAttention.toFixed(1),
        avgSleep.toFixed(1),
        exercisePercent.toFixed(1),
      ]);
    });

    // Format header
    const headerRow = sheet.getRow(1);
    headerRow.fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FF1a1a1a' },
    };
    headerRow.font = { bold: true, color: { argb: 'FFFFFFFF' } };

    sheet.columns.forEach((col) => {
      col.width = 18;
    });
  }

  /**
   * Export to file (helper for Node.js environment)
   */
  async exportToFile(data, filePath, options = {}) {
    const buffer = await this.export(data, options);
    const fs = require('fs');
    fs.writeFileSync(filePath, buffer);
    return filePath;
  }
}

module.exports = ExcelExporter;
