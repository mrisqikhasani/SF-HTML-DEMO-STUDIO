/**
 * Single source of truth CSS untuk Salesforce Lightning (SLDS Plus).
 * Dipakai identik oleh Live Preview di Builder maupun file Single HTML hasil export.
 */
export function getSldsStyles(scope = '') {
  const s = scope ? `${scope} ` : '';
  const rootSel = scope || ':root';

  return `
    ${rootSel} {
      --slds-g-color-brand-15: #001e5b;
      --slds-g-color-brand-40: #0250d9;
      --slds-g-color-brand-50: #066afe;
      --slds-g-color-accent-2: #0250d9;
      --slds-g-color-accent-3: #022ac0;
      --slds-g-color-accent-light-1: #edf4ff;
      --slds-g-color-surface-2: #f3f3f3;
      --slds-g-color-on-surface-1: #5c5c5c;
      --slds-g-color-on-surface-3: #03234d;
      --slds-g-color-border-2: #5c5c5c;
      --slds-g-radius-border-3: 0.75rem;
      --slds-g-radius-border-pill: 15rem;
      --slds-g-shadow-1: 0 0 2px rgba(0,0,0,.14), 0 2px 3px rgba(0,0,0,.10);
      --slds-g-shadow-2: 0 0 5px rgba(0,0,0,.12), 0 3px 6px rgba(0,0,0,.08);
      font-family: 'Salesforce Sans', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      font-size: 13px;
      line-height: 1.4;
      color: var(--slds-g-color-on-surface-3);
      background: var(--slds-g-color-surface-2);
      text-align: left;
    }
    ${s}a { color: var(--slds-g-color-accent-2); text-decoration: none; cursor: pointer; }
    ${s}a:hover { text-decoration: underline; }
    ${s}.slds-global-header_container { position: sticky; top: 0; z-index: 40; background: #fff; box-shadow: 0 2px 4px rgba(0,0,0,0.07); }
    ${s}.slds-global-header { display: flex; align-items: center; justify-content: space-between; height: 50px; padding: 0 16px; border-bottom: 1px solid #f0f0f0; }
    ${s}.brand-logo { display: flex; align-items: center; gap: 8px; font-weight: 700; font-size: 15px; color: #032d60; }
    ${s}.global-search-wrap { position: relative; width: 400px; max-width: 42%; }
    ${s}.global-search { width: 100%; height: 32px; border-radius: 6px; border: 1px solid #747474; background: #fff; display: flex; align-items: center; padding: 0 10px; gap: 8px; color: #5c5c5c; font-size: 13px; }
    ${s}.global-search input { border: none; outline: none; flex: 1; font-size: 13px; color: #181818; background: transparent; font-family: inherit; min-width: 0; }
    ${s}.global-search-dropdown { display: none; position: absolute; top: calc(100% + 4px); left: 0; right: 0; background: #fff; border: 1px solid #d8dde6; border-radius: 8px; box-shadow: 0 12px 32px rgba(3,45,96,0.18); z-index: 120; overflow: hidden; }
    ${s}.global-search-dropdown.open { display: block; }
    ${s}.gs-header { padding: 7px 12px; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.4px; color: #5c5c5c; background: #f8fafc; border-bottom: 1px solid #ecebea; }
    ${s}.gs-item { display: flex; align-items: center; gap: 10px; padding: 9px 12px; cursor: pointer; border-bottom: 1px solid #f3f3f3; transition: background 0.12s ease; }
    ${s}.gs-item:last-child { border-bottom: none; }
    ${s}.gs-item:hover { background: #edf4ff; }
    ${s}.gs-icon { width: 28px; height: 28px; border-radius: 6px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
    ${s}.gs-title { font-size: 13px; font-weight: 600; color: #03234d; }
    ${s}.gs-sub { font-size: 11px; color: #5c5c5c; margin-top: 1px; }
    ${s}.waffle-btn { background: transparent; border: none; padding: 6px; border-radius: 6px; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; margin-right: 8px; }
    ${s}.waffle-btn:hover { background: #edf4ff; }
    ${s}.waffle-btn .waffle-grid { margin-right: 0; }
    ${s}.launcher-backdrop { position: fixed; inset: 0; background: rgba(3, 35, 77, 0.45); z-index: 200; display: none; align-items: flex-start; justify-content: center; padding-top: 56px; }
    ${s}.launcher-backdrop.open { display: flex; }
    ${s}.launcher-modal { width: 760px; max-width: 94%; background: #fff; border-radius: 12px; border: 1px solid #d8dde6; box-shadow: 0 20px 50px rgba(3,45,96,0.28); overflow: hidden; }
    ${s}.launcher-head { padding: 14px 18px; border-bottom: 1px solid #e5e5e5; display: flex; align-items: center; justify-content: space-between; }
    ${s}.launcher-title { font-size: 18px; font-weight: 600; color: #03234d; }
    ${s}.launcher-close { width: 28px; height: 28px; border-radius: 6px; border: 1px solid #d8dde6; background: #fff; color: #5c5c5c; font-size: 16px; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; }
    ${s}.launcher-close:hover { background: #f3f3f3; color: #03234d; }
    ${s}.launcher-body { padding: 16px 18px 20px; }
    ${s}.launcher-search { width: 100%; height: 36px; border: 1px solid #747474; border-radius: 6px; display: flex; align-items: center; gap: 8px; padding: 0 12px; margin-bottom: 16px; background: #fff; }
    ${s}.launcher-search input { border: none; outline: none; flex: 1; font-size: 13px; color: #181818; font-family: inherit; }
    ${s}.launcher-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
    ${s}.launcher-card { display: flex; align-items: flex-start; gap: 12px; padding: 12px 14px; border-radius: 10px; border: 1px solid #d8dde6; background: #fff; cursor: pointer; transition: border-color 0.15s ease, box-shadow 0.15s ease, background 0.15s ease; text-align: left; }
    ${s}.launcher-card:hover { border-color: #0176d3; background: #f4f9ff; box-shadow: 0 4px 12px rgba(1,118,211,0.12); }
    ${s}.launcher-app-icon { width: 40px; height: 40px; border-radius: 10px; display: flex; align-items: center; justify-content: center; color: #fff; font-weight: 700; font-size: 15px; flex-shrink: 0; }
    ${s}.launcher-app-name { font-size: 14px; font-weight: 700; color: #0176d3; }
    ${s}.launcher-app-desc { font-size: 12px; color: #5c5c5c; margin-top: 2px; line-height: 1.35; }
    ${s}.slds-page-toast { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; padding: 12px 16px; border-radius: 10px; margin-bottom: 12px; color: #fff; box-shadow: 0 6px 18px rgba(0,0,0,0.16); }
    ${s}.slds-page-toast.toast-success { background: #2e844a; border: 1px solid #246b3b; }
    ${s}.slds-page-toast.toast-error { background: #ba0517; border: 1px solid #8e030f; }
    ${s}.slds-page-toast.toast-warning { background: #dd7a01; border: 1px solid #b56200; }
    ${s}.slds-toast-title { font-size: 14px; font-weight: 700; line-height: 1.3; }
    ${s}.slds-toast-msg { font-size: 12.5px; opacity: 0.95; margin-top: 2px; }
    ${s}.slds-validation-box { margin-top: 10px; background: rgba(255,255,255,0.14); border: 1px solid rgba(255,255,255,0.28); border-radius: 8px; padding: 8px 12px; }
    ${s}.slds-validation-item { font-size: 12px; line-height: 1.5; display: flex; gap: 6px; align-items: baseline; }
    ${s}.slds-validation-field { font-weight: 700; text-decoration: underline; white-space: nowrap; }
    ${s}.slds-toast-close { background: rgba(255,255,255,0.18); border: none; color: #fff; width: 24px; height: 24px; border-radius: 6px; cursor: pointer; font-size: 14px; flex-shrink: 0; }
    ${s}.slds-toast-close:hover { background: rgba(255,255,255,0.3); }
    ${s}.global-actions { display: flex; align-items: center; gap: 10px; }
    ${s}.global-actions span { display: inline-flex; align-items: center; }
    ${s}.avatar-circle { width: 30px; height: 30px; border-radius: 50%; background: #0250d9; color: #fff; font-weight: 700; font-size: 11px; display: flex; align-items: center; justify-content: center; letter-spacing: 0.4px; }
    ${s}.slds-context-bar { display: flex; align-items: center; height: 40px; background: #fff; padding: 0 16px; border-bottom: 2px solid #0176d3; }
    ${s}.waffle-grid { display: grid; grid-template-columns: repeat(3, 4px); gap: 3px; margin-right: 12px; }
    ${s}.waffle-grid span { width: 4px; height: 4px; border-radius: 50%; background: #747474; display: block; }
    ${s}.app-title { font-size: 17px; font-weight: 500; color: #03234d; margin-right: 24px; white-space: nowrap; }
    ${s}.nav-tabs { display: flex; height: 100%; gap: 4px; }
    ${s}.nav-tab { display: flex; align-items: center; padding: 0 14px; font-size: 13px; font-weight: 500; color: #444; position: relative; cursor: pointer; border-radius: 4px 4px 0 0; }
    ${s}.nav-tab.slds-is-active { color: #0250d9; font-weight: 600; background: #edf4ff; }
    ${s}.nav-tab.slds-is-active::after { content: ""; position: absolute; bottom: 0; left: 0; right: 0; height: 3px; background: #0250d9; }
    ${s}.workspace { position: relative; padding: 14px 16px; max-width: 1280px; width: 100%; margin: 0 auto; }
    ${s}.highlights-panel { background: #fff; border-radius: 0.75rem; padding: 16px; margin-bottom: 12px; border: 1px solid #e0e5ee; box-shadow: var(--slds-g-shadow-1); }
    ${s}.highlights-top { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; }
    ${s}.entity-header { display: flex; align-items: center; gap: 12px; }
    ${s}.entity-icon { width: 38px; height: 38px; border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
    ${s}.entity-label { font-size: 12px; color: #5c5c5c; }
    ${s}.entity-title { font-size: 20px; font-weight: 600; color: #03234d; line-height: 1.25; }
    ${s}.btn-group { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
    ${s}.slds-btn { height: 32px; padding: 0 14px; font-size: 12px; font-weight: 600; border-radius: 15rem; border: 1px solid #747474; background: #fff; color: #0250d9; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; white-space: nowrap; }
    ${s}.slds-btn:hover { background: #f3f7ff; }
    ${s}.slds-btn-brand { background: #066afe; border-color: #066afe; color: #fff; }
    ${s}.slds-btn-brand:hover { background: #0250d9; }
    ${s}.highlights-fields { display: flex; flex-wrap: wrap; gap: 16px 32px; margin-top: 14px; padding-top: 12px; border-top: 1px solid #e5e5e5; }
    ${s}.hl-field-label { font-size: 11px; color: #5c5c5c; }
    ${s}.hl-field-val { font-size: 13px; color: #03234d; font-weight: 500; margin-top: 2px; }
    ${s}.path-card { background: #fff; border-radius: 0.75rem; padding: 10px 14px; margin-bottom: 12px; border: 1px solid #e0e5ee; box-shadow: var(--slds-g-shadow-1); display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
    ${s}.path-track-wrap { display: flex; align-items: center; gap: 8px; flex: 1; min-width: 360px; }
    ${s}.path-coach-btn { width: 28px; height: 28px; border-radius: 999px; border: 1px solid #c9c9c9; background: #fff; color: #5c5c5c; display: inline-flex; align-items: center; justify-content: center; font-size: 11px; flex-shrink: 0; cursor: pointer; }
    ${s}.path-coach-btn:hover { background: #f3f3f3; color: #032d60; }
    ${s}.path-steps { display: flex; flex: 1; align-items: center; min-width: 0; }
    ${s}.path-step { flex: 1; min-width: 0; height: 32px; display: flex; align-items: center; justify-content: center; gap: 5px; font-size: 12px; font-weight: 600; background: #ecebea; color: #444; padding: 0 14px 0 20px; margin-left: -7px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 50%, calc(100% - 12px) 100%, 0 100%, 12px 50%); transition: filter 0.15s ease; cursor: pointer; }
    ${s}.path-step:hover { filter: brightness(0.96); }
    ${s}.path-step:first-child { margin-left: 0; padding: 0 14px 0 12px; border-radius: 16px 0 0 16px; clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 50%, calc(100% - 12px) 100%, 0 100%); }
    ${s}.path-step:last-child { padding: 0 12px 0 20px; border-radius: 0 16px 16px 0; clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%, 12px 50%); }
    ${s}.path-step:only-child { margin-left: 0; padding: 0 14px; border-radius: 16px; clip-path: none; }
    ${s}.path-step.complete { background: #45c65a; color: #fff; }
    ${s}.path-step.current { background: #032d60; color: #fff; font-weight: 700; }
    ${s}.path-step-label { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    ${s}.path-check { flex-shrink: 0; display: inline-flex; align-items: center; }
    ${s}.record-grid { display: grid; grid-template-columns: minmax(0, 2.2fr) minmax(0, 1fr); gap: 12px; align-items: start; }
    ${s}.slds-card { background: #fff; border-radius: 0.75rem; border: 1px solid #e0e5ee; box-shadow: var(--slds-g-shadow-1); padding: 16px; }
    ${s}.sub-tabs { display: flex; gap: 20px; border-bottom: 1px solid #d8dde6; margin-bottom: 16px; flex-wrap: wrap; }
    ${s}.sub-tab { padding-bottom: 8px; font-size: 13px; font-weight: 600; color: #5c5c5c; position: relative; cursor: pointer; user-select: none; }
    ${s}.sub-tab:hover { color: #0250d9; }
    ${s}.sub-tab.active { color: #03234d; }
    ${s}.sub-tab.active::after { content: ""; position: absolute; bottom: -1px; left: 0; right: 0; height: 3px; background: #0250d9; }
    ${s}.sub-tab-panel { display: none; }
    ${s}.sub-tab-panel.active { display: block; }
    ${s}.section-bar { background: #f3f3f3; padding: 6px 12px; border-radius: 6px; font-size: 13px; font-weight: 600; color: #03234d; margin: 14px 0 10px; }
    ${s}.field-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px 24px; }
    ${s}.field-item { border-bottom: 1px solid #e5e5e5; padding-bottom: 5px; }
    ${s}.field-label { font-size: 11px; font-weight: 600; color: #5c5c5c; }
    ${s}.field-value { font-size: 13px; color: #181818; margin-top: 2px; line-height: 1.4; }
    ${s}.slds-table { width: 100%; border-collapse: collapse; }
    ${s}.slds-table th { text-align: left; padding: 8px 12px; background: #f3f3f3; font-size: 12px; font-weight: 700; color: #2e2e2e; border-bottom: 1px solid #d8dde6; }
    ${s}.slds-table td { padding: 10px 12px; border-bottom: 1px solid #ecebea; font-size: 13px; }
    ${s}.timeline-item { display: flex; gap: 12px; padding: 10px 0; border-bottom: 1px solid #ecebea; }
    ${s}.timeline-item:last-child { border-bottom: none; }
    ${s}.tl-badge { width: 28px; height: 28px; border-radius: 50%; flex-shrink: 0; display: flex; align-items: center; justify-content: center; color: #fff; font-size: 12px; }
    ${s}.sf-act-card { padding: 12px 14px; }
    ${s}.sf-act-card .sub-tabs { gap: 16px; margin-bottom: 10px; }
    ${s}.sf-act-card .sub-tab { font-size: 12px; padding-bottom: 6px; }
    ${s}.sf-act-pills { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; margin-bottom: 10px; }
    ${s}.sf-act-pill { display: inline-flex; align-items: center; height: 26px; border-radius: 999px; border: 1px solid #969492; background: #fff; overflow: hidden; }
    ${s}.sf-act-pill-icon { padding: 0 6px 0 4px; height: 100%; display: inline-flex; align-items: center; justify-content: center; cursor: pointer; }
    ${s}.sf-act-pill-icon:hover { background: #f3f7ff; }
    ${s}.sf-act-circle { width: 18px; height: 18px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; }
    ${s}.sf-act-circle svg { width: 11px; height: 11px; }
    ${s}.sf-act-pill-drop { padding: 0 7px; height: 100%; border-left: 1px solid #969492; display: inline-flex; align-items: center; justify-content: center; font-size: 9px; color: #0250d9; cursor: pointer; }
    ${s}.sf-act-pill-drop:hover { background: #edf4ff; }
    ${s}.sf-act-filters { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; margin-bottom: 6px; }
    ${s}.sf-act-filter-text { font-size: 11px; color: #5c5c5c; line-height: 1.35; }
    ${s}.sf-act-gear-btn { width: 26px; height: 26px; border-radius: 50%; background: #2b5bf5; border: none; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; cursor: pointer; }
    ${s}.sf-act-gear-btn svg { fill: #fff; width: 13px; height: 13px; }
    ${s}.sf-act-links { display: flex; justify-content: flex-end; gap: 5px; font-size: 11px; font-weight: 600; color: #0250d9; margin-bottom: 8px; }
    ${s}.sf-act-group-bar { display: flex; align-items: center; justify-content: space-between; background: #f3f3f3; border-radius: 6px; padding: 5px 10px; margin: 6px 0 6px; font-size: 11.5px; font-weight: 600; color: #03234d; }
    ${s}.sf-act-group-left { display: flex; align-items: center; gap: 6px; }
    ${s}.sf-act-group-right { font-size: 11px; font-weight: 500; color: #5c5c5c; }
    ${s}.sf-act-row { display: flex; align-items: stretch; gap: 8px; padding: 4px 0 8px; }
    ${s}.sf-act-rail { display: flex; align-items: flex-start; gap: 4px; flex-shrink: 0; }
    ${s}.sf-act-chev { font-size: 11px; color: #5c5c5c; margin-top: 3px; width: 8px; text-align: center; }
    ${s}.sf-act-icon-col { display: flex; flex-direction: column; align-items: center; align-self: stretch; }
    ${s}.sf-act-line { width: 1.5px; flex: 1; min-height: 16px; margin-top: 3px; border-radius: 2px; opacity: 0.65; }
    ${s}.sf-act-body { flex: 1; min-width: 0; }
    ${s}.sf-act-head { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
    ${s}.sf-act-title-wrap { display: flex; align-items: center; gap: 6px; min-width: 0; }
    ${s}.sf-act-title { font-size: 12px; font-weight: 600; color: #0250d9; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    ${s}.sf-act-meta { display: flex; align-items: center; gap: 5px; flex-shrink: 0; }
    ${s}.sf-act-date { font-size: 11px; color: #5c5c5c; white-space: nowrap; }
    ${s}.sf-act-date.overdue { color: #8e030f; font-weight: 700; }
    ${s}.sf-act-row-drop { width: 18px; height: 18px; border-radius: 50%; border: 1px solid #969492; background: #fff; color: #0250d9; font-size: 8px; display: inline-flex; align-items: center; justify-content: center; cursor: pointer; flex-shrink: 0; }
    ${s}.sf-act-sub { font-size: 11px; color: #5c5c5c; margin-top: 2px; line-height: 1.35; }
    ${s}.sf-act-viewmore { display: flex; justify-content: center; margin: 2px 0 8px; }
    ${s}.sf-act-viewmore-btn { height: 24px; padding: 0 14px; border-radius: 999px; border: 1px solid #969492; background: #fff; color: #0250d9; font-size: 11px; font-weight: 600; cursor: pointer; }
    ${s}.sf-act-viewmore-btn:hover { background: #edf4ff; }
    ${s}.demo-hotspot { outline: 2px solid #066afe !important; outline-offset: 2px; border-radius: 6px; background-color: rgba(6,106,254,0.08) !important; color: #0250d9 !important; animation: sfPulseRing 1.8s infinite; cursor: pointer !important; display: inline-block; }
    @keyframes sfPulseRing {
      0% { box-shadow: 0 0 0 0 rgba(6,106,254,0.55); }
      70% { box-shadow: 0 0 0 9px rgba(6,106,254,0); }
      100% { box-shadow: 0 0 0 0 rgba(6,106,254,0); }
    }
    ${s}.placed-hotspot { position: absolute; transform: translate(-50%, -50%); z-index: 60; cursor: pointer; }
    ${s}.placed-hotspot-box { width: 100%; height: 100%; border-radius: 6px; border: 2px solid #066afe; background: rgba(6,106,254,0.08); animation: sfPulseRing 1.8s infinite; transition: background 0.15s ease; }
    ${s}.placed-hotspot:hover .placed-hotspot-box { background: rgba(6,106,254,0.16); }
    ${s}.placed-hotspot-dot { width: 26px; height: 26px; border-radius: 999px; background: radial-gradient(circle at 35% 35%, #38bdf8 0%, #0176d3 70%, #032d60 100%); border: 2.5px solid #fff; box-shadow: 0 3px 10px rgba(1,118,211,0.45); display: flex; align-items: center; justify-content: center; color: #fff; font-size: 11px; font-weight: 700; position: relative; }
    ${s}.placed-hotspot-dot::after { content: ""; position: absolute; inset: -6px; border-radius: 999px; border: 2px solid rgba(1,118,211,0.55); animation: sfPulseRing 1.8s infinite; }
    ${s}.placed-hotspot-tip { position: absolute; left: 50%; bottom: calc(100% + 8px); transform: translateX(-50%); background: #03234d; color: #fff; font-size: 11px; font-weight: 600; padding: 4px 10px; border-radius: 6px; white-space: nowrap; box-shadow: 0 4px 12px rgba(0,0,0,0.22); pointer-events: none; opacity: 0; transition: opacity 0.15s ease; }
    ${s}.placed-hotspot:hover .placed-hotspot-tip { opacity: 0.96; }

    /* Notifications Bell & Dropdown Overlay */
    ${s}.notif-bell-btn { position: relative; }
    // CSS
    ${s}.notif-bell-btn {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      cursor: pointer;
      transition: background-color 0.15s ease;
    }
    ${s}.notif-bell-btn:hover {
      background-color: #f3f3f3;
    }
    ${s}.notif-bell-body {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 20px;
      height: 20px;
    }
    ${s}.notif-badge {
      position: absolute;
      top: -6px;
      right: -7px;
      min-width: 18px;
      height: 18px;
      padding: 0 5px;
      border-radius: 1rem;
      background-color: #ea001e;
      color: #ffffff;
      font-style: normal;
      font-size: 10px;
      font-weight: 700;
      line-height: 1;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 0 0 1.5px #ffffff;
      z-index: 2;
    }
    ${s}.notif-badge { position: absolute; top: 1px; right: 1px; min-width: 16px; height: 16px; padding: 0 4px; border-radius: 999px; background: #ea001e; color: #fff; font-size: 10px; font-weight: 700; display: inline-flex; align-items: center; justify-content: center; border: 1.5px solid #fff; line-height: 1; }
    ${s}.notif-dropdown { position: absolute; top: 46px; right: 16px; width: 370px; max-width: calc(100% - 32px); background: #fff; border: 1px solid #c9c9c9; border-radius: 10px; box-shadow: 0 12px 32px rgba(3,35,77,0.22); z-index: 95; overflow: hidden; }
    ${s}.notif-dropdown-header { display: flex; align-items: center; justify-content: space-between; padding: 12px 16px; border-bottom: 1px solid #e5e5e5; background: #fafaf9; }
    ${s}.notif-dropdown-title { font-size: 14px; font-weight: 700; color: #03234d; }
    ${s}.notif-mark-btn { background: none; border: none; color: #0250d9; font-size: 11.5px; font-weight: 600; cursor: pointer; }
    ${s}.notif-mark-btn:hover { text-decoration: underline; }
    ${s}.notif-list { max-height: 360px; overflow-y: auto; }
    ${s}.notif-item { display: flex; align-items: flex-start; gap: 11px; padding: 12px 16px; border-bottom: 1px solid #f0f0f0; cursor: pointer; transition: background 0.15s; text-align: left; width: 100%; background: #fff; border-left: none; border-right: none; border-top: none; }
    ${s}.notif-item.unread { background: #edf4ff; }
    ${s}.notif-item:hover { background: #e2eeff; }
    ${s}.notif-item-icon { width: 30px; height: 30px; border-radius: 6px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; margin-top: 2px; }
    ${s}.notif-item-body { flex: 1; min-width: 0; }
    ${s}.notif-item-title { font-size: 12.5px; font-weight: 700; color: #03234d; line-height: 1.35; }
    ${s}.notif-item-desc { font-size: 11.5px; color: #444; margin-top: 2px; line-height: 1.4; }
    ${s}.notif-item-time { font-size: 10.5px; color: #706e6b; margin-top: 4px; }
    ${s}.notif-unread-dot { width: 8px; height: 8px; border-radius: 999px; background: #0176d3; flex-shrink: 0; margin-top: 6px; }

    /* Salesforce Approval Request Page */
    // ${s}.approval-status-badge { display: inline-flex; align-items: center; gap: 6px; padding: 3px 10px; border-radius: 999px; font-size: 11.5px; font-weight: 700; letter-spacing: 0.2px; }
    // ${s}.approval-status-pending { background: #fef3c7; color: #92400e; border: 1px solid #fcd34d; }
    // ${s}.approval-status-approved { background: #dcfce7; color: #166534; border: 1px solid #86efac; }
    // ${s}.approval-status-rejected { background: #fee2e2; color: #991b1b; border: 1px solid #fca5a5; }
    ${s}.approval-review-card { padding: 16px 20px; }
    ${s}.approval-comment-box { width: 100%; min-height: 82px; border: 1px solid #c9c9c9; border-radius: 8px; padding: 10px 12px; font-family: inherit; font-size: 12.5px; color: #181818; resize: vertical; outline: none; margin-top: 6px; }
    ${s}.approval-comment-box:focus { border-color: #0250d9; box-shadow: 0 0 0 2px rgba(2,80,217,0.14); }
    ${s}.approval-decision-row { display: flex; gap: 8px; margin-top: 12px; }
    ${s}.approval-btn-approve { flex: 1; height: 34px; border-radius: 999px; background: #2e844a; border: 1px solid #2e844a; color: #fff; font-size: 12.5px; font-weight: 700; cursor: pointer; transition: background 0.15s; }
    ${s}.approval-btn-approve:hover { background: #23693a; }
    ${s}.approval-btn-reject { flex: 1; height: 34px; border-radius: 999px; background: #fff; border: 1px solid #ba0517; color: #ba0517; font-size: 12.5px; font-weight: 700; cursor: pointer; transition: background 0.15s; }
    ${s}.approval-btn-reject:hover { background: #fef2f2; }
    ${s}.approval-history-table { width: 100%; border-collapse: collapse; font-size: 12px; }
    ${s}.approval-history-table th { text-align: left; padding: 8px 12px; background: #fafaf9; border-bottom: 1px solid #e5e5e5; color: #5c5c5c; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.3px; }
    ${s}.approval-history-table td { padding: 10px 12px; border-bottom: 1px solid #f0f0f0; color: #181818; vertical-align: top; }

    /* Salesforce SLDS Plus Approval Modal (Submit / Approve / Reject) */
    ${s}.sf-modal-backdrop { position: fixed; inset: 0; background: rgba(3, 35, 77, 0.48); display: none; align-items: center; justify-content: center; z-index: 10005; padding: 24px; }
    ${s}.sf-modal-backdrop.open { display: flex; }
    ${s}.sf-modal-shell { position: relative; width: 640px; max-width: 100%; background: #fff; border-radius: 14px; box-shadow: 0 20px 54px rgba(3, 35, 77, 0.34); overflow: visible; animation: sfModalPop 0.16s ease-out; }
    @keyframes sfModalPop { from { opacity: 0; transform: translateY(8px) scale(0.985); } to { opacity: 1; transform: translateY(0) scale(1); } }
    ${s}.sf-modal-close-fab { position: absolute; top: -38px; right: 0; width: 32px; height: 32px; border-radius: 999px; border: 1px solid #d8dde6; background: #fff; color: #0b5cab; font-size: 18px; font-weight: 600; display: inline-flex; align-items: center; justify-content: center; cursor: pointer; box-shadow: 0 4px 12px rgba(0,0,0,0.18); transition: background 0.15s; }
    ${s}.sf-modal-close-fab:hover { background: #edf4ff; }
    ${s}.sf-modal-header { padding: 18px 24px 16px; border-bottom: 1px solid #e5e5e5; text-align: center; }
    ${s}.sf-modal-title { font-size: 20px; font-weight: 500; color: #03234d; line-height: 1.25; }
    ${s}.sf-modal-body { padding: 20px 28px 22px; }
    ${s}.sf-modal-label { display: block; font-size: 12.5px; font-weight: 600; color: #2e2e2e; margin-bottom: 6px; }
    ${s}.sf-modal-textarea { width: 100%; min-height: 210px; border: 1px solid #747474; border-radius: 8px; padding: 12px 14px; font-family: inherit; font-size: 13px; color: #181818; resize: vertical; outline: none; line-height: 1.5; }
    ${s}.sf-modal-textarea:focus { border-color: #0176d3; box-shadow: 0 0 0 2px rgba(1,118,211,0.18); }
    ${s}.sf-modal-footer { padding: 14px 28px 18px; border-top: 1px solid #e5e5e5; display: flex; align-items: center; justify-content: flex-end; gap: 10px; background: #fafaf9; border-radius: 0 0 14px 14px; }
    ${s}.sf-modal-btn-cancel { height: 34px; padding: 0 18px; border-radius: 999px; border: 1px solid #747474; background: #fff; color: #0250d9; font-size: 13px; font-weight: 600; cursor: pointer; }
    ${s}.sf-modal-btn-cancel:hover { background: #f3f3f3; }
    ${s}.sf-modal-btn-submit { height: 34px; padding: 0 20px; border-radius: 999px; border: 1px solid #0250d9; background: #0250d9; color: #fff; font-size: 13px; font-weight: 600; cursor: pointer; }
    ${s}.sf-modal-btn-submit:hover { background: #0144b5; }
    ${s}.sf-modal-btn-submit.is-reject { background: #ba0517; border-color: #ba0517; }
    ${s}.sf-modal-btn-submit.is-reject:hover { background: #8e030f; }

    /* Submit for Approval Component Card */
    ${s}.sf-submit-approval-card { padding: 0; overflow: hidden; }
    ${s}.sf-submit-approval-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 12px 16px; border-bottom: 1px solid #e5e5e5; background: #fafaf9; }
    ${s}.sf-submit-approval-body { padding: 14px 16px; font-size: 12px; color: #5c5c5c; }

    /* Home Today's Tasks & Events (Exact SLDS Plus) */
    ${s}.sf-home-grid { display: grid; grid-template-columns: 2.15fr 1fr; gap: 16px; align-items: start; }
    ${s}.sf-home-tabs { display: flex; gap: 20px; border-bottom: 1px solid #e5e5e5; margin: -4px 0 14px; }
    ${s}.sf-home-tab { padding: 8px 2px 10px; font-size: 13px; font-weight: 700; color: #5c5c5c; border-bottom: 2.5px solid transparent; cursor: pointer; }
    ${s}.sf-home-tab.active { color: #0250d9; border-bottom-color: #0250d9; }
    ${s}.sf-home-subcard { border: 1px solid #d8dde6; border-radius: 12px; background: #fff; overflow: hidden; margin-bottom: 14px; }
    ${s}.sf-home-subcard:last-child { margin-bottom: 0; }
    ${s}.sf-home-subcard-head { display: flex; align-items: center; justify-content: space-between; padding: 14px 16px 8px; }
    ${s}.sf-home-subcard-title { font-size: 16px; font-weight: 500; color: #03234d; }
    ${s}.sf-home-drop-circle { width: 28px; height: 28px; border-radius: 999px; border: 1px solid #747474; background: #fff; color: #0250d9; display: inline-flex; align-items: center; justify-content: center; font-size: 10px; cursor: pointer; }
    ${s}.sf-home-task-row { display: flex; align-items: flex-start; gap: 10px; padding: 8px 16px 14px; }
    ${s}.sf-home-task-check { width: 16px; height: 16px; border: 1.5px solid #747474; border-radius: 4px; background: #fff; flex-shrink: 0; margin-top: 2px; }
    ${s}.sf-home-task-link { color: #0250d9; font-size: 12.5px; text-decoration: none; border-bottom: 1px dotted #0250d9; cursor: pointer; }
    ${s}.sf-home-task-link:hover { border-bottom-style: solid; }
    ${s}.sf-home-subcard-foot { border-top: 1px solid #e5e5e5; padding: 10px 16px; display: flex; justify-content: center; }
    ${s}.sf-home-pill-btn { height: 28px; padding: 0 16px; border-radius: 999px; border: 1px solid #747474; background: #fff; color: #0250d9; font-size: 12px; font-weight: 600; cursor: pointer; }
    ${s}.sf-home-pill-btn:hover { background: #edf4ff; }

    /* Embedded Salesforce Dashboard */
    ${s}.sf-dash-wrap { border: 1px solid #e5e5e5; border-radius: 10px; background: #fafaf9; padding: 14px; }
    ${s}.sf-dash-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; flex-wrap: wrap; margin-bottom: 14px; }
    ${s}.sf-dash-pill-group { display: inline-flex; border: 1px solid #969492; border-radius: 999px; overflow: hidden; background: #fff; }
    ${s}.sf-dash-pill-group button { height: 28px; padding: 0 12px; border: none; border-right: 1px solid #d8dde6; background: #fff; color: #0250d9; font-size: 11.5px; font-weight: 600; cursor: pointer; }
    ${s}.sf-dash-pill-group button:last-child { border-right: none; padding: 0 10px; }
    ${s}.sf-dash-pill-group button:hover { background: #edf4ff; }
    ${s}.sf-dash-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
    ${s}.sf-dash-widget { background: #fff; border: 1px solid #d8dde6; border-radius: 10px; padding: 12px; display: flex; flex-direction: column; justify-content: space-between; min-height: 215px; box-shadow: 0 1px 3px rgba(0,0,0,0.04); }
    ${s}.sf-dash-w-head { display: flex; align-items: center; justify-content: space-between; gap: 6px; margin-bottom: 8px; }
    ${s}.sf-dash-w-title { font-size: 12.5px; font-weight: 600; color: #03234d; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    ${s}.sf-dash-w-tools { font-size: 11px; color: #0250d9; display: flex; gap: 6px; opacity: 0.75; }
    ${s}.sf-dash-w-body { flex: 1; display: flex; align-items: center; justify-content: center; overflow: hidden; }
    ${s}.sf-dash-w-foot { display: flex; align-items: center; justify-content: space-between; gap: 6px; margin-top: 8px; padding-top: 6px; border-top: 1px solid #f3f3f3; font-size: 10px; color: #5c5c5c; }
    ${s}.sf-dash-report-link { color: #0250d9; font-size: 10.5px; font-weight: 600; text-decoration: none; cursor: pointer; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    ${s}.sf-dash-report-link:hover { text-decoration: underline; }

    /* Salesforce Report Page */
    ${s}.sf-report-kpis { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; padding: 14px 20px; border-top: 1px solid #ecebea; margin-top: 12px; }
    ${s}.sf-report-kpi-label { font-size: 11px; color: #5c5c5c; font-weight: 600; }
    ${s}.sf-report-kpi-val { font-size: 18px; font-weight: 700; color: #03234d; margin-top: 2px; }
    ${s}.sf-report-chart-box { background: #fff; border: 1px solid #e5e5e5; border-radius: 12px; padding: 16px 20px; margin-bottom: 16px; display: flex; align-items: center; justify-content: center; min-height: 190px; }
  `;
}
