import { DEFAULT_DASHBOARD_WIDGETS } from '../constants/sceneConfig.js';
import { SLDS_ICONS } from '../constants/sldsIcons.js';
import { escapeHtml } from './htmlUtils.js';

const CHART_PALETTE = ['#477be8', '#182a59', '#6ec7c4', '#d4c986', '#8b7be8', '#5ebbff', '#3c7a6b'];

/**
 * Parses human-friendly numbers like "IDR 175B", "$2.6M", "450K", "1,250,000", "68%"
 * into comparable numeric values so Gauge, Funnel, Donut, and Bars scale accurately.
 */
export function parseSmartNumber(raw) {
  if (raw === null || raw === undefined) return NaN;
  const str = String(raw).trim();
  if (!str) return NaN;
  const cleaned = str.replace(/,/g, '');
  const match = cleaned.match(/(-?\d+(?:\.\d+)?)\s*([kKmMbBtT])?/);
  if (!match) return NaN;
  let num = parseFloat(match[1]);
  const suffix = (match[2] || '').toUpperCase();
  if (suffix === 'K') num *= 1e3;
  else if (suffix === 'M') num *= 1e6;
  else if (suffix === 'B') num *= 1e9;
  else if (suffix === 'T') num *= 1e12;
  return num;
}

function formatCompactNum(n) {
  if (!Number.isFinite(n)) return '0';
  const abs = Math.abs(n);
  if (abs >= 1e12) return `${+(n / 1e12).toFixed(1)}T`;
  if (abs >= 1e9) return `${+(n / 1e9).toFixed(1)}B`;
  if (abs >= 1e6) return `${+(n / 1e6).toFixed(1)}M`;
  if (abs >= 1e3) return `${+(n / 1e3).toFixed(1)}K`;
  return String(Math.round(n * 10) / 10);
}

function parseDataLines(dataText, fallback) {
  if (!dataText || !String(dataText).trim()) return fallback;
  const rows = String(dataText)
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const sep = line.includes('|') ? '|' : line.includes(':') ? ':' : ',';
      const parts = line.split(sep).map((p) => p.trim());
      if (parts.length === 1) {
        const parsed = parseSmartNumber(parts[0]);
        return { label: parts[0], display: parts[0], cells: parts, num: Number.isNaN(parsed) ? 0 : Math.max(0, parsed) };
      }
      const label = parts[0];
      const display = parts[parts.length - 1];
      const parsed = parseSmartNumber(display);
      const fallbackParsed = parseSmartNumber(label);
      const num = !Number.isNaN(parsed)
        ? Math.max(0, parsed)
        : !Number.isNaN(fallbackParsed)
          ? Math.max(0, fallbackParsed)
          : 0;
      return { label, display, cells: parts, num };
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
    const trendLine = String(dataText || '')
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean)[0];
    const isNeg = trendLine && trendLine.startsWith('-');
    const trendBadge = trendLine
      ? `<div style="display:inline-block; margin-top:8px; padding:2px 10px; border-radius:999px; font-size:10.5px; font-weight:700; background:${isNeg ? '#fee2e2' : '#dcfce7'}; color:${isNeg ? '#991b1b' : '#166534'};">${escapeHtml(trendLine)}</div>`
      : '';
    return `
      <div style="text-align:center; padding:12px 6px;">
        <div style="font-size:32px; font-weight:700; color:#0250d9; line-height:1.15;">${safeVal}</div>
        ${safeMax ? `<div style="font-size:12px; color:#5c5c5c; margin-top:6px;">${safeMax}</div>` : ''}
        ${trendBadge}
      </div>`;
  }

  if (chartType === 'gauge') {
    const ticks = parseDataLines(dataText, [
      { label: 'IDR 0', num: 0 },
      { label: 'IDR 70B', num: 70e9 },
      { label: 'IDR 105B', num: 105e9 },
      { label: safeMax || 'IDR 175B', num: 175e9 }
    ]);

    const tickNums = ticks.map((t) => {
      const fromLbl = parseSmartNumber(t.label);
      return !Number.isNaN(fromLbl) && fromLbl > 0 ? fromLbl : t.num;
    });
    const minVal = tickNums.length ? Math.min(...tickNums, 0) : 0;
    const maxFromTicks = tickNums.length ? Math.max(...tickNums) : NaN;
    const maxFromProp = parseSmartNumber(metricMax);
    const maxCandidates = [maxFromTicks, maxFromProp].filter((v) => !Number.isNaN(v) && v > minVal);
    const maxVal = maxCandidates.length ? Math.max(...maxCandidates) : 100;

    const currentParsed = parseSmartNumber(metricValue);
    const currentVal = !Number.isNaN(currentParsed) ? currentParsed : maxVal * 0.65;
    const ratio = Math.max(0, Math.min(1, (currentVal - minVal) / (maxVal - minVal || 1)));

    // Semi-circle arc: left (180 deg) -> top (90 deg) -> right (0 deg)
    // Rotate needle starting from left (-180 deg) clockwise by ratio * 180 deg
    const angleDeg = ratio * 180;
    const cx = 105;
    const cy = 96;
    const r = 78;
    const arcLen = Math.PI * r; // half circumference
    const activeLen = ratio * arcLen;

    // Color of active gauge arc based on progress ratio
    const arcColor = ratio < 0.35 ? '#ea580c' : ratio < 0.7 ? '#eab308' : '#2e844a';

    // Position tick labels dynamically along outer arc
    const tickLabelsSvg = ticks
      .slice(0, 5)
      .map((t, idx, arr) => {
        const frac = arr.length === 1 ? 0.5 : idx / (arr.length - 1);
        const rad = Math.PI * (1 - frac); // PI (left) to 0 (right)
        const lx = cx + Math.cos(rad) * (r + 14);
        const ly = cy - Math.sin(rad) * (r + 12);
        const anchor = frac < 0.25 ? 'start' : frac > 0.75 ? 'end' : 'middle';
        return `<text x="${lx.toFixed(1)}" y="${(ly + 3).toFixed(1)}" text-anchor="${anchor}" font-size="7.5" fill="#5c5c5c">${escapeHtml(t.label)}</text>`;
      })
      .join('');

    return `
      <svg viewBox="0 0 210 130" style="width:100%; max-width:215px; height:auto;">
        <path d="M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}" fill="none" stroke="#e5e7eb" stroke-width="11" stroke-linecap="round" />
        <path d="M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}" fill="none" stroke="${arcColor}" stroke-width="11" stroke-linecap="round" stroke-dasharray="${activeLen.toFixed(1)} ${arcLen.toFixed(1)}" />
        ${tickLabelsSvg}
        <g transform="rotate(${angleDeg.toFixed(1)} ${cx} ${cy})">
          <polygon points="${cx},${cy - 4.5} ${cx - (r - 12)},${cy} ${cx},${cy + 4.5}" fill="#181818" />
        </g>
        <circle cx="${cx}" cy="${cy}" r="6" fill="#181818" />
        <circle cx="${cx}" cy="${cy}" r="2.2" fill="#fff" />
        <text x="${cx}" y="121" text-anchor="middle" font-size="14" font-weight="700" fill="${arcColor}">${safeVal}</text>
      </svg>`;
  }

  if (chartType === 'funnel') {
    const rows = parseDataLines(dataText, [
      { label: 'Qualification', display: '2.6M', num: 2.6e6 },
      { label: 'Proposal', display: '1.8M', num: 1.8e6 },
      { label: 'Negotiation', display: '1.4M', num: 1.4e6 },
      { label: 'Discovery', display: '1.0M', num: 1.0e6 }
    ]).slice(0, 6);
    const colors = ['#5ebbff', '#1b148c', '#0e0a63', '#8b7be8', '#d4c986', '#3c7a6b'];
    const maxNum = Math.max(...rows.map((r) => r.num || 0), 1);
    const totalNum = rows.reduce((s, r) => s + (r.num || 0), 0);
    const bandH = Math.floor(92 / Math.max(1, rows.length));
    const widths = rows.map((r) => Math.max(26, Math.round(((r.num || 0) / maxNum) * 112)));

    const polys = rows
      .map((r, i) => {
        const y1 = 30 + i * bandH;
        const y2 = y1 + bandH - 2;
        const wTop = widths[i];
        const wBot = i < widths.length - 1 ? Math.min(wTop, Math.round((wTop + widths[i + 1]) / 2)) : Math.max(18, Math.round(wTop * 0.82));
        const x1L = 65 - wTop / 2;
        const x1R = 65 + wTop / 2;
        const x2L = 65 - wBot / 2;
        const x2R = 65 + wBot / 2;
        const fill = colors[i % colors.length];
        const textFill = i === 0 ? '#03234d' : '#fff';
        return `
          <polygon points="${x1L.toFixed(1)},${y1} ${x1R.toFixed(1)},${y1} ${x2R.toFixed(1)},${y2} ${x2L.toFixed(1)},${y2}" fill="${fill}"><title>${escapeHtml(r.label)}: ${escapeHtml(r.display || String(r.num))}</title></polygon>
          <text x="65" y="${Math.round((y1 + y2) / 2) + 3}" text-anchor="middle" font-size="8.5" font-weight="700" fill="${textFill}">${escapeHtml(r.display || formatCompactNum(r.num))}</text>`;
      })
      .join('');
    const legend = rows
      .map(
        (r, i) =>
          `<div style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:86px;"><span style="display:inline-block;width:7px;height:7px;background:${colors[i % colors.length]};border-radius:2px;margin-right:4px;"></span>${escapeHtml(r.label)}</div>`
      )
      .join('');
    return `
      <div style="display:flex; align-items:center; gap:8px; width:100%; justify-content:center;">
        <svg viewBox="0 0 130 128" style="width:118px; height:auto; flex-shrink:0;">
          <text x="65" y="12" text-anchor="middle" font-size="8.5" fill="#5c5c5c">${safeMax || 'Total'}</text>
          <text x="65" y="24" text-anchor="middle" font-size="10" font-weight="700" fill="#03234d">${metricValue ? safeVal : formatCompactNum(totalNum)}</text>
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
        const arc = `<circle cx="60" cy="60" r="42" fill="none" stroke="${CHART_PALETTE[i % CHART_PALETTE.length]}" stroke-width="18" stroke-dasharray="${seg.toFixed(1)} ${(circ - seg).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" transform="rotate(-90 60 60)"><title>${escapeHtml(r.label)}: ${escapeHtml(r.display || String(r.num))}</title></circle>`;
        offset += seg;
        return arc;
      })
      .join('');
    const legend = rows
      .map(
        (r, i) =>
          `<div style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:92px;"><span style="display:inline-block;width:7px;height:7px;background:${CHART_PALETTE[i % CHART_PALETTE.length]};border-radius:50%;margin-right:4px;"></span>${escapeHtml(r.label)} <b style="color:#03234d;">${escapeHtml(r.display || formatCompactNum(r.num))}</b></div>`
      )
      .join('');
    const centerText = metricValue ? safeVal : formatCompactNum(total);
    return `
      <div style="display:flex; align-items:center; gap:10px; width:100%; justify-content:center;">
        <svg viewBox="0 0 120 120" style="width:106px; height:106px; flex-shrink:0;">
          ${arcs}
          <text x="60" y="64" text-anchor="middle" font-size="13" font-weight="700" fill="#03234d">${centerText}</text>
        </svg>
        <div style="font-size:9px; color:#444; line-height:1.75;">${legend}</div>
      </div>`;
  }

  if (chartType === 'table') {
    const rows = parseDataLines(dataText, [
      { label: 'AJC Corporation', display: 'IDR 11,577,608,000', cells: ['AJC Corporation', 'IDR 11,577,608,000'] },
      { label: 'Displaytech', display: 'IDR 10,197,083,333', cells: ['Displaytech', 'IDR 10,197,083,333'] },
      { label: 'Homeland Company', display: 'IDR 8,841,666,666', cells: ['Homeland Company', 'IDR 8,841,666,666'] },
      { label: 'Kriya Maju Sejahtera', display: 'IDR 7,366,666,666', cells: ['Kriya Maju Sejahtera', 'IDR 7,366,666,666'] }
    ]).slice(0, 8);
    const colCount = Math.max(2, ...rows.map((r) => (r.cells ? r.cells.length : 2)));
    const headers = Array.from({ length: colCount }, (_, i) => {
      if (i === 0) return 'Name';
      if (i === colCount - 1) return safeVal || 'Value';
      return `Col ${i + 1}`;
    });
    return `
      <table style="width:100%; border-collapse:collapse; font-size:9.5px;">
        <thead>
          <tr style="background:#f3f3f3; color:#444;">
            ${headers
              .map(
                (h, i) =>
                  `<th style="text-align:${i === colCount - 1 ? 'right' : 'left'}; padding:4px 6px; border-bottom:1px solid #e5e5e5;">${h}</th>`
              )
              .join('')}
          </tr>
        </thead>
        <tbody>
          ${rows
            .map((r) => {
              const cells = r.cells && r.cells.length ? r.cells : [r.label, r.display];
              return `<tr>${headers
                .map((_, i) => {
                  const txt = escapeHtml(cells[i] || '—');
                  const isFirst = i === 0;
                  const isLast = i === colCount - 1;
                  return `<td style="padding:5px 6px; border-bottom:1px solid #f0f0f0; text-align:${isLast ? 'right' : 'left'}; color:${isFirst ? '#0250d9' : '#181818'};">${txt}</td>`;
                })
                .join('')}</tr>`;
            })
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
    ]).slice(0, 8);
    const maxVal = Math.max(...rows.map((r) => r.num || 0), 1);
    const stepX = 152 / Math.max(1, rows.length);
    const barW = Math.min(22, Math.max(10, stepX - 8));
    const bars = rows
      .map((r, i) => {
        const h = Math.max(4, Math.round(((r.num || 0) / maxVal) * 64));
        const x = Math.round(36 + i * stepX + (stepX - barW) / 2);
        const y = 92 - h;
        const valText = escapeHtml(r.display || formatCompactNum(r.num));
        return `
          <rect x="${x}" y="${y}" width="${barW}" height="${h}" fill="#477be8" rx="2"><title>${escapeHtml(r.label)}: ${valText}</title></rect>
          <text x="${x + barW / 2}" y="${y - 3}" text-anchor="middle" font-size="6.8" font-weight="600" fill="#03234d">${valText.slice(0, 6)}</text>
          <text x="${x + barW / 2}" y="105" text-anchor="middle" font-size="7.5" fill="#5c5c5c">${escapeHtml(r.label.slice(0, 6))}</text>`;
      })
      .join('');
    return `
      <svg viewBox="0 0 200 116" style="width:100%; max-width:215px; height:auto;">
        <line x1="32" y1="24" x2="192" y2="24" stroke="#ecebea" />
        <line x1="32" y1="58" x2="192" y2="58" stroke="#ecebea" />
        <line x1="32" y1="92" x2="192" y2="92" stroke="#c9c9c9" />
        <text x="28" y="27" text-anchor="end" font-size="7.5" fill="#5c5c5c">${formatCompactNum(maxVal)}</text>
        <text x="28" y="61" text-anchor="end" font-size="7.5" fill="#5c5c5c">${formatCompactNum(maxVal / 2)}</text>
        <text x="28" y="95" text-anchor="end" font-size="7.5" fill="#5c5c5c">0</text>
        ${bars}
      </svg>`;
  }

  // hbar (Team Leaderboard)
  const rows = parseDataLines(dataText, [
    { label: 'Arif P.', display: '175B', num: 175e9 },
    { label: 'Zulfa', display: '49B', num: 49e9 },
    { label: 'Ely', display: '22B', num: 22e9 }
  ]).slice(0, 6);
  const maxVal = Math.max(...rows.map((r) => r.num || 0), 1);
  const rowH = Math.min(30, Math.floor(96 / Math.max(1, rows.length)));
  const bars = rows
    .map((r, i) => {
      const w = Math.max(8, Math.round(((r.num || 0) / maxVal) * 126));
      const y = 24 + i * rowH;
      const barH = Math.max(14, rowH - 7);
      const valTxt = escapeHtml(r.display || formatCompactNum(r.num));
      const inside = w >= 42;
      return `
        <text x="50" y="${y + barH - 4}" text-anchor="end" font-size="8.5" fill="#181818">${escapeHtml(r.label.slice(0, 9))}</text>
        <rect x="56" y="${y}" width="${w}" height="${barH}" fill="#477be8" rx="3"><title>${escapeHtml(r.label)}: ${valTxt}</title></rect>
        <text x="${inside ? 56 + w - 4 : 56 + w + 4}" y="${y + barH - 4}" text-anchor="${inside ? 'end' : 'start'}" font-size="8" font-weight="700" fill="${inside ? '#fff' : '#03234d'}">${valTxt}</text>`;
    })
    .join('');

  return `
    <svg viewBox="0 0 210 120" style="width:100%; max-width:215px; height:auto;">
      <text x="115" y="12" text-anchor="middle" font-size="8.5" fill="#5c5c5c">${safeMax || 'Sum of Amount'}</text>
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
