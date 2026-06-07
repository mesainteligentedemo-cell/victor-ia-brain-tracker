/**
 * Lighthouse Audit Configuration
 * Centralized settings for all audit scripts
 */

module.exports = {
  // Performance targets (0-100)
  thresholds: {
    performance: 85,
    accessibility: 95,
    'best-practices': 90,
    seo: 90,
    pwa: 90,
  },

  // Lighthouse configuration
  lighthouse: {
    logLevel: 'info',
    output: 'json',
    onlyCategories: [
      'performance',
      'accessibility',
      'best-practices',
      'seo',
      'pwa',
    ],
  },

  // Chrome launch options
  chrome: {
    headless: true,
    args: [
      '--no-sandbox',        // Required in CI
      '--disable-gpu',       // Consistent performance
      '--disable-dev-shm-usage',  // Reduce memory usage
      '--disable-web-security',   // Some environments need this
    ],
  },

  // Timeout (ms)
  timeout: 120000,  // 2 minutes

  // Default URLs for different environments
  urls: {
    local: 'http://localhost:3000',
    staging: 'https://staging.victor-ia.xyz',
    production: 'https://brain-tracker.victor-ia.app',
  },

  // Report configuration
  reports: {
    dir: './reports',
    includeOpportunities: true,
    maxOpportunitiesPerAudit: 10,
  },

  // CI/CD specific settings
  ci: {
    compareToBaseline: true,
    failOnThresholdViolation: true,
    failOnRegression: true,
    regressionThreshold: -5,  // Fail if score drops > 5 points
  },

  // Metrics to extract (used in reporting)
  metricsToExtract: [
    'first-contentful-paint',
    'largest-contentful-paint',
    'cumulative-layout-shift',
    'total-blocking-time',
    'speed-index',
    'interactive',
    'max-potential-fid',
  ],

  // Opportunities scoring weights
  opportunityWeights: {
    'unminified-css': 2.0,
    'unminified-javascript': 2.0,
    'unused-css-rules': 1.5,
    'unused-javascript': 1.5,
    'modern-image-formats': 1.8,
    'uses-webp-images': 1.8,
    'offscreen-images': 1.5,
    'render-blocking-resources': 2.0,
  },

  // Report styling
  reportStyle: {
    colors: {
      pass: '#4caf50',      // Green
      warn: '#ff9800',      // Amber
      fail: '#f44336',      // Red
      neutral: '#9e9e9e',   // Grey
    },
    gradients: {
      primary: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      secondary: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    },
  },
};
