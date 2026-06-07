/**
 * Synchronous Storage Wrapper
 * Provides localStorage-like API with IndexedDB backend
 * Uses in-memory cache for synchronous reads, background updates
 */

import { StorageAPI, MigrationService, db } from './dexie-store.js';

// ============================================================================
// IN-MEMORY CACHE (for synchronous reads)
// ============================================================================

const cache = new Map();
let cacheInitialized = false;

/**
 * Preload cache from IndexedDB on app start
 * Call this once during app initialization
 */
export async function initializeStorageCache() {
  if (cacheInitialized) return;

  try {
    console.log('[Cache] Initializing storage cache...');

    // Run migration if needed
    await StorageAPI.init();

    // Preload all data into memory
    const [kvStore, tareas, notas, chat, actividades, ratings, proyectosExtra] = await Promise.all([
      db.keyValueStore.toArray(),
      db.tareas.toArray(),
      db.notas.toArray(),
      db.chat.toArray(),
      db.actividades.toArray(),
      db.ratings.toArray(),
      db.proyectosExtra.toArray(),
    ]);

    // Populate cache
    kvStore.forEach(record => {
      cache.set(record.key, record.value);
    });

    // Store domain tables as JSON strings (mimics localStorage behavior)
    cache.set('_vib-tareas', JSON.stringify(tareas));
    cache.set('_vib-notas', JSON.stringify(notas));
    cache.set('_vib-chat', JSON.stringify(chat));
    cache.set('_vib-actividades', JSON.stringify(actividades));
    cache.set('_vib-ratings', JSON.stringify(ratings));
    cache.set('_vib-proyectos-extra', JSON.stringify(proyectosExtra));

    // Convert back to original key names for compatibility
    const cacheMapping = {
      'config.apiKey': 'vib-apikey',
      'config.model': 'vib-model',
      'config.elKey': 'vib-elkey',
      'config.elVoice': 'vib-elvoice',
      'config.vercelToken': 'vib-vercel-token',
      'config.n8nUrl': 'vib-n8n-url',
      'config.extra': 'vib-cfg-extra',
      'sync.lastN8nSync': 'vib-last-n8n-sync',
    };

    const newCache = new Map();
    cache.forEach((value, key) => {
      newCache.set(cacheMapping[key] || key, value);
    });
    cache.clear();
    newCache.forEach((value, key) => cache.set(key, value));

    cacheInitialized = true;
    console.log(`[Cache] ✓ Initialized with ${cache.size} entries`);
  } catch (err) {
    console.error('[Cache] Initialization failed:', err);
    throw err;
  }
}

/**
 * Synchronous localStorage replacement (reads from cache)
 * All writes are async but appear instant via cache
 */
export const Storage = {
  /**
   * Get item (SYNC — reads from cache)
   */
  getItem(key) {
    if (!cacheInitialized) {
      console.warn(
        `[Storage] Cache not initialized. Call initializeStorageCache() on app start. Returning null for key: ${key}`
      );
      return null;
    }

    // Map domain keys
    const mappedKey = this._mapKey(key);
    return cache.get(mappedKey) || null;
  },

  /**
   * Set item (ASYNC — updates cache immediately, persists to IndexedDB in background)
   * @param {string} key
   * @param {string} value
   * @returns {Promise<void>}
   */
  async setItem(key, value) {
    const mappedKey = this._mapKey(key);

    // Update cache immediately (synchronous)
    cache.set(mappedKey, value);

    // Persist to IndexedDB in background (fire and forget)
    setImmediate(async () => {
      try {
        await StorageAPI.setItem(key, value);
      } catch (err) {
        console.error(`[Storage] Background save failed for ${key}:`, err);
        // Attempt recovery: try again in 3 seconds
        setTimeout(async () => {
          try {
            await StorageAPI.setItem(key, value);
            console.log(`[Storage] ✓ Recovered save for ${key}`);
          } catch (retryErr) {
            console.error(`[Storage] Permanent failure for ${key}:`, retryErr);
          }
        }, 3000);
      }
    });
  },

  /**
   * Remove item (ASYNC)
   */
  async removeItem(key) {
    const mappedKey = this._mapKey(key);
    cache.delete(mappedKey);

    setImmediate(async () => {
      try {
        await StorageAPI.removeItem(key);
      } catch (err) {
        console.error(`[Storage] Failed to remove ${key}:`, err);
      }
    });
  },

  /**
   * Clear all storage (ASYNC)
   */
  async clear() {
    cache.clear();

    setImmediate(async () => {
      try {
        await StorageAPI.clear();
        console.log('[Storage] ✓ All data cleared');
      } catch (err) {
        console.error('[Storage] Clear operation failed:', err);
      }
    });
  },

  /**
   * Map old key names to normalized storage keys
   */
  _mapKey(key) {
    const keyMap = {
      'vib-tareas': '_vib-tareas',
      'vib-notas': '_vib-notas',
      'vib-chat': '_vib-chat',
      'vib-actividades': '_vib-actividades',
      'vib-ratings': '_vib-ratings',
      'vib-proyectos-extra': '_vib-proyectos-extra',
    };
    return keyMap[key] || key;
  },
};

// ============================================================================
// ADVANCED OPERATIONS
// ============================================================================

/**
 * Get storage statistics (useful for monitoring storage quota)
 */
export async function getStorageStats() {
  return {
    cache: cache.size,
    ...await StorageAPI.getStats(),
  };
}

/**
 * Export all data as JSON
 */
export async function exportStorageData() {
  return await StorageAPI.exportAll();
}

/**
 * Import data from JSON backup
 */
export async function importStorageData(data) {
  await StorageAPI.importAll(data);
  // Reinitialize cache
  cacheInitialized = false;
  await initializeStorageCache();
}

/**
 * Synchronize cache with database (manual sync)
 * Useful if IndexedDB was updated externally
 */
export async function syncCacheWithDatabase() {
  console.log('[Sync] Syncing cache with database...');
  cacheInitialized = false;
  await initializeStorageCache();
  console.log('[Sync] ✓ Cache synchronized');
}

/**
 * Delete old localStorage keys (cleanup after migration)
 * Call once after confirming IndexedDB works
 */
export function cleanupOldLocalStorage() {
  const oldKeys = [
    'vib-tareas',
    'vib-notas',
    'vib-chat',
    'vib-actividades',
    'vib-ratings',
    'vib-proyectos-extra',
    'vib-apikey',
    'vib-model',
    'vib-elkey',
    'vib-elvoice',
    'vib-vercel-token',
    'vib-n8n-url',
    'vib-cfg-extra',
    'vib-last-n8n-sync',
  ];

  let cleaned = 0;
  oldKeys.forEach(key => {
    if (localStorage.getItem(key) !== null) {
      localStorage.removeItem(key);
      cleaned++;
    }
  });

  console.log(`[Cleanup] ✓ Removed ${cleaned} old localStorage keys`);
  return cleaned;
}

/**
 * Get detailed debug info (for troubleshooting)
 */
export async function getStorageDebugInfo() {
  const stats = await getStorageStats();
  const cacheEntries = Array.from(cache.entries()).map(([k, v]) => ({
    key: k,
    valueLength: typeof v === 'string' ? v.length : JSON.stringify(v).length,
  }));

  return {
    initialized: cacheInitialized,
    stats,
    cacheEntries,
    hasOldLocalStorage: Object.keys(localStorage).filter(k => k.startsWith('vib-')).length > 0,
  };
}

export default Storage;
