import { OPPORTUNITY_STAGES } from '../constants/sceneConfig.js';
import { SLDS_ICONS } from '../constants/sldsIcons.js';
import { escapeHtml, getRecordSubTabs, resolveTabRoute } from './htmlUtils.js';

export function renderSalesforceHeaderHTML(
  appName,
  avatarInitials = 'AS',
  activeNavTab = 'Home',
  customTabs = [],
  tabRoutes = {},
  steps = [],
  isPreview = false,
  notifications = []
) {
  const orgName = escapeHtml('Salesforce');
  const safeApp = escapeHtml(appName || 'Sales');
  const safeAvatar = escapeHtml((avatarInitials || 'AS').slice(0, 2).toUpperCase());
  const unreadCount = Array.isArray(notifications)
    ? notifications.filter((n) => n && n.unread !== false).length
    : 0;
  const bellAttr = isPreview
    ? `data-open-notifications="true" title="Notifications"`
    : `onclick="toggleNotifications(event)" title="Notifications"`;
  const tabs = [
    { id: 'Home', label: 'Home' },
    { id: 'Leads', label: 'Leads ▾' },
    { id: 'Accounts', label: 'Accounts ▾' },
    { id: 'Contacts', label: 'Contacts ▾' },
    { id: 'Opportunities', label: 'Opportunities ▾' },
    ...customTabs.map((t) => ({ id: t.id, label: escapeHtml(t.label) }))
  ];

  const waffleAttr = isPreview
    ? `data-open-launcher="true" title="Buka App Launcher (9-Dots)"`
    : `onclick="toggleAppLauncher(true)" title="Buka App Launcher (9-Dots)"`;

  const searchInputAttr = isPreview
    ? `data-global-search-input="true" placeholder="Search Salesforce..."`
    : `id="sf-global-search-input" placeholder="Search Salesforce..." onfocus="openGlobalSearch()" oninput="filterGlobalSearch(this.value)"`;

  return `
    <header class="slds-global-header_container">
      <div class="slds-global-header">
        <div class="brand-logo">
          ${SLDS_ICONS.cloud}
          <span>${orgName}</span>
        </div>
        <div class="global-search-wrap">
          <div class="global-search">
            <span>${SLDS_ICONS.search}</span>
            <input type="text" autocomplete="off" ${searchInputAttr} />
          </div>
          ${isPreview ? '' : `<div class="global-search-dropdown" id="sf-global-search-dropdown"></div>`}
        </div>
        <div class="global-actions">
          <span>${SLDS_ICONS.star}</span>
          <span>${SLDS_ICONS.plus}</span>
          <span>${SLDS_ICONS.help}</span>
          <span>${SLDS_ICONS.gear}</span>
          <span class="notif-bell-btn" ${bellAttr}>
            ${SLDS_ICONS.bell}
            ${unreadCount > 0 ? `<em class="notif-badge" id="sf-notif-badge">${unreadCount}</em>` : ''}
          </span>
          <div class="avatar-circle">${safeAvatar}</div>
        </div>
        ${isPreview ? '' : `<div class="notif-dropdown" id="sf-notif-dropdown" style="display:none;"></div>`}
      </div>
      <nav class="slds-context-bar">
        <button type="button" class="waffle-btn" ${waffleAttr}>
          <div class="waffle-grid"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>
        </button>
        <span class="app-title">${safeApp}</span>
        <div class="nav-tabs">
          ${tabs
            .map((t) => {
              const targetIdx = resolveTabRoute(t.id, steps, tabRoutes);
              const navAttr =
                targetIdx !== null
                  ? isPreview
                    ? `data-nav-target="${targetIdx}" title="Ke Step ${targetIdx + 1}"`
                    : `onclick="goToScene(${targetIdx + 1})" title="Ke Step ${targetIdx + 1}"`
                  : '';
              return `<div class="nav-tab ${activeNavTab === t.id ? 'slds-is-active' : ''}" id="nav-${t.id}" ${navAttr}>${t.label}</div>`;
            })
            .join('')}
        </div>
      </nav>
    </header>
  `;
}

export function renderPageAlertHTML(alert, isPreview = false) {
  if (!alert || !alert.type || alert.type === 'none') return '';
  const type = alert.type;
  const cls =
    type === 'error'
      ? 'toast-error'
      : type === 'warning'
        ? 'toast-warning'
        : 'toast-success';
  const defaultTitle =
    type === 'error'
      ? 'We hit a snag.'
      : type === 'warning'
        ? 'Attention Required'
        : 'Record Saved Successfully';
  const title = escapeHtml(alert.title || defaultTitle);
  const message = escapeHtml(alert.message || '');
  const fieldErrors = Array.isArray(alert.fieldErrors)
    ? alert.fieldErrors.filter((f) => f && (f.field || f.error))
    : [];

  const validationHtml =
    type === 'error' && fieldErrors.length > 0
      ? `<div class="slds-validation-box">
          <div style="font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:0.4px; margin-bottom:4px; opacity:0.9;">Review the following fields</div>
          ${fieldErrors
            .map(
              (fe) =>
                `<div class="slds-validation-item"><span class="slds-validation-field">${escapeHtml(fe.field || 'Field')}:</span><span>${escapeHtml(fe.error || 'Invalid value')}</span></div>`
            )
            .join('')}
        </div>`
      : '';

  const closeAttr = isPreview
    ? ''
    : `onclick="this.closest('.slds-page-toast').style.display='none'"`;

  return `
    <div class="slds-page-toast ${cls}">
      <div style="flex:1; min-width:0;">
        <div class="slds-toast-title">${title}</div>
        ${message ? `<div class="slds-toast-msg">${message}</div>` : ''}
        ${validationHtml}
      </div>
      <button type="button" class="slds-toast-close" ${closeAttr} title="Close">&times;</button>
    </div>`;
}

export function renderRecordActionButtons(actionButtons, fallbackButtons, isPreview = false) {
  const list = Array.isArray(actionButtons) ? actionButtons : fallbackButtons;
  return list
    .filter((b) => b && b.label)
    .map((b) => {
      const safeLabel = escapeHtml(b.label);
      const cls = b.variant === 'brand' ? 'slds-btn slds-btn-brand' : 'slds-btn';
      const isSubmitApproval = String(b.label).toLowerCase().includes('submit for approval');
      const attr = isSubmitApproval
        ? isPreview
          ? `data-open-submit-approval="action-btn"`
          : `onclick="openApprovalModal('submit', currentStep - 1, 'action-btn')"`
        : isPreview
          ? `data-record-action="${safeLabel}"`
          : `onclick="showToast('${safeLabel.replace(/'/g, "\\'")}')"`;
      return `<button type="button" class="${cls}" ${attr}>${safeLabel}</button>`;
    })
    .join('');
}

export function renderCustomFieldsSection(customFields, title = 'Custom Fields') {
  if (!Array.isArray(customFields) || customFields.length === 0) return '';
  return `
    <div class="section-bar">${escapeHtml(title)}</div>
    <div class="field-grid">
      ${customFields
        .map(
          (item) =>
            `<div class="field-item"><div class="field-label">${escapeHtml(item.label || 'Custom Field')}</div><div class="field-value">${escapeHtml(item.value || '—')}</div></div>`
        )
        .join('')}
    </div>`;
}

export function renderSalesforcePathHTML(
  stages = OPPORTUNITY_STAGES,
  currentStage = '',
  buttonLabel = 'Mark Stage as Complete',
  isPreview = false,
  extraMarginTop = false
) {
  const list = Array.isArray(stages) && stages.length ? stages : OPPORTUNITY_STAGES;
  const activeIdx = Math.max(0, list.indexOf(currentStage));
  const checkSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;

  const stepsHtml = list
    .map((st, i) => {
      let cls = 'path-step';
      let icon = '';
      if (i < activeIdx) {
        cls += ' complete';
        icon = `<span class="path-check">${checkSvg}</span>`;
      } else if (i === activeIdx) {
        cls += ' current';
      }
      return `<div class="${cls}" title="${escapeHtml(st)}">${icon}<span class="path-step-label">${escapeHtml(st)}</span></div>`;
    })
    .join('');

  const safeBtnLabel = escapeHtml(buttonLabel || '');
  const btnHtml = safeBtnLabel
    ? `<button type="button" class="slds-btn slds-btn-brand" ${
        isPreview
          ? `data-record-action="${safeBtnLabel}"`
          : `onclick="showToast('${safeBtnLabel.replace(/'/g, "\\'")}')"`
      }><span style="display:inline-flex;align-items:center;gap:6px;">${checkSvg}<span>${safeBtnLabel}</span></span></button>`
    : '';

  return `
    <div class="path-card" ${extraMarginTop ? 'style="margin-top:12px; margin-bottom:0;"' : ''}>
      <div class="path-track-wrap">
        <button type="button" class="path-coach-btn" title="Key Fields &amp; Guidance for Success">&#9656;</button>
        <div class="path-steps">${stepsHtml}</div>
      </div>
      ${btnHtml}
    </div>`;
}

export function renderActivityTimelineCardHTML(items = [], options = {}) {
  const { extraMarginTop = false, isPreview = false } = options;
  const list = Array.isArray(items) ? items : [];

  const badgeMeta = {
    task: { color: '#45a049', svg: SLDS_ICONS.task, isTask: true },
    email: { color: '#747474', svg: SLDS_ICONS.email, isTask: false },
    call: { color: '#3b8c82', svg: SLDS_ICONS.call, isTask: false },
    event: { color: '#9602c7', svg: SLDS_ICONS.event, isTask: false }
  };

  const upcoming = [];
  const past = [];
  list.forEach((it) => {
    const grp = it.group || (it.badgeType === 'task' ? 'upcoming' : 'past');
    if (grp === 'upcoming') upcoming.push(it);
    else past.push(it);
  });

  const renderRows = (arr, isUpcoming) =>
    arr
      .map((it) => {
        const meta = badgeMeta[it.badgeType] || badgeMeta.task;
        const dateText = escapeHtml(it.date || (isUpcoming ? 'Oct 28' : 'Yesterday'));
        return `
          <div class="sf-act-row">
            <div class="sf-act-rail">
              <span class="sf-act-chev">&#8250;</span>
              <div class="sf-act-icon-col">
                <span class="sf-act-circle" style="background:${meta.color}; width:20px; height:20px;">${meta.svg}</span>
                <span class="sf-act-line" style="background:${meta.color};"></span>
              </div>
            </div>
            <div class="sf-act-body">
              <div class="sf-act-head">
                <div class="sf-act-title-wrap">
                  ${meta.isTask ? `<input type="checkbox" style="width:12px; height:12px; accent-color:#0250d9; flex-shrink:0;" />` : ''}
                  <a href="javascript:void(0)" class="sf-act-title">${escapeHtml(it.title || 'Activity')}</a>
                </div>
                <div class="sf-act-meta">
                  <span class="sf-act-date ${isUpcoming ? 'overdue' : ''}">${dateText}</span>
                  <button type="button" class="sf-act-row-drop">&#9662;</button>
                </div>
              </div>
              ${it.subtitle ? `<div class="sf-act-sub">${escapeHtml(it.subtitle)}</div>` : ''}
            </div>
          </div>`;
      })
      .join('');

  const actAttr = (label) =>
    isPreview
      ? `data-record-action="${label}"`
      : `onclick="showToast('${label}')"`;

  return `
    <div class="slds-card sf-act-card" ${extraMarginTop ? 'style="margin-top:12px;"' : ''}>
      <div class="sub-tabs">
        <div class="sub-tab active">Activity</div>
        <div class="sub-tab">Chatter</div>
      </div>

      <div class="sf-act-pills">
        <div class="sf-act-pill">
          <span class="sf-act-pill-icon" ${actAttr('New Email')} title="Email">
            <span class="sf-act-circle" style="background:#747474;">${SLDS_ICONS.email}</span>
          </span>
          <span class="sf-act-pill-drop">&#9662;</span>
        </div>
        <div class="sf-act-pill">
          <span class="sf-act-pill-icon" ${actAttr('Log a Call')} title="Log a Call">
            <span class="sf-act-circle" style="background:#3b8c82;">${SLDS_ICONS.call}</span>
          </span>
          <span class="sf-act-pill-drop">&#9662;</span>
        </div>
        <div class="sf-act-pill">
          <span class="sf-act-pill-icon" ${actAttr('New Task')} title="New Task">
            <span class="sf-act-circle" style="background:#45a049;">${SLDS_ICONS.task}</span>
          </span>
          <span class="sf-act-pill-drop" style="color:#5c5c5c; background:#ecebea;">&#9662;</span>
        </div>
      </div>

      <div class="sf-act-filters">
        <div class="sf-act-filter-text">
          Filters: Within 2 months &bull; All activities &bull; Logged calls, Email, Events, List email, Tasks, and Web
        </div>
        <button type="button" class="sf-act-gear-btn" title="Activity Settings" ${actAttr('Activity Settings')}>
          ${SLDS_ICONS.gear}
        </button>
      </div>

      <div class="sf-act-links">
        <a href="javascript:void(0)">Refresh</a> &bull;
        <a href="javascript:void(0)">Expand All</a> &bull;
        <a href="javascript:void(0)">View All</a>
      </div>

      ${upcoming.length ? `
        <div class="sf-act-group-bar">
          <div class="sf-act-group-left"><span>&#8964;</span><span>Upcoming &amp; Overdue</span></div>
        </div>
        ${renderRows(upcoming, true)}
        <div class="sf-act-viewmore">
          <button type="button" class="sf-act-viewmore-btn">View More</button>
        </div>
      ` : ''}

      ${past.length ? `
        <div class="sf-act-group-bar">
          <div class="sf-act-group-left"><span>&#8964;</span><span>December &bull; 2026</span></div>
          <span class="sf-act-group-right">This Month</span>
        </div>
        ${renderRows(past, false)}
      ` : ''}

      ${!upcoming.length && !past.length ? `<div style="font-size:12px; color:#5c5c5c; text-align:center; padding:12px 0;">Belum ada item aktivitas.</div>` : ''}
    </div>`;
}

export function renderRecordCardWithSubTabs(
  step,
  detailsInnerHtml,
  isPreview = false,
  activeSubTabIdx = 0
) {
  const extraTabs = getRecordSubTabs(step);
  const allTabs = [{ id: 'details', label: 'Details' }, ...extraTabs];
  const safeActive = isPreview
    ? Math.max(0, Math.min(allTabs.length - 1, Number(activeSubTabIdx) || 0))
    : 0;

  const tabsBarHtml = allTabs
    .map((t, idx) => {
      const cls = idx === safeActive ? 'sub-tab active' : 'sub-tab';
      const clickAttr = isPreview
        ? `data-subtab-idx="${idx}"`
        : `onclick="switchSubTab(this, ${idx})"`;
      return `<div class="${cls}" ${clickAttr}>${escapeHtml(t.label || 'Tab')}</div>`;
    })
    .join('');

  const extraPanelsHtml = extraTabs
    .map((t, eIdx) => {
      const tabIdx = eIdx + 1;
      const items = Array.isArray(t.items) ? t.items : [];
      const rowsHtml = items.length
        ? `<table class="slds-table">
            <thead><tr><th>Name / Item</th><th>Details</th><th style="text-align:right;">Value / Status</th></tr></thead>
            <tbody>
              ${items
                .map(
                  (it) =>
                    `<tr>
                      <td><a href="javascript:void(0)" style="font-weight:700;">${escapeHtml(it.title || 'Item')}</a></td>
                      <td style="color:#5c5c5c;">${escapeHtml(it.meta || '—')}</td>
                      <td style="text-align:right; font-weight:600; color:#03234d;">${escapeHtml(it.value || '—')}</td>
                    </tr>`
                )
                .join('')}
            </tbody>
          </table>`
        : `<div style="padding:18px; text-align:center; color:#5c5c5c; font-size:12px;">Belum ada item pada tab ${escapeHtml(t.label)}. Tambahkan di panel kanan (Record Sub-Tabs).</div>`;

      return `
        <div class="sub-tab-panel ${tabIdx === safeActive ? 'active' : ''}" data-panel-idx="${tabIdx}">
          <div class="section-bar" style="margin-top:0;">${escapeHtml(t.sectionTitle || t.label)} (${items.length})</div>
          ${rowsHtml}
        </div>`;
    })
    .join('');

  return `
    <div class="slds-card">
      <div class="sub-tabs">${tabsBarHtml}</div>
      <div class="sub-tab-panel ${safeActive === 0 ? 'active' : ''}" data-panel-idx="0">
        ${detailsInnerHtml}
      </div>
      ${extraPanelsHtml}
    </div>`;
}

export function renderExportHotspotsHTML(step, totalSteps) {
  const list = Array.isArray(step?.hotspots) ? step.hotspots : [];
  if (list.length === 0) return '';
  return list
    .map((h, i) => {
      const target = Math.max(0, Math.min(totalSteps - 1, Number(h.targetStepIdx) || 0)) + 1;
      const x = Math.max(1, Math.min(99, Number(h.x) || 50));
      const w = Math.max(3, Math.min(80, Number(h.w) || 16));
      const hasPx = h.yPx !== undefined && h.yPx !== null;
      const topStyle = hasPx
        ? `${Math.round(Number(h.yPx))}px`
        : `${Math.max(1, Math.min(99, Number(h.y) || 40))}%`;
      const heightStyle =
        h.hPx !== undefined && h.hPx !== null
          ? `${Math.max(18, Math.min(300, Math.round(Number(h.hPx))))}px`
          : `${Math.max(2, Math.min(50, Number(h.h) || 5))}%`;
      const shape = h.shape || 'box';
      const label = escapeHtml(h.label || `Ke Step ${target}`);
      if (shape === 'dot') {
        return `
          <div class="placed-hotspot" style="left:${x}%; top:${topStyle};" onclick="goToScene(${target})" title="${label}">
            <div class="placed-hotspot-tip">${label}</div>
            <div class="placed-hotspot-dot">${i + 1}</div>
          </div>`;
      }
      return `
        <div class="placed-hotspot" style="left:${x}%; top:${topStyle}; width:${w}%; height:${heightStyle};" onclick="goToScene(${target})" title="${label}">
          <div class="placed-hotspot-box"></div>
          <div class="placed-hotspot-tip">${label}</div>
        </div>`;
    })
    .join('');
}
