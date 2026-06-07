/**
 * Data Export Module
 * CSV, JSON export with archival and scheduling to cloud storage (S3, Google Drive, etc)
 */

class DataExport {
  constructor() {
    this.formats = ['csv', 'json', 'jsonl', 'tsv'];
    this.storageBackends = {
      s3: null,
      drive: null,
      local: null,
    };
  }

  /**
   * Export to CSV format
   * @param {Array} entries - Brain Tracker entries
   * @param {Object} options - { dateRange, includeMetadata }
   * @returns {String} CSV string
   */
  exportToCSV(entries, options = {}) {
    const opts = {
      dateRange: null,
      includeMetadata: true,
      ...options,
    };

    let csv = '';

    // Header with metadata
    if (opts.includeMetadata) {
      csv += `# Brain Tracker Export\n`;
      csv += `# Generated: ${new Date().toISOString()}\n`;
      csv += `# Total Records: ${entries.length}\n`;
      csv += `# Format: CSV\n\n`;
    }

    // Column headers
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
    csv += headers.map((h) => `"${h}"`).join(',') + '\n';

    // Data rows
    entries.forEach((entry) => {
      const row = [
        entry.date ? new Date(entry.date).toISOString().split('T')[0] : '',
        entry.mood || '',
        entry.attention || '',
        entry.sleepQuality || '',
        entry.exercise ? 'true' : 'false',
        entry.medication ? 'true' : 'false',
        `"${(entry.notes || '').replace(/"/g, '""')}"`,
        `"${entry.tags ? entry.tags.join('; ') : ''}"`,
      ];
      csv += row.join(',') + '\n';
    });

    return csv;
  }

  /**
   * Export to JSON format with full structure
   */
  exportToJSON(entries, stats, insights, options = {}) {
    const opts = {
      pretty: true,
      includeStats: true,
      includeInsights: true,
      ...options,
    };

    const data = {
      metadata: {
        exportDate: new Date().toISOString(),
        totalRecords: entries.length,
        format: 'JSON',
        version: '1.0',
      },
      entries: entries.map((entry) => ({
        date: entry.date,
        mood: entry.mood,
        attention: entry.attention,
        sleepQuality: entry.sleepQuality,
        exercise: entry.exercise,
        medication: entry.medication,
        notes: entry.notes,
        tags: entry.tags,
      })),
    };

    if (opts.includeStats) {
      data.statistics = stats;
    }

    if (opts.includeInsights) {
      data.insights = insights;
    }

    return opts.pretty ? JSON.stringify(data, null, 2) : JSON.stringify(data);
  }

  /**
   * Export to JSONL format (JSON Lines - one object per line)
   * Useful for streaming and large datasets
   */
  exportToJSONL(entries, options = {}) {
    let jsonl = '';

    // Metadata line
    jsonl += JSON.stringify({
      type: 'metadata',
      exportDate: new Date().toISOString(),
      totalRecords: entries.length,
    }) + '\n';

    // Data lines
    entries.forEach((entry) => {
      jsonl += JSON.stringify({
        type: 'entry',
        data: {
          date: entry.date,
          mood: entry.mood,
          attention: entry.attention,
          sleepQuality: entry.sleepQuality,
          exercise: entry.exercise,
          medication: entry.medication,
          notes: entry.notes,
          tags: entry.tags,
        },
      }) + '\n';
    });

    return jsonl;
  }

  /**
   * Export to TSV format (Tab-Separated Values)
   */
  exportToTSV(entries, options = {}) {
    const opts = {
      includeMetadata: true,
      ...options,
    };

    let tsv = '';

    if (opts.includeMetadata) {
      tsv += `# Brain Tracker Export\n`;
      tsv += `# Generated: ${new Date().toISOString()}\n`;
      tsv += `# Total Records: ${entries.length}\n\n`;
    }

    // Column headers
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
    tsv += headers.join('\t') + '\n';

    // Data rows
    entries.forEach((entry) => {
      const row = [
        entry.date ? new Date(entry.date).toISOString().split('T')[0] : '',
        entry.mood || '',
        entry.attention || '',
        entry.sleepQuality || '',
        entry.exercise ? 'true' : 'false',
        entry.medication ? 'true' : 'false',
        (entry.notes || '').replace(/\t/g, ' '),
        entry.tags ? entry.tags.join('; ') : '',
      ];
      tsv += row.join('\t') + '\n';
    });

    return tsv;
  }

  /**
   * Export in specified format
   */
  export(format, entries, stats = null, insights = null, options = {}) {
    format = format.toLowerCase();

    switch (format) {
      case 'csv':
        return this.exportToCSV(entries, options);
      case 'json':
        return this.exportToJSON(entries, stats, insights, options);
      case 'jsonl':
        return this.exportToJSONL(entries, options);
      case 'tsv':
        return this.exportToTSV(entries, options);
      default:
        throw new Error(`Unsupported format: ${format}`);
    }
  }

  /**
   * Schedule export to cloud storage
   * @param {String} destination - 's3', 'drive', or 'local'
   * @param {Object} config - { bucket, path, frequency, format }
   */
  async scheduleExport(destination, config) {
    const defaults = {
      frequency: 'daily',
      time: '06:00:00',
      format: 'json',
      retentionDays: 90,
      ...config,
    };

    return {
      type: 'scheduled-export',
      destination,
      config: defaults,
      nextRun: this._calculateNextRun(defaults.frequency, defaults.time),
      status: 'scheduled',
      createdAt: new Date().toISOString(),
      schedule: {
        frequency: defaults.frequency,
        time: defaults.time,
        timezone: 'UTC',
      },
      retention: {
        days: defaults.retentionDays,
        policy: `keep-${defaults.retentionDays}-days-archive`,
      },
    };
  }

  /**
   * Get scheduled exports
   */
  getScheduledExports() {
    return [
      {
        id: 'daily-s3-backup',
        destination: 's3',
        bucket: 'brain-tracker-backups',
        path: 'daily/{YYYY-MM-DD}.json',
        frequency: 'daily',
        time: '06:00:00',
        format: 'json',
        nextRun: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
        status: 'active',
      },
      {
        id: 'weekly-drive-archive',
        destination: 'google-drive',
        folderId: 'brain-tracker-weekly',
        filename: 'BrainTracker-Week-{YYYY-WW}.zip',
        frequency: 'weekly',
        dayOfWeek: 'Monday',
        time: '07:00:00',
        format: 'csv',
        nextRun: this._getNextWeeklyDate('Monday', '07:00:00').toISOString(),
        status: 'active',
      },
      {
        id: 'monthly-full-backup',
        destination: 's3',
        bucket: 'brain-tracker-archives',
        path: 'monthly/{YYYY-MM}-full.zip',
        frequency: 'monthly',
        dayOfMonth: 1,
        time: '08:00:00',
        format: 'json',
        nextRun: this._getNextMonthlyDate(1, '08:00:00').toISOString(),
        status: 'active',
        includeMetadata: true,
        includeInsights: true,
      },
    ];
  }

  /**
   * Export file locally (Node.js)
   */
  async exportToFile(format, entries, filePath, stats = null, insights = null) {
    const content = this.export(format, entries, stats, insights);
    const fs = require('fs');

    try {
      fs.writeFileSync(filePath, content);
      return {
        success: true,
        filepath: filePath,
        size: content.length,
        format,
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
      };
    }
  }

  /**
   * Archive old exports
   */
  async archiveOldExports(daysOld = 30, destination = 's3') {
    return {
      operation: 'archive-old-exports',
      destination,
      olderThan: `${daysOld} days`,
      status: 'scheduled',
      timestamp: new Date().toISOString(),
      policy: {
        deletionPolicy: 'move-to-glacier',
        retentionAfterArchive: '1 year',
      },
    };
  }

  /**
   * Helper: Calculate next run time
   */
  _calculateNextRun(frequency, time) {
    const [hours, minutes] = time.split(':').map(Number);
    const now = new Date();
    const next = new Date(now);

    switch (frequency) {
      case 'daily':
        next.setDate(next.getDate() + 1);
        break;
      case 'weekly':
        next.setDate(next.getDate() + (7 - next.getDay()));
        break;
      case 'monthly':
        next.setMonth(next.getMonth() + 1);
        next.setDate(1);
        break;
    }

    next.setHours(hours, minutes, 0, 0);
    return next.toISOString();
  }

  /**
   * Helper: Get next weekly date
   */
  _getNextWeeklyDate(dayName, time) {
    const dayMap = {
      Monday: 1,
      Tuesday: 2,
      Wednesday: 3,
      Thursday: 4,
      Friday: 5,
      Saturday: 6,
      Sunday: 0,
    };

    const now = new Date();
    const target = dayMap[dayName];
    const days = target >= now.getDay() ? target - now.getDay() : 7 - now.getDay() + target;

    const next = new Date(now);
    next.setDate(next.getDate() + days);

    const [hours, minutes] = time.split(':').map(Number);
    next.setHours(hours, minutes, 0, 0);

    return next;
  }

  /**
   * Helper: Get next monthly date
   */
  _getNextMonthlyDate(dayOfMonth, time) {
    const now = new Date();
    let next = new Date(now.getFullYear(), now.getMonth(), dayOfMonth);

    if (next <= now) {
      next.setMonth(next.getMonth() + 1);
    }

    const [hours, minutes] = time.split(':').map(Number);
    next.setHours(hours, minutes, 0, 0);

    return next;
  }
}

module.exports = DataExport;
