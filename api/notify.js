/**
 * /api/notify
 * Handles notification distribution: email digest + Slack alerts + browser push
 * Called by cron job (daily at 9 AM) or on-demand
 */

import { generateInsights } from '../lib/insights.js';
import { sendDailyInsightEmail, sendSlackAlert, scheduleInsightNotifications } from '../lib/notifications.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { action = 'send-digest', userEmail, slackChannel } = req.body;

  // Verify API key or auth header to prevent abuse
  const apiKey = req.headers['x-api-key'];
  if (apiKey !== process.env.CRON_SECRET) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  try {
    const analyticsData = await getAnalyticsData();
    const insights = generateInsights(analyticsData);

    let result;

    switch (action) {
      case 'send-digest':
        // Daily email digest
        result = await sendDailyInsightEmail(userEmail || process.env.ADMIN_EMAIL, insights);
        return res.status(200).json({
          action,
          success: result,
          insightCount: insights.length,
          recipient: userEmail || process.env.ADMIN_EMAIL,
        });

      case 'send-slack-alert':
        // Send critical alerts to Slack
        const criticalInsights = insights.filter((i) => i.severity === 'critical' || i.severity === 'warning');
        const results = [];
        for (const insight of criticalInsights) {
          const success = await sendSlackAlert(slackChannel || process.env.SLACK_CHANNEL, insight);
          results.push({ title: insight.title, success });
        }
        return res.status(200).json({
          action,
          alertsSent: results.length,
          results,
        });

      case 'schedule-all':
        // Send both email + Slack
        const allResults = await scheduleInsightNotifications({
          userEmail: userEmail || process.env.ADMIN_EMAIL,
          slackChannel: slackChannel || process.env.SLACK_CHANNEL,
          insights,
        });
        return res.status(200).json({
          action,
          success: true,
          ...allResults,
          insightCount: insights.length,
        });

      default:
        return res.status(400).json({ error: 'Unknown action' });
    }
  } catch (error) {
    console.error('[notify] Error:', error);
    return res.status(500).json({ error: error.message });
  }
}

/**
 * Mock analytics data (replace with real source)
 */
async function getAnalyticsData() {
  return {
    users: [
      { id: 'user1', lastActive: new Date(Date.now() - 2 * 86400000), createdAt: new Date(Date.now() - 60 * 86400000), features: ['accessibility'] },
      { id: 'user2', lastActive: new Date(Date.now() - 10 * 86400000), createdAt: new Date(Date.now() - 30 * 86400000), features: [] },
      { id: 'user3', lastActive: new Date(Date.now() - 0.5 * 86400000), createdAt: new Date(Date.now() - 90 * 86400000), features: ['accessibility', 'darkMode', 'analytics'] },
    ],
    metrics: {
      user1: { sessionCount: 15, lastFeatureAdoption: new Date(Date.now() - 1 * 86400000) },
      user2: { sessionCount: 2, lastFeatureAdoption: null },
      user3: { sessionCount: 35, lastFeatureAdoption: new Date(Date.now() - 0.5 * 86400000) },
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
