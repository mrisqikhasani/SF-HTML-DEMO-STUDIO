import { DEFAULT_RECORD_TABS } from '../constants/sceneConfig.js';

export function escapeHtml(value) {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function getRecordSubTabs(step) {
  if (Array.isArray(step?.data?.recordTabs)) return step.data.recordTabs;
  return DEFAULT_RECORD_TABS[step?.type] || [];
}

export function isFullImageStep(step) {
  return step?.type === 'image' && step?.data?.displayMode === 'full';
}

export function getStepNavTabId(step) {
  if (step?.type === 'custom') {
    const rawName = (step.data?.objectName || 'Custom').trim();
    const slug = rawName.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'custom';
    return `custom-${slug}`;
  }
  if (step?.type === 'image') {
    if (step.data?.displayMode === 'full') return '';
    const customName = (step.data?.customTabName || '').trim();
    if (step.data?.tabTarget === '__custom__' && customName) {
      const slug = customName.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'custom-tab';
      return `custom-${slug}`;
    }
    return step.data?.tabTarget && step.data.tabTarget !== '__custom__'
      ? step.data.tabTarget
      : 'Home';
  }
  if (step?.type === 'listview') {
    return step.data?.tabTarget || step?.navTab || 'Home';
  }
  return step?.navTab || 'Home';
}

export function getCustomTabsFromSteps(steps = []) {
  const seen = new Map();
  for (const s of steps) {
    if (s?.type === 'custom') {
      const id = getStepNavTabId(s);
      const label = (s.data?.objectName || 'Custom').trim() || 'Custom';
      if (id && !seen.has(id)) {
        seen.set(id, { id, label: `${label} ▾` });
      }
    } else if (
      s?.type === 'image' &&
      s.data?.displayMode !== 'full' &&
      s.data?.tabTarget === '__custom__' &&
      (s.data?.customTabName || '').trim()
    ) {
      const id = getStepNavTabId(s);
      const label = s.data.customTabName.trim();
      if (id && !seen.has(id)) {
        seen.set(id, { id, label: `${label} ▾` });
      }
    }
  }
  return Array.from(seen.values());
}

export function getAllNavTabs(steps = []) {
  return [
    { id: 'Home', label: 'Home' },
    { id: 'Leads', label: 'Leads ▾' },
    { id: 'Accounts', label: 'Accounts ▾' },
    { id: 'Contacts', label: 'Contacts ▾' },
    { id: 'Opportunities', label: 'Opportunities ▾' },
    ...getCustomTabsFromSteps(steps)
  ];
}

export function resolveTabRoute(tabId, steps = [], tabRoutes = {}) {
  const configured = tabRoutes?.[tabId];
  if (configured === 'none') return null;
  if (configured !== undefined && configured !== null && configured !== '') {
    const idx = Number(configured);
    if (!Number.isNaN(idx) && idx >= 0 && idx < steps.length) return idx;
  }
  const autoIdx = steps.findIndex((s) => getStepNavTabId(s) === tabId);
  return autoIdx >= 0 ? autoIdx : null;
}
