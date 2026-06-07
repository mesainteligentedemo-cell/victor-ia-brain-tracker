/**
 * Export API Routes
 * Endpoints for Excel, CSV, JSON, Power BI, and Tableau exports
 */

const ExportersHub = require('../exporters');

module.exports = function setupExporterRoutes(app, db) {
  const exporters = new ExportersHub();

  /**
   * GET /api/export/formats
   * Get available export formats and their options
   */
  app.get('/api/export/formats', (req, res) => {
    try {
      const formats = exporters.getAvailableFormats();
      res.json({
        success: true,
        formats,
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
      });
    }
  });

  /**
   * POST /api/export/excel
   * Export data to Excel file
   */
  app.post('/api/export/excel', async (req, res) => {
    try {
      const { dateRange, includeCharts, includePivot } = req.body;

      // Get data from database
      let entries = await db.getAllEntries();
      if (dateRange?.start || dateRange?.end) {
        entries = entries.filter((e) => {
          const date = new Date(e.date);
          if (dateRange.start && date < new Date(dateRange.start)) return false;
          if (dateRange.end && date > new Date(dateRange.end)) return false;
          return true;
        });
      }

      const stats = await db.getStatistics(entries);
      const insights = await db.getInsights(entries);

      const buffer = await exporters.excel.export(
        { entries, stats, insights },
        { includeCharts, includePivot }
      );

      res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
      res.setHeader('Content-Disposition', `attachment; filename="BrainTracker-${new Date().toISOString().split('T')[0]}.xlsx"`);
      res.send(buffer);
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
      });
    }
  });

  /**
   * POST /api/export/csv
   * Export data to CSV
   */
  app.post('/api/export/csv', async (req, res) => {
    try {
      const { dateRange, includeMetadata } = req.body || {};

      let entries = await db.getAllEntries();
      if (dateRange?.start || dateRange?.end) {
        entries = entries.filter((e) => {
          const date = new Date(e.date);
          if (dateRange.start && date < new Date(dateRange.start)) return false;
          if (dateRange.end && date > new Date(dateRange.end)) return false;
          return true;
        });
      }

      const csv = exporters.dataExport.exportToCSV(entries, { includeMetadata });

      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', `attachment; filename="BrainTracker-${new Date().toISOString().split('T')[0]}.csv"`);
      res.send(csv);
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
      });
    }
  });

  /**
   * POST /api/export/json
   * Export data to JSON
   */
  app.post('/api/export/json', async (req, res) => {
    try {
      const { dateRange, pretty, includeStats, includeInsights } = req.body || {};

      let entries = await db.getAllEntries();
      if (dateRange?.start || dateRange?.end) {
        entries = entries.filter((e) => {
          const date = new Date(e.date);
          if (dateRange.start && date < new Date(dateRange.start)) return false;
          if (dateRange.end && date > new Date(dateRange.end)) return false;
          return true;
        });
      }

      const stats = includeStats ? await db.getStatistics(entries) : null;
      const insights = includeInsights ? await db.getInsights(entries) : null;

      const json = exporters.dataExport.exportToJSON(entries, stats, insights, {
        pretty: pretty !== false,
        includeStats: includeStats !== false,
        includeInsights: includeInsights !== false,
      });

      res.setHeader('Content-Type', 'application/json');
      res.setHeader('Content-Disposition', `attachment; filename="BrainTracker-${new Date().toISOString().split('T')[0]}.json"`);
      res.send(json);
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
      });
    }
  });

  /**
   * POST /api/export/jsonl
   * Export data to JSONL (JSON Lines)
   */
  app.post('/api/export/jsonl', async (req, res) => {
    try {
      const { dateRange } = req.body || {};

      let entries = await db.getAllEntries();
      if (dateRange?.start || dateRange?.end) {
        entries = entries.filter((e) => {
          const date = new Date(e.date);
          if (dateRange.start && date < new Date(dateRange.start)) return false;
          if (dateRange.end && date > new Date(dateRange.end)) return false;
          return true;
        });
      }

      const jsonl = exporters.dataExport.exportToJSONL(entries);

      res.setHeader('Content-Type', 'application/x-ndjson');
      res.setHeader('Content-Disposition', `attachment; filename="BrainTracker-${new Date().toISOString().split('T')[0]}.jsonl"`);
      res.send(jsonl);
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
      });
    }
  });

  /**
   * POST /api/export/tsv
   * Export data to TSV (Tab-Separated Values)
   */
  app.post('/api/export/tsv', async (req, res) => {
    try {
      const { dateRange, includeMetadata } = req.body || {};

      let entries = await db.getAllEntries();
      if (dateRange?.start || dateRange?.end) {
        entries = entries.filter((e) => {
          const date = new Date(e.date);
          if (dateRange.start && date < new Date(dateRange.start)) return false;
          if (dateRange.end && date > new Date(dateRange.end)) return false;
          return true;
        });
      }

      const tsv = exporters.dataExport.exportToTSV(entries, { includeMetadata });

      res.setHeader('Content-Type', 'text/tab-separated-values');
      res.setHeader('Content-Disposition', `attachment; filename="BrainTracker-${new Date().toISOString().split('T')[0]}.tsv"`);
      res.send(tsv);
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
      });
    }
  });

  /**
   * GET /api/export/powerbi/info
   * Get Power BI connection information
   */
  app.get('/api/export/powerbi/info', (req, res) => {
    try {
      const info = exporters.getPowerBIInfo();
      res.json({
        success: true,
        data: info,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
      });
    }
  });

  /**
   * POST /api/export/powerbi/data
   * Get data in Power BI compatible format
   */
  app.post('/api/export/powerbi/data', async (req, res) => {
    try {
      const entries = await db.getAllEntries();
      const stats = await db.getStatistics(entries);
      const insights = await db.getInsights(entries);

      const pbiData = await exporters.powerbi.exportForPowerBI(entries, stats, insights);

      res.json({
        success: true,
        data: pbiData,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
      });
    }
  });

  /**
   * GET /api/export/tableau/info
   * Get Tableau connection information
   */
  app.get('/api/export/tableau/info', (req, res) => {
    try {
      const info = {
        wdcUrl: exporters.tableau.generateWDCScript(),
        dashboardTemplate: exporters.tableau.generateDashboardTemplate(),
      };
      res.json({
        success: true,
        data: info,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
      });
    }
  });

  /**
   * POST /api/export/tableau/data
   * Get data in Tableau compatible format
   */
  app.post('/api/export/tableau/data', async (req, res) => {
    try {
      const entries = await db.getAllEntries();
      const stats = await db.getStatistics(entries);

      const tableauData = await exporters.tableau.exportForTableau(entries, stats);

      res.json({
        success: true,
        data: tableauData,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
      });
    }
  });

  /**
   * GET /api/export/schedules
   * Get scheduled export configurations
   */
  app.get('/api/export/schedules', (req, res) => {
    try {
      const schedules = exporters.getSchedules();
      res.json({
        success: true,
        schedules,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
      });
    }
  });

  /**
   * GET /api/export/summary
   * Get export data summary
   */
  app.get('/api/export/summary', async (req, res) => {
    try {
      const entries = await db.getAllEntries();
      const summary = exporters.getExportSummary({
        entries,
      });
      res.json({
        success: true,
        summary,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
      });
    }
  });

  /**
   * POST /api/export/validate
   * Validate data before export
   */
  app.post('/api/export/validate', async (req, res) => {
    try {
      const entries = await db.getAllEntries();
      const validation = exporters.validateData({ entries });
      res.json({
        success: true,
        validation,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message,
      });
    }
  });
};
