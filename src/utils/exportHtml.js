import {
  DEFAULT_LAUNCHER_APPS,
  DEFAULT_NOTIFICATIONS,
  DEFAULT_PRESENTER,
  DEFAULT_SEARCH_ITEMS,
  SLDS_ICONS,
  escapeHtml,
  getCustomTabsFromSteps,
  getPresenterRailStyles,
  getSldsStyles,
  getStepNavTabId,
  isFullImageStep,
  renderExportHotspotsHTML,
  renderSalesforceHeaderHTML,
  renderSceneHTML,
  toRailSteps
} from '../templates/sfTemplate.js';
import { buildExportClientScript } from './exportScript.js';

function safeJson(val) {
  return JSON.stringify(val).replace(/</g, '\\u003c');
}

export function exportDemoToSingleHtml(
  appName,
  steps,
  avatarInitials = 'AS',
  presenter = DEFAULT_PRESENTER,
  tabRoutes = {},
  launcherApps = DEFAULT_LAUNCHER_APPS,
  searchItems = DEFAULT_SEARCH_ITEMS,
  notifications = DEFAULT_NOTIFICATIONS,
  projectName = ''
) {
  const displayProject = (projectName || appName || 'Salesforce Demo').trim();
  const safeTitle = escapeHtml(displayProject);
  const fileSlug =
    displayProject
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'salesforce-demo';
  const customTabs = getCustomTabsFromSteps(steps);
  const railSteps = toRailSteps(steps);
  const railMeta = { ...DEFAULT_PRESENTER, ...(presenter || {}) };
  const appsList =
    Array.isArray(launcherApps) && launcherApps.length ? launcherApps : DEFAULT_LAUNCHER_APPS;
  const searchList = Array.isArray(searchItems) ? searchItems : DEFAULT_SEARCH_ITEMS;
  const notifList = Array.isArray(notifications) ? notifications : DEFAULT_NOTIFICATIONS;

  const sectionsHtml = steps
    .map(
      (step, idx) => `
    <section class="scene ${idx === 0 ? 'active' : ''}" id="scene-${idx + 1}">
      ${renderSceneHTML(step, idx, steps.length, false, appsList)}
    </section>`
    )
    .join('\n');

  const hotspotLayersHtml = steps
    .map(
      (step, idx) => `
    <div class="hotspot-layer ${idx === 0 ? 'active' : ''}" id="hotspots-${idx + 1}">
      ${renderExportHotspotsHTML(step, steps.length)}
    </div>`
    )
    .join('\n');

  const clientScript = buildExportClientScript({
    scenesJson: safeJson(
      steps.map((s, idx) => ({
        id: idx + 1,
        type: s.type,
        title:
          s.data?.requestTitle ||
          s.data?.opptyName ||
          s.data?.accountName ||
          s.data?.recordName ||
          'Record',
        nav: `nav-${getStepNavTabId(s)}`,
        fullImage: isFullImageStep(s),
        approveMsg: s.data?.approveToastTitle
          ? `${s.data.approveToastTitle}${s.data.approveToastMsg ? ' — ' + s.data.approveToastMsg : ''}`
          : '',
        rejectMsg: s.data?.rejectToastTitle
          ? `${s.data.rejectToastTitle}${s.data.rejectToastMsg ? ' — ' + s.data.rejectToastMsg : ''}`
          : '',
        submitComps: (s.components || [])
          .filter((c) => c.kind === 'submitApproval')
          .map((c) => ({
            id: c.id,
            modalTitle: c.modalTitle || 'Submit for Approval',
            defaultComment: c.defaultComment || '',
            submitToast: c.submitToast || 'Record submitted for approval.',
            notifTitle: c.notifTitle || 'Approval Request Submitted',
            targetStepIdx: c.targetStepIdx !== undefined && c.targetStepIdx !== '' ? Number(c.targetStepIdx) : null
          }))
      }))
    ),
    railStepsJson: safeJson(railSteps),
    railMetaJson: safeJson(railMeta),
    launcherAppsJson: safeJson(appsList),
    searchItemsJson: safeJson(searchList),
    notificationsJson: safeJson(notifList),
    objectIconsJson: safeJson({
      account: { color: '#5867e8', svg: SLDS_ICONS.account },
      contact: { color: '#9602c7', svg: SLDS_ICONS.contact },
      opportunity: { color: '#ff5d2d', svg: SLDS_ICONS.opportunity },
      lead: { color: '#e5673e', svg: SLDS_ICONS.lead },
      custom: { color: '#06a59a', svg: SLDS_ICONS.custom },
      home: { color: '#0176d3', svg: SLDS_ICONS.home },
      approval: { color: '#50cc7a', svg: SLDS_ICONS.approval }
    })
  });

  const fullHtml = `<!DOCTYPE html>
<html lang="en-US" dir="ltr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1000 1000'%3E%3Crect width='1000' height='1000' rx='220' fill='%230176d3'/%3E%3Cpath fill='%23ffffff' d='M611 200H442c-25 0-47 15-56 38L281 509c-8 20 7 41 28 41h172l-64 224c-6 21 20 35 34 18l263-312c17-19 3-50-23-50H561l114-184c12-20-2-46-26-46z'/%3E%3C/svg%3E">
  <title>${safeTitle} — Interactive Demo</title>
  <link href="https://db.onlinewebfonts.com/c/0fadaa21fcac88ceee0bb8da992c221b?family=Salesforce+Sans" rel="stylesheet">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { min-height: 100vh; }
    ${getSldsStyles('')}
    ${getPresenterRailStyles()}
    .sf-export-stage { position: relative; min-height: 100vh; margin-left: 360px; transition: margin-left 0.25s ease; }
    body.rail-hidden .presenter-rail { transform: translateX(-100%); box-shadow: none; }
    body.rail-hidden .sf-export-stage { margin-left: 0; }
    .rail-reopen { display: none; position: fixed; left: 0; top: 50%; transform: translateY(-50%); z-index: 10000; width: 16px; height: 56px; border: none; border-radius: 0 8px 8px 0; background: rgba(15, 23, 42, 0.5); color: #fff; font-size: 12px; cursor: pointer; opacity: 0.25; transition: opacity 0.2s ease; }
    .rail-reopen:hover { opacity: 1; }
    body.rail-hidden .rail-reopen { display: block; }
    body.rail-stealth .rail-reopen { display: none; }
    body.is-full-image .slds-global-header_container { display: none; }
    body.is-full-image .workspace { padding: 0; }
    .scene { display: none; animation: fadeIn 0.2s ease-out; }
    .scene.active { display: block; }
    .hotspot-layer { display: none; position: absolute; inset: 0; pointer-events: none; z-index: 65; overflow: visible; }
    .hotspot-layer.active { display: block; }
    .hotspot-layer .placed-hotspot { pointer-events: auto; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }
    .sf-toast { position: fixed; top: 64px; left: 50%; transform: translateX(-50%) translateY(-12px); background: #2e844a; color: #fff; padding: 10px 20px; border-radius: 8px; font-weight: 600; font-size: 13px; box-shadow: 0 6px 20px rgba(0,0,0,0.2); opacity: 0; pointer-events: none; transition: all 0.25s ease; z-index: 10002; }
    .sf-toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }
  </style>
</head>
<body>
  <aside class="presenter-rail" id="presenter-rail"></aside>
  <button type="button" class="rail-reopen" onclick="toggleRail(false)" title="Tampilkan presenter rail">&raquo;</button>

  <div class="launcher-backdrop" id="sf-app-launcher" onclick="if(event.target===this) toggleAppLauncher(false)">
    <div class="launcher-modal">
      <div class="launcher-head">
        <div class="launcher-title">App Launcher</div>
        <button type="button" class="launcher-close" onclick="toggleAppLauncher(false)">&times;</button>
      </div>
      <div class="launcher-body">
        <div class="launcher-search">
          <span>${SLDS_ICONS.search}</span>
          <input type="text" id="sf-launcher-search" placeholder="Search apps and items..." oninput="renderLauncherApps(this.value)" />
        </div>
        <div style="font-size:12px; font-weight:700; color:#5c5c5c; text-transform:uppercase; letter-spacing:0.4px; margin-bottom:10px;">All Apps</div>
        <div class="launcher-grid" id="sf-launcher-grid"></div>
      </div>
    </div>
  </div>

  <div class="sf-export-stage">
    ${renderSalesforceHeaderHTML(appName, avatarInitials, getStepNavTabId(steps[0]), customTabs, tabRoutes, steps, false, notifList)}
    <main class="workspace">
      ${sectionsHtml}
      ${hotspotLayersHtml}
    </main>
  </div>

  <div class="sf-modal-backdrop" id="sf-approval-modal" onclick="if(event.target===this) closeApprovalModal()">
    <div class="sf-modal-shell">
      <button type="button" class="sf-modal-close-fab" onclick="closeApprovalModal()" title="Close">&times;</button>
      <div class="sf-modal-header">
        <div class="sf-modal-title" id="sf-approval-modal-title">Submit for Approval</div>
      </div>
      <div class="sf-modal-body">
        <label class="sf-modal-label" for="sf-approval-modal-comments">Comments</label>
        <textarea class="sf-modal-textarea" id="sf-approval-modal-comments" placeholder="Tambahkan catatan..."></textarea>
      </div>
      <div class="sf-modal-footer">
        <button type="button" class="sf-modal-btn-cancel" onclick="closeApprovalModal()">Cancel</button>
        <button type="button" class="sf-modal-btn-submit" id="sf-approval-modal-submit" onclick="confirmApprovalModal()">Submit</button>
      </div>
    </div>
  </div>

  <div class="sf-toast" id="sf-toast"></div>

  <script>${clientScript}</script>
</body>
</html>`;

  const blob = new Blob([fullHtml], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${fileSlug}.html`;
  a.click();
  URL.revokeObjectURL(url);
}
