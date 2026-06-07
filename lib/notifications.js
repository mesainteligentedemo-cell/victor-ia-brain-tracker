/**
 * Notifications Service
 * Sends insights via email (daily digest) + Slack (real-time critical alerts)
 */

import nodemailer from 'nodemailer';

// ============================================================================
// EMAIL NOTIFICATIONS
// ============================================================================

const emailTransporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function sendDailyInsightEmail(userEmail, insights) {
  /**
   * Send daily digest of insights to user
   * @param {String} userEmail - recipient email
   * @param {Array} insights - generated insights
   */
  if (!userEmail || !process.env.SMTP_USER) {
    console.log('[Email] Skipped (no config)');
    return false;
  }

  const criticalInsights = insights.filter((i) => i.severity === 'critical' || i.severity === 'warning');
  const positiveInsights = insights.filter((i) => i.type === 'positive');

  const html = `
    <html>
      <body style="font-family: 'Instrument Serif', serif; color: #333; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #0a0a0a; border-bottom: 2px solid #4169E1; padding-bottom: 10px;">
          Victor IA Brain Tracker — Daily Insights
        </h1>

        <p style="color: #666; font-size: 14px;">
          Here's your daily summary of AI-generated insights and predictions.
        </p>

        ${
          criticalInsights.length > 0
            ? `
          <div style="background: rgba(255, 68, 68, 0.05); border-left: 4px solid #FF4444; padding: 16px; border-radius: 8px; margin: 20px 0;">
            <h2 style="color: #FF4444; margin-top: 0;">⚠️ Critical Insights</h2>
            ${criticalInsights
              .map(
                (i) => `
              <div style="margin-bottom: 16px;">
                <strong style="color: #0a0a0a;">${i.title}</strong>
                <p style="margin: 8px 0 0 0; color: #666;">${i.description}</p>
              </div>
            `
              )
              .join('')}
          </div>
        `
            : ''
        }

        ${
          positiveInsights.length > 0
            ? `
          <div style="background: rgba(34, 197, 94, 0.05); border-left: 4px solid #22C55E; padding: 16px; border-radius: 8px; margin: 20px 0;">
            <h2 style="color: #22C55E; margin-top: 0;">✅ Positive Signals</h2>
            ${positiveInsights
              .map(
                (i) => `
              <div style="margin-bottom: 16px;">
                <strong style="color: #0a0a0a;">${i.title}</strong>
                <p style="margin: 8px 0 0 0; color: #666;">${i.description}</p>
              </div>
            `
              )
              .join('')}
          </div>
        `
            : ''
        }

        <div style="background: #f5f5f5; padding: 16px; border-radius: 8px; margin: 20px 0; font-size: 14px;">
          <strong>Total Insights Generated:</strong> ${insights.length}
          <br />
          <strong>Generated at:</strong> ${new Date().toLocaleString()}
        </div>

        <p style="text-align: center; color: #999; font-size: 12px; margin-top: 40px;">
          <a href="https://tracker.victor-ia.com" style="color: #4169E1; text-decoration: none;">View Dashboard</a> •
          <a href="https://tracker.victor-ia.com/settings/notifications" style="color: #4169E1; text-decoration: none;">Manage Preferences</a>
        </p>
      </body>
    </html>
  `;

  try {
    await emailTransporter.sendMail({
      from: process.env.SMTP_FROM || 'insights@victor-ia.com',
      to: userEmail,
      subject: `[Victor IA] Daily Insights — ${new Date().toLocaleDateString()}`,
      html,
    });
    console.log(`[Email] Sent to ${userEmail}`);
    return true;
  } catch (error) {
    console.error('[Email] Error:', error);
    return false;
  }
}

// ============================================================================
// SLACK NOTIFICATIONS
// ============================================================================

export async function sendSlackAlert(channelOrId, insight) {
  /**
   * Send critical insight to Slack (real-time)
   * @param {String} channelOrId - Slack channel or user ID
   * @param {Object} insight - single insight to send
   */
  if (!process.env.SLACK_WEBHOOK_URL) {
    console.log('[Slack] Skipped (no webhook)');
    return false;
  }

  const colorMap = {
    critical: '#FF4444',
    warning: '#FFB800',
    info: '#4169E1',
  };

  const payload = {
    channel: channelOrId,
    attachments: [
      {
        color: colorMap[insight.severity] || '#999',
        title: insight.title,
        text: insight.description,
        fields: [
          {
            title: 'Metric',
            value: insight.metric,
            short: true,
          },
          {
            title: 'Severity',
            value: insight.severity.toUpperCase(),
            short: true,
          },
          {
            title: 'Generated',
            value: new Date().toLocaleTimeString(),
            short: true,
          },
          {
            title: 'Actionable',
            value: insight.actionable ? '✅ Yes' : '❌ No',
            short: true,
          },
        ],
        ts: Math.floor(Date.now() / 1000),
      },
    ],
  };

  try {
    const res = await fetch(process.env.SLACK_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      throw new Error(`Slack returned ${res.status}`);
    }

    console.log(`[Slack] Alert sent to ${channelOrId}`);
    return true;
  } catch (error) {
    console.error('[Slack] Error:', error);
    return false;
  }
}

// ============================================================================
// SCHEDULED BATCH NOTIFICATIONS
// ============================================================================

export async function scheduleInsightNotifications(config) {
  /**
   * Schedule daily digest email + critical alerts via Slack
   * Designed to be called by a cron job (e.g., node-cron, AWS EventBridge)
   * @param {Object} config - {userEmail, slackChannel, insights}
   */
  const { userEmail, slackChannel, insights } = config;

  const results = {
    email: false,
    slack: [],
  };

  // Send daily digest email
  if (userEmail && insights.length > 0) {
    results.email = await sendDailyInsightEmail(userEmail, insights);
  }

  // Send critical alerts to Slack (one per alert)
  if (slackChannel) {
    const criticalAlerts = insights.filter(
      (i) => i.severity === 'critical' || (i.severity === 'warning' && i.actionable)
    );

    for (const alert of criticalAlerts) {
      const success = await sendSlackAlert(slackChannel, alert);
      results.slack.push({ alert: alert.title, success });
    }
  }

  return results;
}

// ============================================================================
// BROWSER PUSH NOTIFICATIONS
// ============================================================================

export async function sendBrowserNotification(title, options = {}) {
  /**
   * Send browser push notification (if user has subscribed)
   * Works in-app + via service worker
   * @param {String} title - notification title
   * @param {Object} options - {body, icon, badge, tag, requireInteraction}
   */
  if (!('Notification' in window)) {
    console.log('[Notification] Not supported');
    return false;
  }

  if (Notification.permission === 'granted') {
    new Notification(title, {
      icon: '/logo-192.png',
      badge: '/badge-72.png',
      ...options,
    });
    return true;
  }

  if (Notification.permission !== 'denied') {
    const permission = await Notification.requestPermission();
    if (permission === 'granted') {
      new Notification(title, {
        icon: '/logo-192.png',
        badge: '/badge-72.png',
        ...options,
      });
      return true;
    }
  }

  return false;
}

// ============================================================================
// NOTIFICATION PREFERENCES
// ============================================================================

export function getNotificationPreferences() {
  /**
   * Get user's notification preferences from localStorage
   * @returns {Object} {emailDaily, slackCritical, pushEnabled}
   */
  if (typeof window === 'undefined') return null;

  return {
    emailDaily: localStorage.getItem('notif_email_daily') !== 'false',
    emailFrequency: localStorage.getItem('notif_email_freq') || 'daily', // daily, weekly, never
    slackCritical: localStorage.getItem('notif_slack_critical') !== 'false',
    pushEnabled: localStorage.getItem('notif_push_enabled') === 'true',
    mutedInsightTypes: JSON.parse(localStorage.getItem('notif_muted_types') || '[]'),
  };
}

export function setNotificationPreferences(prefs) {
  /**
   * Update notification preferences
   * @param {Object} prefs - {emailDaily, slackCritical, pushEnabled, etc}
   */
  if (typeof window === 'undefined') return;

  if ('emailDaily' in prefs) localStorage.setItem('notif_email_daily', prefs.emailDaily);
  if ('emailFrequency' in prefs) localStorage.setItem('notif_email_freq', prefs.emailFrequency);
  if ('slackCritical' in prefs) localStorage.setItem('notif_slack_critical', prefs.slackCritical);
  if ('pushEnabled' in prefs) localStorage.setItem('notif_push_enabled', prefs.pushEnabled);
  if ('mutedInsightTypes' in prefs) localStorage.setItem('notif_muted_types', JSON.stringify(prefs.mutedInsightTypes));
}

export default {
  sendDailyInsightEmail,
  sendSlackAlert,
  scheduleInsightNotifications,
  sendBrowserNotification,
  getNotificationPreferences,
  setNotificationPreferences,
};
