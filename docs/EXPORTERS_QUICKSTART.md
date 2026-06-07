# Exporters Quick Start — 5 Minutes to Export

Get up and running with Brain Tracker exports in minutes.

## 1. Installation (30 seconds)

```bash
npm install exceljs
```

Done! The exporters are built-in to Brain Tracker.

## 2. Quick Examples (2 minutes)

### Export to Excel

```javascript
const ExportersHub = require('./src/exporters');
const exporters = new ExportersHub();

// Your data
const data = {
  entries: [...your entries...],
  stats: {...},
  insights: {...}
};

// Export
const buffer = await exporters.excel.export(data);
```

### Export to CSV

```javascript
const csv = exporters.dataExport.exportToCSV(data.entries);
fs.writeFileSync('data.csv', csv);
```

### Export to JSON

```javascript
const json = exporters.dataExport.exportToJSON(
  data.entries,
  data.stats,
  data.insights
);
fs.writeFileSync('data.json', json);
```

## 3. Connect to Power BI (1 minute)

```javascript
// Get connection info
const pbiInfo = exporters.getPowerBIInfo();

// In Power BI Desktop:
// 1. Get Data → Web
// 2. URL: http://localhost:3000/api/export/powerbi/data
// 3. Headers: { Authorization: "Bearer YOUR_TOKEN" }
// 4. Load
```

## 4. Connect to Tableau (1 minute)

```javascript
// Get Tableau info
const tableauInfo = exporters.getTableauInfo();

// In Tableau:
// 1. Connect → Web Data Connector
// 2. Paste WDC URL from tableauInfo.wdcUrl
// 3. Enter API token
// 4. Extract
```

## 5. Setup Scheduled Backups (1 minute)

```javascript
// View current schedules
const schedules = exporters.getSchedules();

// Create new schedule
await exporters.createSchedule('s3', {
  bucket: 'my-backups',
  path: 'daily/{YYYY-MM-DD}.json',
  frequency: 'daily',
  time: '06:00:00',
});
```

---

## Common Tasks

### Download Today's Data as Excel

```javascript
app.get('/api/download/excel', async (req, res) => {
  const entries = await db.getAllEntries();
  const stats = await db.getStatistics(entries);
  const insights = await db.getInsights(entries);

  const buffer = await exporters.excel.export({
    entries, stats, insights
  });

  res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  res.setHeader('Content-Disposition', 'attachment; filename="BrainTracker.xlsx"');
  res.send(buffer);
});
```

### Export Last 30 Days

```javascript
const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
const last30 = entries.filter(e => new Date(e.date) >= thirtyDaysAgo);

const csv = exporters.dataExport.exportToCSV(last30);
```

### Validate Before Export

```javascript
const validation = exporters.validateData({ entries });
if (!validation.valid) {
  console.error('Validation issues:', validation.issues);
} else {
  // Safe to export
}
```

### Get Export Info

```javascript
const formats = exporters.getAvailableFormats();
// Shows all available formats with descriptions

const summary = exporters.getExportSummary({ entries });
// Shows entry count, date range, estimated file sizes
```

---

## Available Formats at a Glance

| Format | Best For | File Size | Time |
|--------|----------|-----------|------|
| Excel | Reports, charts, pivot tables | Medium | 500ms |
| CSV | Excel, sheets, universal | Small | 200ms |
| JSON | APIs, complete data | Large | 200ms |
| JSONL | Streaming, pipelines | Large | 200ms |
| TSV | Data analysis | Small | 200ms |
| Power BI | Real-time dashboards | N/A | N/A |
| Tableau | Interactive dashboards | N/A | N/A |

---

## Troubleshooting

**Q: ExcelJS not installed**
```bash
npm install exceljs
```

**Q: Power BI connection fails**
- Check API is running
- Verify API token
- Check firewall/CORS

**Q: Large export is slow**
- Use JSONL format instead of JSON
- Use date range to limit entries
- Consider Tableau extract mode

**Q: Scheduled export not running**
- Check S3/Drive permissions
- Verify cron job is active
- Check logs for errors

---

## Next Steps

- Read [EXPORTERS_GUIDE.md](./EXPORTERS_GUIDE.md) for detailed documentation
- Check [API Reference](#api-reference-in-guide) for endpoint details
- Set up scheduled backups for daily peace of mind

---

Done! You're ready to export. Start with Excel, graduate to Power BI/Tableau when you need real-time dashboards.
