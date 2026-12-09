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

    function handleApprovalDecision(stepIdx, decision) {
      const isApproved = decision === 'Approved';
      const badgeCls = isApproved ? 'approval-status-approved' : 'approval-status-rejected';
      document.querySelectorAll('[data-approval-status-badge="' + stepIdx + '"]').forEach(el => {
        el.textContent = decision;
        el.className = 'approval-status-badge ' + badgeCls;
      });
      const commentEl = document.querySelector('[data-approval-comment="' + stepIdx + '"]');
      const commentVal = commentEl ? commentEl.value.trim() : '';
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

    document.addEventListener('click', (e) => {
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
        if (e.key === 'Escape') { closeGlobalSearch(); toggleAppLauncher(false); e.target.blur(); }
        return;
      }
      if (e.key === 'ArrowRight') nextScene();
      else if (e.key === 'ArrowLeft') prevScene();
      else if (e.key === 'p' || e.key === 'P') toggleRail(true);
      else if (e.key === '[') toggleRail(false);
      else if (e.key === 'Escape') { closeGlobalSearch(); toggleAppLauncher(false); }
    });

    goToScene(1);
  `;
}
