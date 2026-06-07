/**
 * Tableau Connector Module
 * Web Data Connector (WDC) and REST API integration for Tableau
 * Supports: Tableau Desktop, Tableau Public, Tableau Server
 */

class TableauConnector {
  constructor(apiBaseUrl = 'http://localhost:3000/api') {
    this.apiBaseUrl = apiBaseUrl;
    this.connectorName = 'Brain Tracker Connector';
    this.connectorVersion = '1.0.0';
  }

  /**
   * Generate Tableau Web Data Connector (WDC) script
   * User saves as HTML and loads into Tableau
   */
  generateWDCScript() {
    return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Brain Tracker WDC</title>
    <script src="https://connectors.tableau.com/libs/tableau-2.latest.js"></script>
    <script src="https://code.jquery.com/jquery-1.11.1.min.js"></script>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        button { padding: 10px 20px; background: #2a9d8f; color: white; border: none; cursor: pointer; }
        button:hover { background: #1d7968; }
        #loading { display: none; }
    </style>
</head>
<body>
    <h1>Brain Tracker — Tableau Web Data Connector</h1>
    <p>API URL: <input type="text" id="apiUrl" value="${this.apiBaseUrl}" style="width: 400px;" /></p>
    <p>API Token: <input type="password" id="apiToken" placeholder="Enter your API token" style="width: 400px;" /></p>
    <button onclick="submitForm()">Connect</button>
    <div id="loading">Loading...</div>

    <script>
        (function() {
            var myConnector = tableau.extensions.dashboardContent.configurationPanel;

            var tableau_wrapper = {
                getSchema: function() {
                    var cols = [
                        { id: "date", dataType: tableau.dataTypeEnum.date, alias: "Date" },
                        { id: "mood", dataType: tableau.dataTypeEnum.int, alias: "Mood (1-10)" },
                        { id: "attention", dataType: tableau.dataTypeEnum.int, alias: "Attention (1-10)" },
                        { id: "sleepQuality", dataType: tableau.dataTypeEnum.int, alias: "Sleep Quality (1-10)" },
                        { id: "exercise", dataType: tableau.dataTypeEnum.bool, alias: "Exercise" },
                        { id: "medication", dataType: tableau.dataTypeEnum.bool, alias: "Medication" },
                        { id: "notes", dataType: tableau.dataTypeEnum.string, alias: "Notes" },
                        { id: "tags", dataType: tableau.dataTypeEnum.string, alias: "Tags" }
                    ];

                    var table_schema = {
                        id: "brain_tracker_data",
                        alias: "Brain Tracker Entries",
                        columns: cols
                    };

                    return { tables: [table_schema] };
                },

                getData: function(table, doneCallback) {
                    var apiUrl = document.getElementById("apiUrl").value;
                    var apiToken = document.getElementById("apiToken").value;

                    fetch(apiUrl + "/export/powerbi/data", {
                        headers: {
                            "Authorization": "Bearer " + apiToken,
                            "Content-Type": "application/json"
                        }
                    })
                    .then(response => response.json())
                    .then(data => {
                        var rows = [];
                        data.data.forEach(entry => {
                            rows.push({
                                "date": entry.date,
                                "mood": entry.mood,
                                "attention": entry.attention,
                                "sleepQuality": entry.sleepQuality,
                                "exercise": entry.exercise,
                                "medication": entry.medication,
                                "notes": entry.notes,
                                "tags": entry.tags
                            });
                        });

                        table.appendRows(rows);
                        doneCallback();
                    })
                    .catch(error => {
                        tableau.abortForAuth("Invalid credentials");
                    });
                }
            };

            tableau.registerConnector(tableau_wrapper);
        })();

        function submitForm() {
            document.getElementById("loading").style.display = "block";
            tableau.connectionData = JSON.stringify({
                apiUrl: document.getElementById("apiUrl").value,
                apiToken: document.getElementById("apiToken").value
            });
            tableau.connectionName = "Brain Tracker";
            tableau.submit();
        }
    </script>
</body>
</html>
    `;
  }

  /**
   * Generate JavaScript extension for Tableau Dashboard
   * Embeds live data into Tableau dashboards
   */
  generateTableauExtension() {
    return {
      type: 'tableau-extension',
      manifest: {
        namespace: 'com.victor-ia.brain-tracker',
        version: '1.0.0',
        description: 'Real-time Brain Tracker data extension for Tableau',
        author: 'Victor IA',
        permissions: [
          'get_selected_data',
          'web_page_control',
        ],
      },
      script: `
        // Tableau Extension for Brain Tracker
        tableau.extensions.initializeAsync().then(() => {
          const dashboard = tableau.extensions.dashboardContent.dashboard;

          // Add button to refresh data
          const refreshBtn = document.createElement('button');
          refreshBtn.innerText = 'Refresh Brain Tracker Data';
          refreshBtn.addEventListener('click', refreshData);
          document.body.appendChild(refreshBtn);
        });

        async function refreshData() {
          const apiToken = prompt('Enter your API token:');
          if (!apiToken) return;

          try {
            const response = await fetch('http://localhost:3000/api/export/powerbi/realtime', {
              headers: { 'Authorization': 'Bearer ' + apiToken }
            });
            const data = await response.json();

            // Update dashboard worksheets
            const worksheets = tableau.extensions.dashboardContent.dashboard.worksheets;
            worksheets.forEach(ws => {
              ws.clearSelection();
            });

            alert('Data refreshed: ' + data.recentEntries.length + ' entries');
          } catch (error) {
            alert('Error: ' + error.message);
          }
        }
      `,
    };
  }

  /**
   * Export data in Tableau Data Extract (TDE) compatible format
   */
  async exportForTableau(entries, stats) {
    return {
      type: 'tableau-extract',
      metadata: {
        extractName: 'BrainTrackerData',
        createdAt: new Date().toISOString(),
        rowCount: entries.length,
      },
      schema: [
        { name: 'date', type: 'DATE' },
        { name: 'mood', type: 'INTEGER', min: 1, max: 10 },
        { name: 'attention', type: 'INTEGER', min: 1, max: 10 },
        { name: 'sleepQuality', type: 'INTEGER', min: 1, max: 10 },
        { name: 'exercise', type: 'BOOLEAN' },
        { name: 'medication', type: 'BOOLEAN' },
        { name: 'notes', type: 'STRING' },
        { name: 'tags', type: 'STRING' },
      ],
      data: entries.map((entry) => [
        entry.date ? entry.date.split('T')[0] : null,
        entry.mood,
        entry.attention,
        entry.sleepQuality,
        entry.exercise ? 1 : 0,
        entry.medication ? 1 : 0,
        entry.notes,
        entry.tags ? entry.tags.join(';') : '',
      ]),
      statistics: {
        totalEntries: stats.totalEntries,
        dateRange: {
          start: entries[0]?.date,
          end: entries[entries.length - 1]?.date,
        },
        moodStats: {
          min: Math.min(...entries.map((e) => e.mood)),
          max: Math.max(...entries.map((e) => e.mood)),
          avg: stats.avgMood,
        },
      },
    };
  }

  /**
   * Generate Tableau Dashboard template (TWBX instructions)
   */
  generateDashboardTemplate() {
    return {
      type: 'tableau-dashboard-template',
      version: '1.0',
      name: 'Brain Tracker Dashboard',
      sheets: [
        {
          name: 'Mood Overview',
          objects: [
            {
              type: 'LineChart',
              title: 'Daily Mood Trend',
              dimensions: ['date'],
              measures: ['mood'],
              tooltip: ['mood', 'date', 'notes'],
            },
            {
              type: 'CardVisual',
              title: 'Current Mood',
              measure: 'LAST(mood)',
            },
          ],
        },
        {
          name: 'Correlations',
          objects: [
            {
              type: 'ScatterPlot',
              title: 'Sleep vs Mood',
              x: 'sleepQuality',
              y: 'mood',
              color: 'mood',
              tooltip: ['date', 'mood', 'sleepQuality'],
            },
            {
              type: 'ScatterPlot',
              title: 'Exercise Impact on Energy',
              x: 'exercise',
              y: 'attention',
            },
          ],
        },
        {
          name: 'Compliance',
          objects: [
            {
              type: 'KPI',
              title: 'Medication Compliance',
              measure: 'SUM(IF medication THEN 1 ELSE 0 END) / COUNT(*)',
              format: 'percentage',
            },
            {
              type: 'BarChart',
              title: 'Exercise per Week',
              dimensions: ['DATEPART("week", date)'],
              measures: ['COUNT(IF exercise THEN 1 ELSE 0 END)'],
            },
          ],
        },
      ],
      filters: [
        {
          name: 'dateRange',
          type: 'DateRangeFilter',
          dimension: 'date',
          defaultRange: 'LAST 30 DAYS',
        },
        {
          name: 'moodFilter',
          type: 'RangeFilter',
          dimension: 'mood',
          minValue: 1,
          maxValue: 10,
        },
      ],
      refreshSchedule: {
        frequency: 'hourly',
        timezone: 'UTC',
      },
    };
  }

  /**
   * Generate Tableau Server/Online connection info
   */
  getTableauServerConnection(serverUrl) {
    return {
      serverUrl,
      connectorType: 'WDC',
      wdcUrl: `${this.apiBaseUrl}/connectors/tableau-wdc`,
      authentication: {
        method: 'Bearer Token',
        tokenEndpoint: `${this.apiBaseUrl}/auth/token`,
      },
      publishSchedule: {
        frequency: 'daily',
        time: '06:00:00',
        timezone: 'UTC',
      },
      permissions: {
        allowAnonymous: false,
        requireAuth: true,
        roles: ['Viewer', 'Editor', 'Admin'],
      },
    };
  }
}

module.exports = TableauConnector;
