#!/usr/bin/env node

/**
 * Export Brain Tracker data to Excel
 * Usage: npm run export:excel [--last-days 30] [--output ./filename.xlsx]
 */

const fs = require('fs');
const path = require('path');
const ExportersHub = require('../src/exporters');

// Parse command line arguments
const args = process.argv.slice(2);
const lastDays = parseInt(args[args.indexOf('--last-days') + 1] || 30);
const outputPath = args[args.indexOf('--output') + 1] || `BrainTracker-${new Date().toISOString().split('T')[0]}.xlsx`;

async function main() {
  try {
    console.log('🧠 Brain Tracker — Excel Export');
    console.log(`📅 Exporting last ${lastDays} days`);
    console.log(`💾 Output: ${outputPath}`);
    console.log('');

    // Dummy data (replace with real database calls)
    const now = new Date();
    const entries = [];
    for (let i = lastDays; i > 0; i--) {
      const date = new Date(now);
      date.setDate(date.getDate() - i);

      entries.push({
        date: date.toISOString().split('T')[0],
        mood: Math.floor(Math.random() * 10) + 1,
        attention: Math.floor(Math.random() * 10) + 1,
        sleepQuality: Math.floor(Math.random() * 10) + 1,
        exercise: Math.random() > 0.5,
        medication: Math.random() > 0.1,
        notes: `Daily entry for ${date.toLocaleDateString()}`,
        tags: Math.random() > 0.5 ? ['workout', 'positive'] : ['rest'],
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
    const bestDay = entries.reduce((best, e) => e.mood > best.mood ? e : best);
    const worstDay = entries.reduce((worst, e) => e.mood < worst.mood ? e : worst);

    const insights = {
      bestDay,
      worstDay,
      trend: stats.avgMood > 6 ? 'Improving' : stats.avgMood > 5 ? 'Stable' : 'Declining',
      sleepMoodCorr: (Math.random() * 1).toFixed(2),
      exerciseEnergyCorr: (Math.random() * 1).toFixed(2),
      medicationMoodCorr: (Math.random() * 1).toFixed(2),
    };

    console.log('📊 Statistics:');
    console.log(`   Total Entries: ${stats.totalEntries}`);
    console.log(`   Average Mood: ${stats.avgMood}/10`);
    console.log(`   Average Sleep: ${stats.avgSleepQuality}/10`);
    console.log(`   Exercise Days: ${stats.exerciseDays}`);
    console.log(`   Medication Compliance: ${stats.medicationCompliance}%`);
    console.log('');

    // Create export
    const exporters = new ExportersHub();
    console.log('⚙️  Generating Excel workbook...');

    const buffer = await exporters.excel.export({
      entries,
      stats,
      insights,
    }, {
      includeCharts: true,
      includePivot: true,
    });

    // Write to file
    const fullPath = path.resolve(outputPath);
    fs.writeFileSync(fullPath, buffer);

    const fileSizeKB = (buffer.length / 1024).toFixed(2);
    console.log(`✅ Export complete!`);
    console.log(`📁 File: ${fullPath}`);
    console.log(`📊 Size: ${fileSizeKB} KB`);
    console.log('');
    console.log('📋 Excel contains:');
    console.log('   • Data sheet (all entries with formatting)');
    console.log('   • Summary sheet (statistics & insights)');
    console.log('   • Analysis sheet (mood trend chart, distribution)');
    console.log('   • Pivot sheet (aggregated by mood level)');
    console.log('');
  } catch (error) {
    console.error('❌ Export failed:');
    console.error(error.message);
    process.exit(1);
  }
}

main();
