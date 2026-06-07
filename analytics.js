// ============================================================================
// GOOGLE ANALYTICS 4 — BRAIN TRACKER EVENT TRACKING
// ============================================================================

const GA4_ID = 'G-XXXXXXXXXX'; // REPLACE WITH YOUR GA4 ID

// Initialize Google Analytics 4 Script
export const initGA4 = () => {
  if (typeof window === 'undefined') return;

  // Load the Google Analytics script
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`;
  document.head.appendChild(script);

  // Initialize window.dataLayer and gtag function
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA4_ID, {
    send_page_view: true,
    // Custom user properties
    user_type: 'premium',
    app_version: '1.0.0',
  });

  console.log('GA4 initialized:', GA4_ID);
};

// ============================================================================
// EVENT TRACKING FUNCTIONS
// ============================================================================

/**
 * Track page view events
 * @param {string} page_path - URL path (e.g., "/dashboard", "/projects")
 * @param {string} page_title - Human-readable title
 */
export const trackPageView = (page_path, page_title) => {
  if (typeof window === 'undefined' || !window.gtag) return;

  window.gtag('event', 'page_view', {
    page_path,
    page_title,
    timestamp: new Date().toISOString(),
  });

  console.log('[GA4] Page View:', { page_path, page_title });
};

/**
 * Track accessibility panel toggle
 * @param {boolean} isEnabled - Is panel now enabled?
 * @param {string} colorblindMode - Filter type if enabled
 */
export const trackAccessibilityToggle = (isEnabled, colorblindMode = null) => {
  if (typeof window === 'undefined' || !window.gtag) return;

  window.gtag('event', 'accessibility_panel_toggle', {
    panel_enabled: isEnabled,
    colorblind_filter: colorblindMode || 'none',
    timestamp: new Date().toISOString(),
  });

  console.log('[GA4] Accessibility Toggle:', { isEnabled, colorblindMode });
};

/**
 * Track accessibility feature usage
 * @param {string} feature_name - Feature name (e.g., "voice_control", "keyboard_nav")
 * @param {string} action - Action type (e.g., "activated", "used")
 */
export const trackAccessibilityFeature = (feature_name, action = 'used') => {
  if (typeof window === 'undefined' || !window.gtag) return;

  window.gtag('event', 'accessibility_feature_usage', {
    feature: feature_name,
    action,
    timestamp: new Date().toISOString(),
  });

  console.log('[GA4] Accessibility Feature:', { feature_name, action });
};

/**
 * Track project search
 * @param {string} query - Search query
 * @param {number} results_count - Number of results found
 */
export const trackProjectSearch = (query, results_count) => {
  if (typeof window === 'undefined' || !window.gtag) return;

  window.gtag('event', 'search', {
    search_term: query,
    results_count,
    context: 'projects',
    timestamp: new Date().toISOString(),
  });

  console.log('[GA4] Project Search:', { query, results_count });
};

/**
 * Track project interaction
 * @param {string} project_name - Project name
 * @param {string} action - Action (e.g., "viewed", "opened", "exported")
 */
export const trackProjectInteraction = (project_name, action) => {
  if (typeof window === 'undefined' || !window.gtag) return;

  window.gtag('event', 'project_interaction', {
    project_name,
    action,
    timestamp: new Date().toISOString(),
  });

  console.log('[GA4] Project Interaction:', { project_name, action });
};

/**
 * Track analytics export
 * @param {string} export_format - Format (e.g., "csv", "pdf", "json")
 * @param {string} data_type - Type of data (e.g., "activity_summary", "time_tracking")
 */
export const trackAnalyticsExport = (export_format, data_type) => {
  if (typeof window === 'undefined' || !window.gtag) return;

  window.gtag('event', 'export_analytics', {
    export_format,
    data_type,
    timestamp: new Date().toISOString(),
  });

  console.log('[GA4] Analytics Export:', { export_format, data_type });
};

/**
 * Track voice control usage
 * @param {string} command - Voice command used
 * @param {boolean} success - Was command successful?
 */
export const trackVoiceControl = (command, success = true) => {
  if (typeof window === 'undefined' || !window.gtag) return;

  window.gtag('event', 'voice_command_used', {
    command,
    success,
    timestamp: new Date().toISOString(),
  });

  console.log('[GA4] Voice Control:', { command, success });
};

/**
 * Track chat message sent
 * @param {string} message_type - Type of message (e.g., "user_message", "query")
 * @param {number} message_length - Character count
 */
export const trackChatMessage = (message_type = 'user_message', message_length) => {
  if (typeof window === 'undefined' || !window.gtag) return;

  window.gtag('event', 'chat_message_sent', {
    message_type,
    message_length,
    timestamp: new Date().toISOString(),
  });

  console.log('[GA4] Chat Message:', { message_type, message_length });
};

/**
 * Track settings change
 * @param {string} setting_name - Setting name (e.g., "dark_mode", "notifications")
 * @param {string|boolean} new_value - New value
 */
export const trackSettingsChange = (setting_name, new_value) => {
  if (typeof window === 'undefined' || !window.gtag) return;

  window.gtag('event', 'settings_changed', {
    setting: setting_name,
    new_value: String(new_value),
    timestamp: new Date().toISOString(),
  });

  console.log('[GA4] Settings Change:', { setting_name, new_value });
};

/**
 * Track integration connection
 * @param {string} integration_name - Integration name (e.g., "Slack", "GitHub")
 * @param {boolean} success - Was connection successful?
 */
export const trackIntegrationConnection = (integration_name, success) => {
  if (typeof window === 'undefined' || !window.gtag) return;

  window.gtag('event', 'integration_connected', {
    integration: integration_name,
    success,
    timestamp: new Date().toISOString(),
  });

  console.log('[GA4] Integration Connection:', { integration_name, success });
};

/**
 * Track time tracking session
 * @param {number} duration_minutes - Session duration in minutes
 * @param {string} project_name - Associated project
 * @param {string} activity_type - Type of activity
 */
export const trackTimeEntry = (duration_minutes, project_name, activity_type) => {
  if (typeof window === 'undefined' || !window.gtag) return;

  window.gtag('event', 'time_entry_logged', {
    duration_minutes,
    project: project_name,
    activity_type,
    timestamp: new Date().toISOString(),
  });

  console.log('[GA4] Time Entry:', { duration_minutes, project_name, activity_type });
};

/**
 * Track user engagement metric
 * @param {string} metric_name - Metric name
 * @param {number} metric_value - Metric value
 */
export const trackEngagementMetric = (metric_name, metric_value) => {
  if (typeof window === 'undefined' || !window.gtag) return;

  window.gtag('event', 'engagement_metric', {
    metric: metric_name,
    value: metric_value,
    timestamp: new Date().toISOString(),
  });

  console.log('[GA4] Engagement Metric:', { metric_name, metric_value });
};

// ============================================================================
// CUSTOM DASHBOARD METRICS (For Google Analytics Dashboard)
// ============================================================================

/**
 * Track accessibility adoption rate
 * Data point: % of users with panel enabled
 */
export const trackAccessibilityAdoptionRate = (adoption_percent) => {
  if (typeof window === 'undefined' || !window.gtag) return;

  window.gtag('event', 'accessibility_adoption_rate', {
    rate_percent: adoption_percent,
    timestamp: new Date().toISOString(),
  });
};

/**
 * Track colorblind filter usage
 * Data point: Most popular colorblind filter
 */
export const trackColorblindFilterUsage = (filter_type, usage_count) => {
  if (typeof window === 'undefined' || !window.gtag) return;

  window.gtag('event', 'colorblind_filter_usage', {
    filter: filter_type, // e.g., "protanopia", "deuteranopia", "tritanopia"
    usage_count,
    timestamp: new Date().toISOString(),
  });
};

/**
 * Track feature adoption rate
 * Data point: % of active users using specific feature
 */
export const trackFeatureAdoptionRate = (feature_name, adoption_percent) => {
  if (typeof window === 'undefined' || !window.gtag) return;

  window.gtag('event', 'feature_adoption_rate', {
    feature: feature_name,
    rate_percent: adoption_percent,
    timestamp: new Date().toISOString(),
  });
};

/**
 * Track performance metric
 * For custom dashboard: page load time, API response time, etc.
 */
export const trackPerformanceMetric = (metric_name, duration_ms) => {
  if (typeof window === 'undefined' || !window.gtag) return;

  window.gtag('event', 'performance_metric', {
    metric: metric_name,
    duration_ms,
    timestamp: new Date().toISOString(),
  });

  console.log('[GA4] Performance Metric:', { metric_name, duration_ms });
};

export default {
  initGA4,
  trackPageView,
  trackAccessibilityToggle,
  trackAccessibilityFeature,
  trackProjectSearch,
  trackProjectInteraction,
  trackAnalyticsExport,
  trackVoiceControl,
  trackChatMessage,
  trackSettingsChange,
  trackIntegrationConnection,
  trackTimeEntry,
  trackEngagementMetric,
  trackAccessibilityAdoptionRate,
  trackColorblindFilterUsage,
  trackFeatureAdoptionRate,
  trackPerformanceMetric,
};
