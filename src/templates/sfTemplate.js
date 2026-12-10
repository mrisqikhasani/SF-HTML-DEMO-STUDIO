// Clean barrel re-export preserving full backward compatibility
export { SLDS_ICONS } from '../constants/sldsIcons.js';
export {
  COMPONENT_TEMPLATES,
  CUSTOM_ICON_COLORS,
  DEFAULT_DASHBOARD_WIDGETS,
  DEFAULT_LAUNCHER_APPS,
  DEFAULT_NOTIFICATIONS,
  DEFAULT_PRESENTER,
  DEFAULT_RECORD_TABS,
  DEFAULT_SEARCH_ITEMS,
  LEAD_STATUSES,
  OPPORTUNITY_STAGES,
  PAGE_CATALOG,
  SCENE_META
} from '../constants/sceneConfig.js';
export { TEMPLATE_DEFAULTS } from '../constants/templateDefaults.js';
export { FIELD_SCHEMA } from '../constants/fieldSchema.js';
export {
  escapeHtml,
  getAllNavTabs,
  getCustomTabsFromSteps,
  getRecordSubTabs,
  getStepNavTabId,
  isFullImageStep,
  resolveTabRoute
} from './htmlUtils.js';
export { getSldsStyles } from './sldsStyles.js';
export {
  getPresenterRailStyles,
  renderPresenterRailHTML,
  toRailSteps
} from './presenterRail.js';
export {
  renderActivityTimelineCardHTML,
  renderExportHotspotsHTML,
  renderPageAlertHTML,
  renderSalesforceHeaderHTML,
  renderSalesforcePathHTML
} from './chromeRenderer.js';
export { renderSceneHTML } from './sceneRenderer.js';
