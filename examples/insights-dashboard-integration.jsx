/**
 * Example: Integrating Insights Panel into Brain Tracker Dashboard
 * Shows full integration with dashboard layout, filters, and actions
 */

import React, { useState, useEffect } from 'react';
import InsightsPanel from '../src/components/InsightsPanel';
import styles from './dashboard.module.css';

export default function BrainTrackerDashboard() {
  const [selectedInsight, setSelectedInsight] = useState(null);
  const [notificationPrefs, setNotificationPrefs] = useState({
    emailDaily: true,
    emailFrequency: 'daily',
    slackCritical: true,
    pushEnabled: false,
  });

  useEffect(() => {
    // Load notification preferences from localStorage
    const saved = JSON.parse(localStorage.getItem('notif_prefs') || '{}');
    setNotificationPrefs((prev) => ({ ...prev, ...saved }));
  }, []);

  function handleInsightAction(insight) {
    // Context-aware action handlers
    switch (insight.metric) {
      case 'errorRate':
        window.open('https://sentry.io', '_blank');
        break;
      case 'churnRisk':
        // Open re-engagement campaign modal
        alert(`Launch re-engagement for ${insight.description}`);
        break;
      case 'featureAdoption':
        // Open feature promotion dashboard
        window.location.href = '/dashboard/features';
        break;
      case 'performance':
        // Open performance dashboard
        window.location.href = '/dashboard/performance';
        break;
      default:
        console.log('Action for:', insight);
    }
  }

  function handleNotificationPrefChange(key, value) {
    const updated = { ...notificationPrefs, [key]: value };
    setNotificationPrefs(updated);
    localStorage.setItem('notif_prefs', JSON.stringify(updated));

    // Sync to server
    fetch('/api/preferences', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updated),
    }).catch((err) => console.error('Failed to save preferences:', err));
  }

  function testNotifications() {
    // Trigger test email
    fetch('/api/notify', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-API-Key': process.env.NEXT_PUBLIC_CRON_SECRET,
      },
      body: JSON.stringify({
        action: 'send-digest',
        userEmail: 'admin@victor-ia.com',
      }),
    })
      .then((res) => res.json())
      .then((data) => alert(`Test email sent! ${data.insightCount} insights included.`))
      .catch((err) => alert(`Failed: ${err.message}`));
  }

  return (
    <div className={styles.dashboard}>
      {/* Header */}
      <div className={styles.header}>
        <h1>Victor IA Brain Tracker — Analytics Dashboard</h1>
        <div className={styles.controls}>
          <button onClick={testNotifications} className={styles.btnTest}>
            📧 Test Notifications
          </button>
          <button onClick={() => setSelectedInsight(null)} className={styles.btnReset}>
            Reset
          </button>
        </div>
      </div>

      {/* Main Grid: Insights + Sidebar */}
      <div className={styles.grid}>
        {/* Left: Insights Panel */}
        <div className={styles.main}>
          <InsightsPanel />
        </div>

        {/* Right: Notification Settings */}
        <aside className={styles.sidebar}>
          <div className={styles.card}>
            <h2>Notification Settings</h2>

            <div className={styles.setting}>
              <label>
                <input
                  type="checkbox"
                  checked={notificationPrefs.emailDaily}
                  onChange={(e) => handleNotificationPrefChange('emailDaily', e.target.checked)}
                />
                Daily Email Digest
              </label>
              <p>Receive insights summary every morning at 9 AM</p>
            </div>

            <div className={styles.setting}>
              <label htmlFor="freq">Email Frequency:</label>
              <select
                id="freq"
                value={notificationPrefs.emailFrequency}
                onChange={(e) => handleNotificationPrefChange('emailFrequency', e.target.value)}
                disabled={!notificationPrefs.emailDaily}
              >
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="never">Never</option>
              </select>
            </div>

            <div className={styles.setting}>
              <label>
                <input
                  type="checkbox"
                  checked={notificationPrefs.slackCritical}
                  onChange={(e) => handleNotificationPrefChange('slackCritical', e.target.checked)}
                />
                Slack Critical Alerts
              </label>
              <p>Get real-time Slack notifications for critical issues</p>
            </div>

            <div className={styles.setting}>
              <label>
                <input
                  type="checkbox"
                  checked={notificationPrefs.pushEnabled}
                  onChange={(e) => handleNotificationPrefChange('pushEnabled', e.target.checked)}
                />
                Browser Push Notifications
              </label>
              <p>Desktop alerts for urgent insights</p>
            </div>

            <hr />

            <h3>Muted Insight Types</h3>
            <div className={styles.mutedTypes}>
              <label>
                <input
                  type="checkbox"
                  onChange={(e) => {
                    const muted = JSON.parse(localStorage.getItem('notif_muted_types') || '[]');
                    if (e.target.checked) {
                      muted.push('positive');
                    } else {
                      muted.splice(muted.indexOf('positive'), 1);
                    }
                    localStorage.setItem('notif_muted_types', JSON.stringify(muted));
                  }}
                />
                Hide Positive Insights
              </label>
              <label>
                <input
                  type="checkbox"
                  onChange={(e) => {
                    const muted = JSON.parse(localStorage.getItem('notif_muted_types') || '[]');
                    if (e.target.checked) {
                      muted.push('info');
                    } else {
                      muted.splice(muted.indexOf('info'), 1);
                    }
                    localStorage.setItem('notif_muted_types', JSON.stringify(muted));
                  }}
                />
                Hide Info Insights
              </label>
            </div>
          </div>

          {/* Connected Services */}
          <div className={styles.card}>
            <h2>Connected Services</h2>
            <div className={styles.service}>
              <div>
                <strong>📊 Google Analytics</strong>
                <p>Connected — 5 properties</p>
              </div>
              <button>Configure</button>
            </div>
            <div className={styles.service}>
              <div>
                <strong>🔴 Sentry</strong>
                <p>Connected — 2 projects</p>
              </div>
              <button>Configure</button>
            </div>
            <div className={styles.service}>
              <div>
                <strong>💬 Slack</strong>
                <p>Connected — #analytics channel</p>
              </div>
              <button>Configure</button>
            </div>
          </div>

          {/* Insights Summary */}
          <div className={styles.card}>
            <h2>Quick Stats</h2>
            <div className={styles.stat}>
              <strong>Today's Insights</strong>
              <span className={styles.number}>12</span>
            </div>
            <div className={styles.stat}>
              <strong>Critical Alerts</strong>
              <span className={styles.number} style={{ color: '#FF4444' }}>
                2
              </span>
            </div>
            <div className={styles.stat}>
              <strong>Users at Risk</strong>
              <span className={styles.number} style={{ color: '#FFB800' }}>
                8
              </span>
            </div>
            <div className={styles.stat}>
              <strong>Engagement Rate</strong>
              <span className={styles.number} style={{ color: '#22C55E' }}>
                67%
              </span>
            </div>
          </div>
        </aside>
      </div>

      {/* Footer */}
      <footer className={styles.footer}>
        <p>Insights power powered by ML algorithms. Last refresh: {new Date().toLocaleTimeString()}</p>
        <p>
          <a href="/docs/insights-integration">Learn more about insights</a> •
          <a href="/settings/notifications">Notification settings</a>
        </p>
      </footer>
    </div>
  );
}
