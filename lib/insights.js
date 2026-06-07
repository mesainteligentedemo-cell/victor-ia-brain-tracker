/**
 * Analytics Insights Engine & ML Predictions
 * Detects anomalies, trends, cohorts, funnels + churn/adoption/degradation risks
 * Exports real-time insights for dashboard display + email/Slack notifications
 */

// ============================================================================
// ANOMALY DETECTION
// ============================================================================

export function detectAnomalies(data, window = 7) {
  /**
   * Detect unexpected spikes/dips in metrics using Z-score
   * @param {Array} data - [{timestamp, value}]
   * @param {Number} window - days to analyze
   * @returns {Array} [{metric, type, severity, value, threshold}]
   */
  if (!data || data.length < 3) return [];

  const anomalies = [];
  const mean = data.reduce((sum, d) => sum + d.value, 0) / data.length;
  const variance = data.reduce((sum, d) => sum + Math.pow(d.value - mean, 2), 0) / data.length;
  const stdDev = Math.sqrt(variance);

  data.forEach((point) => {
    const zScore = Math.abs((point.value - mean) / stdDev);
    if (zScore > 2.5) {
      const type = point.value > mean ? 'spike' : 'dip';
      const severity = zScore > 3.5 ? 'critical' : 'warning';
      anomalies.push({
        timestamp: point.timestamp,
        metric: point.metric || 'unknown',
        type,
        severity,
        value: point.value,
        expectedValue: mean,
        zScore,
      });
    }
  });

  return anomalies;
}

// ============================================================================
// TREND ANALYSIS
// ============================================================================

export function analyzeTrends(data, metric) {
  /**
   * Calculate trend direction + velocity using linear regression
   * @param {Array} data - [{timestamp, value}]
   * @param {String} metric - metric name
   * @returns {Object} {direction, slope, pctChange, confidence}
   */
  if (!data || data.length < 2) return null;

  const n = data.length;
  const xMean = (n - 1) / 2; // x indices: 0, 1, 2, ..., n-1
  const yMean = data.reduce((sum, d) => sum + d.value, 0) / n;

  let numerator = 0;
  let denominator = 0;

  data.forEach((point, i) => {
    numerator += (i - xMean) * (point.value - yMean);
    denominator += Math.pow(i - xMean, 2);
  });

  const slope = denominator !== 0 ? numerator / denominator : 0;
  const firstValue = data[0].value;
  const lastValue = data[n - 1].value;
  const pctChange = ((lastValue - firstValue) / firstValue) * 100;

  // Confidence based on R-squared
  const predictions = data.map((_, i) => yMean + slope * (i - xMean));
  const ssRes = data.reduce((sum, d, i) => sum + Math.pow(d.value - predictions[i], 2), 0);
  const ssTot = data.reduce((sum, d) => sum + Math.pow(d.value - yMean, 2), 0);
  const rSquared = ssTot !== 0 ? 1 - ssRes / ssTot : 0;

  return {
    metric,
    direction: slope > 0 ? 'increasing' : slope < 0 ? 'decreasing' : 'stable',
    slope,
    pctChange: Math.round(pctChange * 10) / 10,
    confidence: Math.round(rSquared * 100),
    period: `${data.length} days`,
  };
}

// ============================================================================
// COHORT ANALYSIS
// ============================================================================

export function analyzeCohorts(users, metrics) {
  /**
   * Group users by engagement level + identify feature adoption patterns
   * @param {Array} users - [{id, lastActive, features: []}]
   * @param {Object} metrics - {totalSessions, avgSessionLength, etc}
   * @returns {Object} {highEngagement, mediumEngagement, lowEngagement, atRisk}
   */
  if (!users || users.length === 0) return null;

  const now = new Date();
  const dayInMs = 86400000;

  const cohorts = {
    highEngagement: [],
    mediumEngagement: [],
    lowEngagement: [],
    atRisk: [],
  };

  users.forEach((user) => {
    const daysSinceActive = (now - new Date(user.lastActive)) / dayInMs;
    const featureCount = user.features ? user.features.length : 0;

    if (daysSinceActive > 7 && metrics[user.id]?.sessionCount < 5) {
      cohorts.atRisk.push({
        id: user.id,
        daysSinceActive: Math.round(daysSinceActive),
        adoptedFeatures: featureCount,
        churnRisk: 'high',
      });
    } else if (metrics[user.id]?.sessionCount > 20) {
      cohorts.highEngagement.push({
        id: user.id,
        sessions: metrics[user.id].sessionCount,
        adoptedFeatures: featureCount,
        daysSinceActive: Math.round(daysSinceActive),
      });
    } else if (metrics[user.id]?.sessionCount > 5) {
      cohorts.mediumEngagement.push({
        id: user.id,
        sessions: metrics[user.id].sessionCount,
        adoptedFeatures: featureCount,
        daysSinceActive: Math.round(daysSinceActive),
      });
    } else {
      cohorts.lowEngagement.push({
        id: user.id,
        sessions: metrics[user.id]?.sessionCount || 0,
        adoptedFeatures: featureCount,
        daysSinceActive: Math.round(daysSinceActive),
      });
    }
  });

  return {
    ...cohorts,
    summary: {
      highEngagementPct: Math.round((cohorts.highEngagement.length / users.length) * 100),
      mediumEngagementPct: Math.round((cohorts.mediumEngagement.length / users.length) * 100),
      lowEngagementPct: Math.round((cohorts.lowEngagement.length / users.length) * 100),
      churnRiskPct: Math.round((cohorts.atRisk.length / users.length) * 100),
    },
  };
}

// ============================================================================
// FUNNEL ANALYSIS
// ============================================================================

export function analyzeFunnels(events, funnel) {
  /**
   * Calculate drop-off rates across user journey steps
   * @param {Array} events - [{userId, step, timestamp}]
   * @param {Array} funnel - ['signup', 'profile_complete', 'first_session', 'feature_adoption']
   * @returns {Object} {steps, dropOff, conversion}
   */
  if (!events || events.length === 0) return null;

  const userProgression = new Map();

  // Track max step reached by each user
  events.forEach((event) => {
    const stepIndex = funnel.indexOf(event.step);
    const currentMax = userProgression.get(event.userId) || -1;
    if (stepIndex > currentMax) {
      userProgression.set(event.userId, stepIndex);
    }
  });

  // Calculate step counts
  const stepCounts = funnel.map((step) => {
    let count = 0;
    userProgression.forEach((maxStep) => {
      if (maxStep >= funnel.indexOf(step)) count++;
    });
    return count;
  });

  const totalUsers = userProgression.size;
  const steps = funnel.map((step, i) => {
    const pct = totalUsers > 0 ? Math.round((stepCounts[i] / totalUsers) * 100) : 0;
    const dropOff = i > 0 ? 100 - pct : 0;
    return {
      step,
      count: stepCounts[i],
      pct,
      dropOff,
    };
  });

  const overallConversion = Math.round((stepCounts[funnel.length - 1] / totalUsers) * 100);

  return {
    steps,
    totalUsers,
    overallConversion,
    worstDropOff: steps.reduce((worst, step) => (step.dropOff > worst.dropOff ? step : worst)),
  };
}

// ============================================================================
// PREDICTIONS: CHURN RISK
// ============================================================================

export function predictChurnRisk(users, metrics) {
  /**
   * Identify users at risk of churning
   * Signals: > 7 days inactive, session count < 5, no recent feature adoption
   * @param {Array} users - [{id, lastActive, createdAt}]
   * @param {Object} metrics - {[userId]: {sessionCount, lastFeatureAdoption}}
   * @returns {Array} [{id, riskScore, signals, recommendation}]
   */
  if (!users || users.length === 0) return [];

  const now = new Date();
  const dayInMs = 86400000;
  const churnRisks = [];

  users.forEach((user) => {
    const signals = [];
    let riskScore = 0;

    const daysSinceActive = (now - new Date(user.lastActive)) / dayInMs;
    const sessionCount = metrics[user.id]?.sessionCount || 0;

    // Signal 1: Inactivity > 7 days
    if (daysSinceActive > 7) {
      signals.push(`inactive ${Math.round(daysSinceActive)} days`);
      riskScore += 30;
    }

    // Signal 2: Very low session count
    if (sessionCount < 3) {
      signals.push('low engagement (< 3 sessions)');
      riskScore += 25;
    }

    // Signal 3: No feature adoption
    const lastFeatureAdoption = metrics[user.id]?.lastFeatureAdoption;
    if (!lastFeatureAdoption) {
      signals.push('no feature adoption');
      riskScore += 20;
    }

    // Signal 4: New user not engaging
    const daysOld = (now - new Date(user.createdAt)) / dayInMs;
    if (daysOld < 30 && sessionCount < 5) {
      signals.push('new user not engaging');
      riskScore += 15;
    }

    if (riskScore > 0) {
      churnRisks.push({
        id: user.id,
        riskScore: Math.min(riskScore, 100),
        signals,
        recommendation:
          riskScore > 60
            ? 'Send re-engagement campaign'
            : riskScore > 40
              ? 'Highlight new features'
              : 'Monitor activity',
      });
    }
  });

  return churnRisks.sort((a, b) => b.riskScore - a.riskScore);
}

// ============================================================================
// PREDICTIONS: FEATURE ADOPTION
// ============================================================================

export function predictFeatureAdoption(users, features, featureUsage) {
  /**
   * Recommend features based on similar user cohorts
   * @param {Array} users - [{id, features: []}]
   * @param {Array} features - [{id, name, category, complexity}]
   * @param {Object} featureUsage - {[userId]: {[featureId]: count}}
   * @returns {Array} [{userId, recommendedFeatures}]
   */
  if (!users || users.length === 0) return [];

  const recommendations = [];

  users.forEach((user) => {
    const userFeatures = user.features || [];
    const similarUsers = users.filter(
      (u) =>
        u.id !== user.id &&
        userFeatures.some((f) => u.features?.includes(f))
    );

    // Find features adopted by similar users but not by this user
    const recommendedFeatures = [];
    const similarUserFeatures = new Map();

    similarUsers.forEach((similarUser) => {
      (similarUser.features || []).forEach((fId) => {
        if (!userFeatures.includes(fId)) {
          similarUserFeatures.set(
            fId,
            (similarUserFeatures.get(fId) || 0) + 1
          );
        }
      });
    });

    // Sort by adoption frequency among similar users
    const sortedRecs = Array.from(similarUserFeatures.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3);

    sortedRecs.forEach(([featureId, count]) => {
      const feature = features.find((f) => f.id === featureId);
      if (feature) {
        recommendedFeatures.push({
          id: featureId,
          name: feature.name,
          adoptionRate: Math.round((count / similarUsers.length) * 100),
          reason: `${count} similar users adopted this`,
        });
      }
    });

    if (recommendedFeatures.length > 0) {
      recommendations.push({
        userId: user.id,
        recommendedFeatures,
        nextBestFeature: recommendedFeatures[0],
      });
    }
  });

  return recommendations;
}

// ============================================================================
// PREDICTIONS: PERFORMANCE DEGRADATION
// ============================================================================

export function predictPerformanceDegradation(metrics, window = 14) {
  /**
   * Detect if performance metrics (LCP, FID, CLS) are trending negatively
   * @param {Array} metrics - [{timestamp, lcp, fid, cls}]
   * @param {Number} window - days to analyze
   * @returns {Array} [{metric, status, trend, recommendation}]
   */
  if (!metrics || metrics.length < 2) return [];

  const alerts = [];

  // Analyze each performance metric
  const metricNames = ['lcp', 'fid', 'cls'];

  metricNames.forEach((metricName) => {
    const data = metrics
      .map((m) => ({ timestamp: m.timestamp, value: m[metricName] }))
      .filter((d) => d.value !== undefined);

    if (data.length < 2) return;

    const trend = analyzeTrends(data, metricName);
    const latestValue = data[data.length - 1].value;

    // Thresholds based on Web Vitals (https://web.dev/vitals/)
    const thresholds = {
      lcp: 2500, // Good < 2.5s
      fid: 100, // Good < 100ms
      cls: 0.1, // Good < 0.1
    };

    const threshold = thresholds[metricName];
    const isGood = metricName === 'cls' ? latestValue <= threshold : latestValue <= threshold;

    if (!isGood || (trend && trend.direction === 'increasing')) {
      alerts.push({
        metric: metricName.toUpperCase(),
        status: isGood ? 'needs_improvement' : 'poor',
        currentValue: latestValue,
        threshold,
        trend: trend?.direction || 'unknown',
        pctChange: trend?.pctChange || 0,
        recommendation:
          metricName === 'lcp'
            ? 'Optimize image loading, preload critical resources'
            : metricName === 'fid'
              ? 'Defer non-critical JS, break up long tasks'
              : 'Avoid layout shift, use transform/opacity animations',
      });
    }
  });

  return alerts;
}

// ============================================================================
// INSIGHT GENERATION
// ============================================================================

export function generateInsights(analyticsData) {
  /**
   * Main function: combine all analyses into human-readable insights
   * @param {Object} analyticsData - {events, users, metrics, features}
   * @returns {Array} [{id, title, description, metric, type, severity, actionable}]
   */
  if (!analyticsData) return [];

  const insights = [];
  const now = new Date();

  // 1. Anomaly insights
  const anomalies = detectAnomalies(analyticsData.events || []);
  anomalies.forEach((anom) => {
    if (anom.metric === 'errorRate' && anom.type === 'spike') {
      insights.push({
        id: `anomaly_${Date.now()}`,
        title: 'Error Rate Spike Detected',
        description: `Error rate increased to ${anom.value}% (expected ~${anom.expectedValue}%). Check Sentry logs.`,
        metric: 'errorRate',
        type: 'alert',
        severity: anom.severity,
        actionable: true,
      });
    }
  });

  // 2. Trend insights
  const featureAdoptionData = analyticsData.events?.filter((e) => e.type === 'feature_adoption');
  if (featureAdoptionData && featureAdoptionData.length > 0) {
    const adoptionTrend = analyzeTrends(
      featureAdoptionData.map((e) => ({ timestamp: e.timestamp, value: e.count })),
      'featureAdoption'
    );
    if (adoptionTrend && adoptionTrend.pctChange > 10) {
      insights.push({
        id: `trend_adoption_${Date.now()}`,
        title: 'Feature Adoption Growing',
        description: `Feature adoption up ${adoptionTrend.pctChange}% this period. Momentum is positive.`,
        metric: 'featureAdoption',
        type: 'positive',
        severity: 'info',
        actionable: false,
      });
    }
  }

  // 3. Cohort insights
  const cohorts = analyzeCohorts(analyticsData.users || [], analyticsData.metrics || {});
  if (cohorts) {
    if (cohorts.summary.churnRiskPct > 15) {
      insights.push({
        id: `cohort_churn_${Date.now()}`,
        title: `${cohorts.summary.churnRiskPct}% of Users at Churn Risk`,
        description: `${cohorts.atRisk.length} users inactive > 7 days. Send re-engagement campaign.`,
        metric: 'churnRisk',
        type: 'warning',
        severity: 'warning',
        actionable: true,
      });
    }

    if (cohorts.summary.highEngagementPct > 30) {
      insights.push({
        id: `cohort_engaged_${Date.now()}`,
        title: 'Strong Core User Base',
        description: `${cohorts.summary.highEngagementPct}% of users highly engaged (20+ sessions). Great retention.`,
        metric: 'engagement',
        type: 'positive',
        severity: 'info',
        actionable: false,
      });
    }
  }

  // 4. Funnel insights
  const funnelData = analyticsData.events?.filter((e) => ['signup', 'profile_complete', 'first_session', 'feature_adoption'].includes(e.step));
  if (funnelData && funnelData.length > 0) {
    const funnel = analyzeFunnels(funnelData, ['signup', 'profile_complete', 'first_session', 'feature_adoption']);
    if (funnel && funnel.worstDropOff.dropOff > 30) {
      insights.push({
        id: `funnel_${Date.now()}`,
        title: `High Drop-off at "${funnel.worstDropOff.step}"`,
        description: `${funnel.worstDropOff.dropOff}% of users abandon at this step. Consider UX improvements.`,
        metric: 'funnelDropOff',
        type: 'alert',
        severity: 'warning',
        actionable: true,
      });
    }
  }

  // 5. Performance insights
  const perfAlerts = predictPerformanceDegradation(analyticsData.performanceMetrics || []);
  perfAlerts.forEach((alert) => {
    if (alert.status === 'poor') {
      insights.push({
        id: `perf_${alert.metric}_${Date.now()}`,
        title: `${alert.metric} Performance Issue`,
        description: `${alert.metric} at ${alert.currentValue}ms (target: ${alert.threshold}ms). ${alert.recommendation}`,
        metric: alert.metric,
        type: 'alert',
        severity: 'warning',
        actionable: true,
      });
    }
  });

  return insights.sort((a, b) => {
    const severityMap = { critical: 0, warning: 1, info: 2 };
    return (severityMap[a.severity] || 3) - (severityMap[b.severity] || 3);
  });
}

// ============================================================================
// EXPORT
// ============================================================================

export default {
  detectAnomalies,
  analyzeTrends,
  analyzeCohorts,
  analyzeFunnels,
  predictChurnRisk,
  predictFeatureAdoption,
  predictPerformanceDegradation,
  generateInsights,
};
