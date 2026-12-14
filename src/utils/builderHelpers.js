import { SCENE_META } from '../constants/sceneConfig.js';
import { TEMPLATE_DEFAULTS } from '../constants/templateDefaults.js';
import { SLDS_ICON_LIBRARY } from './sldsIconLibrary.js';

export const STORAGE_KEY = 'sf_demo_builder_v3';
export const PROJECTS_STORAGE_KEY = 'sf_demo_builder_projects_v1';

export function loadSavedProjects() {
  try {
    const raw = localStorage.getItem(PROJECTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function formatSaveTime(ts) {
  if (!ts) return '';
  try {
    return new Date(ts).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  } catch {
    return '';
  }
}

let uidCounter = 0;
export function nextUid(prefix) {
  uidCounter += 1;
  return `${prefix}-${uidCounter}`;
}

export function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

export function createDefaultSteps() {
  return [
    JSON.parse(JSON.stringify(TEMPLATE_DEFAULTS.home)),
    JSON.parse(JSON.stringify(TEMPLATE_DEFAULTS.account)),
    JSON.parse(JSON.stringify(TEMPLATE_DEFAULTS.contact)),
    JSON.parse(JSON.stringify(TEMPLATE_DEFAULTS.opportunity))
  ];
}

export function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('sf_demo_builder_v2');
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.steps) || parsed.steps.length === 0) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function getStepTitlePreview(step) {
  const d = step?.data || {};
  return (
    d.reportTitle ||
    d.dashboardTitle ||
    d.requestTitle ||
    d.listViewTitle ||
    d.title ||
    d.recordName ||
    d.leadName ||
    d.accountName ||
    d.contactName ||
    d.opptyName ||
    d.workspaceTitle ||
    SCENE_META[step?.type]?.label ||
    'Untitled Step'
  );
}

export function getActiveStepMeta(step) {
  const baseMeta = SCENE_META[step?.type] || SCENE_META.home;
  const customSvg = step?.data?.iconName ? SLDS_ICON_LIBRARY[step.data.iconName]?.svg : null;
  if (step?.type === 'custom') {
    return {
      ...baseMeta,
      label: step.data?.objectName || 'Custom Object',
      color: step.data?.iconColor || baseMeta.color,
      icon: customSvg || baseMeta.icon
    };
  }
  if (step?.type === 'listview') {
    return {
      ...baseMeta,
      label: `${step.data?.objectName || 'Records'} List View`,
      color: step.data?.iconColor || baseMeta.color,
      icon: customSvg || baseMeta.icon
    };
  }
  return baseMeta;
}
