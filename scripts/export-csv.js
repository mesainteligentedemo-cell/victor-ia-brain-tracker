#!/usr/bin/env node

/**
 * Export Brain Tracker data to multiple formats
 * Usage: npm run export:csv [--format csv|json|jsonl|tsv] [--output ./filename]
 */

const fs = require('fs');
const path = require('path');
const DataExport = require('../src/exporters/data-export');

// Parse command line arguments
const args = process.argv.slice(2);
const format = args[args.indexOf('--format') + 1] || 'csv';
const outputBase = args[args.indexOf('--output') + 1] || `BrainTracker-${new Date().toISOString().split('T')[0]}`;

const formatExtensions = {
  csv: '.csv',
  json: '.json',
  jsonl: '.jsonl',
  tsv: '.tsv',
};

async function main() {
  try {
    console.log('🧠 Brain Tracker — Data Export');
    console.log(`📋 Format: ${format.toUpperCase()}`);
    console.log('');

    // Validate format
    if (!formatExtensions[format]) {
      throw new Error(`Unsupported format: ${format}`);
    }

    // Dummy data (replace with real database calls)
    const now = new Date();
    const entries = [];
    for (let i = 90; i > 0; i--) {
      const date = new Date(now);
      date.setDate(date.getDate() - i);

      entries.push({
        date: date.toISOString().split('T')[0],
        mood: Math.floor(Math.random() * 10) + 1,
        attention: Math.floor(Math.random() * 10) + 1,
        sleepQuality: Math.floor(Math.random() * 10) + 1,
        exercise: Math.random() > 0.5,
        medication: Math.random() > 0.1,
        notes: `Entry for ${date.toLocaleDateString()}`,
        tags: Math.random() > 0.5 ? ['workout'] : [],
      });
    }

    // Calculate statistics
    const stats = {
      totalEntries: entries.length,
      avgMood: (entries.reduce((sum, e) => sum + e.mood, 0) / entries.length).toFixed(1),
      avgAttention: (entries.reduce((sum, e) => sum + e.attention, 0) / entries.length).toFixed(1),
      avgSleepQuality: (entries.reduce((sum, e) => sum + e.sleepQuality, 0) / entries.length).toFixed(1),
      medicationCompliance: (entries.filter(e => e.medication).length / entries.length * 100).toFixed(1),
      exerciseDays: entries.filter(e => e.exercise).length,
    };

    // Calculate insights
    const insights = {
      trend: 'Stable',
      sleepMoodCorr: 0.75,
      exerciseEnergyCorr: 0.68,
    };

    // Export
    const exporter = new DataExport();
    console.log(`⚙️  Generating ${format.toUpperCase()} export...`);

    let content;
    let mediaType = 'text/plain';

    switch (format) {
      case 'csv':
        content = exporter.exportToCSV(entries, { includeMetadata: true });
        mediaType = 'text/csv';
        break;
      case 'json':
        content = exporter.exportToJSON(entries, stats, insights, { pretty: true });
        mediaType = 'application/json';
        break;
      case 'jsonl':
        content = exporter.exportToJSONL(entries);
        mediaType = 'application/x-ndjson';
        break;
      case 'tsv':
        content = exporter.exportToTSV(entries, { includeMetadata: true });
        mediaType = 'text/tab-separated-values';
        break;
    }

    // Write to file
    const outputPath = path.resolve(outputBase + formatExtensions[format]);
    fs.writeFileSync(outputPath, content);

    const fileSizeKB = (content.length / 1024).toFixed(2);
    console.log(`✅ Export complete!`);
    console.log(`📁 File: ${outputPath}`);
    console.log(`📊 Size: ${fileSizeKB} KB`);
    console.log(`📋 Format: ${mediaType}`);
    console.log('');
    console.log('📊 Data Summary:');
    console.log(`   Total Entries: ${stats.totalEntries}`);
    console.log(`   Average Mood: ${stats.avgMood}/10`);
    console.log(`   Average Sleep: ${stats.avgSleepQuality}/10`);
    console.log(`   Exercise Days: ${stats.exerciseDays}`);
    console.log(`   Medication Compliance: ${stats.medicationCompliance}%`);
    console.log('');

    if (format === 'json') {
      console.log('💡 Includes:');
      console.log('   • Full entry data');
      console.log('   • Statistics');
      console.log('   • AI insights');
    }

    console.log('');
    console.log('🚀 Next steps:');
    if (format === 'csv') {
      console.log('   → Open in Excel: File > Open');
      console.log('   → Import to Google Sheets');
    } else if (format === 'json') {
      console.log('   → Use with Power BI or Tableau');
      console.log('   → Import to data analysis tools');
    } else if (format === 'jsonl') {
      console.log('   → Stream to data pipeline');
      console.log('   → Import to BigQuery or similar');
    }
  } catch (error) {
    console.error('❌ Export failed:');
    console.error(error.message);
    process.exit(1);
  }
}

main();
