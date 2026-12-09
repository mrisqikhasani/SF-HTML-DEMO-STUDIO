import { DEFAULT_LAUNCHER_APPS, OPPORTUNITY_STAGES } from '../constants/sceneConfig.js';
import { SLDS_ICONS } from '../constants/sldsIcons.js';
import {
  renderActivityTimelineCardHTML,
  renderCustomFieldsSection,
  renderPageAlertHTML,
  renderRecordActionButtons,
  renderRecordCardWithSubTabs,
  renderSalesforcePathHTML
} from './chromeRenderer.js';
import { escapeHtml } from './htmlUtils.js';

function renderComponentBlock(comp, isPreview = false) {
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

function renderSlotComponents(step, slot, isPreview = false) {
  const list = Array.isArray(step?.components) ? step.components : [];
  return list
    .filter((c) => (c.slot || 'main') === slot)
    .map((c) => renderComponentBlock(c, isPreview))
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
  const topExtras = renderSlotComponents(step, 'top', isPreview);
  const mainExtras = renderSlotComponents(step, 'main', isPreview);
  const sidebarExtras = renderSlotComponents(step, 'sidebar', isPreview);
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
    const secondaryRow = d.secondaryAccountName
      ? `<tr><td>${d.secondaryAccountName}</td><td>${d.secondaryAccountNumber || ''}</td><td>${d.secondaryIndustry || ''}</td><td>${d.secondaryTier || ''}</td></tr>`
      : '';
    const homeCustomBlock = renderCustomFieldsSection(
      raw.customFields,
      (raw.customFieldsTitle || '').trim() || 'Custom Highlights & Metrics'
    );

    return `
      ${alertHtml}
      <div class="highlights-panel">
        <div class="highlights-top">
          <div>
            <div class="entity-label">${d.greeting || ''}</div>
            <div class="entity-title">${d.workspaceTitle || ''}</div>
          </div>
          <div class="btn-group">
            ${renderRecordActionButtons(raw.actionButtons, [], isPreview)}
            <span style="background:#eef4ff; color:#0250d9; padding:5px 14px; border-radius:999px; font-weight:600; font-size:12px;">
              ${d.targetBadge || ''}
            </span>
          </div>
        </div>
      </div>
      ${topExtras}
      <div class="record-grid">
        <div>
          <div class="slds-card">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
              <strong style="font-size:15px; color:#03234d;">${d.tableTitle || 'Key Accounts'}</strong>
              <a href="javascript:void(0)">View All</a>
            </div>
            <table class="slds-table">
              <thead>
                <tr><th>${getLbl('hotspotAccountName', 'Account Name')}</th><th>${getLbl('accountNumber', 'Account Number')}</th><th>${getLbl('industry', 'Industry')}</th><th>${getLbl('tier', 'Tier')}</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td><a href="javascript:void(0)" style="font-weight:700;">${d.hotspotAccountName || ''}</a></td>
                  <td>${d.accountNumber || ''}</td>
                  <td>${d.industry || ''}</td>
                  <td>${d.tier || ''}</td>
                </tr>
                ${secondaryRow}
              </tbody>
            </table>
            ${homeCustomBlock}
          </div>
          ${mainExtras}
        </div>
        <div>
          <div class="slds-card">
            <strong style="font-size:15px; color:#03234d; display:block; margin-bottom:12px;">Today's Tasks</strong>
            <div class="timeline-item">
              <div class="tl-badge" style="background:#3ba755;">${SLDS_ICONS.task}</div>
              <div>
                <div style="font-weight:600; color:#181818;">${d.task1Title || ''}</div>
                <div style="font-size:12px; color:#5c5c5c; margin-top:2px;">${d.task1Sub || ''}</div>
              </div>
            </div>
          </div>
          ${sidebarExtras}
        </div>
      </div>`;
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
      ? `data-approval-decision="Approved"`
      : `onclick="handleApprovalDecision(${index}, 'Approved')"`;
    const rejectAttr = isPreview
      ? `data-approval-decision="Rejected"`
      : `onclick="handleApprovalDecision(${index}, 'Rejected')"`;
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
            <div class="entity-icon" style="background-color: ${iconColor};">${SLDS_ICONS.listview}</div>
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
    const imgUrl = raw.imageUrl || '';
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

    const imgContent = imgUrl
      ? `<img src="${escapeHtml(imgUrl)}" alt="${d.title || 'Mockup'}" style="display:block; width:100%; height:auto; border-radius:${isFull ? '0px' : '8px'}; object-fit:contain;" />`
      : `<div style="min-height:460px; border:2px dashed #c9d3e0; border-radius:${isFull ? '0px' : '10px'}; background:#f8fafc; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:32px; color:#5c5c5c;">
          <div style="width:48px; height:48px; border-radius:12px; background:#e8f4ff; color:#0176d3; display:flex; align-items:center; justify-content:center; margin-bottom:12px;">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
          </div>
          <div style="font-size:15px; font-weight:700; color:#03234d;">Custom Image / Mockup Canvas</div>
          <div style="font-size:12px; color:#5c5c5c; margin-top:6px; max-width:380px;">
            Upload screenshot atau tempel URL gambar di panel kanan (tab <b>Fields</b>), lalu tarik <b>Hotspot Box</b> ke atas area yang ingin diklik.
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
            <div class="entity-icon" style="background-color: ${iconColor};">${SLDS_ICONS.custom}</div>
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
