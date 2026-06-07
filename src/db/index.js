/**
 * Export all storage APIs from one place
 * Usage: import { Storage, initializeStorageCache, getStorageStats } from './db/index.js'
 */

export {
  Storage,
  initializeStorageCache,
  getStorageStats,
  exportStorageData,
  importStorageData,
  syncCacheWithDatabase,
  cleanupOldLocalStorage,
  getStorageDebugInfo,
} from './storage-sync.js';

export {
  db,
  MigrationService,
  StorageAPI,
} from './dexie-store.js';

// Default export
export { Storage as default } from './storage-sync.js';
