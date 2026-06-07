/**
 * Reports.index.js
 * Central export for all Reports Dashboard components
 */

export { ReportBuilder } from './ReportBuilder';
export { ReportsList } from './ReportsList';
export { ReportView } from './ReportView';

/**
 * Quick Integration Guide
 *
 * 1. Report Builder (Create Page)
 * =====================================
 * import { ReportBuilder } from '@/components/ReportBuilder';
 *
 * // In your page component:
 * <ReportBuilder />
 *
 * Expected API endpoints:
 * - POST /api/reports → Create report
 * - GET /api/insights?type=X → Fetch insights for preview
 *
 *
 * 2. Reports List (Management Page)
 * =====================================
 * import { ReportsList } from '@/components/ReportsList';
 *
 * // In your page component:
 * <ReportsList />
 *
 * Expected API endpoints:
 * - GET /api/reports?sort=X&status=Y → Fetch all reports
 * - DELETE /api/reports/:id → Delete report
 * - GET /api/reports/:id/export?format=X → Export report
 *
 *
 * 3. Report View (Full Dashboard)
 * =====================================
 * import { ReportView } from '@/components/ReportView';
 *
 * // In your page component (with dynamic route):
 * <ReportView reportId={params.id} />
 *
 * Expected API endpoints:
 * - GET /api/reports/:id?dateRange=X → Fetch report with data
 * - GET /api/reports/:id/export?format=X → Export report
 *
 *
 * API Response Formats
 * =====================================
 *
 * POST /api/reports
 * Body: { name, description, metrics, chartType, dateRange, segments, scheduled, scheduleFrequency }
 * Response: { id, name, createdAt, ... }
 *
 * GET /api/reports/:id
 * Response: {
 *   id, name, description, status, createdAt, updatedAt,
 *   chartType, metrics, segments, dateRange, scheduled, scheduleFrequency,
 *   kpis: [{ id, label, value, delta, trend }],
 *   charts: [{ title, note, data: [...] }],
 *   lastRun, nextRun
 * }
 *
 * GET /api/reports?sort=DATE_DESC&status=ACTIVE
 * Response: {
 *   reports: [{
 *     id, name, description, status, createdAt,
 *     metrics: [string], chartType, lastRun, nextRun
 *   }]
 * }
 *
 *
 * Design System Used
 * =====================================
 * All components use CSS variables from /public/styles.css
 * - Colors: --accent (#00d9ff), --surface, --text-primary, etc.
 * - Border radius: --r-card (8px), --r-button (6px), etc.
 * - Spacing: --spacing-* (4px grid system)
 * - Fonts: --font-display (Inter, system-ui)
 *
 * Dark Mode: Automatically supported via CSS custom properties
 * Light Mode: Also supported, toggle via body.light-mode
 * Accessibility: WCAG AA compliant (contrast, focus states, labels)
 *
 *
 * Component Features
 * =====================================
 *
 * ReportBuilder:
 * - Drag-drop metric selector (with categories)
 * - Real-time chart preview (interactive SVG)
 * - Filter UI (date ranges, user segments)
 * - Save + Schedule (optional recurring delivery)
 * - Form validation
 * - Responsive (mobile-first)
 *
 * ReportsList:
 * - Table view with sorting/filtering
 * - Bulk actions (multi-select delete)
 * - Status badges (active/paused/failed)
 * - Quick actions (export PDF/CSV, share, edit, delete)
 * - Responsive (horizontal scroll on mobile)
 * - Empty & error states
 *
 * ReportView:
 * - Full-screen dashboard with header
 * - KPI cards with trend indicators
 * - Interactive chart grid
 * - Export (PDF, CSV)
 * - Share functionality
 * - Fullscreen mode
 * - Date range selector
 * - Metadata footer
 *
 *
 * Customization
 * =====================================
 * To customize colors, edit /public/styles.css CSS variables.
 * All components respect system color scheme preference.
 * Reduced motion support: animations disabled for users with motion preference.
 *
 */
