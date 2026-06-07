# IndexedDB Migration Checklist

## Pre-Migration

- [ ] **Backup localStorage data**
  ```javascript
  const backup = localStorage;
  console.log(JSON.stringify(backup));
  ```

- [ ] **Document current schema**
  - [ ] Check `_tmp_check.js` for all localStorage keys
  - [ ] Verify data sizes: `localStorage` in DevTools
  - [ ] Screenshot current data

- [ ] **Install Dexie.js**
  ```bash
  npm install dexie
  ```

## During Migration

### Step 1: Add Files to Project

- [ ] Copy `src/db/dexie-store.js` → Victor IA Brain Tracker
- [ ] Copy `src/db/storage-sync.js` → Victor IA Brain Tracker  
- [ ] Copy `src/db/index.js` → Victor IA Brain Tracker
- [ ] Copy `INDEXEDDB-MIGRATION.md` → root of project

### Step 2: Update App Entry Point

**File:** `app.jsx` or `main.jsx` or main entry point

```javascript
// Add at top
import { initializeStorageCache } from './db/index.js';

// In your App component or root init function
async function initializeApp() {
  try {
    await initializeStorageCache();
    console.log('✓ Storage initialized (IndexedDB)');
  } catch (err) {
    console.error('Storage init failed:', err);
    // App will still work with fallback to localStorage
  }
}

// Call before any data access
await initializeApp();
```

### Step 3: Replace localStorage Calls

**Search & Replace in code:**

```bash
# Find all localStorage references
grep -r "localStorage\." src/ --include="*.js" --include="*.jsx"
```

Replace patterns:

```javascript
// Pattern 1: Direct gets
localStorage.getItem('vib-tareas')
  → Storage.getItem('vib-tareas')

// Pattern 2: Direct sets (can keep async or fire-and-forget)
localStorage.setItem('vib-tareas', json)
  → await Storage.setItem('vib-tareas', json)  // Strict
  → Storage.setItem('vib-tareas', json)         // Fire-and-forget

// Pattern 3: Removals
localStorage.removeItem('vib-apikey')
  → await Storage.removeItem('vib-apikey')

// Pattern 4: Clear all
localStorage.clear()
  → await Storage.clear()
```

### Step 4: Test Migration Locally

In DevTools Console:

```javascript
// Test 1: Check if migration ran
await db.migrations.toArray().then(m => console.log('Migrations:', m));

// Test 2: Check IndexedDB tables populated
await Promise.all([
  db.tareas.count(),
  db.notas.count(),
  db.chat.count(),
]).then(c => console.log('Counts:', { tareas: c[0], notas: c[1], chat: c[2] }));

// Test 3: Check cache initialized
Storage.getItem('vib-apikey'); // Should return value, not null

// Test 4: Test write
await Storage.setItem('test-key', 'test-value');
console.log(Storage.getItem('test-key')); // Should be 'test-value'

// Test 5: Verify old localStorage still exists (not cleaned up yet)
console.log('Old localStorage keys:', Object.keys(localStorage).filter(k => k.startsWith('vib-')));
```

## Post-Migration Verification

### In Browser DevTools

**Step 1: Check IndexedDB**
1. Open DevTools → Application → IndexedDB
2. Click on `VictorIABrainTracker` database
3. Verify tables exist:
   - [ ] keyValueStore
   - [ ] tareas
   - [ ] notas
   - [ ] chat
   - [ ] actividades
   - [ ] ratings
   - [ ] proyectosExtra
   - [ ] migrations

**Step 2: Verify Data Migrated**
1. For each table, click it and check record count
2. Sample records to verify data integrity
3. Compare counts with localStorage backup

**Step 3: Check Migrations Table**
1. Click `migrations` table
2. Should see entry: `{ id: 'localStorage-to-indexeddb-v1', status: 'completed', ... }`

**Step 4: Storage API Test**
```javascript
import { Storage, getStorageStats } from './db/index.js';

// Get stats
const stats = await getStorageStats();
console.table(stats);

// Should show:
// keyValueStore: N
// tareas: N
// notas: N
// chat: N
// actividades: N
// ratings: N
// proyectosExtra: N
// totalRecords: SUM
```

### Performance Check

```javascript
// Measure read performance
console.time('read-cold-start');
await initializeStorageCache();
console.timeEnd('read-cold-start'); // Should be < 100ms

// Measure read from cache
console.time('read-from-cache');
Storage.getItem('vib-apikey');
console.timeEnd('read-from-cache'); // Should be < 1ms

// Measure write
console.time('write-background');
Storage.setItem('vib-tareas', JSON.stringify([{id:1}]));
console.timeEnd('write-background'); // Should be instant

// Wait for background write
await new Promise(resolve => setTimeout(resolve, 50));
const persisted = await db.tareas.toArray();
console.log('Persisted tareas:', persisted.length);
```

## Data Integrity Checks

```javascript
// Check 1: No data loss
const originalBackup = JSON.parse(localStorage.getItem('_backup-before-migration'));
const dbTareas = await db.tareas.count();
const localStorageTareas = JSON.parse(localStorage.getItem('vib-tareas')).length;
console.assert(dbTareas === localStorageTareas, 'Tareas mismatch!');

// Check 2: Config keys still accessible
const keys = ['vib-apikey', 'vib-model', 'vib-elkey', 'vib-elvoice'];
keys.forEach(k => {
  const val = Storage.getItem(k);
  console.log(`${k}: ${val ? '✓ present' : '✗ missing'}`);
});

// Check 3: Bulk operations work
const allTareas = JSON.parse(Storage.getItem('vib-tareas') || '[]');
console.log(`Tareas accessible: ${allTareas.length} items`);
```

## Cleanup (One-Time, After Verification)

**ONLY after confirming IndexedDB is working perfectly:**

```javascript
import { cleanupOldLocalStorage } from './db/index.js';

const cleaned = cleanupOldLocalStorage();
console.log(`✓ Cleaned ${cleaned} old localStorage keys`);

// Verify cleanup
console.log('Remaining vib-* keys:', 
  Object.keys(localStorage).filter(k => k.startsWith('vib-')));
// Should be empty array
```

## Rollback Plan (If Issues)

If something goes wrong:

```javascript
// Option 1: Revert to localStorage (quick)
// Comment out: await initializeStorageCache()
// Uncomment old Storage = localStorage code

// Option 2: Full reset (nuclear option)
import { db } from './db/index.js';
await db.delete();
await db.open(); // Reopens with empty schema
```

## Deployment Checklist

- [ ] All `localStorage.` calls replaced with `Storage.`
- [ ] `initializeStorageCache()` called on app startup
- [ ] No console errors on first load
- [ ] IndexedDB inspector shows migrated data
- [ ] All tests passing (if automated tests exist)
- [ ] No regression in app features
- [ ] Performance is same or better

## Post-Deployment Monitoring

**First Week:**
- [ ] Monitor console errors (check Sentry/LogRocket if enabled)
- [ ] Check IndexedDB size (should stabilize)
- [ ] Verify no duplicate migration runs
- [ ] Monitor user reports of data issues

**After 1 Week (If No Issues):**
- [ ] Run cleanup: `cleanupOldLocalStorage()`
- [ ] Confirm old localStorage keys removed
- [ ] Document migration date in MEMORY.md

## Files Changed Summary

```
victor-ia-brain-tracker/
├── src/
│   └── db/
│       ├── dexie-store.js (NEW)
│       ├── storage-sync.js (NEW)
│       └── index.js (NEW)
├── app.jsx (MODIFIED - add initializeStorageCache)
├── _tmp_check.js (MODIFIED - replace localStorage → Storage)
├── INDEXEDDB-MIGRATION.md (NEW)
└── MIGRATION-CHECKLIST.md (NEW - this file)
```

## Questions?

Reference sections in `INDEXEDDB-MIGRATION.md`:
- API Reference → How to use Storage API
- Migration Flow → How data moves from localStorage to IndexedDB
- Debugging → Common issues and solutions
- Browser Compatibility → Which browsers support IndexedDB
