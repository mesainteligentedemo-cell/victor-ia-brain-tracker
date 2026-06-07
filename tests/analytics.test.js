/**
 * Analytics Dashboard Test Suite
 * Unit and integration tests for analytics features
 */

import {
  generatePDFReport,
  generateCSV,
  formatNumber,
  calculateChange,
  generateSyntheticInsights,
  comparePeriods
} from '../lib/analytics-utils.js';

// Mock data for testing
const mockAnalyticsData = {
  users: {
    activeUsers: 24800,
    sessions: 45200,
    engagementRate: 67,
    totalUsers: 124500,
    newUsers: 3420,
    avgSessionDuration: 3.2,
    sources: {
      organic: { users: 11160, sessions: 22400, change: 12 },
      referral: { users: 6944, sessions: 11200, change: 5 },
      direct: { users: 3968, sessions: 5600, change: -5 },
      paid: { users: 2728, sessions: 3500, change: 12 }
    },
    trend: [22000, 23100, 24200, 24500, 24800, 24900, 24800]
  },
  features: {
    'Chat AI': 85,
    'Voice Input': 62,
    'Export': 78,
    'Integrations': 45,
    'APIs': 38,
    'Custom Fields': 71
  },
  errors: {
    critical: 2,
    warning: 4,
    info: 2,
    total: 8,
    trend: [6, 7, 5, 8, 8]
  },
  performance: {
    'US-EAST': 89,
    'EU': 92,
    'APAC': 78,
    'LATAM': 85
  }
};

describe('Analytics Utilities', () => {

  describe('formatNumber()', () => {
    test('should format millions correctly', () => {
      expect(formatNumber(1500000)).toBe('1.5M');
      expect(formatNumber(2000000)).toBe('2.0M');
    });

    test('should format thousands correctly', () => {
      expect(formatNumber(24800)).toBe('24.8k');
      expect(formatNumber(1000)).toBe('1.0k');
    });

    test('should return plain number for values < 1000', () => {
      expect(formatNumber(500)).toBe('500');
      expect(formatNumber(999)).toBe('999');
    });
  });

  describe('calculateChange()', () => {
    test('should calculate positive change', () => {
      expect(calculateChange(120, 100)).toBe(20);
      expect(calculateChange(150, 100)).toBe(50);
    });

    test('should calculate negative change', () => {
      expect(calculateChange(80, 100)).toBe(-20);
      expect(calculateChange(50, 100)).toBe(-50);
    });

    test('should handle zero previous value', () => {
      expect(calculateChange(100, 0)).toBe(0);
    });

    test('should return correct percentage', () => {
      expect(calculateChange(24800, 22000)).toBe(13);
    });
  });

  describe('generateCSV()', () => {
    test('should generate valid CSV with all sections', () => {
      const csv = generateCSV(mockAnalyticsData);
      expect(csv).toContain('KEY METRICS');
      expect(csv).toContain('Active Users,24800');
      expect(csv).toContain('TRAFFIC SOURCES');
      expect(csv).toContain('FEATURE ADOPTION');
      expect(csv).toContain('ERROR SUMMARY');
    });

    test('should include all traffic sources', () => {
      const csv = generateCSV(mockAnalyticsData);
      expect(csv).toContain('organic');
      expect(csv).toContain('referral');
      expect(csv).toContain('direct');
      expect(csv).toContain('paid');
    });

    test('should format numbers correctly in CSV', () => {
      const csv = generateCSV(mockAnalyticsData);
      expect(csv).toContain('24800'); // activeUsers
      expect(csv).toContain('67'); // engagement
      expect(csv).toContain('45200'); // sessions
    });
  });

  describe('generatePDFReport()', () => {
    test('should generate PDF document', () => {
      const pdf = generatePDFReport(mockAnalyticsData, '7d');
      expect(pdf).toBeDefined();
      expect(pdf.save).toBeDefined();
    });

    test('should include report title', () => {
      const pdf = generatePDFReport(mockAnalyticsData, '7d');
      const text = pdf.internal.getPages()[0].split('\n').join('');
      expect(text).toContain('Analytics');
    });
  });

  describe('generateSyntheticInsights()', () => {
    test('should generate insights from data', () => {
      const insights = generateSyntheticInsights(mockAnalyticsData);
      expect(Array.isArray(insights)).toBe(true);
      expect(insights.length > 0).toBe(true);
    });

    test('should identify high engagement', () => {
      const insights = generateSyntheticInsights(mockAnalyticsData);
      const engagementInsight = insights.find(i => i.metric === 'engagement');
      expect(engagementInsight?.type).toBe('positive');
    });

    test('should identify new user growth', () => {
      const insights = generateSyntheticInsights(mockAnalyticsData);
      const growthInsight = insights.find(i => i.metric === 'newUsers');
      expect(growthInsight?.type).toBe('positive');
    });

    test('should identify error concerns', () => {
      const insights = generateSyntheticInsights(mockAnalyticsData);
      const errorInsight = insights.find(i => i.metric === 'errors');
      expect(errorInsight?.type).toBe('warning');
    });

    test('should flag low feature adoption', () => {
      const dataWithLowAdoption = {
        ...mockAnalyticsData,
        features: { Feature1: 30, Feature2: 25 }
      };
      const insights = generateSyntheticInsights(dataWithLowAdoption);
      const adoptionInsight = insights.find(i => i.metric === 'features');
      expect(adoptionInsight?.type).toBe('info');
    });
  });

  describe('comparePeriods()', () => {
    test('should compare current vs previous periods', () => {
      const previousData = {
        ...mockAnalyticsData,
        users: {
          ...mockAnalyticsData.users,
          activeUsers: 22000,
          engagementRate: 64
        },
        errors: {
          ...mockAnalyticsData.errors,
          total: 6
        }
      };

      const comparison = comparePeriods(mockAnalyticsData, previousData);

      expect(comparison.activeUsers.current).toBe(24800);
      expect(comparison.activeUsers.previous).toBe(22000);
      expect(comparison.activeUsers.change).toBe(13);
    });

    test('should calculate engagement change', () => {
      const previousData = {
        ...mockAnalyticsData,
        users: {
          ...mockAnalyticsData.users,
          engagementRate: 62
        }
      };

      const comparison = comparePeriods(mockAnalyticsData, previousData);
      expect(comparison.engagement.change).toBe(8);
    });

    test('should calculate error change', () => {
      const previousData = {
        ...mockAnalyticsData,
        errors: { ...mockAnalyticsData.errors, total: 5 }
      };

      const comparison = comparePeriods(mockAnalyticsData, previousData);
      expect(comparison.errors.change).toBe(60);
    });
  });
});

describe('Analytics API Integration', () => {

  describe('GET /api/analytics/metrics', () => {
    test('should return metrics with correct structure', async () => {
      const response = await fetch('/api/analytics/metrics');
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data).toHaveProperty('period');
      expect(data).toHaveProperty('timestamp');
      expect(data).toHaveProperty('data');
      expect(data.data).toHaveProperty('users');
      expect(data.data).toHaveProperty('features');
      expect(data.data).toHaveProperty('errors');
    });

    test('should support period parameter', async () => {
      const periods = ['7d', '30d', '90d', '365d'];

      for (const period of periods) {
        const response = await fetch(`/api/analytics/metrics?period=${period}`);
        const data = await response.json();
        expect(data.period).toBe(period);
      }
    });

    test('should support segment parameter', async () => {
      const segments = ['all', 'premium', 'new', 'active'];

      for (const segment of segments) {
        const response = await fetch(`/api/analytics/metrics?segment=${segment}`);
        const data = await response.json();
        expect(data.segment).toBe(segment);
      }
    });

    test('should return user metrics with required fields', async () => {
      const response = await fetch('/api/analytics/metrics');
      const data = await response.json();

      expect(data.data.users).toHaveProperty('activeUsers');
      expect(data.data.users).toHaveProperty('sessions');
      expect(data.data.users).toHaveProperty('engagementRate');
      expect(data.data.users).toHaveProperty('sources');
      expect(data.data.users).toHaveProperty('trend');
    });

    test('should return feature adoption metrics', async () => {
      const response = await fetch('/api/analytics/metrics');
      const data = await response.json();

      expect(typeof data.data.features).toBe('object');
      expect(Object.keys(data.data.features).length > 0).toBe(true);
    });

    test('should return error metrics with severity breakdown', async () => {
      const response = await fetch('/api/analytics/metrics');
      const data = await response.json();

      expect(data.data.errors).toHaveProperty('critical');
      expect(data.data.errors).toHaveProperty('warning');
      expect(data.data.errors).toHaveProperty('info');
      expect(data.data.errors).toHaveProperty('total');
      expect(data.data.errors).toHaveProperty('trend');
    });
  });

  describe('POST /api/analytics/track', () => {
    test('should track custom event', async () => {
      const response = await fetch('/api/analytics/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventName: 'feature_used',
          eventData: { feature: 'Chat AI' },
          userId: 'test_user_123'
        })
      });

      expect(response.status).toBe(200);
      const data = await response.json();
      expect(data.success).toBe(true);
    });

    test('should track feature adoption', async () => {
      const response = await fetch('/api/analytics/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventName: 'feature_used',
          eventData: { feature: 'Voice Input', segment: 'premium' },
          userId: 'user_456'
        })
      });

      expect(response.status).toBe(200);
    });

    test('should handle missing required fields gracefully', async () => {
      const response = await fetch('/api/analytics/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventName: 'test_event'
          // Missing userId and eventData
        })
      });

      // Should accept event even without all optional fields
      expect([200, 400]).toContain(response.status);
    });
  });
});

describe('Dashboard Frontend', () => {

  describe('Chart Initialization', () => {
    test('should initialize all 6 charts', () => {
      expect(window.PageModule['/analytics'].charts).toBeDefined();
      const chartKeys = Object.keys(window.PageModule['/analytics'].charts);
      expect(chartKeys.length).toBe(6);
    });

    test('should have correct chart types', () => {
      const charts = window.PageModule['/analytics'].charts;
      expect(charts.users.config.type).toBe('line');
      expect(charts.features.config.type).toBe('doughnut');
      expect(charts.accessibility.config.type).toBe('bar');
      expect(charts.errors.config.type).toBe('line');
      expect(charts.funnel.config.type).toBe('bar');
      expect(charts.performance.config.type).toBe('radar');
    });
  });

  describe('Period Selection', () => {
    test('should change period on button click', async () => {
      const btn7d = document.querySelector('[data-period="7d"]');
      const btn30d = document.querySelector('[data-period="30d"]');

      btn30d.click();
      expect(window.PageModule['/analytics'].currentPeriod).toBe('30d');
      expect(btn30d.classList.contains('active')).toBe(true);
    });

    test('should refresh data when period changes', async () => {
      const btn90d = document.querySelector('[data-period="90d"]');
      const refreshSpy = jest.spyOn(
        window.PageModule['/analytics'],
        'refreshData'
      );

      btn90d.click();
      expect(refreshSpy).toHaveBeenCalled();
    });
  });

  describe('Data Refresh', () => {
    test('should fetch fresh data on refresh', async () => {
      const module = window.PageModule['/analytics'];
      const refreshBtn = document.getElementById('refresh-btn');

      await new Promise(resolve => {
        module.refreshData().then(resolve);
      });

      expect(module.charts.users.data.datasets[0].data).toBeDefined();
    });

    test('should update KPI cards after refresh', async () => {
      const module = window.PageModule['/analytics'];
      await module.refreshData();

      const kpiUsers = document.getElementById('kpi-users').textContent;
      expect(kpiUsers).toMatch(/\d+\.?\d*k/);
    });
  });

  describe('Export Functions', () => {
    test('should export PDF', async () => {
      const module = window.PageModule['/analytics'];
      const exportSpy = jest.spyOn(module, 'exportPDF');

      document.getElementById('export-pdf-btn').click();
      expect(exportSpy).toHaveBeenCalled();
    });

    test('should export CSV', async () => {
      const module = window.PageModule['/analytics'];
      const exportSpy = jest.spyOn(module, 'exportCSV');

      document.getElementById('export-csv-btn').click();
      expect(exportSpy).toHaveBeenCalled();
    });

    test('should open Google Sheets dialog', async () => {
      const alertSpy = jest.spyOn(window, 'alert');
      document.getElementById('export-sheets-btn').click();
      expect(alertSpy).toHaveBeenCalled();
    });
  });
});

describe('Performance Benchmarks', () => {

  test('dashboard should load in < 2 seconds', async () => {
    const start = performance.now();
    await window.PageModule['/analytics'].init();
    const end = performance.now();

    expect(end - start).toBeLessThan(2000);
  });

  test('data refresh should complete in < 1 second', async () => {
    const start = performance.now();
    await window.PageModule['/analytics'].refreshData();
    const end = performance.now();

    expect(end - start).toBeLessThan(1000);
  });

  test('CSV export should complete instantly', async () => {
    const start = performance.now();
    window.PageModule['/analytics'].exportCSV();
    const end = performance.now();

    expect(end - start).toBeLessThan(100);
  });
});
