/**
 * Verification Script — Run in DevTools Console after migration
 * Copy-paste into browser console to verify IndexedDB setup
 */

async function verifyMigration() {
  console.clear();
  console.log('📊 IndexedDB Migration Verification\n');

  const results = {
    ✓: [],
    ✗: [],
  };

  try {
    // Test 1: IndexedDB database exists
    console.log('1️⃣  Checking database...');
    const databases = await indexedDB.databases();
    const dbExists = databases.some(db => db.name === 'VictorIABrainTracker');
    if (dbExists) {
      results['✓'].push('IndexedDB database "VictorIABrainTracker" exists');
      console.log('   ✓ Database found\n');
    } else {
      results['✗'].push('IndexedDB database not found');
      console.log('   ✗ Database not found\n');
      return printResults(results);
    }

    // Test 2: Tables exist
    console.log('2️⃣  Checking tables...');
    const expectedTables = ['keyValueStore', 'tareas', 'notas', 'chat', 'actividades', 'ratings', 'proyectosExtra', 'migrations'];
    const tableStatus = {};

    for (const tableName of expectedTables) {
      try {
        const count = await db[tableName].count();
        tableStatus[tableName] = count;
        console.log(`   ✓ ${tableName}: ${count} records`);
      } catch (err) {
        console.log(`   ✗ ${tableName}: ERROR (${err.message})`);
        tableStatus[tableName] = 'ERROR';
      }
    }

    const allTablesExist = Object.values(tableStatus).every(v => v !== 'ERROR');
    if (allTablesExist) {
      results['✓'].push(`All ${expectedTables.length} tables created`);
    } else {
      results['✗'].push('Some tables are missing or error');
    }
    console.log('');

    // Test 3: Migration was recorded
    console.log('3️⃣  Checking migration record...');
    const migrations = await db.migrations.toArray();
    const migrationDone = migrations.some(m => m.id === 'localStorage-to-indexeddb-v1');

    if (migrationDone) {
      const migration = migrations.find(m => m.id === 'localStorage-to-indexeddb-v1');
      results['✓'].push(`Migration recorded: ${migration.status}`);
      console.log(`   ✓ Migration status: ${migration.status}`);
      console.log(`   ✓ Timestamp: ${new Date(migration.timestamp).toLocaleString()}\n`);
    } else {
      results['✗'].push('Migration record not found - migration may not have run');
      console.log('   ✗ No migration record found\n');
    }

    // Test 4: Storage API accessible
    console.log('4️⃣  Testing Storage API...');
    try {
      const testValue = Storage.getItem('vib-apikey');
      if (testValue !== null) {
        results['✓'].push(`Storage API working (found vib-apikey: ${testValue.substring(0, 10)}...)`);
        console.log(`   ✓ Storage.getItem() works`);
        console.log(`   ✓ vib-apikey value: ${testValue.substring(0, 20)}...\n`);
      } else {
        results['✓'].push('Storage API working (vib-apikey not set)');
        console.log('   ✓ Storage.getItem() works (vib-apikey is empty)\n');
      }
    } catch (err) {
      results['✗'].push(`Storage API error: ${err.message}`);
      console.log(`   ✗ Storage API error: ${err.message}\n`);
    }

    // Test 5: Cache populated
    console.log('5️⃣  Checking cache...');
    try {
      const stats = await getStorageStats();
      if (stats && stats.totalRecords > 0) {
        results['✓'].push(`Cache populated with ${stats.totalRecords} total records`);
        console.log('   ✓ Cache initialized');
        console.log(`   📈 Record breakdown:`);
        Object.entries(stats).forEach(([k, v]) => {
          if (k !== 'totalRecords' && typeof v === 'number') {
            console.log(`      • ${k}: ${v}`);
          }
        });
        console.log('');
      } else {
        results['✓'].push('Cache ready (empty)');
        console.log('   ✓ Cache initialized (no data yet)\n');
      }
    } catch (err) {
      results['✗'].push(`Cache check failed: ${err.message}`);
      console.log(`   ✗ Cache error: ${err.message}\n`);
    }

    // Test 6: Data integrity
    console.log('6️⃣  Checking data integrity...');
    try {
      const tareas = await db.tareas.toArray();
      const notas = await db.notas.toArray();
      const chat = await db.chat.toArray();

      const hasData = tareas.length > 0 || notas.length > 0 || chat.length > 0;
      if (hasData) {
        results['✓'].push(`Data migrated: ${tareas.length} tareas, ${notas.length} notas, ${chat.length} chat messages`);
        console.log(`   ✓ Tareas: ${tareas.length} records`);
        console.log(`   ✓ Notas: ${notas.length} records`);
        console.log(`   ✓ Chat: ${chat.length} messages\n`);
      } else {
        results['✓'].push('No user data yet (normal for new install)');
        console.log('   ✓ Tables empty (first install or new user)\n');
      }
    } catch (err) {
      results['✗'].push(`Data integrity check failed: ${err.message}`);
      console.log(`   ✗ Error: ${err.message}\n`);
    }

    // Test 7: Old localStorage still present
    console.log('7️⃣  Checking localStorage cleanup status...');
    const oldKeys = Object.keys(localStorage).filter(k => k.startsWith('vib-'));
    if (oldKeys.length > 0) {
      results['✓'].push(`Old localStorage still present (${oldKeys.length} keys) - ready for cleanup`);
      console.log(`   ℹ️  ${oldKeys.length} old keys still in localStorage:`);
      oldKeys.forEach(k => console.log(`      • ${k}`));
      console.log('   (Will be deleted after 1 week confirmation)\n');
    } else {
      results['✓'].push('Old localStorage already cleaned up');
      console.log('   ✓ Cleanup complete\n');
    }

    // Test 8: Write functionality
    console.log('8️⃣  Testing write functionality...');
    try {
      const testKey = '_migration-test-' + Date.now();
      const testValue = 'test-value-' + Math.random();

      // Write
      Storage.setItem(testKey, testValue);

      // Wait for background save
      await new Promise(r => setTimeout(r, 100));

      // Read back
      const dbValue = await db.keyValueStore
        .where('key')
        .equals(testKey)
        .first();

      if (dbValue && dbValue.value === testValue) {
        results['✓'].push('Write → persist to IndexedDB works');
        console.log('   ✓ Cache write → background persist verified');
      } else {
        results['✗'].push('Write persistence failed');
        console.log('   ✗ Write persistence test failed');
      }

      // Cleanup
      await db.keyValueStore.where('key').equals(testKey).delete();
      console.log('');
    } catch (err) {
      results['✗'].push(`Write test failed: ${err.message}`);
      console.log(`   ✗ Write test error: ${err.message}\n`);
    }
  } catch (err) {
    console.error('FATAL ERROR:', err);
    results['✗'].push(`Unexpected error: ${err.message}`);
  }

  printResults(results);
}

function printResults(results) {
  console.log('\n' + '═'.repeat(60));
  console.log('SUMMARY');
  console.log('═'.repeat(60) + '\n');

  if (results['✓'].length > 0) {
    console.log('✅ PASSED (' + results['✓'].length + '):\n');
    results['✓'].forEach(item => {
      console.log('  ✓ ' + item);
    });
    console.log('');
  }

  if (results['✗'].length > 0) {
    console.log('❌ FAILED (' + results['✗'].length + '):\n');
    results['✗'].forEach(item => {
      console.log('  ✗ ' + item);
    });
    console.log('');
  }

  if (results['✗'].length === 0) {
    console.log('🎉 ALL CHECKS PASSED!\n');
    console.log('Your IndexedDB migration is ready for production.\n');
  } else {
    console.log('⚠️  Some checks failed. See details above.\n');
    console.log('Debugging steps:');
    console.log('  1. Check browser console for errors');
    console.log('  2. Open DevTools → Application → IndexedDB');
    console.log('  3. Verify tables exist and have data');
    console.log('  4. See INDEXEDDB-MIGRATION.md "Debugging" section\n');
  }

  console.log('═'.repeat(60) + '\n');

  // Export summary
  console.log('📋 EXPORT FOR RECORD:\n');
  console.log(JSON.stringify({
    timestamp: new Date().toISOString(),
    passed: results['✓'].length,
    failed: results['✗'].length,
    details: results,
  }, null, 2));

  return results['✗'].length === 0;
}

// Run verification
verifyMigration().then(success => {
  if (success) {
    console.log('\n✅ Ready to clean up old localStorage (after 1 week):\n');
    console.log('  cleanupOldLocalStorage();');
  }
});
