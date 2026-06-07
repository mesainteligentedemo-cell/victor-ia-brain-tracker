# Integration Example: _tmp_check.js Conversion

This document shows exactly how to convert your existing `_tmp_check.js` to use IndexedDB instead of localStorage.

## Before → After Comparison

### Data Initialization

**BEFORE (_tmp_check.js):**
```javascript
const TAREAS = JSON.parse(localStorage.getItem('vib-tareas')||'[]');
const NOTAS = JSON.parse(localStorage.getItem('vib-notas')||'{}');
let chatHistory = JSON.parse(localStorage.getItem('vib-chat')||'[]');
const _cfgExtra = JSON.parse(localStorage.getItem('vib-cfg-extra')||'{}');

const CFG = {
  apiKey: localStorage.getItem('vib-apikey') || '',
  model: localStorage.getItem('vib-model') || 'anthropic/claude-haiku-4.5',
  elKey: localStorage.getItem('vib-elkey') || 'sk_87d5a7899d6c489c94232248c4880a0c4fe317adb3701e67',
  elVoice: localStorage.getItem('vib-elvoice') || 'iDEmt5MnqUotdwCIVplo',
  vercelToken: localStorage.getItem('vib-vercel-token') || '',
  n8nUrl: localStorage.getItem('vib-n8n-url') || 'https://n8n.srv1013903.hstgr.cloud/webhook/brain-tracker',
  ...
};

let ACTIVIDADES = JSON.parse(localStorage.getItem('vib-actividades')||'[]');
let RATINGS = JSON.parse(localStorage.getItem('vib-ratings')||'[]');
```

**AFTER (with IndexedDB):**
```javascript
import { Storage } from './db/index.js';

// Initialize with defaults (sync read from cache)
const TAREAS = JSON.parse(Storage.getItem('vib-tareas') || '[]');
const NOTAS = JSON.parse(Storage.getItem('vib-notas') || '{}');
let chatHistory = JSON.parse(Storage.getItem('vib-chat') || '[]');
const _cfgExtra = JSON.parse(Storage.getItem('vib-cfg-extra') || '{}');

const CFG = {
  apiKey: Storage.getItem('vib-apikey') || '',
  model: Storage.getItem('vib-model') || 'anthropic/claude-haiku-4.5',
  elKey: Storage.getItem('vib-elkey') || 'sk_87d5a7899d6c489c94232248c4880a0c4fe317adb3701e67',
  elVoice: Storage.getItem('vib-elvoice') || 'iDEmt5MnqUotdwCIVplo',
  vercelToken: Storage.getItem('vib-vercel-token') || '',
  n8nUrl: Storage.getItem('vib-n8n-url') || 'https://n8n.srv1013903.hstgr.cloud/webhook/brain-tracker',
  ...
};

let ACTIVIDADES = JSON.parse(Storage.getItem('vib-actividades') || '[]');
let RATINGS = JSON.parse(Storage.getItem('vib-ratings') || '[]');
```

### Saving Data

**BEFORE:**
```javascript
// Save notes
localStorage.setItem('vib-notas', JSON.stringify(NOTAS));

// Save configuration
localStorage.setItem('vib-apikey', CFG.apiKey);
localStorage.setItem('vib-model', CFG.model);
localStorage.setItem('vib-elkey', CFG.elKey);
localStorage.setItem('vib-elvoice', CFG.elVoice);
localStorage.setItem('vib-vercel-token', CFG.vercelToken);
localStorage.setItem('vib-n8n-url', CFG.n8nUrl);

// Save bulk
localStorage.setItem('vib-cfg-extra', JSON.stringify({
  userName: CFG.userName,
  agencyName: CFG.agencyName,
  maxTokens: CFG.maxTokens,
  autoTTS: CFG.autoTTS,
  homeDefault: CFG.homeDefault,
  trackerDefault: CFG.trackerDefault,
  customSysPrompt: CFG.customSysPrompt
}));
```

**AFTER (Fire-and-Forget Style — Recommended):**
```javascript
// Save notes (non-blocking, returns immediately)
Storage.setItem('vib-notas', JSON.stringify(NOTAS));

// Save configuration
Storage.setItem('vib-apikey', CFG.apiKey);
Storage.setItem('vib-model', CFG.model);
Storage.setItem('vib-elkey', CFG.elKey);
Storage.setItem('vib-elvoice', CFG.elVoice);
Storage.setItem('vib-vercel-token', CFG.vercelToken);
Storage.setItem('vib-n8n-url', CFG.n8nUrl);

// Save bulk
Storage.setItem('vib-cfg-extra', JSON.stringify({
  userName: CFG.userName,
  agencyName: CFG.agencyName,
  maxTokens: CFG.maxTokens,
  autoTTS: CFG.autoTTS,
  homeDefault: CFG.homeDefault,
  trackerDefault: CFG.trackerDefault,
  customSysPrompt: CFG.customSysPrompt
}));
```

**AFTER (Strict Async Style — If You Need Guarantees):**
```javascript
async function saveTareas() {
  await Storage.setItem('vib-tareas', JSON.stringify(TAREAS));
}

async function saveConfig() {
  await Promise.all([
    Storage.setItem('vib-apikey', CFG.apiKey),
    Storage.setItem('vib-model', CFG.model),
    Storage.setItem('vib-elkey', CFG.elKey),
    Storage.setItem('vib-elvoice', CFG.elVoice),
    Storage.setItem('vib-vercel-token', CFG.vercelToken),
    Storage.setItem('vib-n8n-url', CFG.n8nUrl),
  ]);
}
```

### Clearing Data

**BEFORE:**
```javascript
localStorage.removeItem('vib-actividades');
```

**AFTER:**
```javascript
Storage.removeItem('vib-actividades'); // Fire-and-forget
// or
await Storage.removeItem('vib-actividades'); // Wait for completion
```

### Bulk Operations

**BEFORE:**
```javascript
// Sync from auto-tracker
const lastSync = parseInt(localStorage.getItem('vib-last-n8n-sync')||'0');
if(Date.now()-lastSync > 60000) { 
  localStorage.setItem('vib-last-n8n-sync', Date.now()); 
  syncFromAutoTracker(); 
}

// Update from server response
if(d.actividades) { 
  ACTIVIDADES.length=0; 
  ACTIVIDADES.push(...d.actividades); 
  localStorage.setItem('vib-actividades', JSON.stringify(ACTIVIDADES)); 
}
if(d.ratings) { 
  RATINGS.length=0; 
  RATINGS.push(...d.ratings); 
  localStorage.setItem('vib-ratings', JSON.stringify(RATINGS)); 
}
if(d.tareas) { 
  TAREAS.length=0; 
  TAREAS.push(...d.tareas); 
  localStorage.setItem('vib-tareas', JSON.stringify(TAREAS)); 
}
```

**AFTER:**
```javascript
// Sync from auto-tracker
const lastSync = parseInt(Storage.getItem('vib-last-n8n-sync')||'0');
if(Date.now()-lastSync > 60000) { 
  Storage.setItem('vib-last-n8n-sync', Date.now().toString()); 
  syncFromAutoTracker(); 
}

// Update from server response
if(d.actividades) { 
  ACTIVIDADES.length=0; 
  ACTIVIDADES.push(...d.actividades); 
  Storage.setItem('vib-actividades', JSON.stringify(ACTIVIDADES)); 
}
if(d.ratings) { 
  RATINGS.length=0; 
  RATINGS.push(...d.ratings); 
  Storage.setItem('vib-ratings', JSON.stringify(RATINGS)); 
}
if(d.tareas) { 
  TAREAS.length=0; 
  TAREAS.push(...d.tareas); 
  Storage.setItem('vib-tareas', JSON.stringify(TAREAS)); 
}
```

## Step-by-Step Conversion

### 1. Add Import at Top

```javascript
// At the very top of _tmp_check.js
import { Storage, initializeStorageCache } from './db/index.js';
```

### 2. Add Async Wrapper for Initialization

If your current code runs synchronously, wrap initialization:

```javascript
async function initializeApp() {
  // This runs migration from localStorage to IndexedDB
  await initializeStorageCache();

  // NOW initialize your data from IndexedDB
  const TAREAS = JSON.parse(Storage.getItem('vib-tareas') || '[]');
  const NOTAS = JSON.parse(Storage.getItem('vib-notas') || '{}');
  // ... rest of initialization
}

// Call this instead of running code synchronously
await initializeApp();
```

### 3. Global Search & Replace

Use your editor's find/replace (Regex mode):

```regex
# Pattern 1: localStorage.getItem(
Find:    localStorage\.getItem\(
Replace: Storage.getItem(

# Pattern 2: localStorage.setItem(
Find:    localStorage\.setItem\(
Replace: Storage.setItem(

# Pattern 3: localStorage.removeItem(
Find:    localStorage\.removeItem\(
Replace: Storage.removeItem(

# Pattern 4: localStorage.clear(
Find:    localStorage\.clear\(
Replace: Storage.clear(
```

### 4. Test Each Section

After each batch of changes, test in console:

```javascript
// Test read
console.log(Storage.getItem('vib-apikey'));

// Test write
Storage.setItem('vib-test', 'test-value');

// Test write + read
await new Promise(r => setTimeout(r, 50));
console.log(Storage.getItem('vib-test'));

// Test IndexedDB
const tareas = await db.tareas.toArray();
console.log('Tareas in DB:', tareas.length);
```

## Complete Migration Template

Here's a minimal skeleton showing the pattern:

```javascript
// ============================================================================
// IMPORTS
// ============================================================================
import { Storage, initializeStorageCache } from './db/index.js';

// ============================================================================
// INITIALIZATION
// ============================================================================
async function initializeApp() {
  // This runs migration from localStorage → IndexedDB on first load
  await initializeStorageCache();
  console.log('✓ Storage ready');

  // NOW safe to access Storage
  loadDataFromStorage();
  setupEventListeners();
  startMainLoop();
}

// ============================================================================
// LOAD DATA
// ============================================================================
function loadDataFromStorage() {
  // Read from cache (synchronous)
  const TAREAS = JSON.parse(Storage.getItem('vib-tareas') || '[]');
  const NOTAS = JSON.parse(Storage.getItem('vib-notas') || '{}');
  const CFG = {
    apiKey: Storage.getItem('vib-apikey') || '',
    model: Storage.getItem('vib-model') || 'anthropic/claude-haiku-4.5',
    // ... rest of config
  };

  console.log('Loaded:', { tareas: TAREAS.length, config: CFG.apiKey ? 'set' : 'unset' });
}

// ============================================================================
// SAVE DATA
// ============================================================================
function saveData() {
  // Fire-and-forget (non-blocking)
  Storage.setItem('vib-tareas', JSON.stringify(TAREAS));
  Storage.setItem('vib-apikey', CFG.apiKey);
  // Persists to IndexedDB in background
}

// ============================================================================
// MAIN
// ============================================================================
initializeApp().catch(err => {
  console.error('Startup failed:', err);
  // App will still work with fallback
});
```

## Debugging Migration Issues

If data doesn't appear after migration:

```javascript
// Check 1: Is IndexedDB database created?
console.log('IndexedDB databases:', await indexedDB.databases());

// Check 2: Did migration run?
const migrations = await db.migrations.toArray();
console.log('Migrations:', migrations);

// Check 3: What's in each table?
console.log('Tareas:', (await db.tareas.toArray()).length);
console.log('Notas:', (await db.notas.toArray()).length);
console.log('Chat:', (await db.chat.toArray()).length);
console.log('Config:', await db.keyValueStore.toArray());

// Check 4: What's in localStorage (should still be there)?
console.log('localStorage keys:', Object.keys(localStorage).filter(k => k.startsWith('vib-')));

// Check 5: Is cache initialized?
import { getStorageStats } from './db/index.js';
console.log('Cache stats:', await getStorageStats());
```

## Performance Comparison

### Before (localStorage)
- Read: <1ms (instant)
- Write: <1ms (synchronous)
- Capacity: 5-10MB
- No indexing

### After (IndexedDB via Dexie)
- Read from cache: <1ms (instant)
- Write (cache only): <1ms (instant)
- Write (persist): 5-20ms (background)
- Capacity: 50MB+
- Full indexing + queries

## Verification Checklist

After conversion:

- [ ] App loads without errors
- [ ] Data persists after reload
- [ ] Settings (apiKey, model, etc.) work
- [ ] Tareas/Notas load correctly
- [ ] Chat history preserved
- [ ] New data saves properly
- [ ] No localStorage errors in console
- [ ] IndexedDB shows in DevTools
