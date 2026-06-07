/**
 * Exporters Module Index
 * Unified interface for all export and connector functionality
 */

const ExcelExporter = require('./excel-exporter');
const PowerBIConnector = require('./powerbi-connector');
const TableauConnector = require('./tableau-connector');
const DataExport = require('./data-export');

class ExportersHub {
  constructor(apiBaseUrl = 'http://localhost:3000/api') {
    this.excel = new ExcelExporter();
    this.powerbi = new PowerBIConnector(apiBaseUrl);
    this.tableau = new TableauConnector(apiBaseUrl);
    this.dataExport = new DataExport();
    this.apiBaseUrl = apiBaseUrl;
  }

  /**
   * Get all available export formats and options
   */
  getAvailableFormats() {
    return {
      documents: {
        excel: {
          format: '.xlsx',
          description: 'Excel workbook with charts and pivot tables',
          features: ['formatting', 'charts', 'pivots', 'formulas'],
          options: {
            includeCharts: true,
            includePivot: true,
          },
        },
      },
      data: {
        csv: {
          format: '.csv',
          description: 'Comma-separated values',
          features: ['simple', 'universal', 'lightweight'],
          options: {
            includeMetadata: true,
          },
        },
        json: {
          format: '.json',
          description: 'JSON with full structure and metadata',
          features: ['complete', 'metadata', 'statistics', 'insights'],
          options: {
            pretty: true,
            includeStats: true,
            includeInsights: true,
          },
        },
        jsonl: {
          format: '.jsonl',
          description: 'JSON Lines (streaming friendly)',
          features: ['streaming', 'efficient', 'large-datasets'],
          options: {},
        },
        tsv: {
          format: '.tsv',
          description: 'Tab-separated values',
          features: ['simple', 'alternative-to-csv'],
          options: {
            includeMetadata: true,
          },
        },
      },
      connectors: {
        powerbi: {
          name: 'Power BI',
          type: 'REST API + WDC',
          description: 'Real-time data connection to Power BI Desktop & Online',
          features: ['real-time', 'templates', 'refresh-options', 'web-connector'],
          requirements: ['API token'],
        },
        tableau: {
          name: 'Tableau',
          type: 'WDC + Extension',
          description: 'Web Data Connector and dashboard extension for Tableau',
          features: ['wdc', 'extensions', 'server-ready', 'dashboard-templates'],
          requirements: ['API token'],
        },
      },
    };
  }

  /**
   * Universal export function
   * @param {String} type - 'excel', 'csv', 'json', 'jsonl', 'tsv'
   * @param {Object} data - { entries, stats, insights }
   * @param {Object} options - format-specific options
   */
  async export(type, data, options = {}) {
    type = type.toLowerCase();

    switch (type) {
      case 'excel':
        return await this.excel.export(data, options);

      case 'csv':
      case 'json':
      case 'jsonl':
      case 'tsv':
        return this.dataExport.export(
          type,
          data.entries,
          data.stats,
          data.insights,
          options
        );

      default:
        throw new Error(`Unknown export type: ${type}`);
    }
  }

  /**
   * Export and save to file
   */
  async exportToFile(type, data, filePath, options = {}) {
    type = type.toLowerCase();

    switch (type) {
      case 'excel':
        return await this.excel.exportToFile(data, filePath, options);

      case 'csv':
      case 'json':
      case 'jsonl':
      case 'tsv':
        return await this.dataExport.exportToFile(type, data.entries, filePath, data.stats, data.insights);

      default:
        throw new Error(`Unknown export type: ${type}`);
    }
  }

  /**
   * Get Power BI connection info
   */
  getPowerBIInfo() {
    return {
      wdcUrl: this.powerbi.getWDCUrl(),
      restConnection: this.powerbi.getRestConnectionInfo(),
      mQueryTemplate: this.powerbi.generateMQuery('entries'),
      pbiTemplate: this.powerbi.generatePBITemplate(),
      connectionString: this.powerbi.getConnectionString('YOUR_API_TOKEN'),
    };
  }

  /**
   * Get Tableau connection info
   */
  getTableauInfo() {
    return {
      wdcScript: this.tableau.generateWDCScript(),
      extension: this.tableau.generateTableauExtension(),
      dashboardTemplate: this.tableau.generateDashboardTemplate(),
      serverConnection: this.tableau.getTableauServerConnection('https://tableau.yourcompany.com'),
    };
  }

  /**
   * Get data export schedules
   */
  getSchedules() {
    return this.dataExport.getScheduledExports();
  }

  /**
   * Create new schedule
   */
  async createSchedule(destination, config) {
    return this.dataExport.scheduleExport(destination, config);
  }

  /**
   * Get export information summary
   */
  getExportSummary(data) {
    const entryCount = data.entries?.length || 0;
    const dateRange = entryCount > 0 ? {
      start: data.entries[0]?.date,
      end: data.entries[entryCount - 1]?.date,
    } : null;

    return {
      dataPoints: entryCount,
      dateRange,
      availableFormats: Object.keys(this.getAvailableFormats()),
      estimatedFileSizes: {
        excel: `${Math.round(entryCount * 0.15)} KB (estimated)`,
        csv: `${Math.round(entryCount * 0.08)} KB (estimated)`,
        json: `${Math.round(entryCount * 0.25)} KB (estimated)`,
        jsonl: `${Math.round(entryCount * 0.25)} KB (estimated)`,
        tsv: `${Math.round(entryCount * 0.10)} KB (estimated)`,
      },
    };
  }

  /**
   * Validate export data
   */
  validateData(data) {
    const issues = [];

    if (!data.entries || !Array.isArray(data.entries)) {
      issues.push('Missing or invalid entries array');
    }

    if (data.entries.length === 0) {
      issues.push('No entries to export');
    }

    if (data.entries.length > 0) {
      const invalidEntries = data.entries.filter(
        (e) => !e.date || typeof e.date !== 'string'
      );
      if (invalidEntries.length > 0) {
        issues.push(`${invalidEntries.length} entries missing valid date`);
      }
    }

    return {
      valid: issues.length === 0,
      issues,
      entryCount: data.entries?.length || 0,
    };
  }
}

module.exports = ExportersHub;
