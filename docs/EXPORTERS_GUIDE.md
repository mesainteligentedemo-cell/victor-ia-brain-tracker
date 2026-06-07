# Brain Tracker Exporters — Complete Guide

Export your Brain Tracker data to Excel, Power BI, Tableau, CSV, JSON, and more.

## Table of Contents

1. [Installation](#installation)
2. [Excel Export](#excel-export)
3. [Data Formats (CSV, JSON, JSONL, TSV)](#data-formats)
4. [Power BI Integration](#power-bi)
5. [Tableau Integration](#tableau)
6. [Scheduled Exports](#scheduled-exports)
7. [API Reference](#api-reference)
8. [Examples](#examples)

---

## Installation

### Step 1: Install ExcelJS

```bash
npm install exceljs
```

If you're not using Excel exports, this is optional.

### Step 2: Import the Exporters Hub

```javascript
const ExportersHub = require('./src/exporters');
const exporters = new ExportersHub();
```

---

## Excel Export

Export your Brain Tracker data to a professional Excel workbook with charts, statistics, and pivot tables.

### Features

- Multiple sheets: Data, Summary, Analysis, Pivot Table
- Formatting: colors, fonts, headers
- Charts: mood trends, mood distribution
- Pivot tables: by mood level
- Live formulas for calculations

### Quick Start

```javascript
const fs = require('fs');
const ExcelExporter = require('./src/exporters/excel-exporter');

const exporter = new ExcelExporter();

// Example data
const data = {
  entries: [
    { date: '2024-01-01', mood: 8, attention: 7, sleepQuality: 8, exercise: true, medication: true, notes: 'Good day', tags: ['work', 'positive'] },
    { date: '2024-01-02', mood: 6, attention: 5, sleepQuality: 6, exercise: false, medication: true, notes: 'Tired', tags: ['rest'] },
    // ... more entries
  ],
  stats: {
    totalEntries: 30,
    avgMood: 7.2,
    avgAttention: 6.8,
    avgSleepQuality: 7.1,
    medicationCompliance: 95,
    exerciseDays: 15,
  },
  insights: {
    bestDay: { date: '2024-01-15', mood: 10 },
    worstDay: { date: '2024-01-20', mood: 3 },
    trend: 'Improving',
    sleepMoodCorr: 0.75,
    exerciseEnergyCorr: 0.68,
    medicationMoodCorr: 0.82,
  },
};

// Export to file
const buffer = await exporter.export(data, {
  includeCharts: true,
  includePivot: true,
});

fs.writeFileSync('BrainTracker-Export.xlsx', buffer);
console.log('Excel file created: BrainTracker-Export.xlsx');
```

### Options

```javascript
{
  includeCharts: true,     // Include mood trend and distribution charts
  includePivot: true,      // Include pivot table by mood level
  dateRange: {
    start: '2024-01-01',
    end: '2024-01-31',
  },
}
```

---

## Data Formats

Export your data in multiple formats for maximum compatibility.

### CSV (Comma-Separated Values)

Best for: Excel, Google Sheets, data analysis tools

```javascript
const csv = exporters.dataExport.exportToCSV(entries, {
  includeMetadata: true, // Include header comments
});

fs.writeFileSync('data.csv', csv);
```

**Output example:**
```
# Brain Tracker Export
# Generated: 2024-01-15T10:30:00.000Z
# Total Records: 30

Date,Mood,Attention,Sleep Quality,Exercise,Medication,Notes,Tags
2024-01-01,8,7,8,true,true,"Good day","work; positive"
2024-01-02,6,5,6,false,true,"Tired","rest"
```

### JSON (Complete Data Structure)

Best for: APIs, web applications, data storage

```javascript
const json = exporters.dataExport.exportToJSON(entries, stats, insights, {
  pretty: true,                  // Pretty-print JSON
  includeStats: true,            // Include statistics
  includeInsights: true,         // Include AI insights
});

fs.writeFileSync('data.json', json);
```

**Output example:**
```json
{
  "metadata": {
    "exportDate": "2024-01-15T10:30:00.000Z",
    "totalRecords": 30,
    "format": "JSON",
    "version": "1.0"
  },
  "entries": [
    {
      "date": "2024-01-01",
      "mood": 8,
      "attention": 7,
      "sleepQuality": 8,
      "exercise": true,
      "medication": true,
      "notes": "Good day",
      "tags": ["work", "positive"]
    }
  ],
  "statistics": {
    "totalEntries": 30,
    "avgMood": 7.2,
    "avgAttention": 6.8,
    "avgSleepQuality": 7.1,
    "medicationCompliance": 95,
    "exerciseDays": 15
  },
  "insights": {
    "trend": "Improving",
    "sleepMoodCorrelation": 0.75,
    "exerciseEnergyCorrelation": 0.68,
    "medicationMoodCorrelation": 0.82
  }
}
```

### JSONL (JSON Lines - Streaming Friendly)

Best for: Large datasets, streaming processing, data pipelines

```javascript
const jsonl = exporters.dataExport.exportToJSONL(entries);

fs.writeFileSync('data.jsonl', jsonl);
```

**Output example (one JSON object per line):**
```
{"type":"metadata","exportDate":"2024-01-15T10:30:00.000Z","totalRecords":30}
{"type":"entry","data":{"date":"2024-01-01","mood":8,"attention":7,...}}
{"type":"entry","data":{"date":"2024-01-02","mood":6,"attention":5,...}}
```

### TSV (Tab-Separated Values)

Best for: Data analysis, scientific applications

```javascript
const tsv = exporters.dataExport.exportToTSV(entries, {
  includeMetadata: true,
});

fs.writeFileSync('data.tsv', tsv);
```

---

## Power BI Integration

Connect your Brain Tracker data to Microsoft Power BI for real-time dashboards and analysis.

### Option 1: REST API Connection

**Step 1:** Get your API token

```javascript
const info = exporters.getPowerBIInfo();
console.log(info.restConnection);
```

**Step 2:** In Power BI Desktop:
1. Get Data → Web
2. URL: `http://your-api/api/export/powerbi/data`
3. Authentication: OAuth2 or Basic Auth with your API token
4. Load

### Option 2: Power Query (M Language)

**Step 1:** Generate the M Query

```javascript
const mQuery = exporters.powerbi.generateMQuery('entries');
console.log(mQuery);
```

**Step 2:** In Power BI Desktop:
1. Get Data → Blank Query
2. Go to Advanced Editor
3. Paste the M Query
4. Done

### Option 3: Pre-built Template

```javascript
const template = exporters.powerbi.generatePBITemplate();

// This includes:
// - Overview page with mood cards and trend chart
// - Analysis page with mood distribution and correlations
// - Compliance page with medication and exercise metrics
```

### Option 4: Web Data Connector (WDC)

```javascript
// Get WDC URL
const wdcUrl = exporters.powerbi.getWDCUrl();

// In Power BI:
// 1. Get Data → Web
// 2. Paste WDC URL
// 3. Connect with API token
```

### Validation

```javascript
const validation = await exporters.powerbi.validateConnection('your-api-token');
console.log(validation);
// { valid: true, message: "Connection successful", recordCount: 150, lastUpdate: "2024-01-15T..." }
```

---

## Tableau Integration

Connect your Brain Tracker data to Tableau for interactive dashboards.

### Option 1: Web Data Connector (WDC)

**Step 1:** Get WDC Script

```javascript
const wdcScript = exporters.tableau.generateWDCScript();
// Save as HTML file and host on your server
```

**Step 2:** In Tableau:
1. Connect → More Servers → Web Data Connector
2. Enter your WDC URL
3. Paste API token
4. Extract data

### Option 2: Tableau Extension

```javascript
const extension = exporters.tableau.generateTableauExtension();

// This creates a dashboard extension that:
// - Displays live Brain Tracker data
// - Allows manual refresh
// - Syncs with Tableau worksheets
```

### Option 3: Dashboard Template

```javascript
const template = exporters.tableau.generateDashboardTemplate();

// Includes pre-built pages:
// - Mood Overview (line chart, current mood cards)
// - Correlations (scatter plots for sleep vs mood, exercise impact)
// - Compliance (medication adherence, exercise tracking)
```

### Option 4: Server/Online

```javascript
const serverConfig = exporters.tableau.getTableauServerConnection('https://tableau.yourcompany.com');

// Returns connection details for Tableau Server or Online
```

---

## Scheduled Exports

Set up automated exports to cloud storage (S3, Google Drive) on daily, weekly, or monthly schedules.

### View Current Schedules

```javascript
const schedules = exporters.getSchedules();

// Returns:
// [
//   {
//     id: "daily-s3-backup",
//     destination: "s3",
//     bucket: "brain-tracker-backups",
//     path: "daily/{YYYY-MM-DD}.json",
//     frequency: "daily",
//     time: "06:00:00",
//     nextRun: "2024-01-16T06:00:00Z"
//   },
//   ...
// ]
```

### Create New Schedule

```javascript
const newSchedule = await exporters.createSchedule('s3', {
  bucket: 'my-bucket',
  path: 'exports/{YYYY-MM-DD}-{HH-mm}.json',
  frequency: 'daily',
  time: '08:00:00',
  format: 'json',
  retentionDays: 90,
});

console.log(newSchedule);
```

### Supported Destinations

- **s3**: Amazon S3
- **drive**: Google Drive
- **local**: Local filesystem

### Frequency Options

- **daily**: Every day at specified time
- **weekly**: Every Monday at specified time (configurable)
- **monthly**: First day of month at specified time (configurable)

### Data Retention

Automatic archival of older exports:

```javascript
await exporters.dataExport.archiveOldExports(30, 's3');
// Archives exports older than 30 days to Glacier
```

---

## API Reference

### `/api/export/formats` — GET

Get all available export formats and options.

**Response:**
```json
{
  "success": true,
  "formats": {
    "documents": { "excel": {...} },
    "data": { "csv": {...}, "json": {...}, "jsonl": {...}, "tsv": {...} },
    "connectors": { "powerbi": {...}, "tableau": {...} }
  }
}
```

### `/api/export/excel` — POST

Export to Excel file.

**Request:**
```json
{
  "dateRange": { "start": "2024-01-01", "end": "2024-01-31" },
  "includeCharts": true,
  "includePivot": true
}
```

**Response:** Excel file (binary)

### `/api/export/csv` — POST

Export to CSV.

**Request:**
```json
{
  "dateRange": { "start": "2024-01-01", "end": "2024-01-31" },
  "includeMetadata": true
}
```

**Response:** CSV file (text)

### `/api/export/json` — POST

Export to JSON.

**Request:**
```json
{
  "dateRange": { "start": "2024-01-01", "end": "2024-01-31" },
  "pretty": true,
  "includeStats": true,
  "includeInsights": true
}
```

**Response:** JSON file (application/json)

### `/api/export/jsonl` — POST

Export to JSONL.

**Request:**
```json
{
  "dateRange": { "start": "2024-01-01", "end": "2024-01-31" }
}
```

**Response:** JSONL file (text/ndjson)

### `/api/export/tsv` — POST

Export to TSV.

**Request:**
```json
{
  "dateRange": { "start": "2024-01-01", "end": "2024-01-31" },
  "includeMetadata": true
}
```

**Response:** TSV file (text/tab-separated-values)

### `/api/export/powerbi/info` — GET

Get Power BI connection information.

**Response:**
```json
{
  "success": true,
  "data": {
    "wdcUrl": "...",
    "restConnection": {...},
    "mQueryTemplate": "...",
    "pbiTemplate": {...},
    "connectionString": {...}
  }
}
```

### `/api/export/powerbi/data` — POST

Get data in Power BI compatible format.

**Response:**
```json
{
  "success": true,
  "data": {
    "metadata": {...},
    "data": [...],
    "statistics": {...},
    "insights": {...}
  }
}
```

### `/api/export/tableau/info` — GET

Get Tableau connection information.

### `/api/export/tableau/data` — POST

Get data in Tableau compatible format.

### `/api/export/schedules` — GET

Get scheduled export configurations.

### `/api/export/summary` — GET

Get export data summary (entry count, date range, estimated file sizes).

### `/api/export/validate` — POST

Validate data before export.

---

## Examples

### Example 1: Export Last 30 Days to Excel

```javascript
const entries = await db.getAllEntries();
const last30 = entries.filter(e => {
  const date = new Date(e.date);
  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
  return date >= thirtyDaysAgo;
});

const stats = await db.getStatistics(last30);
const insights = await db.getInsights(last30);

const buffer = await exporters.excel.export({ entries: last30, stats, insights });
fs.writeFileSync('last-30-days.xlsx', buffer);
```

### Example 2: Export and Upload to S3

```javascript
const AWS = require('aws-sdk');
const s3 = new AWS.S3();

const json = exporters.dataExport.exportToJSON(entries, stats, insights);
const key = `backups/${new Date().toISOString().split('T')[0]}.json`;

await s3.putObject({
  Bucket: 'my-bucket',
  Key: key,
  Body: json,
  ContentType: 'application/json',
}).promise();

console.log(`Uploaded to s3://my-bucket/${key}`);
```

### Example 3: Generate Power BI Report

```javascript
// Get data
const entries = await db.getAllEntries();
const stats = await db.getStatistics(entries);
const insights = await db.getInsights(entries);

// Export for Power BI
const pbiData = await exporters.powerbi.exportForPowerBI(entries, stats, insights);

// Send to Power BI API
const response = await fetch('https://api.powerbi.com/v1.0/myorg/datasets', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${accessToken}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(pbiData),
});
```

### Example 4: Continuous Sync to Tableau

```javascript
setInterval(async () => {
  const entries = await db.getAllEntries();
  const stats = await db.getStatistics(entries);

  const tableauData = await exporters.tableau.exportForTableau(entries, stats);

  // Push to Tableau Server API
  await fetch('https://tableau.yourcompany.com/api/3.17/sites/default/projects/BrainTracker', {
    method: 'PUT',
    headers: { 'Authorization': `Bearer ${token}` },
    body: JSON.stringify(tableauData),
  });

  console.log('Synced to Tableau');
}, 60 * 60 * 1000); // Every hour
```

---

## Troubleshooting

### Excel Export Fails with "ExcelJS not installed"

```bash
npm install exceljs
```

### Power BI Connection Timeout

- Ensure API is running on correct port
- Check firewall rules
- Verify API token is valid

### Tableau WDC Not Loading Data

- Check browser console for errors
- Verify API token in WDC form
- Ensure CORS is enabled on your API

### Large Export Timeouts

Use JSONL format for large datasets (>10,000 entries) to stream data efficiently.

---

## Performance Notes

- **Excel exports** with charts/pivots: ~500ms for 1000 entries
- **CSV/JSON exports**: ~200ms for 10,000 entries
- **Power BI sync**: Recommended refresh interval 1-6 hours
- **Tableau WDC**: Extract recommended (vs. live query) for 1000+ entries

---

Last Updated: January 2024
