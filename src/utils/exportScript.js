import { renderPresenterRailHTML } from '../templates/presenterRail.js';

export function buildExportClientScript({
  scenesJson,
  railStepsJson,
  railMetaJson,
  launcherAppsJson,
  searchItemsJson,
  notificationsJson = '[]',
  objectIconsJson
}) {
  return `
    const scenes = ${scenesJson};
    const RAIL_STEPS = ${railStepsJson};
    const RAIL_META = ${railMetaJson};
    const LAUNCHER_APPS = ${launcherAppsJson};
    const SEARCH_ITEMS = ${searchItemsJson};
    const NOTIFICATIONS = ${notificationsJson};
    const OBJ_ICONS = ${objectIconsJson};
    const renderRail = ${renderPresenterRailHTML.toString()};
    let currentStep = 1;

    function esc(v) {
      return String(v == null ? '' : v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
    }

    function updateRail() {
      const rail = document.getElementById('presenter-rail');
      rail.innerHTML = renderRail(RAIL_META, RAIL_STEPS, currentStep - 1, false);
      const active = rail.querySelector('.pr-current');
      const list = rail.querySelector('.pr-list');
      if (active && list) {
        list.scrollTop = active.offsetTop - list.offsetTop - list.clientHeight / 2 + active.clientHeight / 2;
      }
    }

    function goToScene(step) {
      if (step < 1 || step > scenes.length) return;
      currentStep = step;
      document.querySelectorAll('.scene').forEach(el => el.classList.remove('active'));
      const target = document.getElementById('scene-' + step);
      if (target) target.classList.add('active');
      document.querySelectorAll('.hotspot-layer').forEach(el => el.classList.remove('active'));
      const hs = document.getElementById('hotspots-' + step);
      if (hs) hs.classList.add('active');
      document.querySelectorAll('.nav-tab').forEach(el => el.classList.remove('slds-is-active'));
      const curScene = scenes[step - 1];
      document.body.classList.toggle('is-full-image', !!(curScene && curScene.fullImage));
      const activeNav = curScene && curScene.nav ? document.getElementById(curScene.nav) : null;
      if (activeNav) activeNav.classList.add('slds-is-active');
      closeGlobalSearch();
      closeNotifications();
      toggleAppLauncher(false);
      updateRail();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function nextScene() { goToScene(currentStep + 1); }
    function prevScene() { goToScene(currentStep - 1); }

    function switchSubTab(tabEl, idx) {
      const card = tabEl && tabEl.closest('.slds-card');
      if (!card) return;
      card.querySelectorAll('.sub-tabs .sub-tab').forEach((el, i) => el.classList.toggle('active', i === idx));
      card.querySelectorAll('.sub-tab-panel').forEach((panel) => {
        panel.classList.toggle('active', Number(panel.getAttribute('data-panel-idx')) === idx);
      });
    }

    function toggleRail(stealth) {
      const hidden = document.body.classList.toggle('rail-hidden');
      document.body.classList.toggle('rail-stealth', hidden && !!stealth);
    }

    function renderLauncherApps(q) {
      const grid = document.getElementById('sf-launcher-grid');
      if (!grid) return;
      const term = (q || '').trim().toLowerCase();
      const filtered = LAUNCHER_APPS.filter(a =>
        !term || (a.name || '').toLowerCase().includes(term) || (a.description || '').toLowerCase().includes(term)
      );
      if (!filtered.length) {
        grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;color:#5c5c5c;padding:20px;font-size:12px;">No matching apps found.</div>';
        return;
      }
      grid.innerHTML = filtered.map(a => {
        const target = Math.max(0, Math.min(scenes.length - 1, Number(a.targetStepIdx) || 0)) + 1;
        const init = esc((a.name || 'AP').slice(0, 2).toUpperCase());
        return '<div class="launcher-card" onclick="goToScene(' + target + ')">' +
          '<div class="launcher-app-icon" style="background:' + esc(a.color || '#0176d3') + ';">' + init + '</div>' +
          '<div><div class="launcher-app-name">' + esc(a.name) + '</div><div class="launcher-app-desc">' + esc(a.description || '') + '</div></div>' +
        '</div>';
      }).join('');
    }

    function toggleAppLauncher(show) {
      const el = document.getElementById('sf-app-launcher');
      if (!el) return;
      const open = show === undefined ? !el.classList.contains('open') : !!show;
      el.classList.toggle('open', open);
      if (open) {
        const inp = document.getElementById('sf-launcher-search');
        if (inp) { inp.value = ''; setTimeout(() => inp.focus(), 50); }
        renderLauncherApps('');
      }
    }

    function openGlobalSearch() {
      const inp = document.getElementById('sf-global-search-input');
      filterGlobalSearch(inp ? inp.value : '');
    }

    function closeGlobalSearch() {
      const dd = document.getElementById('sf-global-search-dropdown');
      if (dd) dd.classList.remove('open');
    }

    function filterGlobalSearch(q) {
      const dd = document.getElementById('sf-global-search-dropdown');
      if (!dd) return;
      const term = (q || '').trim().toLowerCase();
      const matches = SEARCH_ITEMS.filter(it =>
        !term || (it.label || '').toLowerCase().includes(term) || (it.subtitle || '').toLowerCase().includes(term)
      );
      const rows = matches.length
        ? matches.map(it => {
            const target = Math.max(0, Math.min(scenes.length - 1, Number(it.targetStepIdx) || 0)) + 1;
            const meta = OBJ_ICONS[it.objectType] || OBJ_ICONS.account;
            return '<div class="gs-item" onclick="goToScene(' + target + ')">' +
              '<div class="gs-icon" style="background:' + meta.color + ';">' + meta.svg + '</div>' +
              '<div><div class="gs-title">' + esc(it.label) + '</div><div class="gs-sub">' + esc(it.subtitle || '') + '</div></div>' +
            '</div>';
          }).join('')
        : '<div style="padding:14px;text-align:center;color:#5c5c5c;font-size:12px;">No matching records found.</div>';
      dd.innerHTML = '<div class="gs-header">Instant Results</div>' + rows;
      dd.classList.add('open');
    }

    function renderNotifications() {
      const dd = document.getElementById('sf-notif-dropdown');
      const badge = document.getElementById('sf-notif-badge');
      const unread = NOTIFICATIONS.filter(n => n && n.unread !== false).length;
      if (badge) {
        badge.textContent = unread;
        badge.style.display = unread > 0 ? 'inline-flex' : 'none';
      }
      if (!dd) return;
      const rows = NOTIFICATIONS.length
        ? NOTIFICATIONS.map((n, idx) => {
            const meta = OBJ_ICONS[n.type] || OBJ_ICONS.approval || OBJ_ICONS.account;
            return '<button type="button" class="notif-item ' + (n.unread !== false ? 'unread' : '') + '" onclick="clickNotification(' + idx + ')">' +
              '<span class="notif-item-icon" style="background:' + meta.color + ';">' + meta.svg + '</span>' +
              '<span class="notif-item-body">' +
                '<div class="notif-item-title">' + esc(n.title || 'Approval Request') + '</div>' +
                '<div class="notif-item-desc">' + esc(n.body || '') + '</div>' +
                '<div class="notif-item-time">' + esc(n.time || 'Just now') + '</div>' +
              '</span>' +
              (n.unread !== false ? '<span class="notif-unread-dot"></span>' : '') +
            '</button>';
          }).join('')
        : '<div style="padding:18px;text-align:center;color:#5c5c5c;font-size:12px;">No notifications.</div>';
      dd.innerHTML =
        '<div class="notif-dropdown-header">' +
          '<span class="notif-dropdown-title">Notifications</span>' +
          '<button type="button" class="notif-mark-btn" onclick="markAllNotificationsRead()">Mark all as read</button>' +
        '</div>' +
        '<div class="notif-list">' + rows + '</div>';
    }

    function toggleNotifications(e) {
      if (e) e.stopPropagation();
      const dd = document.getElementById('sf-notif-dropdown');
      if (!dd) return;
      const isOpen = dd.style.display === 'block';
      closeGlobalSearch();
      if (isOpen) {
        dd.style.display = 'none';
      } else {
        renderNotifications();
        dd.style.display = 'block';
      }
    }

    function closeNotifications() {
      const dd = document.getElementById('sf-notif-dropdown');
      if (dd) dd.style.display = 'none';
    }

    function markAllNotificationsRead() {
      NOTIFICATIONS.forEach(n => { n.unread = false; });
      renderNotifications();
    }

    function clickNotification(idx) {
      const n = NOTIFICATIONS[idx];
      if (!n) return;
      n.unread = false;
      renderNotifications();
      closeNotifications();
      const target = Math.max(0, Math.min(scenes.length - 1, Number(n.targetStepIdx) || 0)) + 1;
      goToScene(target);
    }

    function handleApprovalDecision(stepIdx, decision, modalComment) {
      const isApproved = decision === 'Approved';
      const badgeCls = isApproved ? 'approval-status-approved' : 'approval-status-rejected';
      document.querySelectorAll('[data-approval-status-badge="' + stepIdx + '"]').forEach(el => {
        el.textContent = decision;
        el.className = 'approval-status-badge ' + badgeCls;
      });
      const commentEl = document.querySelector('[data-approval-comment="' + stepIdx + '"]');
      const commentVal = (modalComment !== undefined ? modalComment : (commentEl ? commentEl.value : '')).trim();
      if (commentEl && modalComment !== undefined) commentEl.value = commentVal;
      const tbody = document.querySelector('[data-approval-history-body="' + stepIdx + '"]');
      if (tbody && tbody.rows && tbody.rows[0]) {
        const firstRow = tbody.rows[0];
        if (firstRow.cells[2]) {
          firstRow.cells[2].innerHTML = '<span class="approval-status-badge ' + badgeCls + '">' + esc(decision) + '</span>';
        }
        if (firstRow.cells[5] && commentVal) {
          firstRow.cells[5].textContent = commentVal;
        }
      }
      const sc = scenes[stepIdx] || {};
      const msg = isApproved
        ? (sc.approveMsg || 'Approval Request Approved')
        : (sc.rejectMsg || 'Approval Request Rejected');
      showToast(msg, isApproved ? '#2e844a' : '#ba0517');
    }

    let approvalModalState = null;

    function openApprovalModal(mode, stepIdx, compId) {
      const modal = document.getElementById('sf-approval-modal');
      const titleEl = document.getElementById('sf-approval-modal-title');
      const textEl = document.getElementById('sf-approval-modal-comments');
      const submitBtn = document.getElementById('sf-approval-modal-submit');
      if (!modal || !titleEl || !textEl || !submitBtn) return;

      const sc = scenes[stepIdx] || {};
      let title = 'Submit for Approval';
      let btnLabel = 'Submit';
      let defaultVal = '';
      let isReject = false;

      if (mode === 'submit') {
        const comp = (sc.submitComps || []).find(c => c.id === compId) || (sc.submitComps || [])[0];
        title = (comp && comp.modalTitle) || 'Submit for Approval';
        btnLabel = 'Submit';
        defaultVal = (comp && comp.defaultComment) || '';
      } else if (mode === 'approve') {
        title = 'Approve ' + (sc.title || 'Approval Request');
        btnLabel = 'Approve';
        const sideTa = document.querySelector('[data-approval-comment="' + stepIdx + '"]');
        defaultVal = sideTa ? sideTa.value : '';
      } else if (mode === 'reject') {
        title = 'Reject ' + (sc.title || 'Approval Request');
        btnLabel = 'Reject';
        isReject = true;
        const sideTa = document.querySelector('[data-approval-comment="' + stepIdx + '"]');
        defaultVal = sideTa ? sideTa.value : '';
      }

      approvalModalState = { mode, stepIdx, compId };
      titleEl.textContent = title;
      submitBtn.textContent = btnLabel;
      submitBtn.classList.toggle('is-reject', isReject);
      textEl.value = defaultVal;
      modal.classList.add('open');
      setTimeout(() => textEl.focus(), 40);
    }

    function closeApprovalModal() {
      const modal = document.getElementById('sf-approval-modal');
      if (modal) modal.classList.remove('open');
      approvalModalState = null;
    }

    function confirmApprovalModal() {
      if (!approvalModalState) return;
      const { mode, stepIdx, compId } = approvalModalState;
      const textEl = document.getElementById('sf-approval-modal-comments');
      const commentVal = textEl ? textEl.value.trim() : '';
      closeApprovalModal();

      if (mode === 'approve') {
        handleApprovalDecision(stepIdx, 'Approved', commentVal);
        return;
      }
      if (mode === 'reject') {
        handleApprovalDecision(stepIdx, 'Rejected', commentVal);
        return;
      }

      // mode === 'submit'
      const sc = scenes[stepIdx] || {};
      const comp = (sc.submitComps || []).find(c => c.id === compId) || (sc.submitComps || [])[0];
      const bodyEl = compId ? document.querySelector('[data-submit-approval-body="' + compId + '"]') : null;
      if (bodyEl) {
        bodyEl.innerHTML =
          '<div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:6px;">' +
            '<strong style="color:#03234d;">Approval Request Submitted</strong>' +
            '<span class="approval-status-badge approval-status-pending">Pending</span>' +
          '</div>' +
          (commentVal ? '<div style="font-size:11.5px; color:#444; background:#f8fafc; border:1px solid #e5e5e5; border-radius:6px; padding:8px 10px; line-height:1.45;">&ldquo;' + esc(commentVal) + '&rdquo;</div>' : '');
      }

      const approvalSceneIdx = scenes.findIndex(s => s.type === 'approval');
      const targetIdx = (comp && comp.targetStepIdx !== null && comp.targetStepIdx !== undefined)
        ? comp.targetStepIdx
        : (approvalSceneIdx >= 0 ? approvalSceneIdx : stepIdx);

      NOTIFICATIONS.unshift({
        id: 'notif-live-' + Date.now(),
        type: 'approval',
        title: (comp && comp.notifTitle) || ('Approval Request: ' + (sc.title || 'Record')),
        body: commentVal || 'A new approval request is waiting for your review.',
        time: 'Just now',
        unread: true,
        targetStepIdx: targetIdx
      });
      renderNotifications();
      showToast((comp && comp.submitToast) || 'Record submitted for approval.', '#2e844a');

      if (comp && comp.targetStepIdx !== null && comp.targetStepIdx !== undefined) {
        setTimeout(() => goToScene(comp.targetStepIdx + 1), 350);
      }
    }

    document.addEventListener('click', (e) => {
      const w2l = e.target.closest('[data-w2l-submit]');
      if (w2l) {
        e.preventDefault();
        const msg = w2l.getAttribute('data-w2l-submit') || 'Web-to-Lead submitted!';
        showToast(msg, '#2e844a');
        if (currentStep < scenes.length) {
          setTimeout(() => nextScene(), 450);
        }
        return;
      }
      if (!e.target.closest('.global-search-wrap')) closeGlobalSearch();
      if (!e.target.closest('#sf-notif-dropdown') && !e.target.closest('.notif-bell-btn')) closeNotifications();
    });

    function showToast(msg, bg) {
      const t = document.getElementById('sf-toast');
      t.textContent = msg;
      t.style.background = bg || '#2e844a';
      t.classList.add('show');
      setTimeout(() => t.classList.remove('show'), 2800);
    }

    document.addEventListener('keydown', (e) => {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) {
        if (e.key === 'Escape') { closeApprovalModal(); closeGlobalSearch(); toggleAppLauncher(false); e.target.blur(); }
        return;
      }
      if (e.key === 'ArrowRight') nextScene();
      else if (e.key === 'ArrowLeft') prevScene();
      else if (e.key === 'p' || e.key === 'P') toggleRail(true);
      else if (e.key === '[') toggleRail(false);
      else if (e.key === 'Escape') { closeApprovalModal(); closeGlobalSearch(); closeNotifications(); toggleAppLauncher(false); }
    });

    goToScene(1);
  `;
}
