/**
 * /api/insights
 * Serves generated insights, predictions, and recommendations
 * Real-time + batch processing for email/Slack
 */

import { generateInsights, predictChurnRisk, predictFeatureAdoption } from '../lib/insights.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { type = 'all', userId, limit = 10 } = req.query;

  try {
    // Fetch analytics data from IndexedDB (via server-side cache if available)
    // In production, this would query a real analytics backend (Mixpanel, Amplitude, etc.)
    const analyticsData = await getAnalyticsData(userId);

    if (!analyticsData) {
      return res.status(404).json({ error: 'No analytics data found' });
    }

    let results = [];

    switch (type) {
      case 'all':
        results = generateInsights(analyticsData);
        break;

      case 'churn-risk':
        const churnRisks = predictChurnRisk(analyticsData.users || [], analyticsData.metrics || {});
        results = churnRisks.slice(0, limit);
        break;

      case 'feature-adoption':
        const adoptionRecs = predictFeatureAdoption(
          analyticsData.users || [],
          analyticsData.features || [],
          analyticsData.featureUsage || {}
        );
        results = adoptionRecs.slice(0, limit);
        break;

      default:
        results = generateInsights(analyticsData);
    }

    return res.status(200).json({
      type,
      count: results.length,
      generatedAt: new Date().toISOString(),
      insights: results,
    });
  } catch (error) {
    console.error('[insights] Error:', error);
    return res.status(500).json({ error: error.message });
  }
}

/**
 * Fetch analytics data (mock - replace with real source)
 */
async function getAnalyticsData(userId) {
  // In a real app, this would query:
  // - Mixpanel / Amplitude
  // - Google Analytics 4
  // - Custom analytics service
  // - IndexedDB (for client-side data)

  // For now, return mock data structure
  return {
    users: [
      { id: 'user1', lastActive: new Date(Date.now() - 2 * 86400000), createdAt: new Date(Date.now() - 60 * 86400000), features: ['accessibility', 'darkMode'] },
      { id: 'user2', lastActive: new Date(Date.now() - 10 * 86400000), createdAt: new Date(Date.now() - 30 * 86400000), features: [] },
      { id: 'user3', lastActive: new Date(Date.now() - 0.5 * 86400000), createdAt: new Date(Date.now() - 90 * 86400000), features: ['accessibility', 'darkMode', 'analytics'] },
    ],
    metrics: {
      user1: { sessionCount: 15, lastFeatureAdoption: new Date(Date.now() - 1 * 86400000) },
      user2: { sessionCount: 2, lastFeatureAdoption: null },
      user3: { sessionCount: 35, lastFeatureAdoption: new Date(Date.now() - 0.5 * 86400000) },
    },
    features: [
      { id: 'accessibility', name: 'Accessibility Panel', category: 'accessibility', complexity: 'low' },
      { id: 'darkMode', name: 'Dark Mode', category: 'appearance', complexity: 'medium' },
      { id: 'analytics', name: 'Analytics Dashboard', category: 'insights', complexity: 'high' },
      { id: 'colorblindFilters', name: 'Colorblind Filters', category: 'accessibility', complexity: 'medium' },
    ],
    featureUsage: {
      accessibility: { user1: 12, user3: 45 },
      darkMode: { user1: 8, user3: 22 },
    },
    events: [
      { timestamp: new Date(Date.now() - 3 * 86400000), type: 'feature_adoption', count: 3, metric: 'featureAdoption' },
      { timestamp: new Date(Date.now() - 2 * 86400000), type: 'feature_adoption', count: 5, metric: 'featureAdoption' },
      { timestamp: new Date(Date.now() - 1 * 86400000), type: 'feature_adoption', count: 7, metric: 'featureAdoption' },
      { timestamp: new Date(Date.now() - 0.5 * 86400000), type: 'error', value: 2.3, metric: 'errorRate' },
    ],
    performanceMetrics: [
      { timestamp: new Date(Date.now() - 2 * 86400000), lcp: 2200, fid: 80, cls: 0.08 },
      { timestamp: new Date(Date.now() - 1 * 86400000), lcp: 2400, fid: 95, cls: 0.09 },
      { timestamp: new Date(Date.now()), lcp: 2600, fid: 110, cls: 0.12 },
    ],
  };
}
