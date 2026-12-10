import { DEFAULT_DASHBOARD_WIDGETS } from '../constants/sceneConfig.js';
import { SLDS_ICONS } from '../constants/sldsIcons.js';
import { escapeHtml } from './htmlUtils.js';

const CHART_PALETTE = ['#477be8', '#182a59', '#6ec7c4', '#d4c986', '#8b7be8', '#5ebbff', '#3c7a6b'];

function parseDataLines(dataText, fallback) {
  if (!dataText || !String(dataText).trim()) return fallback;
  const rows = String(dataText)
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const sep = line.includes('|') ? '|' : line.includes(':') ? ':' : ',';
      const idx = line.indexOf(sep);
      if (idx === -1) return { label: line, display: '', num: 1 };
      const label = line.slice(0, idx).trim();
      const display = line.slice(idx + 1).trim();
      const numMatch = display.replace(/,/g, '').match(/-?\d+(\.\d+)?/);
      const num = numMatch ? Math.max(0, parseFloat(numMatch[0])) : 1;
      return { label, display, num };
    });
  return rows.length ? rows : fallback;
}

export function renderChartVisualHTML(
  chartType = 'gauge',
  metricValue = '',
  metricMax = '',
  dataText = ''
) {
  const safeVal = escapeHtml(metricValue || 'IDR 175B');
  const safeMax = escapeHtml(metricMax || '');

  if (chartType === 'kpi') {
    return `
      <div style="text-align:center; padding:12px 6px;">
        <div style="font-size:32px; font-weight:700; color:#0250d9; line-height:1.15;">${safeVal}</div>
        ${safeMax ? `<div style="font-size:12px; color:#5c5c5c; margin-top:6px;">${safeMax}</div>` : ''}
      </div>`;
  }

  if (chartType === 'gauge') {
    const ticks = parseDataLines(dataText, [
      { label: 'IDR 0', num: 0 },
      { label: 'IDR 70B', num: 70 },
      { label: 'IDR 105B', num: 105 },
      { label: safeMax || 'IDR 175B', num: 175 }
    ]);
    const t0 = escapeHtml(ticks[0]?.label || '0');
    const t1 = escapeHtml(ticks[1]?.label || '');
    const t2 = escapeHtml(ticks[2]?.label || '');
    const t3 = escapeHtml(ticks[ticks.length - 1]?.label || safeMax || '100%');
    return `
      <svg viewBox="0 0 210 128" style="width:100%; max-width:210px; height:auto;">
        <path d="M 22 98 A 83 83 0 0 1 188 98" fill="none" stroke="#3c7a6b" stroke-width="11" stroke-linecap="round" />
        <text x="16" y="106" font-size="8" fill="#5c5c5c">${t0}</text>
        <text x="58" y="42" font-size="8" fill="#5c5c5c">${t1}</text>
        <text x="116" y="42" font-size="8" fill="#5c5c5c">${t2}</text>
        <text x="162" y="106" font-size="8" fill="#5c5c5c">${t3}</text>
        <polygon points="105,94 176,97 105,103" fill="#181818" />
        <circle cx="105" cy="98" r="5.5" fill="#181818" />
        <text x="105" y="122" text-anchor="middle" font-size="14" font-weight="700" fill="#2e6f5e">${safeVal}</text>
      </svg>`;
  }

  if (chartType === 'funnel') {
    const rows = parseDataLines(dataText, [
      { label: 'Qualification', display: '2.6M', num: 2.6 },
      { label: 'Proposal', display: '1.8M', num: 1.8 },
      { label: 'Negotiation', display: '1.4M', num: 1.4 },
      { label: 'Discovery', display: '1.0M', num: 1.0 }
    ]).slice(0, 5);
    const colors = ['#5ebbff', '#1b148c', '#0e0a63', '#8b7be8', '#d4c986'];
    const bandH = Math.floor(92 / Math.max(1, rows.length));
    const polys = rows
      .map((r, i) => {
        const y1 = 30 + i * bandH;
        const y2 = y1 + bandH - 2;
        const x1 = 10 + i * 8;
        const x2 = 10 + (i + 1) * 7;
        const fill = colors[i % colors.length];
        const textFill = i === 0 ? '#03234d' : '#fff';
        return `
          <polygon points="${x1},${y1} ${130 - x1},${y1} ${130 - x2},${y2} ${x2},${y2}" fill="${fill}" />
          <text x="65" y="${Math.round((y1 + y2) / 2) + 3}" text-anchor="middle" font-size="8.5" font-weight="700" fill="${textFill}">${escapeHtml(r.display || String(r.num))}</text>`;
      })
      .join('');
    const legend = rows
      .map(
        (r, i) =>
          `<div style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:80px;"><span style="display:inline-block;width:7px;height:7px;background:${colors[i % colors.length]};border-radius:2px;margin-right:4px;"></span>${escapeHtml(r.label)}</div>`
      )
      .join('');
    return `
      <div style="display:flex; align-items:center; gap:8px; width:100%; justify-content:center;">
        <svg viewBox="0 0 130 128" style="width:118px; height:auto; flex-shrink:0;">
          <text x="65" y="12" text-anchor="middle" font-size="8.5" fill="#5c5c5c">${safeMax || 'Sum of Amount'}</text>
          <text x="65" y="24" text-anchor="middle" font-size="10" font-weight="700" fill="#03234d">${safeVal}</text>
          ${polys}
        </svg>
        <div style="font-size:9px; color:#444; line-height:1.7;">${legend}</div>
      </div>`;
  }

  if (chartType === 'donut') {
    const rows = parseDataLines(dataText, [
      { label: 'Call', display: '12', num: 12 },
      { label: 'Meeting', display: '9', num: 9 },
      { label: 'Prep', display: '6', num: 6 },
      { label: 'Email', display: '4', num: 4 }
    ]).slice(0, 6);
    const total = rows.reduce((acc, r) => acc + (r.num || 0), 0) || 1;
    const circ = 2 * Math.PI * 42;
    let offset = 0;
    const arcs = rows
      .map((r, i) => {
        const seg = ((r.num || 0) / total) * circ;
        const arc = `<circle cx="60" cy="60" r="42" fill="none" stroke="${CHART_PALETTE[i % CHART_PALETTE.length]}" stroke-width="18" stroke-dasharray="${seg.toFixed(1)} ${(circ - seg).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" transform="rotate(-90 60 60)" />`;
        offset += seg;
        return arc;
      })
      .join('');
    const legend = rows
      .map(
        (r, i) =>
          `<div style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:80px;"><span style="display:inline-block;width:7px;height:7px;background:${CHART_PALETTE[i % CHART_PALETTE.length]};border-radius:50%;margin-right:4px;"></span>${escapeHtml(r.label)}</div>`
      )
      .join('');
    return `
      <div style="display:flex; align-items:center; gap:10px; width:100%; justify-content:center;">
        <svg viewBox="0 0 120 120" style="width:106px; height:106px; flex-shrink:0;">
          ${arcs}
          <text x="60" y="64" text-anchor="middle" font-size="14" font-weight="700" fill="#03234d">${safeVal || String(Math.round(total))}</text>
        </svg>
        <div style="font-size:9px; color:#444; line-height:1.75;">${legend}</div>
      </div>`;
  }

  if (chartType === 'table') {
    const rows = parseDataLines(dataText, [
      { label: 'AJC Corporation', display: 'IDR 11,577,608,000' },
      { label: 'Displaytech', display: 'IDR 10,197,083,333' },
      { label: 'Homeland Company', display: 'IDR 8,841,666,666' },
      { label: 'Kriya Maju Sejahtera', display: 'IDR 7,366,666,666' }
    ]).slice(0, 6);
    return `
      <table style="width:100%; border-collapse:collapse; font-size:9.5px;">
        <thead>
          <tr style="background:#f3f3f3; color:#444;">
            <th style="text-align:left; padding:4px 6px; border-bottom:1px solid #e5e5e5;">Name</th>
            <th style="text-align:right; padding:4px 6px; border-bottom:1px solid #e5e5e5;">${safeVal || 'Value'}</th>
          </tr>
        </thead>
        <tbody>
          ${rows
            .map(
              (r) =>
                `<tr><td style="padding:5px 6px; border-bottom:1px solid #f0f0f0; color:#0250d9;">${escapeHtml(r.label)}</td><td style="padding:5px 6px; border-bottom:1px solid #f0f0f0; text-align:right; color:#181818;">${escapeHtml(r.display || '—')}</td></tr>`
            )
            .join('')}
        </tbody>
      </table>`;
  }

  if (chartType === 'vbar') {
    const rows = parseDataLines(dataText, [
      { label: 'May', display: '12', num: 12 },
      { label: 'Jun', display: '36', num: 36 },
      { label: 'Jul', display: '31', num: 31 },
      { label: 'Aug', display: '22', num: 22 },
      { label: 'Sep', display: '15', num: 15 }
    ]).slice(0, 7);
    const maxVal = Math.max(...rows.map((r) => r.num || 0), 1);
    const stepX = 152 / Math.max(1, rows.length);
    const barW = Math.min(20, Math.max(10, stepX - 8));
    const bars = rows
      .map((r, i) => {
        const h = Math.max(4, Math.round(((r.num || 0) / maxVal) * 68));
        const x = Math.round(36 + i * stepX + (stepX - barW) / 2);
        const y = 90 - h;
        return `
          <rect x="${x}" y="${y}" width="${barW}" height="${h}" fill="#477be8" rx="1.5" />
          <text x="${x + barW / 2}" y="103" text-anchor="middle" font-size="7.5" fill="#5c5c5c">${escapeHtml(r.label.slice(0, 5))}</text>`;
      })
      .join('');
    return `
      <svg viewBox="0 0 200 116" style="width:100%; max-width:210px; height:auto;">
        <line x1="28" y1="20" x2="192" y2="20" stroke="#ecebea" />
        <line x1="28" y1="55" x2="192" y2="55" stroke="#ecebea" />
        <line x1="28" y1="90" x2="192" y2="90" stroke="#c9c9c9" />
        <text x="24" y="23" text-anchor="end" font-size="8" fill="#5c5c5c">${safeVal || String(Math.round(maxVal))}</text>
        <text x="24" y="58" text-anchor="end" font-size="8" fill="#5c5c5c">${Math.round(maxVal / 2)}</text>
        <text x="24" y="93" text-anchor="end" font-size="8" fill="#5c5c5c">0</text>
        ${bars}
      </svg>`;
  }

  // hbar (Team Leaderboard)
  const rows = parseDataLines(dataText, [
    { label: 'Arif P.', display: '175B', num: 175 },
    { label: 'Zulfa', display: '49B', num: 49 },
    { label: 'Ely', display: '22B', num: 22 }
  ]).slice(0, 5);
  const maxVal = Math.max(...rows.map((r) => r.num || 0), 1);
  const rowH = Math.min(30, Math.floor(96 / Math.max(1, rows.length)));
  const bars = rows
    .map((r, i) => {
      const w = Math.max(22, Math.round(((r.num || 0) / maxVal) * 130));
      const y = 24 + i * rowH;
      const barH = Math.max(14, rowH - 7);
      return `
        <text x="50" y="${y + barH - 4}" text-anchor="end" font-size="8.5" fill="#181818">${escapeHtml(r.label.slice(0, 9))}</text>
        <rect x="56" y="${y}" width="${w}" height="${barH}" fill="#477be8" rx="3" />
        <text x="${56 + w - 4}" y="${y + barH - 4}" text-anchor="end" font-size="8.5" font-weight="700" fill="#fff">${escapeHtml(r.display || String(r.num))}</text>`;
    })
    .join('');

  return `
    <svg viewBox="0 0 200 120" style="width:100%; max-width:210px; height:auto;">
      <text x="112" y="12" text-anchor="middle" font-size="8.5" fill="#5c5c5c">${safeMax || 'Sum of Amount'}</text>
      ${bars}
    </svg>`;
}

export function renderDashboardCardHTML(config = {}, isPreview = false, totalSteps = 1) {
  const tabTitle = escapeHtml(config.tabTitle || 'Sales Rep Dashboard');
  const dashTitle = escapeHtml(config.dashboardTitle || '* Sales Rep Simple Dashboard');
  const asOfText = escapeHtml(config.asOfText || 'As of Dec 10, 2026, 9:59 AM');
  const viewingAs = escapeHtml(config.viewingAs || 'Arif Paulus');
  const cols = Number(config.columns) === 2 ? 2 : 3;
  const widgets =
    Array.isArray(config.widgets) && config.widgets.length
      ? config.widgets
      : DEFAULT_DASHBOARD_WIDGETS;

  const widgetsHtml = widgets
    .map((w) => {
      const hasTarget =
        w.targetStepIdx !== undefined && w.targetStepIdx !== '' && w.targetStepIdx !== null;
      const safeTarget = hasTarget
        ? Math.max(0, Math.min(totalSteps - 1, Number(w.targetStepIdx) || 0))
        : null;
      const linkAttr =
        safeTarget !== null
          ? isPreview
            ? `data-nav-target="${safeTarget}" title="Buka Report (Step ${safeTarget + 1})"`
            : `onclick="goToScene(${safeTarget + 1})" title="Buka Report (Step ${safeTarget + 1})"`
          : isPreview
            ? `data-record-action="View Report: ${escapeHtml(w.title || 'Report')}"`
            : `onclick="showToast('Pilih Target Report Step di Builder untuk membuka Report')"`;
      const span = Math.max(1, Math.min(cols, Number(w.span) || 1));

      return `
        <div class="sf-dash-widget" style="grid-column: span ${span};">
          <div class="sf-dash-w-head">
            <div class="sf-dash-w-title">${escapeHtml(w.title || 'Chart Widget')}</div>
            <div class="sf-dash-w-tools"><span>&#8635;</span><span>&#x2922;</span></div>
          </div>
          <div class="sf-dash-w-body">
            ${renderChartVisualHTML(w.chartType, w.metricValue, w.metricMax, w.dataText)}
          </div>
          <div class="sf-dash-w-foot">
            <a href="javascript:void(0)" class="sf-dash-report-link" ${linkAttr}>${escapeHtml(w.reportLabel || 'View Report')}</a>
            <span style="white-space:nowrap;">${asOfText.slice(0, 18)}</span>
          </div>
        </div>`;
    })
    .join('');

  return `
    <div class="slds-card" style="padding:14px 16px;">
      ${tabTitle ? `<div class="sf-home-tabs"><div class="sf-home-tab active">${tabTitle}</div></div>` : ''}
      <div class="sf-dash-wrap">
        <div class="sf-dash-head">
          <div style="display:flex; align-items:center; gap:10px; min-width:0;">
            <span style="width:32px; height:32px; border-radius:999px; background:#5867e8; display:inline-flex; align-items:center; justify-content:center; flex-shrink:0;">${SLDS_ICONS.dashboard}</span>
            <div style="min-width:0;">
              <div style="font-size:11px; color:#5c5c5c; font-weight:600;">Dashboard</div>
              <div style="font-size:18px; font-weight:600; color:#03234d; line-height:1.2;">${dashTitle}</div>
              <div style="font-size:11px; color:#5c5c5c; margin-top:2px;">${asOfText} &middot; Viewing as ${viewingAs}</div>
            </div>
          </div>
          <div class="sf-dash-pill-group">
            <button type="button" ${isPreview ? 'data-record-action="Open Dashboard"' : `onclick="showToast('Dashboard opened')"`}>Open</button>
            <button type="button" ${isPreview ? 'data-record-action="Refresh Dashboard"' : `onclick="showToast('Dashboard refreshed')"`}>Refresh</button>
            <button type="button" ${isPreview ? 'data-record-action="Subscribe Dashboard"' : `onclick="showToast('Subscribed to Dashboard')"`}>Subscribe</button>
            <button type="button">&#9662;</button>
          </div>
        </div>
        <div class="sf-dash-grid" style="grid-template-columns: repeat(${cols}, minmax(0, 1fr));">
          ${widgetsHtml}
        </div>
      </div>
    </div>`;
}
