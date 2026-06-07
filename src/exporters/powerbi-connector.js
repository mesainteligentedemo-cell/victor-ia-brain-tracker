/**
 * Power BI Connector Module
 * Provides REST API data connection for Power BI
 * Supports: Web Data Connector (WDC), Direct Query, Real-time refresh
 */

class PowerBIConnector {
  constructor(apiBaseUrl = 'http://localhost:3000/api') {
    this.apiBaseUrl = apiBaseUrl;
    this.endpoints = {
      data: '/export/powerbi/data',
      metadata: '/export/powerbi/metadata',
      realtime: '/export/powerbi/realtime',
    };
  }

  /**
   * Generate Power BI Web Data Connector (WDC) URL
   * User pastes this into Power BI → Get Data → Web
   */
  getWDCUrl() {
    return `${this.apiBaseUrl}/connectors/powerbi-wdc`;
  }

  /**
   * Get REST API connection info for Power BI
   * User uses this to configure "Web" data source in Power BI
   */
  getRestConnectionInfo() {
    return {
      connector_type: 'REST_API',
      base_url: this.apiBaseUrl,
      auth_method: 'Bearer Token',
      endpoints: {
        entries: `${this.apiBaseUrl}${this.endpoints.data}?format=json&limit=10000`,
        stats: `${this.apiBaseUrl}${this.endpoints.metadata}`,
        realtime: `${this.apiBaseUrl}${this.endpoints.realtime}`,
      },
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer YOUR_API_TOKEN_HERE',
      },
      refresh_intervals: ['5min', '15min', '30min', '1hour', '6hours', '24hours'],
    };
  }

  /**
   * Generate M Query for Power BI (Power Query Language)
   * User can paste this directly into Power Query Editor
   */
  generateMQuery(endpoint = 'entries') {
    const endpoints = {
      entries: `let
Source = Json.Document(Web.Contents("${this.apiBaseUrl}${this.endpoints.data}")),
#"Converted to Table" = Table.FromRecords(Source[data]),
#"Changed Type" = Table.TransformColumnTypes(#"Converted to Table",{
  {"date", type date},
  {"mood", Int64.Type},
  {"attention", Int64.Type},
  {"sleepQuality", Int64.Type},
  {"exercise", type logical},
  {"medication", type logical},
  {"notes", type text},
  {"tags", type text}
})
in
#"Changed Type"`,

      stats: `let
Source = Json.Document(Web.Contents("${this.apiBaseUrl}${this.endpoints.metadata}")),
#"Converted to Table" = Record.ToTable(Source),
#"Changed Type" = Table.TransformColumnTypes(#"Converted to Table",{
  {"Name", type text},
  {"Value", type any}
})
in
#"Changed Type"`,

      realtime: `let
Source = Json.Document(Web.Contents("${this.apiBaseUrl}${this.endpoints.realtime}")),
#"Converted to Table" = Table.FromRecords(Source[recentEntries]),
#"Changed Type" = Table.TransformColumnTypes(#"Converted to Table",{
  {"date", type datetimezone},
  {"mood", Int64.Type}
})
in
#"Changed Type"`,
    };

    return endpoints[endpoint] || endpoints.entries;
  }

  /**
   * Export data in Power BI compatible JSON format
   */
  async exportForPowerBI(entries, stats, insights) {
    return {
      metadata: {
        name: 'Brain Tracker',
        version: '1.0',
        lastUpdated: new Date().toISOString(),
        rowCount: entries.length,
        fields: [
          { name: 'date', type: 'date' },
          { name: 'mood', type: 'integer', min: 1, max: 10 },
          { name: 'attention', type: 'integer', min: 1, max: 10 },
          { name: 'sleepQuality', type: 'integer', min: 1, max: 10 },
          { name: 'exercise', type: 'boolean' },
          { name: 'medication', type: 'boolean' },
          { name: 'notes', type: 'string' },
          { name: 'tags', type: 'array' },
        ],
      },
      data: entries.map((entry) => ({
        date: entry.date ? new Date(entry.date).toISOString().split('T')[0] : null,
        mood: entry.mood || null,
        attention: entry.attention || null,
        sleepQuality: entry.sleepQuality || null,
        exercise: entry.exercise ? true : false,
        medication: entry.medication ? true : false,
        notes: entry.notes || '',
        tags: entry.tags ? entry.tags.join(';') : '',
      })),
      statistics: {
        totalEntries: stats.totalEntries,
        avgMood: stats.avgMood,
        avgAttention: stats.avgAttention,
        avgSleepQuality: stats.avgSleepQuality,
        medicationCompliance: stats.medicationCompliance,
        exerciseDays: stats.exerciseDays,
      },
      insights: {
        trend: insights.trend || 'Stable',
        bestDay: insights.bestDay,
        worstDay: insights.worstDay,
        sleepMoodCorrelation: insights.sleepMoodCorr || 0,
        exerciseEnergyCorrelation: insights.exerciseEnergyCorr || 0,
        medicationMoodCorrelation: insights.medicationMoodCorr || 0,
      },
    };
  }

  /**
   * Generate pre-built Power BI template (PBIT format instructions)
   * Returns JSON that user can import as custom visual
   */
  generatePBITemplate() {
    return {
      type: 'power-bi-template',
      version: '1.0',
      name: 'Brain Tracker Dashboard',
      description: 'Pre-configured Power BI dashboard for Brain Tracker data',
      pages: [
        {
          name: 'Overview',
          visuals: [
            {
              type: 'LineChart',
              title: 'Mood Trend (Last 30 Days)',
              dataBinding: {
                x: 'date',
                y: 'mood',
                series: 'mood',
              },
              formatting: {
                lineColor: '#2a9d8f',
                backgroundColor: '#1a1a1a',
              },
            },
            {
              type: 'CardVisual',
              title: 'Average Mood',
              dataBinding: {
                value: 'avgMood',
              },
            },
            {
              type: 'CardVisual',
              title: 'Average Sleep Quality',
              dataBinding: {
                value: 'avgSleepQuality',
              },
            },
            {
              type: 'CardVisual',
              title: 'Exercise Days',
              dataBinding: {
                value: 'exerciseDays',
              },
            },
          ],
        },
        {
          name: 'Analysis',
          visuals: [
            {
              type: 'BarChart',
              title: 'Mood Distribution',
              dataBinding: {
                category: 'moodRange',
                value: 'count',
              },
            },
            {
              type: 'ScatterChart',
              title: 'Sleep vs Mood Correlation',
              dataBinding: {
                x: 'sleepQuality',
                y: 'mood',
              },
            },
            {
              type: 'Table',
              title: 'Recent Entries',
              dataBinding: {
                columns: ['date', 'mood', 'attention', 'sleepQuality', 'exercise'],
              },
            },
          ],
        },
      ],
      refreshSchedule: {
        frequency: 'daily',
        time: '06:00:00',
        timezone: 'UTC',
      },
    };
  }

  /**
   * Create connection string for Power BI
   */
  getConnectionString(apiToken) {
    return {
      type: 'REST',
      url: this.apiBaseUrl,
      auth: {
        method: 'Bearer',
        token: apiToken,
      },
      parameters: {
        format: 'json',
        includeMetadata: 'true',
      },
    };
  }

  /**
   * Validate Power BI connection
   */
  async validateConnection(apiToken) {
    try {
      const response = await fetch(`${this.apiBaseUrl}${this.endpoints.metadata}`, {
        headers: {
          Authorization: `Bearer ${apiToken}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        return {
          valid: false,
          error: `HTTP ${response.status}: ${response.statusText}`,
        };
      }

      const data = await response.json();
      return {
        valid: true,
        message: 'Connection successful',
        recordCount: data.totalEntries,
        lastUpdate: data.lastUpdated,
      };
    } catch (error) {
      return {
        valid: false,
        error: error.message,
      };
    }
  }
}

module.exports = PowerBIConnector;
