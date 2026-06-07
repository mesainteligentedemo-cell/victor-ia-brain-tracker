// ============================================================================
// GOOGLE ANALYTICS 4 CONFIGURATION
// ============================================================================

// IMPORTANTE: Reemplazar 'G-XXXXXXXXXX' con tu ID real de Google Analytics 4
// Puedes obtenerlo en: Google Analytics → Administración → Propiedades → Configuración

export const GA4_CONFIG = {
  // Your Google Analytics 4 Measurement ID
  // Get this from: Google Analytics → Admin → Properties → GA4 Setup Assistant
  measurementId: 'G-XXXXXXXXXX',

  // Custom dimensions for Brain Tracker
  customDimensions: {
    user_type: 'premium', // or 'free', 'trial'
    app_version: '1.0.0',
    environment: 'production', // or 'staging', 'development'
  },

  // Event tracking configuration
  events: {
    // Page views
    pageView: 'page_view',

    // Accessibility
    accessibilityToggle: 'accessibility_panel_toggle',
    accessibilityFeature: 'accessibility_feature_usage',

    // Projects
    projectSearch: 'search',
    projectInteraction: 'project_interaction',

    // Analytics
    analyticsExport: 'export_analytics',

    // Voice
    voiceControl: 'voice_command_used',

    // Chat
    chatMessage: 'chat_message_sent',

    // Settings
    settingsChange: 'settings_changed',

    // Integrations
    integrationConnection: 'integration_connected',

    // Time tracking
    timeEntry: 'time_entry_logged',

    // Engagement
    engagement: 'engagement_metric',
  },

  // Dashboard metrics configuration
  dashboardMetrics: {
    // Accessibility Panel Adoption Rate
    // Goal: Track % of users with accessibility panel enabled
    accessibilityAdoption: {
      name: 'accessibility_adoption_rate',
      description: 'Percentage of users who have accessibility panel enabled',
    },

    // Colorblind Filter Usage
    // Goal: Track most popular accessibility filters
    colorblindFilters: {
      name: 'colorblind_filter_usage',
      description: 'Usage statistics for colorblind accessibility filters',
    },

    // Feature Adoption Rates
    // Goal: Track % of active users using specific features
    featureAdoption: {
      name: 'feature_adoption_rate',
      description: 'Percentage of active users using specific features',
    },

    // Performance Metrics
    // Goal: Monitor page load times, API response times
    performance: {
      name: 'performance_metric',
      description: 'Performance metrics including load times and response times',
    },
  },
};

export default GA4_CONFIG;
