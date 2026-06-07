/**
 * Victor IA Brain Tracker — IndexedDB Storage via Dexie.js
 * Supports 50MB+ storage, automatic migration from localStorage
 * Maintains same API surface as localStorage for drop-in replacement
 */

import Dexie from 'dexie';

// ============================================================================
// DATABASE SCHEMA
// ============================================================================

export const db = new Dexie('VictorIABrainTracker');

db.version(1).stores({
  // Storage tables — each table is a key-value pair
  keyValueStore: '++id, key', // id (auto), key (indexed)

  // Domain-specific tables for bulk operations
  tareas: '++id, timestamp', // Task data
  notas: '++id, timestamp', // Notes
  chat: '++id, timestamp, session', // Chat history with session indexing
  actividades: '++id, timestamp, userId', // Activities with user index
  ratings: '++id, timestamp, tipo', // Ratings with type index
  proyectosExtra: '++id, nombre', // Custom projects added by user

  // Metadata for migration tracking
  migrations: 'id, type', // Track which migrations ran
});

// ============================================================================
// MIGRATION SERVICE
// ============================================================================

export class MigrationService {
  /**
   * Detect if migration is needed (localStorage → IndexedDB)
   */
  static async isMigrationNeeded() {
    const migrationRun = await db.migrations
      .where('id')
      .equals('localStorage-to-indexeddb-v1')
      .first();

    if (migrationRun) return false; // Already migrated

    // Check if localStorage has any data
    const keys = Object.keys(localStorage);
    return keys.some(k => k.startsWith('vib-'));
  }

  /**
   * Run automatic migration from localStorage on first load
   */
  static async migrateFromLocalStorage() {
    console.log('[Migration] Starting localStorage → IndexedDB migration...');

    try {
      // Mapping: localStorage key → table + data
      const migrations = {
        'vib-tareas': { table: 'tareas', parse: true },
        'vib-notas': { table: 'notas', parse: true },
        'vib-chat': { table: 'chat', parse: true },
        'vib-actividades': { table: 'actividades', parse: true },
        'vib-ratings': { table: 'ratings', parse: true },
        'vib-proyectos-extra': { table: 'proyectosExtra', parse: true },
        'vib-apikey': { table: 'keyValueStore', key: 'config.apiKey', parse: false },
        'vib-model': { table: 'keyValueStore', key: 'config.model', parse: false },
        'vib-elkey': { table: 'keyValueStore', key: 'config.elKey', parse: false },
        'vib-elvoice': { table: 'keyValueStore', key: 'config.elVoice', parse: false },
        'vib-vercel-token': { table: 'keyValueStore', key: 'config.vercelToken', parse: false },
        'vib-n8n-url': { table: 'keyValueStore', key: 'config.n8nUrl', parse: false },
        'vib-cfg-extra': { table: 'keyValueStore', key: 'config.extra', parse: true },
        'vib-last-n8n-sync': { table: 'keyValueStore', key: 'sync.lastN8nSync', parse: false },
      };

      for (const [lsKey, config] of Object.entries(migrations)) {
        const value = localStorage.getItem(lsKey);
        if (!value) continue;

        try {
          if (config.table === 'keyValueStore') {
            // Store in key-value table
            await db.keyValueStore.put({
              key: config.key,
              value: config.parse ? JSON.parse(value) : value,
              timestamp: Date.now(),
            });
            console.log(`[Migration] ${lsKey} → keyValueStore.${config.key}`);
          } else {
            // Store in domain-specific table
            const data = config.parse ? JSON.parse(value) : value;
            const items = Array.isArray(data) ? data : [data];

            await db[config.table].bulkAdd(
              items.map((item, idx) => ({
                ...item,
                timestamp: item.timestamp || Date.now(),
                _migratedFrom: lsKey,
                _migrationIndex: idx,
              }))
            );
            console.log(`[Migration] ${lsKey} → ${config.table} (${items.length} records)`);
          }
        } catch (err) {
          console.error(`[Migration] Failed to migrate ${lsKey}:`, err);
        }
      }

      // Mark migration as complete
      await db.migrations.put({
        id: 'localStorage-to-indexeddb-v1',
        type: 'migration',
        timestamp: Date.now(),
        status: 'completed',
      });

      console.log('[Migration] ✓ localStorage → IndexedDB migration complete');
      return true;
    } catch (err) {
      console.error('[Migration] Fatal error:', err);
      throw err;
    }
  }
}

// ============================================================================
// UNIFIED STORAGE API (drop-in replacement for localStorage)
// ============================================================================

export class StorageAPI {
  /**
   * Initialize storage (run migrations if needed)
   */
  static async init() {
    if (await MigrationService.isMigrationNeeded()) {
      await MigrationService.migrateFromLocalStorage();
    }
  }

  /**
   * Get item (key-value pair or domain-specific)
   * @param {string} key - Storage key (e.g., 'vib-tareas', 'config.apiKey')
   * @returns {*} Parsed value or null
   */
  static async getItem(key) {
    // If key looks like it references a domain table, fetch from there
    if (key === 'vib-tareas') {
      const items = await db.tareas.toArray();
      return items.length > 0 ? JSON.stringify(items) : null;
    }
    if (key === 'vib-notas') {
      const items = await db.notas.toArray();
      return items.length > 0 ? JSON.stringify(items) : null;
    }
    if (key === 'vib-chat') {
      const items = await db.chat.toArray();
      return items.length > 0 ? JSON.stringify(items) : null;
    }
    if (key === 'vib-actividades') {
      const items = await db.actividades.toArray();
      return items.length > 0 ? JSON.stringify(items) : null;
    }
    if (key === 'vib-ratings') {
      const items = await db.ratings.toArray();
      return items.length > 0 ? JSON.stringify(items) : null;
    }
    if (key === 'vib-proyectos-extra') {
      const items = await db.proyectosExtra.toArray();
      return items.length > 0 ? JSON.stringify(items) : null;
    }

    // For config keys, fetch from keyValueStore
    const record = await db.keyValueStore
      .where('key')
      .equals(this._normalizeKey(key))
      .first();

    return record ? (typeof record.value === 'string' ? record.value : JSON.stringify(record.value)) : null;
  }

  /**
   * Set item
   * @param {string} key - Storage key
   * @param {string|*} value - Value to store
   */
  static async setItem(key, value) {
    if (key === 'vib-tareas') {
      const parsed = typeof value === 'string' ? JSON.parse(value) : value;
      await db.tareas.clear();
      await db.tareas.bulkAdd(Array.isArray(parsed) ? parsed : [parsed]);
      return;
    }
    if (key === 'vib-notas') {
      const parsed = typeof value === 'string' ? JSON.parse(value) : value;
      await db.notas.clear();
      await db.notas.bulkAdd(Array.isArray(parsed) ? parsed : [parsed]);
      return;
    }
    if (key === 'vib-chat') {
      const parsed = typeof value === 'string' ? JSON.parse(value) : value;
      await db.chat.clear();
      await db.chat.bulkAdd(Array.isArray(parsed) ? parsed : [parsed]);
      return;
    }
    if (key === 'vib-actividades') {
      const parsed = typeof value === 'string' ? JSON.parse(value) : value;
      await db.actividades.clear();
      await db.actividades.bulkAdd(Array.isArray(parsed) ? parsed : [parsed]);
      return;
    }
    if (key === 'vib-ratings') {
      const parsed = typeof value === 'string' ? JSON.parse(value) : value;
      await db.ratings.clear();
      await db.ratings.bulkAdd(Array.isArray(parsed) ? parsed : [parsed]);
      return;
    }
    if (key === 'vib-proyectos-extra') {
      const parsed = typeof value === 'string' ? JSON.parse(value) : value;
      await db.proyectosExtra.clear();
      await db.proyectosExtra.bulkAdd(Array.isArray(parsed) ? parsed : [parsed]);
      return;
    }

    // For config keys, store in keyValueStore
    const normalizedKey = this._normalizeKey(key);
    const parsed = typeof value === 'string' ? value : JSON.stringify(value);

    await db.keyValueStore.put({
      key: normalizedKey,
      value: parsed,
      timestamp: Date.now(),
    });
  }

  /**
   * Remove item
   */
  static async removeItem(key) {
    if (key === 'vib-tareas') {
      await db.tareas.clear();
      return;
    }
    if (key === 'vib-notas') {
      await db.notas.clear();
      return;
    }
    if (key === 'vib-chat') {
      await db.chat.clear();
      return;
    }
    if (key === 'vib-actividades') {
      await db.actividades.clear();
      return;
    }
    if (key === 'vib-ratings') {
      await db.ratings.clear();
      return;
    }
    if (key === 'vib-proyectos-extra') {
      await db.proyectosExtra.clear();
      return;
    }

    const normalizedKey = this._normalizeKey(key);
    await db.keyValueStore
      .where('key')
      .equals(normalizedKey)
      .delete();
  }

  /**
   * Clear all data
   */
  static async clear() {
    await Promise.all([
      db.keyValueStore.clear(),
      db.tareas.clear(),
      db.notas.clear(),
      db.chat.clear(),
      db.actividades.clear(),
      db.ratings.clear(),
      db.proyectosExtra.clear(),
    ]);
  }

  /**
   * Get storage stats (useful for monitoring 50MB+ limit)
   */
  static async getStats() {
    const stats = {
      keyValueStore: await db.keyValueStore.count(),
      tareas: await db.tareas.count(),
      notas: await db.notas.count(),
      chat: await db.chat.count(),
      actividades: await db.actividades.count(),
      ratings: await db.ratings.count(),
      proyectosExtra: await db.proyectosExtra.count(),
      totalRecords: 0,
    };

    stats.totalRecords = Object.values(stats).reduce((a, b) => a + b, 0);
    return stats;
  }

  /**
   * Export all data as JSON (for backup/debugging)
   */
  static async exportAll() {
    return {
      keyValueStore: await db.keyValueStore.toArray(),
      tareas: await db.tareas.toArray(),
      notas: await db.notas.toArray(),
      chat: await db.chat.toArray(),
      actividades: await db.actividades.toArray(),
      ratings: await db.ratings.toArray(),
      proyectosExtra: await db.proyectosExtra.toArray(),
      exportedAt: new Date().toISOString(),
    };
  }

  /**
   * Import data from JSON backup
   */
  static async importAll(data) {
    try {
      await StorageAPI.clear();

      if (data.keyValueStore) {
        await db.keyValueStore.bulkAdd(data.keyValueStore);
      }
      if (data.tareas) {
        await db.tareas.bulkAdd(data.tareas);
      }
      if (data.notas) {
        await db.notas.bulkAdd(data.notas);
      }
      if (data.chat) {
        await db.chat.bulkAdd(data.chat);
      }
      if (data.actividades) {
        await db.actividades.bulkAdd(data.actividades);
      }
      if (data.ratings) {
        await db.ratings.bulkAdd(data.ratings);
      }
      if (data.proyectosExtra) {
        await db.proyectosExtra.bulkAdd(data.proyectosExtra);
      }

      console.log('[Import] ✓ Data imported successfully');
    } catch (err) {
      console.error('[Import] Failed:', err);
      throw err;
    }
  }

  /**
   * Normalize storage keys (e.g., 'vib-apikey' → 'config.apiKey')
   */
  static _normalizeKey(key) {
    const mapping = {
      'vib-apikey': 'config.apiKey',
      'vib-model': 'config.model',
      'vib-elkey': 'config.elKey',
      'vib-elvoice': 'config.elVoice',
      'vib-vercel-token': 'config.vercelToken',
      'vib-n8n-url': 'config.n8nUrl',
      'vib-cfg-extra': 'config.extra',
      'vib-last-n8n-sync': 'sync.lastN8nSync',
    };
    return mapping[key] || key;
  }
}

export default StorageAPI;
