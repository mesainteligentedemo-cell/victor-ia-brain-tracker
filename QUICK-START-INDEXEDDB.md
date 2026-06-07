# Quick Start: IndexedDB Migration (5 Steps)

## TL;DR

Replace localStorage with IndexedDB (50MB+ storage) in 5 minutes.

## Step 1: Install Dexie.js

```bash
npm install dexie
```

## Step 2: Add Files to Project

Copy these 3 files to your `src/db/` directory:

1. **dexie-store.js** — Database schema + migration logic
2. **storage-sync.js** — Synchronous cache wrapper
3. **index.js** — Unified exports

All files are in this directory ready to copy.

## Step 3: Initialize on App Start

Add to your app's entry point (e.g., `App.jsx`, `main.jsx`):

```javascript
import { initializeStorageCache } from './db/index.js';

// On app startup
async function init() {
  await initializeStorageCache();
  console.log('✓ Storage ready');
}

await init();
```

## Step 4: Replace localStorage Calls

```javascript
// Old
localStorage.getItem('vib-apikey')
localStorage.setItem('vib-tareas', json)

// New
import { Storage } from './db/index.js';

Storage.getItem('vib-apikey')
Storage.setItem('vib-tareas', json)
```

## Step 5: Test in DevTools

```javascript
// Paste in console:
await db.tareas.toArray().then(t => console.log('Tareas migrated:', t.length));
```

Should show: `Tareas migrated: N` (where N = count of your tareas)

---

## What Happens

### On First Load
1. **Detection**: App detects old localStorage data
2. **Migration**: All data automatically moved to IndexedDB
3. **Cache**: Data preloaded into memory for instant reads
4. **Status**: `migrations` table records completion

### On Subsequent Loads
1. **Check**: App checks if migration already ran
2. **Skip**: Skips migration, preloads cache from IndexedDB
3. **Ready**: Everything works instantly

---

## Key Differences

| Aspect | localStorage | IndexedDB (Dexie) |
|---|---|---|
| **Capacity** | 5-10MB | 50MB+ |
| **API** | `getItem()`, `setItem()` | Same (wrapper) |
| **Reads** | Sync | Sync (from cache) |
| **Writes** | Sync | Async (fire-and-forget) |
| **Queries** | None | Yes (index, sort, filter) |

---

## API Reference

### Reads (Synchronous)

```javascript
import { Storage } from './db/index.js';

// Get value
const apiKey = Storage.getItem('vib-apikey');

// Get bulk data
const tareas = JSON.parse(Storage.getItem('vib-tareas') || '[]');
```

### Writes (Asynchronous, Fire-and-Forget)

```javascript
// Set value
Storage.setItem('vib-apikey', 'sk_...');

// Set bulk data
Storage.setItem('vib-tareas', JSON.stringify(tasks));

// Remove
Storage.removeItem('vib-apikey');

// Clear all
Storage.clear();
```

### Advanced

```javascript
import {
  getStorageStats,
  exportStorageData,
  importStorageData,
  cleanupOldLocalStorage,
  getStorageDebugInfo
} from './db/index.js';

// Monitor usage
const stats = await getStorageStats();
console.log(`Total records: ${stats.totalRecords}`);

// Backup
const backup = await exportStorageData();

// Restore
await importStorageData(backup);

// Debug
const debug = await getStorageDebugInfo();
console.log(debug);

// Cleanup old localStorage (after 1 week of successful IndexedDB use)
cleanupOldLocalStorage();
```

---

## Troubleshooting

### "Cache not initialized" warning

**Fix:** Call `initializeStorageCache()` before using Storage

```javascript
import { initializeStorageCache, Storage } from './db/index.js';

await initializeStorageCache(); // Must call first
Storage.getItem('vib-apikey'); // Now safe
```

### Data not appearing after migration

**Check:**
```javascript
// Is migration recorded?
const migrations = await db.migrations.toArray();
console.log('Migrations:', migrations);

// Does IndexedDB have data?
console.log('Tareas:', (await db.tareas.toArray()).length);

// Is old localStorage still there?
console.log('Old keys:', Object.keys(localStorage).filter(k => k.startsWith('vib-')));
```

### Write not persisting

**Note:** `Storage.setItem()` updates cache immediately but persists to IndexedDB in the background. This is intentional (non-blocking). Give it 100ms:

```javascript
Storage.setItem('vib-tareas', json);
await new Promise(r => setTimeout(r, 100));
// Now it's persisted to IndexedDB
```

---

## Migration Verification Checklist

After setup:

- [ ] No console errors on app start
- [ ] DevTools → Application → IndexedDB shows `VictorIABrainTracker` database
- [ ] Each table has records (tareas, notas, chat, etc.)
- [ ] `migrations` table has entry with `status: 'completed'`
- [ ] `Storage.getItem()` returns values
- [ ] Old localStorage keys still exist (not deleted yet)

---

## Performance

- **Cold start**: ~50-100ms (preload cache)
- **Read**: <1ms (from cache)
- **Write**: <1ms (cache) + 5-20ms background (IndexedDB)
- **Storage**: 50MB+ vs 5-10MB with localStorage

---

## Next Steps

1. **Read full guide**: `INDEXEDDB-MIGRATION.md`
2. **See examples**: `INTEGRATION-EXAMPLE.md`
3. **Detailed checklist**: `MIGRATION-CHECKLIST.md`

---

## Support

### Dexie.js Docs
- https://dexie.org/

### Browser Support
All modern browsers support IndexedDB (Chrome, Firefox, Safari, Edge)

### Fallback
If IndexedDB unavailable, the wrapper automatically falls back to localStorage. No code changes needed.
