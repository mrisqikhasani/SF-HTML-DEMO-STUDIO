import { DEFAULT_LAUNCHER_APPS, LEAD_STATUSES, OPPORTUNITY_STAGES } from '../constants/sceneConfig.js';
import { SLDS_ICONS } from '../constants/sldsIcons.js';
import {
  renderActivityTimelineCardHTML,
  renderCustomFieldsSection,
  renderPageAlertHTML,
  renderRecordActionButtons,
  renderRecordCardWithSubTabs,
  renderSalesforcePathHTML
} from './chromeRenderer.js';
import { renderChartVisualHTML, renderDashboardCardHTML } from './dashboardRenderer.js';
import { escapeHtml } from './htmlUtils.js';
import { SLDS_ICON_LIBRARY } from '../utils/sldsIconLibrary.js';

function renderComponentBlock(comp, isPreview = false, stepIndex = 0, totalSteps = 1) {
  if (!comp) return '';
  if (comp.kind === 'salesPath') {
    const stages =
      Array.isArray(comp.stages) && comp.stages.length ? comp.stages : OPPORTUNITY_STAGES;
    const current = comp.currentStage || stages[0];
    const btnLabel = comp.buttonLabel !== undefined ? comp.buttonLabel : 'Mark Stage as Complete';
    return renderSalesforcePathHTML(stages, current, btnLabel, isPreview, comp.slot !== 'top');
  }
  if (comp.kind === 'activityTimeline') {
    return renderActivityTimelineCardHTML(comp.items || [], {
      extraMarginTop: comp.slot !== 'top',
      isPreview
    });
  }
  if (comp.kind === 'dashboard') {
    return `<div style="${comp.slot !== 'top' ? 'margin-top:12px;' : 'margin-bottom:12px;'}">${renderDashboardCardHTML(
      {
        tabTitle: comp.title || 'Sales Rep Dashboard',
        dashboardTitle: comp.dashboardTitle,
        asOfText: comp.asOfText,
        viewingAs: comp.viewingAs,
        columns: comp.columns || 3,
        widgets: comp.widgets
      },
      isPreview,
      totalSteps
    )}</div>`;
  }
  if (comp.kind === 'submitApproval') {
    const title = escapeHtml(comp.title || 'Approval History');
    const btnLabel = escapeHtml(comp.buttonLabel || 'Submit for Approval');
    const statusText = escapeHtml(comp.statusText || 'Not Submitted');
    const submittedComment = escapeHtml(comp.submittedComment || '');
    const compId = escapeHtml(comp.id || 'submit-approval');
    const isSubmitted = statusText.toLowerCase() !== 'not submitted';
    const triggerAttr = isPreview
      ? `data-open-submit-approval="${compId}"`
      : `onclick="openApprovalModal('submit', ${stepIndex}, '${compId.replace(/'/g, "\\'")}')"`;
    return `
      <div class="slds-card sf-submit-approval-card" style="${comp.slot !== 'top' ? 'margin-top:12px;' : 'margin-bottom:12px;'}" data-submit-approval-card="${compId}">
        <div class="sf-submit-approval-head">
          <div style="display:flex; align-items:center; gap:8px; min-width:0;">
            <span style="width:24px; height:24px; border-radius:6px; background:#50cc7a; display:inline-flex; align-items:center; justify-content:center; flex-shrink:0;">${SLDS_ICONS.approval}</span>
            <span style="font-size:13.5px; font-weight:700; color:#03234d; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${title}</span>
          </div>
          <button type="button" class="slds-btn" style="height:28px; padding:0 12px; font-size:12px; white-space:nowrap;" ${triggerAttr}>${btnLabel}</button>
        </div>
        <div class="sf-submit-approval-body" data-submit-approval-body="${compId}">
          ${
            isSubmitted
              ? `<div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:6px;">
                  <strong style="color:#03234d;">Approval Request Submitted</strong>
                  <span class="approval-status-badge approval-status-pending">${statusText}</span>
                </div>
                ${submittedComment ? `<div style="font-size:11.5px; color:#444; background:#f8fafc; border:1px solid #e5e5e5; border-radius:6px; padding:8px 10px; line-height:1.45;">&ldquo;${submittedComment}&rdquo;</div>` : ''}`
              : `<div style="text-align:center; padding:8px 4px; color:#706e6b;">
                  Belum ada pengajuan approval. Klik <b>${btnLabel}</b> untuk mengirim permintaan approval beserta komentar.
                </div>`
          }
        </div>
      </div>`;
  }
  if (comp.kind === 'customHtml') {
    const header = comp.title
      ? `<strong style="font-size:14px; color:#03234d; display:block; margin-bottom:10px;">${escapeHtml(comp.title)}</strong>`
      : '';
    return `
      <div class="slds-card" style="margin-top:12px;">
        ${header}
        <div class="custom-html-slot">${comp.html || ''}</div>
      </div>`;
  }
  return '';
}

function renderSlotComponents(step, slot, isPreview = false, stepIndex = 0, totalSteps = 1) {
  const list = Array.isArray(step?.components) ? step.components : [];
  return list
    .filter((c) => (c.slot || 'main') === slot)
    .map((c) => renderComponentBlock(c, isPreview, stepIndex, totalSteps))
    .join('');
}

export function renderSceneHTML(
  step,
  index,
  totalSteps,
  isPreview = false,
  launcherApps = DEFAULT_LAUNCHER_APPS,
  activeSubTabIdx = 0
) {
  const raw = step.data || {};
  const d = Object.fromEntries(
    Object.entries(raw).map(([k, v]) => [
      k,
      typeof v === 'string' || typeof v === 'number' ? escapeHtml(v) : v
    ])
  );
  const hasNext = index < totalSteps - 1;

  const alertHtml = renderPageAlertHTML(step.alert, isPreview);
  const topExtras = renderSlotComponents(step, 'top', isPreview, index, totalSteps);
  const mainExtras = renderSlotComponents(step, 'main', isPreview, index, totalSteps);
  const sidebarExtras = renderSlotComponents(step, 'sidebar', isPreview, index, totalSteps);
  const customSectionTitle = (raw.customFieldsTitle || '').trim() || 'Custom Fields';

  const hiddenSet = new Set(Array.isArray(raw.hiddenFields) ? raw.hiddenFields : []);
  const customLabels =
    raw.fieldLabels && typeof raw.fieldLabels === 'object' ? raw.fieldLabels : {};
  const isHidden = (key) => hiddenSet.has(key);
  const getLbl = (key, fallback) => escapeHtml((customLabels[key] || '').trim() || fallback);
  const fItem = (key, fallback, valHtml, extraCls = '') =>
    isHidden(key)
      ? ''
      : `<div class="field-item${extraCls ? ' ' + extraCls : ''}"><div class="field-label">${getLbl(key, fallback)}</div><div class="field-value">${valHtml}</div></div>`;
  const hlItem = (key, fallback, valHtml) =>
    isHidden(key)
      ? ''
      : `<div><div class="hl-field-label">${getLbl(key, fallback)}</div><div class="hl-field-val">${valHtml}</div></div>`;

  if (step.type === 'applauncher') {
    const apps =
      Array.isArray(launcherApps) && launcherApps.length ? launcherApps : DEFAULT_LAUNCHER_APPS;
    const cardsHtml = apps
      .map((app) => {
        const targetIdx = Math.max(0, Math.min(totalSteps - 1, Number(app.targetStepIdx) || 0));
        const initials = escapeHtml((app.name || 'AP').slice(0, 2).toUpperCase());
        const clickAttr = isPreview
          ? `data-nav-target="${targetIdx}"`
          : `onclick="goToScene(${targetIdx + 1})"`;
        return `
          <div class="launcher-card" ${clickAttr}>
            <div class="launcher-app-icon" style="background:${escapeHtml(app.color || '#0176d3')};">${initials}</div>
            <div>
              <div class="launcher-app-name">${escapeHtml(app.name || 'App')}</div>
              <div class="launcher-app-desc">${escapeHtml(app.description || '')}</div>
            </div>
          </div>`;
      })
      .join('');

    return `
      ${alertHtml}
      <div style="display:flex; justify-content:center; padding:12px 0;">
        <div class="launcher-modal" style="width:820px; max-width:100%;">
          <div class="launcher-head">
            <div class="launcher-title">${d.modalTitle || 'App Launcher'}</div>
            <span style="font-size:12px; color:#5c5c5c;">${apps.length} Apps</span>
          </div>
          <div class="launcher-body">
            <div class="launcher-search">
              <span>${SLDS_ICONS.search}</span>
              <input type="text" placeholder="${d.searchPlaceholder || 'Search apps and items...'}" readonly />
            </div>
            <div style="font-size:12px; font-weight:700; color:#5c5c5c; text-transform:uppercase; letter-spacing:0.4px; margin-bottom:10px;">
              ${d.sectionTitle || 'All Apps'}
            </div>
            <div class="launcher-grid">${cardsHtml}</div>
          </div>
        </div>
      </div>
      ${topExtras}
      ${mainExtras}
      ${sidebarExtras}`;
  }

  if (step.type === 'home') {
    const homeCustomBlock =
      raw.customFields && raw.customFields.length
        ? `<div class="slds-card" style="margin-top:14px;">${renderCustomFieldsSection(raw.customFields, customSectionTitle)}</div>`
        : '';
    const taskTitle = d.task1Title || 'Follow up Customer';
    const taskContact = d.task1Contact || 'Irawan Khasani';
    const taskAccount = d.task1Account || d.task1Sub || 'PT Bintang Majalaya Tekstil*';
    const taskDue = d.task1Due || 'Today';
    const eventsEmpty =
      d.eventsEmptyText || "Looks like you're free and clear the rest of the day.";

    return `
      ${alertHtml}
      ${topExtras}
      <div class="sf-home-grid">
        <div>
          ${renderDashboardCardHTML(
            {
              tabTitle: raw.dashboardTabTitle || 'Sales Rep Dashboard',
              dashboardTitle: raw.dashboardTitle || '* Sales Rep Simple Dashboard',
              asOfText: raw.asOfText || 'As of Dec 10, 2026, 9:59 AM',
              viewingAs: raw.viewingAs || 'Arif Paulus',
              columns: raw.dashboardColumns || 3,
              widgets: raw.dashboardWidgets
            },
            isPreview,
            totalSteps
          )}
          ${homeCustomBlock}
          ${mainExtras}
        </div>
        <div>
          <div class="slds-card" style="padding:14px 16px;">
            <div class="sf-home-tabs">
              <div class="sf-home-tab active">Activity</div>
              <div class="sf-home-tab">Leads &amp; Campaigns</div>
            </div>

            <div class="sf-home-subcard">
              <div class="sf-home-subcard-head">
                <span class="sf-home-subcard-title">Today&rsquo;s Tasks</span>
                <button type="button" class="sf-home-drop-circle" title="Filter Tasks">&#9662;</button>
              </div>
              <div class="sf-home-task-row">
                <span class="sf-home-task-check"></span>
                <div style="flex:1; min-width:0;">
                  <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
                    <a href="javascript:void(0)" class="sf-home-task-link">${taskTitle}</a>
                    <span style="font-size:12px; color:#3e3e3c; white-space:nowrap;">${taskDue}</span>
                  </div>
                  <div style="margin-top:4px; font-size:12px; color:#5c5c5c; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                    <a href="javascript:void(0)" class="sf-home-task-link">${taskContact}</a>
                    <span>&middot;</span>
                    <a href="javascript:void(0)" class="sf-home-task-link">${taskAccount}</a>
                  </div>
                </div>
              </div>
              <div class="sf-home-subcard-foot">
                <button type="button" class="sf-home-pill-btn" ${isPreview ? 'data-record-action="View All Tasks"' : `onclick="showToast('Opening Tasks list')"`}>View All</button>
              </div>
            </div>

            <div class="sf-home-subcard">
              <div class="sf-home-subcard-head">
                <span class="sf-home-subcard-title">Today&rsquo;s Events</span>
              </div>
              <div style="padding:10px 16px 16px; text-align:center;">
                <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 24300 12500" style="width:140px; height:auto; margin:0 auto 8px; display:block;" fill="none"><style>.f{stroke-linejoin:round}.g{stroke-width:300}.h{fill:#c2e8ff}.i{stroke-linecap:round}.j{stroke:#8cd3f8}</style><path id="a" d="M5800 11847c0-194 157-352 350-352a352 352 0 1 1-350 352zm900 0c0-194 157-352 350-352a352 352 0 1 1-350 352zm850 0c0-194 157-352 350-352a352 352 0 1 1-350 352z" class="h"/><linearGradient id="b" x1="50%" x2="50%" y1="0%" y2="78.2%"><stop offset="0%" stop-color="#fff"/><stop offset="100%" stop-color="#c2e8ff"/></linearGradient><g class="h"><path d="M5166 11712c36 24 42 57 25 87-22 43-114 64-223 3l-5 150c-1 33-23 112-3 132 47 48 63 88 52 138-6 28-44 50-90 62a280 280 0 0 1-130 13h-1c-120-10-169-35-166-88a75 75 0 0 1 4-24c10-37 18-77 18-106 0-10-1-18-4-25a95 95 0 0 0-27-40 38 38 0 0 0-12-6c-14-3-30 3-47 28a68 68 0 0 0-10 28 39 39 0 0 0 8 32c5 5 9 12 12 19 3 6 5 14 6 21 5 46-25 100-93 115l-82 13c-77 6-135-8-174-43-26-23-4-121 18-206-160-62-192-184-192-184 36 20 80 64 87 38s-243-189-84-478c-8 173 72 199 87 200 15 2 11-22 2-60 53 17 93 65 123 104l3-18c-2-25 3-57 13-91 19-61 54-129 95-178a267 267 0 0 1-29-16c-157-107-405-385-123-760 15-19 30-36 48-53-27-337 163-204 248-130 139-30 290-12 418 41 96-68 278-162 223 170 0 0 115 430-172 660-50 40-102 70-153 92l6 12 3 4c85 19 98 88 98 88 0 15 2 31 5 53l24 37 20 29c40 21 90 26 90 26l20 2c22 5 67 4 75 44 4 18-10 28-18 37-7 8-1 22 7 28zm-1432-1347c102 76 195 180 158 262-26 56-198 175-368 50l-34-27 27 103c100 328 39 940 80 1127 50 233 189 98 204 345 6 105-458 233-653 146-128-57 54-309-323-480-80-36-156 10-131 113 0 0 145 68 94 186-50 116-525 200-630 67-62-80-10-175-16-425-1-41-54-275-40-490 29-417 91-856 148-1168a470 470 0 0 1-75-51c-42-34-106-258 15-436a1580 1580 0 0 1 235-270l40-92c60-115 98-393 110-464 8-48 32-139 80-214-7-15-38-85 4-117 43-33 74 13 82 28l3-2c85-52 190-56 262-20 10-18 40-55 81-24 39 30 25 77 8 110l20 31 13 6c9 7 28 15 47 30 69 0 87 53 56 94l-3 3c2 20 1 42-6 69-13 50-35 83-60 105a555 555 0 0 1-24 88c-26 70 67 293 135 425 136 183 246 473 302 653 22 71 73 176 160 240zm17602 1934h-8300a1453 1453 0 0 1-5-115c0-690 542-1250 1210-1250 183 0 357 42 513 118 264-534 800-900 1420-900 676 0 1253 434 1485 1047a623 623 0 0 1 607 20 1288 1288 0 0 1 1056-558c640 0 1170 475 1281 1102a649 649 0 0 1 733 536z"/><path d="M15474 12297a893 893 0 0 0-820-560c-100 0-198 17-288 49a951 951 0 0 0-803-450 949 949 0 0 0-780 415 458 458 0 0 0-449-15 1180 1180 0 0 0-1096-779c-457 0-854 272-1049 670a860 860 0 0 0-379-88 906 906 0 0 0-878 758h6542z"/><path d="M12173 8967h3287l1697 3341h-6650z"/></g><path fill="#fff" d="M12300 9100h3300v300h-3300z"/><g class="g j"><path d="m12150 8950-1700 3400 1700-3400zm0 0h3239a100 100 0 0 1 89 54l1647 3200a100 100 0 0 1-89 146h-3075a100 100 0 0 1-89-54l-1722-3346zM1400 12350h22700m-23900 0h600" class="f i"/><path stroke-linecap="none" stroke-linejoin="none" d="M12150 9250v3100"/><path d="M13950 11650v600m-3600-600v600" class="f i"/></g><use xlink:href="#a" class="h"/><g class="g"><path stroke="url(#b)" d="M7070 10944s114-354-373-354h-673c-394 0-365-492-13-496h2050s865 4 1070 0c426 4 425-636 0-636H4898c-670 0-653-782-13-779 640-3 2093 0 2720 0 184 0 513-20 513-424 0-249 10-310 10-425" class="i"/><use xlink:href="#a" class="j"/></g><g stroke="#c2e8ff" class="g"><g class="i"><path d="m17115 5724-87 342m-2013-342-52 206m1102-206-173 685m-1927-685-173 685m1048 22-173 684m-142 551-121 480m1346-1186-312 1232m-1788-1232-312 1232m-423-2468-173 685m-142 551-312 1232M7735 5089l-173 684m-142 552-312 1231m2762-2396-173 685m-142 551-312 1232m1642-2009-208 821m-177 520-208 821m-142 591-147 582m1854-3265-754 2976"/><path d="m10972 9184-87 343" opacity=".8"/><path d="m16835 6890-156 615" opacity=".7"/><path d="m8820 5124-87 342m-193 824-156 616M6650 5018l-52 205m-123 501-173 685m-212 691-121 480m10551 474-243 957"/></g><g class="f"><path fill="#fff" d="M17159 2631a1446 1446 0 0 1 1041-431c738 0 1342 530 1396 1202l54-2c414 0 750 313 750 700 0 370-310 674-700 698v2h-7900v-6c-79 4-162 6-250 6-754 0-1054-238-1173-600H5700v-7c-340-45-600-316-600-643 0-359 313-650 700-650 174 0 333 60 456 157a950 950 0 0 1 1814-490 706 706 0 0 1 630-367c166 0 318 53 438 143 150-598 725-1043 1412-1043 346 0 664 113 913 301 349-820 1219-1401 2237-1401 1305 0 2367 955 2400 2144 94-29 195-44 300-44a1020 1020 0 0 1 759 331z"/><path d="M10365 4295c-94-342-58-625 107-847 67-90 266-234 447-229" class="i"/></g></g><path d="m19742 9280 584 2014a200 200 0 0 1-192 256h-1168a200 200 0 0 1-192-256l584-2015a200 200 0 0 1 384 0z" class="h"/><g class="g j"><path d="m19550 8866 850 2684h-1700z" class="f"/><path d="M19550 9166v3134-3134z"/><path d="m19950 10516-400 500c0-10 134-177 400-500z" class="f"/></g><path d="m17732 7100 1226 4194a200 200 0 0 1-192 256h-2067a200 200 0 0 1-192-256l1225-4194z" class="h"/><g class="g j"><path d="m17750 7200 1300 4350h-2600z" class="f"/><path d="M17750 7500v4800-4800z"/><path d="m17182 9400 550 550c0-13-183-196-550-550zm600 1200 700-800c0-13-233 254-700 800z" class="f"/></g></svg>
                <div style="font-size:12px; color:#444; margin-bottom:12px;">${eventsEmpty}</div>
                <button type="button" class="sf-home-pill-btn" ${isPreview ? 'data-record-action="View Calendar"' : `onclick="showToast('Opening Calendar')"`}>View Calendar</button>
              </div>
            </div>
          </div>
          ${sidebarExtras}
        </div>
      </div>`;
  }

  if (step.type === 'report') {
    const cols =
      Array.isArray(raw.columns) && raw.columns.length
        ? raw.columns
        : ['Account Name', 'Opportunity Name', 'Stage', 'Amount'];
    const rows = Array.isArray(raw.rows) ? raw.rows : [];
    const kpis = [
      { l: d.kpi1Label || 'Total Records', v: d.kpi1Value || String(rows.length) },
      { l: d.kpi2Label || 'Sum of Amount', v: d.kpi2Value || 'IDR 175B' },
      { l: d.kpi3Label || 'Average Deal Size', v: d.kpi3Value || 'IDR 9.7B' },
      { l: d.kpi4Label || 'Win Rate', v: d.kpi4Value || '68%' }
    ];
    const headHtml = `<tr><th style="width:36px; text-align:center;">#</th>${cols.map((c) => `<th>${escapeHtml(c)}</th>`).join('')}</tr>`;
    const bodyHtml = rows.length
      ? rows
          .map((row, rIdx) => {
            const cells = cols
              .map((_, cIdx) => {
                const val = escapeHtml(Array.isArray(row) ? row[cIdx] || '' : '');
                if (cIdx === 0) return `<td><a href="javascript:void(0)" style="font-weight:700;">${val || '—'}</a></td>`;
                return `<td>${val || '—'}</td>`;
              })
              .join('');
            return `<tr><td style="text-align:center; color:#5c5c5c;">${rIdx + 1}</td>${cells}</tr>`;
          })
          .join('')
      : `<tr><td colspan="${cols.length + 1}" style="text-align:center; color:#5c5c5c; padding:24px;">Belum ada baris data report.</td></tr>`;

    return `
      ${alertHtml}
      <div class="highlights-panel" style="margin-bottom:14px;">
        <div class="highlights-top">
          <div class="entity-header">
            <div class="entity-icon" style="background-color:#20a888;">${SLDS_ICONS.report}</div>
            <div>
              <div class="entity-label">${d.reportFolder || 'Report'}</div>
              <div class="entity-title">${d.reportTitle || 'Sales Report'}</div>
            </div>
          </div>
          <div class="btn-group">
            ${renderRecordActionButtons(
              raw.actionButtons,
              [
                { label: 'Refresh', variant: 'neutral' },
                { label: 'Edit', variant: 'neutral' },
                { label: 'Export', variant: 'neutral' }
              ],
              isPreview
            )}
          </div>
        </div>
        <div class="sf-report-kpis">
          ${kpis.map((k) => `<div><div class="sf-report-kpi-label">${k.l}</div><div class="sf-report-kpi-val">${k.v}</div></div>`).join('')}
        </div>
      </div>
      ${topExtras}
      ${
        raw.chartType && raw.chartType !== 'none'
          ? `<div class="sf-report-chart-box">${renderChartVisualHTML(raw.chartType, raw.kpi2Value || 'IDR 175B', raw.kpi2Label || 'Sum of Amount')}</div>`
          : ''
      }
      <div class="slds-card" style="padding:0; overflow:hidden;">
        <div style="padding:10px 16px; border-bottom:1px solid #e5e5e5; background:#fafaf9; font-size:12px; color:#5c5c5c; display:flex; justify-content:space-between;">
          <span><strong>${rows.length}</strong> records &bull; ${d.asOfText || 'Updated just now'}</span>
          <span>Grouped Detail Rows</span>
        </div>
        <table class="slds-table">
          <thead>${headHtml}</thead>
          <tbody>${bodyHtml}</tbody>
        </table>
        ${raw.customFields && raw.customFields.length ? `<div style="padding:14px 16px;">${renderCustomFieldsSection(raw.customFields, customSectionTitle)}</div>` : ''}
      </div>
      ${mainExtras}
      ${sidebarExtras}`;
  }

  if (step.type === 'account') {
    return `
      ${alertHtml}
      <div class="highlights-panel">
        <div class="highlights-top">
          <div class="entity-header">
            <div class="entity-icon" style="background-color: rgb(88, 103, 232);">${SLDS_ICONS.account}</div>
            <div>
              <div class="entity-label">${d.objectName || 'Account'}</div>
              <div class="entity-title">${d.accountName || ''}</div>
            </div>
          </div>
          <div class="btn-group">
            ${renderRecordActionButtons(
              raw.actionButtons,
              [
                { label: '+ Follow', variant: 'neutral' },
                { label: 'Edit', variant: 'neutral' }
              ],
              isPreview
            )}
          </div>
        </div>
        <div class="highlights-fields">
          ${hlItem('accountNumber', 'Account Number', d.accountNumber || '')}
          ${hlItem('npwp', 'NPWP', d.npwp || '')}
          ${hlItem('phone', 'Phone', `<a href="javascript:void(0)">${d.phone || ''}</a>`)}
          ${hlItem('industry', 'Industry', d.industry || '')}
          ${hlItem('totalSales', 'Total Sales', d.totalSales || '')}
        </div>
      </div>
      ${topExtras}
      <div class="record-grid">
        <div>
          ${renderRecordCardWithSubTabs(
            step,
            `<div class="field-grid">
              ${fItem('accountName', 'Account Name', d.accountName || '')}
              ${fItem('owner', 'Account Owner', d.owner || '')}
              ${fItem('companyType', 'Company Type', d.companyType || '')}
              ${fItem('phone', 'Phone', d.phone || '')}
              ${fItem('parentAccount', 'Parent Account', `<a href="javascript:void(0)">${d.parentAccount || ''}</a>`)}
              ${fItem('website', 'Website', `<a href="javascript:void(0)">${d.website || ''}</a>`)}
            </div>
            <div class="section-bar">${d.sectionTitle || 'Additional Information'}</div>
            <div class="field-grid">
              ${fItem('tier', 'Account Tier', d.tier || '')}
              ${fItem('employees', 'Employees', d.employees || '')}
              ${fItem('revenue', 'Annual Revenue', d.revenue || '')}
              ${fItem('description', 'Description', d.description || '')}
            </div>
            ${renderCustomFieldsSection(raw.customFields, customSectionTitle)}`,
            isPreview,
            activeSubTabIdx
          )}
          ${mainExtras}
        </div>
        <div>
          ${renderActivityTimelineCardHTML(
            [
              {
                group: 'upcoming',
                badgeType: 'task',
                title: raw.activityTitle || 'Follow-up: Cek Status Produksi Workshop',
                date: 'Oct 28',
                subtitle: `You have an upcoming task with ${raw.hotspotContactName || 'Rangga Aditya'}`
              },
              {
                group: 'past',
                badgeType: 'email',
                title: `Proposal & Penawaran — ${raw.accountName || 'Account'}`,
                date: '10:27 AM | Yesterday',
                subtitle: `${raw.owner || 'Sales Rep'} sent an email to ${raw.hotspotContactName || 'PIC'}`
              }
            ],
            { extraMarginTop: false, isPreview }
          )}
          ${sidebarExtras}
        </div>
      </div>`;
  }

  if (step.type === 'contact') {
    return `
      ${alertHtml}
      <div class="highlights-panel">
        <div class="highlights-top">
          <div class="entity-header">
            <div class="entity-icon" style="background-color: rgb(150, 2, 199);">${SLDS_ICONS.contact}</div>
            <div>
              <div class="entity-label">${d.objectName || 'Contact'}</div>
              <div class="entity-title">${d.contactName || ''}</div>
            </div>
          </div>
          <div class="btn-group">
            ${renderRecordActionButtons(
              raw.actionButtons,
              [
                { label: '+ Follow', variant: 'neutral' },
                { label: 'Edit', variant: 'neutral' },
                { label: 'Start Conversation', variant: 'neutral' }
              ],
              isPreview
            )}
          </div>
        </div>
        <div class="highlights-fields">
          ${hlItem('accountName', 'Account Name', `<a href="javascript:void(0)">${d.accountName || ''}</a>`)}
          ${hlItem('title', 'Title', d.title || '')}
          ${hlItem('phone', 'Phone', d.phone || '')}
          ${hlItem('email', 'Email', d.email || '')}
        </div>
      </div>
      ${topExtras}
      <div class="record-grid">
        <div>
          ${renderRecordCardWithSubTabs(
            step,
            `<div class="field-grid">
              ${fItem('contactName', 'Name', d.contactName || '')}
              ${fItem('owner', 'Contact Owner', d.owner || '')}
              ${fItem('accountName', 'Account Name', `<a href="javascript:void(0)">${d.accountName || ''}</a>`)}
              ${fItem('department', 'Department', d.department || '')}
              ${fItem('title', 'Title', d.title || '')}
              ${fItem('mobile', 'Mobile', d.mobile || '')}
            </div>
            ${renderCustomFieldsSection(raw.customFields, customSectionTitle)}
            <div class="section-bar" style="margin-top:18px;">${d.sectionTitle || 'Related Opportunities (1)'}</div>
            <table class="slds-table">
              <thead><tr><th>${getLbl('hotspotOpptyName', 'Opportunity Name')}</th><th>${getLbl('opptyStage', 'Stage')}</th><th>${getLbl('opptyAmount', 'Amount')}</th><th>${getLbl('opptyCloseDate', 'Close Date')}</th></tr></thead>
              <tbody>
                <tr>
                  <td><a href="javascript:void(0)" style="font-weight:700;">${d.hotspotOpptyName || ''}</a></td>
                  <td>${d.opptyStage || ''}</td>
                  <td>${d.opptyAmount || ''}</td>
                  <td>${d.opptyCloseDate || ''}</td>
                </tr>
              </tbody>
            </table>`,
            isPreview,
            activeSubTabIdx
          )}
          ${mainExtras}
        </div>
        <div>
          ${renderActivityTimelineCardHTML(
            [
              {
                group: 'upcoming',
                badgeType: 'call',
                title: raw.activityTitle || 'Koordinasi Pengiriman & Sampel',
                date: 'Tomorrow',
                subtitle: `Upcoming call with ${raw.contactName || 'PIC'} (${raw.accountName || ''})`
              },
              {
                group: 'past',
                badgeType: 'email',
                title: `Follow-up ${raw.hotspotOpptyName || 'Opportunity'}`,
                date: '10:27 AM | Yesterday',
                subtitle: `${raw.owner || 'Sales Rep'} sent an email to ${raw.email || 'contact'}`
              }
            ],
            { extraMarginTop: false, isPreview }
          )}
          ${sidebarExtras}
        </div>
      </div>`;
  }

  if (step.type === 'approval') {
    const statusRaw = raw.status || 'Pending';
    const statusLower = statusRaw.toLowerCase();
    const statusCls =
      statusLower === 'approved'
        ? 'approval-status-approved'
        : statusLower === 'rejected'
          ? 'approval-status-rejected'
          : 'approval-status-pending';
    const history = Array.isArray(raw.approvalHistory) ? raw.approvalHistory : [];

    const approveAttr = isPreview
      ? `data-open-approval-modal="Approved"`
      : `onclick="openApprovalModal('approve', ${index})"`;
    const rejectAttr = isPreview
      ? `data-open-approval-modal="Rejected"`
      : `onclick="openApprovalModal('reject', ${index})"`;
    const reassignAttr = isPreview
      ? `data-record-action="Reassign Approval Request"`
      : `onclick="showToast('Reassign dialog opened')"`;

    const historyRows = history.length
      ? history
          .map((h) => {
            const hStat = (h.status || 'Pending').toLowerCase();
            const badgeCls =
              hStat === 'approved'
                ? 'approval-status-approved'
                : hStat === 'rejected'
                  ? 'approval-status-rejected'
                  : 'approval-status-pending';
            return `
              <tr>
                <td style="font-weight:600; color:#0250d9;">${escapeHtml(h.stepName || 'Approval Step')}</td>
                <td>${escapeHtml(h.date || '—')}</td>
                <td><span class="approval-status-badge ${badgeCls}">${escapeHtml(h.status || 'Pending')}</span></td>
                <td>${escapeHtml(h.assignedTo || '—')}</td>
                <td>${escapeHtml(h.actualApprover || '—')}</td>
                <td>${escapeHtml(h.comments || '—')}</td>
              </tr>`;
          })
          .join('')
      : `<tr><td colspan="6" style="text-align:center; color:#5c5c5c; padding:18px;">Belum ada riwayat approval.</td></tr>`;

    return `
      ${alertHtml}
      <div class="highlights-panel">
        <div class="highlights-top">
          <div class="entity-header">
            <div class="entity-icon" style="background-color:#ff5d2d;">${SLDS_ICONS.approval}</div>
            <div>
              <div class="entity-label">Approval Request</div>
              <div class="entity-title">${d.requestTitle || 'Approval Request'}</div>
            </div>
          </div>
          <div class="btn-group">
            <button type="button" class="slds-btn slds-btn-brand" ${approveAttr}>Approve</button>
            <button type="button" class="slds-btn" ${rejectAttr}>Reject</button>
            <button type="button" class="slds-btn" ${reassignAttr}>Reassign</button>
          </div>
        </div>
        <div class="highlights-fields">
          ${hlItem('status', 'Status', `<span class="approval-status-badge ${statusCls}" data-approval-status-badge="${index}">${escapeHtml(statusRaw)}</span>`)}
          ${hlItem('relatedTo', 'Related To', `<a href="javascript:void(0)">${d.relatedTo || '—'}</a>`)}
          ${hlItem('submittedBy', 'Submitted By', `<a href="javascript:void(0)">${d.submittedBy || '—'}</a>`)}
          ${hlItem('dateSubmitted', 'Date Submitted', d.dateSubmitted || '—')}
        </div>
      </div>
      ${topExtras}
      <div class="record-grid">
        <div>
          <div class="slds-card">
            <div class="card-tabs">
              <div class="card-tab active">Details</div>
            </div>
            <div class="section-bar" style="margin-top:0;">Approval Request Information</div>
            <div class="field-grid">
              ${fItem('relatedTo', `Related To (${d.relatedObject || 'Record'})`, `<a href="javascript:void(0)">${d.relatedTo || '—'}</a>`)}
              ${fItem('status', 'Status', `<span class="approval-status-badge ${statusCls}" data-approval-status-badge="${index}">${escapeHtml(statusRaw)}</span>`)}
              ${fItem('submittedBy', 'Submitted By', d.submittedBy || '—')}
              ${fItem('assignedTo', 'Assigned Approver', d.assignedTo || '—')}
              ${fItem('requestedAmount', 'Requested Amount', `<span style="font-weight:700;">${d.requestedAmount || '—'}</span>`)}
              ${fItem('discountRequested', 'Request Detail', d.discountRequested || '—')}
              ${fItem('submissionComments', 'Submitter Comments', `<span style="white-space:pre-line; line-height:1.5;">${d.submissionComments || '—'}</span>`, 'full-span')}
            </div>
            ${renderCustomFieldsSection(raw.customFields, customSectionTitle)}
          </div>

          <div class="slds-card" style="margin-top:16px; padding:0; overflow:hidden;">
            <div style="display:flex; align-items:center; justify-content:space-between; padding:12px 16px; border-bottom:1px solid #e5e5e5; background:#fafaf9;">
              <div style="display:flex; align-items:center; gap:8px;">
                <span style="width:24px; height:24px; border-radius:6px; background:#50cc7a; display:inline-flex; align-items:center; justify-content:center;">${SLDS_ICONS.approval}</span>
                <span style="font-size:14px; font-weight:700; color:#03234d;">Approval History (${history.length})</span>
              </div>
            </div>
            <div style="overflow-x:auto;">
              <table class="approval-history-table">
                <thead>
                  <tr>
                    <th>Step Name</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Assigned To</th>
                    <th>Actual Approver</th>
                    <th>Comments</th>
                  </tr>
                </thead>
                <tbody data-approval-history-body="${index}">
                  ${historyRows}
                </tbody>
              </table>
            </div>
          </div>
          ${mainExtras}
        </div>
        <div>
          <div class="slds-card approval-review-card">
            <div style="display:flex; align-items:center; gap:8px; margin-bottom:10px;">
              <span style="width:24px; height:24px; border-radius:6px; background:#0176d3; display:inline-flex; align-items:center; justify-content:center;">${SLDS_ICONS.approval}</span>
              <span style="font-size:14px; font-weight:700; color:#03234d;">Approver Action</span>
            </div>
            <div style="font-size:12px; color:#5c5c5c; line-height:1.45;">
              Tinjau pengajuan di sebelah kiri lalu tambahkan catatan sebelum menyetujui atau menolak permintaan ini.
            </div>
            <div style="margin-top:12px;">
              <label style="display:block; font-size:11.5px; font-weight:700; color:#03234d;">Comments</label>
              <textarea class="approval-comment-box" data-approval-comment="${index}" placeholder="Tulis catatan persetujuan atau alasan penolakan...">${escapeHtml(raw.approverComments || '')}</textarea>
            </div>
            <div class="approval-decision-row">
              <button type="button" class="approval-btn-approve" ${approveAttr}>Approve</button>
              <button type="button" class="approval-btn-reject" ${rejectAttr}>Reject</button>
            </div>
          </div>
          ${sidebarExtras}
        </div>
      </div>`;
  }

  if (step.type === 'listview') {
    const iconColor = escapeHtml(raw.iconColor || '#5867e8');
    const listIconSvg = (raw.iconName && SLDS_ICON_LIBRARY[raw.iconName]?.svg) || SLDS_ICONS.listview;
    const cols =
      Array.isArray(raw.columns) && raw.columns.length ? raw.columns : ['Name', 'Status', 'Owner'];
    const rows = Array.isArray(raw.rows) ? raw.rows : [];

    const headHtml = `
      <tr>
        <th style="width:36px; text-align:center;">#</th>
        <th style="width:36px; text-align:center;"><input type="checkbox" disabled /></th>
        ${cols.map((c) => `<th>${escapeHtml(c)}</th>`).join('')}
      </tr>`;

    const bodyHtml = rows.length
      ? rows
          .map((row, rIdx) => {
            const cells = cols
              .map((_, cIdx) => {
                const val = escapeHtml(Array.isArray(row) ? row[cIdx] || '' : '');
                if (cIdx === 0) {
                  return `<td><a href="javascript:void(0)" style="font-weight:700;">${val || '—'}</a></td>`;
                }
                return `<td>${val || '—'}</td>`;
              })
              .join('');
            return `<tr><td style="text-align:center; color:#5c5c5c;">${rIdx + 1}</td><td style="text-align:center;"><input type="checkbox" /></td>${cells}</tr>`;
          })
          .join('')
      : `<tr><td colspan="${cols.length + 2}" style="text-align:center; color:#5c5c5c; padding:24px;">Belum ada data baris. Tambahkan baris di panel kanan.</td></tr>`;

    return `
      ${alertHtml}
      <div class="highlights-panel" style="margin-bottom:0; border-radius:0.75rem 0.75rem 0 0; border-bottom:none;">
        <div class="highlights-top">
          <div class="entity-header">
            <div class="entity-icon" style="background-color: ${iconColor};">${listIconSvg}</div>
            <div>
              <div class="entity-label">${d.objectName || 'Records'}</div>
              <div class="entity-title">${d.listViewTitle || 'Recently Viewed'} <span style="font-size:14px; color:#5c5c5c;">▾</span></div>
            </div>
          </div>
          <div class="btn-group">
            ${renderRecordActionButtons(
              raw.actionButtons,
              [
                { label: 'New', variant: 'neutral' },
                { label: 'Import', variant: 'neutral' }
              ],
              isPreview
            )}
          </div>
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-top:12px; padding-top:10px; border-top:1px solid #ecebea;">
          <div style="font-size:12px; color:#5c5c5c;">
            ${rows.length} items &bull; Sorted by ${escapeHtml(cols[0] || 'Name')} &bull; Updated a few seconds ago
          </div>
          <div style="display:flex; align-items:center; gap:8px;">
            <div style="height:30px; width:220px; border:1px solid #c9c9c9; border-radius:6px; background:#fff; display:flex; align-items:center; padding:0 10px; gap:6px; color:#5c5c5c; font-size:12px;">
              <span>${SLDS_ICONS.search}</span>
              <span>${d.searchPlaceholder || 'Search this list...'}</span>
            </div>
          </div>
        </div>
      </div>
      ${topExtras}
      <div class="slds-card" style="border-radius:0 0 0.75rem 0.75rem; padding:0; overflow:hidden;">
        <table class="slds-table">
          <thead>${headHtml}</thead>
          <tbody>${bodyHtml}</tbody>
        </table>
        ${raw.customFields && raw.customFields.length ? `<div style="padding:14px 16px;">${renderCustomFieldsSection(raw.customFields, customSectionTitle)}</div>` : ''}
      </div>
      ${mainExtras}
      ${sidebarExtras}`;
  }

  if (step.type === 'image') {
    const isHtml = raw.contentType === 'html';
    const imgUrl = raw.imageUrl || '';
    const htmlCode = raw.htmlContent || '';
    const isFull = raw.displayMode === 'full';
    const hasHeader =
      !isFull &&
      !!(d.title || d.subtitle || (Array.isArray(raw.actionButtons) && raw.actionButtons.length));

    const headerBar = hasHeader
      ? `<div class="highlights-panel" style="margin-bottom:12px;">
          <div class="highlights-top">
            <div>
              ${d.title ? `<div class="entity-title" style="font-size:18px;">${d.title}</div>` : ''}
              ${d.subtitle ? `<div class="entity-label" style="margin-top:2px;">${d.subtitle}</div>` : ''}
            </div>
            <div class="btn-group">
              ${renderRecordActionButtons(raw.actionButtons, [], isPreview)}
            </div>
          </div>
        </div>`
      : '';

    const imgContent = isHtml
      ? htmlCode.trim()
        ? `<div class="external-html-canvas" style="width:100%; overflow:hidden; border-radius:${isFull ? '0px' : '8px'};">${htmlCode}</div>`
        : `<div style="min-height:460px; border:2px dashed #c9d3e0; border-radius:${isFull ? '0px' : '10px'}; background:#f8fafc; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:32px; color:#5c5c5c;">
            <div style="font-size:15px; font-weight:700; color:#03234d;">External Portal / Custom HTML Canvas</div>
            <div style="font-size:12px; color:#5c5c5c; margin-top:6px; max-width:400px;">
              Tempel kode HTML Anda di panel kanan atau klik <b>Pakai Template Web-to-Lead</b> untuk simulasi External Portal langsung.
            </div>
          </div>`
      : imgUrl
        ? `<img src="${escapeHtml(imgUrl)}" alt="${d.title || 'Mockup'}" style="display:block; width:100%; height:auto; border-radius:${isFull ? '0px' : '8px'}; object-fit:contain;" />`
        : `<div style="min-height:460px; border:2px dashed #c9d3e0; border-radius:${isFull ? '0px' : '10px'}; background:#f8fafc; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:32px; color:#5c5c5c;">
            <div style="width:48px; height:48px; border-radius:12px; background:#e8f4ff; color:#0176d3; display:flex; align-items:center; justify-content:center; margin-bottom:12px;">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
            </div>
            <div style="font-size:15px; font-weight:700; color:#03234d;">Custom Image / Mockup Canvas</div>
            <div style="font-size:12px; color:#5c5c5c; margin-top:6px; max-width:380px;">
              Upload screenshot atau pilih mode <b>Custom HTML</b> di panel kanan (tab <b>Fields</b>) untuk membuat External Portal / Web-to-Lead.
            </div>
          </div>`;

    if (isFull) {
      return `
        <div>
          ${imgContent}
          ${raw.customFields && raw.customFields.length ? `<div style="padding:14px 16px; background:#fff;">${renderCustomFieldsSection(raw.customFields)}</div>` : ''}
        </div>
        ${mainExtras}
        ${sidebarExtras}`;
    }

    return `
      ${alertHtml}
      ${headerBar}
      ${topExtras}
      <div class="slds-card" style="padding:12px;">
        ${imgContent}
        ${raw.customFields && raw.customFields.length ? `<div style="margin-top:12px;">${renderCustomFieldsSection(raw.customFields)}</div>` : ''}
      </div>
      ${mainExtras}
      ${sidebarExtras}`;
  }

  if (step.type === 'custom') {
    const iconColor = escapeHtml(raw.iconColor || '#06a59a');
    const customIconSvg = (raw.iconName && SLDS_ICON_LIBRARY[raw.iconName]?.svg) || SLDS_ICONS.custom;
    const highlights = Array.isArray(raw.highlightsFields) ? raw.highlightsFields : [];
    const customFields = Array.isArray(raw.customFields) ? raw.customFields : [];
    const hotspotBtn = raw.hotspotLabel
      ? `<button type="button" ${
          hasNext
            ? isPreview
              ? `class="slds-btn slds-btn-brand demo-hotspot" data-hotspot="next" title="Klik untuk lanjut ke Step ${index + 2}"`
              : `class="slds-btn slds-btn-brand demo-hotspot" onclick="nextScene()"`
            : `class="slds-btn slds-btn-brand"`
        }>${d.hotspotLabel}</button>`
      : '';

    const highlightsHtml = highlights.length
      ? `<div class="highlights-fields">
          ${highlights
            .map(
              (item) =>
                `<div><div class="hl-field-label">${escapeHtml(item.label || 'Field')}</div><div class="hl-field-val">${escapeHtml(item.value || '—')}</div></div>`
            )
            .join('')}
        </div>`
      : '';

    const fieldsHtml = customFields.length
      ? customFields
          .map(
            (item) =>
              `<div class="field-item"><div class="field-label">${escapeHtml(item.label || 'Custom Field')}</div><div class="field-value">${escapeHtml(item.value || '—')}</div></div>`
          )
          .join('')
      : `<div style="color:#5c5c5c; font-size:12px; padding:8px 0;">Belum ada custom field. Tambahkan di panel kanan.</div>`;

    return `
      ${alertHtml}
      <div class="highlights-panel">
        <div class="highlights-top">
          <div class="entity-header">
            <div class="entity-icon" style="background-color: ${iconColor};">${customIconSvg}</div>
            <div>
              <div class="entity-label">${d.objectName || 'Custom Object'}</div>
              <div class="entity-title">${d.recordName || 'Untitled Record'}</div>
            </div>
          </div>
          <div class="btn-group">
            ${renderRecordActionButtons(
              raw.actionButtons,
              [
                { label: '+ Follow', variant: 'neutral' },
                { label: 'Edit', variant: 'neutral' }
              ],
              isPreview
            )}
            ${hotspotBtn}
          </div>
        </div>
        ${highlightsHtml}
      </div>
      ${topExtras}
      <div class="record-grid">
        <div>
          ${renderRecordCardWithSubTabs(
            step,
            `<div class="section-bar" style="margin-top:0;">${d.sectionTitle || 'Custom Information'}</div>
            <div class="field-grid">
              ${fieldsHtml}
            </div>`,
            isPreview,
            activeSubTabIdx
          )}
          ${mainExtras}
        </div>
        <div>
          ${renderActivityTimelineCardHTML(
            [
              {
                group: 'upcoming',
                badgeType: 'task',
                title: raw.activityTitle || 'Update Aktivitas',
                date: 'Today',
                subtitle: raw.activitySub || raw.objectName || ''
              }
            ],
            { extraMarginTop: false, isPreview }
          )}
          ${sidebarExtras}
        </div>
      </div>`;
  }

  if (step.type === 'lead') {
    return `
      ${alertHtml}
      <div class="highlights-panel">
        <div class="highlights-top">
          <div class="entity-header">
            <div class="entity-icon" style="background-color: #59a29a;">${SLDS_ICONS.lead}</div>
            <div>
              <div class="entity-label">${d.objectName || 'Lead'}</div>
              <div class="entity-title">${d.leadName || ''}</div>
            </div>
          </div>
          <div class="btn-group">
            ${renderRecordActionButtons(
              raw.actionButtons,
              [
                { label: '+ Follow', variant: 'neutral' },
                { label: 'Edit', variant: 'neutral' },
                { label: 'Convert', variant: 'brand' }
              ],
              isPreview
            )}
          </div>
        </div>
        <div class="highlights-fields">
          ${hlItem('title', 'Title', d.title || '')}
          ${hlItem('company', 'Company', d.company || '')}
          ${hlItem('phone', 'Phone', `<a href="javascript:void(0)">${d.phone || ''}</a>`)}
          ${hlItem('email', 'Email', `<a href="javascript:void(0)">${d.email || ''}</a>`)}
          ${hlItem('owner', 'Lead Owner', d.owner || '')}
        </div>
      </div>
      ${renderSalesforcePathHTML(LEAD_STATUSES, raw.leadStatus || 'Working', 'Mark Status as Complete', isPreview, false)}
      ${topExtras}
      <div class="record-grid">
        <div>
          ${renderRecordCardWithSubTabs(
            step,
            `<div class="field-grid">
              ${fItem('leadName', 'Name', d.leadName || '')}
              ${fItem('owner', 'Lead Owner', d.owner || '')}
              ${fItem('company', 'Company', d.company || '')}
              ${fItem('leadStatus', 'Lead Status', d.leadStatus || '')}
              ${fItem('title', 'Title', d.title || '')}
              ${fItem('rating', 'Rating', d.rating || '')}
              ${fItem('phone', 'Phone', d.phone || '')}
              ${fItem('mobile', 'Mobile', d.mobile || '')}
              ${fItem('email', 'Email', `<a href="javascript:void(0)">${d.email || ''}</a>`)}
              ${fItem('website', 'Website', `<a href="javascript:void(0)">${d.website || ''}</a>`)}
            </div>
            <div class="section-bar">${d.sectionTitle || 'Lead Information'}</div>
            <div class="field-grid">
              ${fItem('leadSource', 'Lead Source', d.leadSource || '')}
              ${fItem('industry', 'Industry', d.industry || '')}
              ${fItem('revenue', 'Annual Revenue', d.revenue || '')}
              ${fItem('employees', 'No. of Employees', d.employees || '')}
              ${fItem('description', 'Description', d.description || '', 'full-span')}
            </div>
            ${renderCustomFieldsSection(raw.customFields, customSectionTitle)}`,
            isPreview,
            activeSubTabIdx
          )}
          ${mainExtras}
        </div>
        <div>
          ${renderActivityTimelineCardHTML(
            [
              {
                group: 'upcoming',
                badgeType: 'call',
                title: raw.activityTitle || 'Discovery Call: Validasi Budget & Timeline',
                date: 'Tomorrow',
                subtitle: `Upcoming call with ${raw.leadName || 'Lead'} (${raw.company || ''})`
              },
              {
                group: 'past',
                badgeType: 'email',
                title: `Intro & Company Profile — ${raw.company || 'Prospect'}`,
                date: '10:15 AM | Yesterday',
                subtitle: `${raw.owner || 'Sales Rep'} sent an email to ${raw.email || 'lead'}`
              }
            ],
            { extraMarginTop: false, isPreview }
          )}
          ${sidebarExtras}
        </div>
      </div>`;
  }

  // Opportunity
  return `
    ${alertHtml}
    <div class="highlights-panel">
      <div class="highlights-top">
        <div class="entity-header">
          <div class="entity-icon" style="background-color: rgb(255, 93, 45);">${SLDS_ICONS.opportunity}</div>
          <div>
            <div class="entity-label">${d.objectName || 'Opportunity'}</div>
            <div class="entity-title">${d.opptyName || ''}</div>
          </div>
        </div>
        <div class="btn-group">
          ${renderRecordActionButtons(
            raw.actionButtons,
            [
              { label: '+ Follow', variant: 'neutral' },
              { label: 'Edit', variant: 'neutral' },
              { label: 'Submit for Approval', variant: 'neutral' }
            ],
            isPreview
          )}
        </div>
      </div>
      <div class="highlights-fields">
        ${hlItem('accountName', 'Account Name', `<a href="javascript:void(0)">${d.accountName || ''}</a>`)}
        ${hlItem('amount', 'Amount', d.amount || '')}
        ${hlItem('closeDate', 'Close Date', d.closeDate || '')}
        ${hlItem('probability', 'Probability (%)', d.probability || '')}
        ${hlItem('owner', 'Opportunity Owner', d.owner || '')}
      </div>
    </div>
    ${renderSalesforcePathHTML(OPPORTUNITY_STAGES, raw.currentStage, 'Mark Stage as Complete', isPreview, false)}
    ${topExtras}
    <div class="record-grid">
      <div>
        ${renderRecordCardWithSubTabs(
          step,
          `<div class="field-grid">
            ${fItem('opptyName', 'Opportunity Name', d.opptyName || '')}
            ${fItem('currentStage', 'Stage', d.currentStage || '')}
            ${fItem('amount', 'Amount', d.amount || '')}
            ${fItem('closeDate', 'Close Date', d.closeDate || '')}
            ${fItem('type', 'Type', d.type || '')}
            ${fItem('accountName', 'Account Name', `<a href="javascript:void(0)">${d.accountName || ''}</a>`)}
          </div>
          <div class="section-bar">${d.sectionTitle || 'Opportunity Information'}</div>
          <div class="field-grid">
            ${fItem('description', 'Description', d.description || '')}
            ${fItem('forecastCategory', 'Forecast Category', d.forecastCategory || '')}
            ${fItem('leadSource', 'Lead Source', d.leadSource || '')}
            ${fItem('quantity', 'Total Order Quantity', d.quantity || '')}
          </div>
          ${renderCustomFieldsSection(raw.customFields, customSectionTitle)}`,
          isPreview,
          activeSubTabIdx
        )}
        ${mainExtras}
      </div>
      <div>
        ${renderActivityTimelineCardHTML(
          [
            {
              group: 'upcoming',
              badgeType: 'task',
              title: raw.activityTitle || 'Follow-up: Cek Status Produksi Workshop',
              date: 'Oct 28',
              subtitle: `You have an upcoming task for ${raw.accountName || 'Account'}`
            },
            {
              group: 'past',
              badgeType: 'email',
              title: `Quotation Sent — ${raw.opptyName || 'Opportunity'}`,
              date: '10:27 AM | Yesterday',
              subtitle: `${raw.owner || 'Sales Rep'} sent an email regarding ${raw.amount || ''}`
            }
          ],
          { extraMarginTop: false, isPreview }
        )}
        ${sidebarExtras}
      </div>
    </div>`;
}
