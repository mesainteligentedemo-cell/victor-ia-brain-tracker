/**
 * Unit Tests for Insights Engine
 * Test all analysis functions and predictions
 */

import {
  detectAnomalies,
  analyzeTrends,
  analyzeCohorts,
  analyzeFunnels,
  predictChurnRisk,
  predictFeatureAdoption,
  predictPerformanceDegradation,
  generateInsights,
} from '../lib/insights.js';

describe('Insights Engine', () => {
  // ============================================================================
  // ANOMALY DETECTION TESTS
  // ============================================================================

  describe('detectAnomalies', () => {
    it('should detect spikes above 2.5 std devs', () => {
      const data = [
        { timestamp: '2024-06-01', value: 10, metric: 'errorRate' },
        { timestamp: '2024-06-02', value: 12, metric: 'errorRate' },
        { timestamp: '2024-06-03', value: 11, metric: 'errorRate' },
        { timestamp: '2024-06-04', value: 50, metric: 'errorRate' }, // Spike
      ];

      const anomalies = detectAnomalies(data);
      expect(anomalies.length).toBeGreaterThan(0);
      expect(anomalies[0].type).toBe('spike');
      expect(anomalies[0].severity).toBe('critical');
    });

    it('should detect dips below mean', () => {
      const data = [
        { timestamp: '2024-06-01', value: 100 },
        { timestamp: '2024-06-02', value: 105 },
        { timestamp: '2024-06-03', value: 102 },
        { timestamp: '2024-06-04', value: 10 }, // Dip
      ];

      const anomalies = detectAnomalies(data);
      expect(anomalies.length).toBeGreaterThan(0);
      expect(anomalies[0].type).toBe('dip');
    });

    it('should return empty array for insufficient data', () => {
      const anomalies = detectAnomalies([{ value: 1 }]);
      expect(anomalies).toEqual([]);
    });
  });

  // ============================================================================
  // TREND ANALYSIS TESTS
  // ============================================================================

  describe('analyzeTrends', () => {
    it('should detect increasing trend', () => {
      const data = [
        { timestamp: '2024-06-01', value: 10 },
        { timestamp: '2024-06-02', value: 15 },
        { timestamp: '2024-06-03', value: 20 },
        { timestamp: '2024-06-04', value: 25 },
      ];

      const trend = analyzeTrends(data, 'featureAdoption');
      expect(trend.direction).toBe('increasing');
      expect(trend.pctChange).toBeGreaterThan(0);
      expect(trend.confidence).toBeGreaterThan(80);
    });

    it('should detect decreasing trend', () => {
      const data = [
        { timestamp: '2024-06-01', value: 100 },
        { timestamp: '2024-06-02', value: 80 },
        { timestamp: '2024-06-03', value: 60 },
        { timestamp: '2024-06-04', value: 40 },
      ];

      const trend = analyzeTrends(data, 'engagement');
      expect(trend.direction).toBe('decreasing');
      expect(trend.pctChange).toBeLessThan(0);
    });

    it('should detect stable trend', () => {
      const data = [
        { timestamp: '2024-06-01', value: 50 },
        { timestamp: '2024-06-02', value: 51 },
        { timestamp: '2024-06-03', value: 50 },
        { timestamp: '2024-06-04', value: 51 },
      ];

      const trend = analyzeTrends(data, 'stable');
      expect(trend.direction).toBe('stable');
      expect(Math.abs(trend.pctChange)).toBeLessThan(5);
    });
  });

  // ============================================================================
  // COHORT ANALYSIS TESTS
  // ============================================================================

  describe('analyzeCohorts', () => {
    it('should segment users by engagement level', () => {
      const users = [
        {
          id: 'user1',
          lastActive: new Date(Date.now() - 1 * 86400000),
          features: ['a', 'b', 'c'],
        },
        {
          id: 'user2',
          lastActive: new Date(Date.now() - 8 * 86400000),
          features: [],
        },
        {
          id: 'user3',
          lastActive: new Date(Date.now() - 0.5 * 86400000),
          features: ['a', 'b'],
        },
      ];

      const metrics = {
        user1: { sessionCount: 25 },
        user2: { sessionCount: 1 },
        user3: { sessionCount: 40 },
      };

      const cohorts = analyzeCohorts(users, metrics);
      expect(cohorts.highEngagement.length).toBeGreaterThan(0);
      expect(cohorts.atRisk.length).toBeGreaterThan(0);
      expect(cohorts.summary).toHaveProperty('highEngagementPct');
    });
  });

  // ============================================================================
  // FUNNEL ANALYSIS TESTS
  // ============================================================================

  describe('analyzeFunnels', () => {
    it('should calculate drop-off rates', () => {
      const events = [
        { userId: 'u1', step: 'signup', timestamp: new Date() },
        { userId: 'u1', step: 'profile_complete', timestamp: new Date() },
        { userId: 'u1', step: 'first_session', timestamp: new Date() },
        { userId: 'u2', step: 'signup', timestamp: new Date() },
        // u2 drops at profile_complete
      ];

      const funnel = analyzeFunnels(events, ['signup', 'profile_complete', 'first_session', 'feature_adoption']);
      expect(funnel.steps).toHaveLength(4);
      expect(funnel.steps[0].step).toBe('signup');
      expect(funnel.steps[1].dropOff).toBeGreaterThan(0);
    });
  });

  // ============================================================================
  // CHURN PREDICTION TESTS
  // ============================================================================

  describe('predictChurnRisk', () => {
    it('should identify at-risk users', () => {
      const users = [
        {
          id: 'user1',
          lastActive: new Date(Date.now() - 8 * 86400000), // 8 days inactive
          createdAt: new Date(Date.now() - 60 * 86400000),
        },
        {
          id: 'user2',
          lastActive: new Date(Date.now() - 1 * 86400000),
          createdAt: new Date(Date.now() - 2 * 86400000),
        },
      ];

      const metrics = {
        user1: { sessionCount: 2 },
        user2: { sessionCount: 30 },
      };

      const risks = predictChurnRisk(users, metrics);
      expect(risks.length).toBeGreaterThan(0);
      expect(risks[0].id).toBe('user1');
      expect(risks[0].riskScore).toBeGreaterThan(50);
    });

    it('should prioritize by risk score', () => {
      const users = [
        { id: 'high-risk', lastActive: new Date(Date.now() - 10 * 86400000), createdAt: new Date() },
        { id: 'low-risk', lastActive: new Date(Date.now() - 3 * 86400000), createdAt: new Date() },
      ];

      const metrics = {
        'high-risk': { sessionCount: 1 },
        'low-risk': { sessionCount: 20 },
      };

      const risks = predictChurnRisk(users, metrics);
      expect(risks[0].riskScore).toBeGreaterThan(risks[1].riskScore);
    });
  });

  // ============================================================================
  // FEATURE ADOPTION PREDICTION TESTS
  // ============================================================================

  describe('predictFeatureAdoption', () => {
    it('should recommend features based on similar users', () => {
      const users = [
        { id: 'u1', features: ['a', 'b'] },
        { id: 'u2', features: ['a', 'b', 'c'] }, // Similar to u1, has c
        { id: 'u3', features: ['d', 'e'] },
      ];

      const features = [
        { id: 'a', name: 'Feature A' },
        { id: 'b', name: 'Feature B' },
        { id: 'c', name: 'Feature C' },
        { id: 'd', name: 'Feature D' },
      ];

      const recs = predictFeatureAdoption(users, features, {});
      expect(recs.length).toBeGreaterThan(0);
      expect(recs[0].recommendedFeatures.length).toBeGreaterThan(0);
    });
  });

  // ============================================================================
  // PERFORMANCE DEGRADATION TESTS
  // ============================================================================

  describe('predictPerformanceDegradation', () => {
    it('should detect poor LCP values', () => {
      const metrics = [
        { timestamp: new Date(Date.now() - 2000), lcp: 2000, fid: 80, cls: 0.08 },
        { timestamp: new Date(Date.now() - 1000), lcp: 2300, fid: 85, cls: 0.09 },
        { timestamp: new Date(Date.now()), lcp: 3000, fid: 90, cls: 0.10 },
      ];

      const alerts = predictPerformanceDegradation(metrics);
      expect(alerts.length).toBeGreaterThan(0);
      expect(alerts[0].metric).toBe('LCP');
    });

    it('should detect CLS issues', () => {
      const metrics = [
        { timestamp: new Date(Date.now() - 1000), lcp: 2000, fid: 80, cls: 0.05 },
        { timestamp: new Date(Date.now()), lcp: 2100, fid: 85, cls: 0.15 }, // High CLS
      ];

      const alerts = predictPerformanceDegradation(metrics);
      const clsAlert = alerts.find((a) => a.metric === 'CLS');
      expect(clsAlert).toBeDefined();
    });
  });

  // ============================================================================
  // INSIGHT GENERATION TESTS
  // ============================================================================

  describe('generateInsights', () => {
    it('should generate multiple types of insights', () => {
      const analyticsData = {
        events: [
          { timestamp: new Date(Date.now() - 3 * 86400000), type: 'feature_adoption', count: 3, metric: 'featureAdoption' },
          { timestamp: new Date(Date.now() - 1 * 86400000), type: 'feature_adoption', count: 7, metric: 'featureAdoption' },
        ],
        users: [
          { id: 'u1', lastActive: new Date(Date.now() - 10 * 86400000), createdAt: new Date(Date.now() - 30 * 86400000), features: [] },
          { id: 'u2', lastActive: new Date(Date.now() - 1 * 86400000), createdAt: new Date(Date.now() - 90 * 86400000), features: ['a', 'b', 'c'] },
        ],
        metrics: {
          u1: { sessionCount: 2 },
          u2: { sessionCount: 35 },
        },
        features: [{ id: 'a', name: 'Feature A' }],
        performanceMetrics: [
          { timestamp: new Date(Date.now() - 1000), lcp: 2000, fid: 80, cls: 0.08 },
          { timestamp: new Date(Date.now()), lcp: 2100, fid: 85, cls: 0.09 },
        ],
      };

      const insights = generateInsights(analyticsData);
      expect(Array.isArray(insights)).toBe(true);
      expect(insights.length).toBeGreaterThan(0);
      expect(insights[0]).toHaveProperty('title');
      expect(insights[0]).toHaveProperty('description');
      expect(insights[0]).toHaveProperty('severity');
    });

    it('should sort insights by severity', () => {
      const analyticsData = {
        events: [],
        users: [],
        metrics: {},
        features: [],
        performanceMetrics: [],
      };

      const insights = generateInsights(analyticsData);
      for (let i = 1; i < insights.length; i++) {
        const severityMap = { critical: 0, warning: 1, info: 2 };
        expect(severityMap[insights[i - 1].severity] || 3).toBeLessThanOrEqual(severityMap[insights[i].severity] || 3);
      }
    });
  });
});

// ============================================================================
// INTEGRATION TESTS
// ============================================================================

describe('Insights Integration', () => {
  it('should handle real-world analytics data', () => {
    const analyticsData = {
      users: Array.from({ length: 100 }, (_, i) => ({
        id: `user${i}`,
        lastActive: new Date(Date.now() - Math.random() * 30 * 86400000),
        createdAt: new Date(Date.now() - Math.random() * 90 * 86400000),
        features: Math.random() > 0.5 ? ['accessibility', 'darkMode'] : [],
      })),
      metrics: {},
      events: Array.from({ length: 500 }, () => ({
        timestamp: new Date(Date.now() - Math.random() * 30 * 86400000),
        value: Math.random() * 100,
        metric: 'featureAdoption',
      })),
      performanceMetrics: Array.from({ length: 30 }, () => ({
        timestamp: new Date(Date.now() - Math.random() * 30 * 86400000),
        lcp: 1800 + Math.random() * 1000,
        fid: 60 + Math.random() * 80,
        cls: Math.random() * 0.15,
      })),
    };

    const startTime = Date.now();
    const insights = generateInsights(analyticsData);
    const duration = Date.now() - startTime;

    expect(Array.isArray(insights)).toBe(true);
    expect(duration).toBeLessThan(1000); // Should complete in < 1s
  });
});
