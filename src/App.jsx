import { useEffect, useMemo, useRef, useState } from 'react';
import TopBar from './components/builder/TopBar.jsx';
import LeftSidebar from './components/builder/LeftSidebar.jsx';
import StageCanvas from './components/builder/StageCanvas.jsx';
import HtmlEditorModal from './components/builder/HtmlEditorModal.jsx';
import RightInspector from './components/builder/inspector/RightInspector.jsx';
import FieldsTab from './components/builder/inspector/FieldsTab.jsx';
import ComponentsTab from './components/builder/inspector/ComponentsTab.jsx';
import HotspotsTab from './components/builder/inspector/HotspotsTab.jsx';
import GlobalTab from './components/builder/inspector/GlobalTab.jsx';
import {
  COMPONENT_TEMPLATES,
  DEFAULT_DASHBOARD_WIDGETS,
  DEFAULT_LAUNCHER_APPS,
  DEFAULT_NOTIFICATIONS,
  DEFAULT_PRESENTER,
  DEFAULT_SEARCH_ITEMS,
  FIELD_SCHEMA,
  SCENE_META,
  TEMPLATE_DEFAULTS,
  getAllNavTabs,
  getCustomTabsFromSteps,
  getPresenterRailStyles,
  getRecordSubTabs,
  getSldsStyles,
  getStepNavTabId,
  isFullImageStep,
  renderPresenterRailHTML,
  renderSalesforceHeaderHTML,
  renderSceneHTML,
  toRailSteps
} from './templates/sfTemplate.js';
import {
  PROJECTS_STORAGE_KEY,
  STORAGE_KEY,
  clamp,
  createDefaultSteps,
  getActiveStepMeta,
  loadSavedProjects,
  loadSavedState,
  nextUid
} from './utils/builderHelpers.js';
import { exportDemoToSingleHtml } from './utils/exportHtml.js';

export default function App() {
  const saved = useMemo(() => loadSavedState(), []);
  const [projectName, setProjectName] = useState(saved?.projectName || 'B2B Sales Demo');
  const [appName, setAppName] = useState(saved?.appName || 'Sales');
  const [avatarInitials, setAvatarInitials] = useState(saved?.avatarInitials || 'AS');
  const [steps, setSteps] = useState(saved?.steps || createDefaultSteps);
  const [folders, setFolders] = useState(Array.isArray(saved?.folders) ? saved.folders : []);
  const [quickGlobalBtnLabel, setQuickGlobalBtnLabel] = useState('New Case');
  const [presenter, setPresenter] = useState({ ...DEFAULT_PRESENTER, ...(saved?.presenter || {}) });
  const [tabRoutes, setTabRoutes] = useState(saved?.tabRoutes || {});
  const [launcherApps, setLauncherApps] = useState(
    Array.isArray(saved?.launcherApps) && saved.launcherApps.length
      ? saved.launcherApps
      : DEFAULT_LAUNCHER_APPS
  );
  const [searchItems, setSearchItems] = useState(
    Array.isArray(saved?.searchItems) ? saved.searchItems : DEFAULT_SEARCH_ITEMS
  );
  const [notifications, setNotifications] = useState(
    Array.isArray(saved?.notifications) ? saved.notifications : DEFAULT_NOTIFICATIONS
  );

  // Live preview & overlay state
  const [launcherModalOpen, setLauncherModalOpen] = useState(false);
  const [launcherQuery, setLauncherQuery] = useState('');
  const [globalSearchOpen, setGlobalSearchOpen] = useState(false);
  const [globalSearchQuery, setGlobalSearchQuery] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);
  const [approvalModal, setApprovalModal] = useState(null);
  const [htmlEditorTarget, setHtmlEditorTarget] = useState(null);
  const [activeSubTabByStep, setActiveSubTabByStep] = useState({});
  const [railOpen, setRailOpen] = useState(true);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [inspectorTab, setInspectorTab] = useState('fields');
  const [selectedHotspotId, setSelectedHotspotId] = useState(null);
  const [draggingHotspotId, setDraggingHotspotId] = useState(null);
  const [resizingHotspotId, setResizingHotspotId] = useState(null);
  const [dragPayloadType, setDragPayloadType] = useState(null);
  const [isDragOverStage, setIsDragOverStage] = useState(false);
  const [isPlayMode, setIsPlayMode] = useState(false);
  const [zoom, setZoom] = useState(0.85);
  const [collapsedSections, setCollapsedSections] = useState({});
  const [toast, setToast] = useState('');
  const [autoSaveEnabled, setAutoSaveEnabled] = useState(true);
  const [saveStatus, setSaveStatus] = useState('saved'); // 'saved' | 'saving' | 'unsaved' | 'error'
  const [lastSavedAt, setLastSavedAt] = useState(() => Date.now());
  const [savedProjects, setSavedProjects] = useState(() => loadSavedProjects());
  const hasMountedRef = useRef(false);

  const railRef = useRef(null);
  const fileInputRef = useRef(null);
  const imageUploadRef = useRef(null);
  const stageRef = useRef(null);
  const workspaceRef = useRef(null);
  const toastTimerRef = useRef(null);

  const safeSelectedIdx = Math.min(selectedIdx, steps.length - 1);
  const activeStep = steps[safeSelectedIdx];
  const activeMeta = getActiveStepMeta(activeStep);
  const activeSchema = FIELD_SCHEMA[activeStep?.type] || [];
  const activeHotspots = Array.isArray(activeStep?.hotspots) ? activeStep.hotspots : [];
  const activeComponents = Array.isArray(activeStep?.components) ? activeStep.components : [];
  const customTabs = useMemo(() => getCustomTabsFromSteps(steps), [steps]);
  const allNavTabs = useMemo(() => getAllNavTabs(steps), [steps]);
  const isFullImage = isFullImageStep(activeStep);
  const activeSubTabIdx = activeSubTabByStep[safeSelectedIdx] || 0;
  const isRecordPage = ['account', 'contact', 'opportunity', 'lead', 'custom'].includes(activeStep?.type);

  const showToast = (msg) => {
    setToast(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(''), 2500);
  };

  // Interactive Debounced Auto-Save to localStorage
  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    if (!autoSaveEnabled) {
      const t = setTimeout(() => setSaveStatus('unsaved'), 0);
      return () => clearTimeout(t);
    }
    const startTimer = setTimeout(() => setSaveStatus('saving'), 0);
    const saveTimer = setTimeout(() => {
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({
            projectName,
            appName,
            avatarInitials,
            presenter,
            tabRoutes,
            launcherApps,
            searchItems,
            notifications,
            folders,
            steps
          })
        );
        setLastSavedAt(Date.now());
        setSaveStatus('saved');
      } catch {
        setSaveStatus('error');
      }
    }, 450);
    return () => {
      clearTimeout(startTimer);
      clearTimeout(saveTimer);
    };
  }, [
    autoSaveEnabled,
    projectName,
    appName,
    avatarInitials,
    presenter,
    tabRoutes,
    launcherApps,
    searchItems,
    notifications,
    folders,
    steps
  ]);

  const handleSaveNow = () => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          projectName,
          appName,
          avatarInitials,
          presenter,
          tabRoutes,
          launcherApps,
          searchItems,
          notifications,
          folders,
          steps
        })
      );
      setLastSavedAt(Date.now());
      setSaveStatus('saved');
      showToast('Workspace tersimpan otomatis di browser');
    } catch {
      setSaveStatus('error');
      showToast('Browser storage penuh — gunakan Download JSON');
    }
  };

  // Global Ctrl+S / Cmd+S shortcut
  useEffect(() => {
    const onSaveKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        try {
          localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({
              projectName,
              appName,
              avatarInitials,
              presenter,
              tabRoutes,
              launcherApps,
              searchItems,
              notifications,
              folders,
              steps
            })
          );
          setLastSavedAt(Date.now());
          setSaveStatus('saved');
          setToast('Saved to browser (Ctrl+S)');
          if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
          toastTimerRef.current = setTimeout(() => setToast(''), 2200);
        } catch {
          setSaveStatus('error');
        }
      }
    };
    window.addEventListener('keydown', onSaveKey);
    return () => window.removeEventListener('keydown', onSaveKey);
  }, [projectName, appName, avatarInitials, presenter, tabRoutes, launcherApps, searchItems, notifications, folders, steps]);

  const handleSaveSnapshot = (name) => {
    const snapshot = {
      id: nextUid('proj'),
      name,
      projectName: name,
      savedAt: Date.now(),
      appName,
      avatarInitials,
      presenter,
      tabRoutes,
      launcherApps,
      searchItems,
      notifications,
      folders,
      steps
    };
    const next = [snapshot, ...savedProjects.filter((p) => p.name !== name)].slice(0, 15);
    try {
      localStorage.setItem(PROJECTS_STORAGE_KEY, JSON.stringify(next));
      setSavedProjects(next);
      showToast(`Project "${name}" tersimpan`);
    } catch {
      showToast('Storage browser penuh — hapus project lama atau Download JSON');
    }
  };

  const handleLoadSnapshot = (proj) => {
    if (!proj || !Array.isArray(proj.steps) || proj.steps.length === 0) return;
    setProjectName(proj.projectName || proj.name || 'B2B Sales Demo');
    setAppName(proj.appName || 'Sales');
    setAvatarInitials(proj.avatarInitials || 'AS');
    setPresenter({ ...DEFAULT_PRESENTER, ...(proj.presenter || {}) });
    setTabRoutes(proj.tabRoutes || {});
    setLauncherApps(
      Array.isArray(proj.launcherApps) && proj.launcherApps.length
        ? proj.launcherApps
        : DEFAULT_LAUNCHER_APPS
    );
    setSearchItems(Array.isArray(proj.searchItems) ? proj.searchItems : DEFAULT_SEARCH_ITEMS);
    setNotifications(
      Array.isArray(proj.notifications) ? proj.notifications : DEFAULT_NOTIFICATIONS
    );
    setFolders(Array.isArray(proj.folders) ? proj.folders : []);
    setSteps(proj.steps);
    selectStep(0);
    showToast(`Project "${proj.name}" dimuat`);
  };

  const handleDeleteSnapshot = (projId) => {
    const next = savedProjects.filter((p) => p.id !== projId);
    setSavedProjects(next);
    try {
      localStorage.setItem(PROJECTS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
    showToast('Project dihapus');
  };

  // Keyboard navigation in Preview Mode
  useEffect(() => {
    if (!isPlayMode) return;
    const onKeyDown = (e) => {
      if (e.key === 'ArrowRight') {
        setSelectedIdx((prev) => Math.min(steps.length - 1, prev + 1));
      } else if (e.key === 'ArrowLeft') {
        setSelectedIdx((prev) => Math.max(0, prev - 1));
      } else if (e.key === 'Escape') {
        setIsPlayMode(false);
      } else if (e.key === 'p' || e.key === 'P' || e.key === '[') {
        setRailOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isPlayMode, steps.length]);

  const sldsCss = useMemo(() => getSldsStyles('.sf-stage'), []);
  const railCss = useMemo(() => getPresenterRailStyles(), []);
  const railHtml = useMemo(
    () => renderPresenterRailHTML(presenter, toRailSteps(steps), safeSelectedIdx, true),
    [presenter, steps, safeSelectedIdx]
  );

  // Keep active step scrolled into view inside the presenter rail
  useEffect(() => {
    if (!isPlayMode || !railOpen || !railRef.current) return;
    const list = railRef.current.querySelector('.pr-list');
    const active = railRef.current.querySelector('.pr-current');
    if (list && active) {
      list.scrollTop =
        active.offsetTop - list.offsetTop - list.clientHeight / 2 + active.clientHeight / 2;
    }
  }, [isPlayMode, railOpen, railHtml]);

  const headerHtml = useMemo(() => {
    if (!activeStep) return '';
    return renderSalesforceHeaderHTML(
      appName,
      avatarInitials,
      getStepNavTabId(activeStep),
      customTabs,
      tabRoutes,
      steps,
      true,
      notifications
    );
  }, [activeStep, appName, avatarInitials, customTabs, tabRoutes, steps, notifications]);

  const sceneHtml = useMemo(() => {
    if (!activeStep) return '';
    return renderSceneHTML(
      activeStep,
      safeSelectedIdx,
      steps.length,
      true,
      launcherApps,
      activeSubTabIdx
    );
  }, [activeStep, safeSelectedIdx, steps.length, launcherApps, activeSubTabIdx]);

  // Accordion helpers
  const toggleSection = (sectionKey, defaultCollapsed = false) => {
    setCollapsedSections((prev) => ({
      ...prev,
      [sectionKey]: !(prev[sectionKey] ?? !!defaultCollapsed)
    }));
  };
  const openSection = (sectionKey) => setCollapsedSections((prev) => ({ ...prev, [sectionKey]: false }));
  const isCollapsed = (sectionKey, defaultCollapsed = false) =>
    collapsedSections[sectionKey] ?? !!defaultCollapsed;

  // Step CRUD
  const selectStep = (idx) => {
    setSelectedIdx(idx);
    setSelectedHotspotId(null);
  };

  const updateStepProp = (key, val) => {
    setSteps((prev) => {
      const copy = [...prev];
      copy[safeSelectedIdx] = { ...copy[safeSelectedIdx], [key]: val };
      return copy;
    });
  };

  const updateField = (key, val) => {
    setSteps((prev) => {
      const copy = [...prev];
      copy[safeSelectedIdx] = {
        ...copy[safeSelectedIdx],
        data: { ...copy[safeSelectedIdx].data, [key]: val }
      };
      return copy;
    });
  };

  const updateFieldLabel = (fieldKey, label) => {
    const cur =
      activeStep?.data?.fieldLabels && typeof activeStep.data.fieldLabels === 'object'
        ? activeStep.data.fieldLabels
        : {};
    updateField('fieldLabels', { ...cur, [fieldKey]: label });
  };

  const hideTemplateField = (fieldKey) => {
    const cur = Array.isArray(activeStep?.data?.hiddenFields)
      ? activeStep.data.hiddenFields
      : [];
    if (!cur.includes(fieldKey)) updateField('hiddenFields', [...cur, fieldKey]);
  };

  const restoreTemplateField = (fieldKey) => {
    const cur = Array.isArray(activeStep?.data?.hiddenFields)
      ? activeStep.data.hiddenFields
      : [];
    updateField(
      'hiddenFields',
      cur.filter((k) => k !== fieldKey)
    );
  };

  const addStep = (type) => {
    const newStep = JSON.parse(JSON.stringify(TEMPLATE_DEFAULTS[type]));
    const updated = [...steps, newStep];
    const newIdx = updated.length - 1;
    setSteps(updated);
    selectStep(newIdx);
    if (type === 'approval') {
      setNotifications((prev) =>
        prev.map((n, i) => (i === 0 && n.type === 'approval' ? { ...n, targetStepIdx: newIdx, unread: true } : n))
      );
      showToast('Approval Request page added & linked to Notification Bell');
    } else if (type === 'report') {
      showToast('Report page added — tautkan dari Dashboard Widgets (View Report)');
    } else {
      showToast(`${SCENE_META[type].shortLabel} page added`);
    }
  };

  const duplicateStep = (idx) => {
    const cloned = JSON.parse(JSON.stringify(steps[idx]));
    const updated = [...steps.slice(0, idx + 1), cloned, ...steps.slice(idx + 1)];
    setSteps(updated);
    selectStep(idx + 1);
    showToast(`Step ${idx + 1} duplicated`);
  };

  const removeStep = (idx) => {
    if (steps.length <= 1) {
      showToast('Minimal 1 step diperlukan');
      return;
    }
    const updated = steps.filter((_, i) => i !== idx);
    setSteps(updated);
    selectStep(Math.max(0, Math.min(selectedIdx, updated.length - 1)));
    showToast(`Step ${idx + 1} removed`);
  };

  const moveStep = (idx, dir) => {
    const target = idx + dir;
    if (target < 0 || target >= steps.length) return;
    const copy = [...steps];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    setSteps(copy);
    setSelectedIdx(target);
  };

  const reorderStep = (fromIdx, toIdx, targetFolderId = null) => {
    if (fromIdx < 0 || fromIdx >= steps.length) return;
    const clampedTo = clamp(toIdx, 0, steps.length - 1);
    const copy = [...steps];
    const [moved] = copy.splice(fromIdx, 1);
    const updatedMoved = { ...moved, folderId: targetFolderId || undefined };
    if (!targetFolderId) delete updatedMoved.folderId;
    copy.splice(clampedTo, 0, updatedMoved);
    setSteps(copy);
    setSelectedIdx(clampedTo);
  };

  const addFolder = () => {
    const id = nextUid('fld');
    setFolders((prev) => [...prev, { id, name: `Sub Flow ${prev.length + 1}` }]);
    showToast('Folder baru ditambahkan — drag page ke dalam folder');
  };

  const renameFolder = (folderId, name) => {
    setFolders((prev) => prev.map((f) => (f.id === folderId ? { ...f, name } : f)));
  };

  const removeFolder = (folderId) => {
    setFolders((prev) => prev.filter((f) => f.id !== folderId));
    setSteps((prev) =>
      prev.map((s) => {
        if (s.folderId !== folderId) return s;
        const copy = { ...s };
        delete copy.folderId;
        return copy;
      })
    );
    showToast('Folder dihapus (semua page dipindahkan ke root)');
  };

  // Dynamic Custom Fields & Highlights Fields
  const addListField = (listKey, defaultLabel = 'Custom Field') => {
    const currentList = Array.isArray(activeStep?.data?.[listKey]) ? activeStep.data[listKey] : [];
    updateField(listKey, [...currentList, { label: defaultLabel, value: '' }]);
  };

  const updateListField = (listKey, itemIdx, prop, val) => {
    const currentList = [...(activeStep?.data?.[listKey] || [])];
    currentList[itemIdx] = { ...currentList[itemIdx], [prop]: val };
    updateField(listKey, currentList);
  };

  const removeListField = (listKey, itemIdx) => {
    const currentList = (activeStep?.data?.[listKey] || []).filter((_, i) => i !== itemIdx);
    updateField(listKey, currentList);
  };

  // Drag & Drop Hotspots CRUD
  const addHotspotAt = (x = 24, yPx = 180) => {
    const defaultTarget = Math.min(steps.length - 1, safeSelectedIdx + 1);
    const id = nextUid('hs');
    const newHotspot = {
      id,
      x: Math.round(x * 10) / 10,
      yPx: Math.round(yPx),
      w: 16,
      hPx: 32,
      shape: 'box',
      label: `Go to Step ${defaultTarget + 1}`,
      targetStepIdx: defaultTarget
    };
    updateStepProp('hotspots', [...activeHotspots, newHotspot]);
    setSelectedHotspotId(id);
    setInspectorTab('hotspots');
    showToast('Hotspot ditempatkan — pilih target step di panel kanan');
  };

  const updateHotspot = (hotspotId, patch) => {
    setSteps((prev) => {
      const copy = [...prev];
      const list = (copy[safeSelectedIdx].hotspots || []).map((h) =>
        h.id === hotspotId ? { ...h, ...patch } : h
      );
      copy[safeSelectedIdx] = { ...copy[safeSelectedIdx], hotspots: list };
      return copy;
    });
  };

  const removeHotspot = (hotspotId) => {
    updateStepProp(
      'hotspots',
      activeHotspots.filter((h) => h.id !== hotspotId)
    );
    if (selectedHotspotId === hotspotId) setSelectedHotspotId(null);
  };

  // Record Page Components CRUD
  const addComponentToStep = (kind, slotOverride) => {
    const tpl = COMPONENT_TEMPLATES[kind];
    if (!tpl) return;
    const newComp = {
      id: nextUid('cmp'),
      kind: tpl.kind,
      slot: slotOverride || tpl.defaultSlot || 'main',
      title: tpl.title,
      ...(tpl.stages ? { stages: [...tpl.stages], currentStage: tpl.currentStage, buttonLabel: tpl.buttonLabel } : {}),
      ...(tpl.kind === 'dashboard'
        ? {
            dashboardTitle: tpl.dashboardTitle,
            asOfText: tpl.asOfText,
            viewingAs: tpl.viewingAs,
            widgets: JSON.parse(JSON.stringify(tpl.widgets || DEFAULT_DASHBOARD_WIDGETS))
          }
        : {}),
      ...(tpl.kind === 'submitApproval'
        ? {
            buttonLabel: tpl.buttonLabel,
            modalTitle: tpl.modalTitle,
            defaultComment: tpl.defaultComment,
            submitToast: tpl.submitToast,
            notifTitle: tpl.notifTitle,
            statusText: tpl.statusText,
            targetStepIdx: tpl.targetStepIdx
          }
        : {}),
      ...(tpl.items ? { items: JSON.parse(JSON.stringify(tpl.items)) } : {}),
      ...(tpl.html !== undefined ? { html: tpl.html } : {})
    };
    updateStepProp('components', [...activeComponents, newComp]);
    setInspectorTab('components');
    const slotLabel =
      newComp.slot === 'top' ? 'Full Width' : newComp.slot === 'sidebar' ? 'Sidebar' : 'Main Column';
    showToast(`${tpl.label} ditambahkan ke ${slotLabel}`);
  };

  const updateComponent = (compId, patch) => {
    updateStepProp(
      'components',
      activeComponents.map((c) => (c.id === compId ? { ...c, ...patch } : c))
    );
  };

  const removeComponent = (compId) => {
    updateStepProp(
      'components',
      activeComponents.filter((c) => c.id !== compId)
    );
  };

  const moveComponent = (idx, dir) => {
    const target = idx + dir;
    if (target < 0 || target >= activeComponents.length) return;
    const list = [...activeComponents];
    [list[idx], list[target]] = [list[target], list[idx]];
    updateStepProp('components', list);
  };

  const addTimelineItem = (compId) => {
    updateStepProp(
      'components',
      activeComponents.map((c) =>
        c.id !== compId
          ? c
          : {
              ...c,
              items: [
                ...(c.items || []),
                {
                  group: 'upcoming',
                  badgeType: 'task',
                  title: 'Send Letter',
                  date: 'Oct 28',
                  subtitle: 'You have an upcoming task'
                }
              ]
            }
      )
    );
  };

  const updateTimelineItem = (compId, itemIdx, patch) => {
    updateStepProp(
      'components',
      activeComponents.map((c) => {
        if (c.id !== compId) return c;
        const items = [...(c.items || [])];
        items[itemIdx] = { ...items[itemIdx], ...patch };
        return { ...c, items };
      })
    );
  };

  const removeTimelineItem = (compId, itemIdx) => {
    updateStepProp(
      'components',
      activeComponents.map((c) =>
        c.id !== compId ? c : { ...c, items: (c.items || []).filter((_, i) => i !== itemIdx) }
      )
    );
  };

  // Stage drag/drop & pointer drag/resize for Hotspots (anchored to .workspace in px)
  const handleStageDragOver = (e) => {
    if (isPlayMode) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
    if (!isDragOverStage) setIsDragOverStage(true);
  };

  const handleStageDragLeave = (e) => {
    if (e.currentTarget.contains(e.relatedTarget)) return;
    setIsDragOverStage(false);
  };

  const handleStageDrop = (e) => {
    e.preventDefault();
    setIsDragOverStage(false);
    setDragPayloadType(null);
    if (isPlayMode || !stageRef.current) return;
    const payload = e.dataTransfer.getData('text/plain');
    const rect = stageRef.current.getBoundingClientRect();
    const xPct = clamp(((e.clientX - rect.left) / rect.width) * 100, 2, 98);
    const yPct = clamp(((e.clientY - rect.top) / rect.height) * 100, 2, 98);

    if (payload === 'new-hotspot') {
      const wsEl = workspaceRef.current;
      if (wsEl) {
        const wsRect = wsEl.getBoundingClientRect();
        const scale = isPlayMode ? 1 : zoom;
        const wsX = clamp(((e.clientX - wsRect.left) / wsRect.width) * 100, 1, 99);
        const wsYPx = clamp((e.clientY - wsRect.top) / scale, -85, 2000);
        addHotspotAt(wsX, wsYPx);
      } else {
        addHotspotAt(xPct, 180);
      }
      return;
    }
    if (payload.startsWith('component:')) {
      const kind = payload.replace('component:', '');
      const slot = yPct < 34 ? 'top' : xPct > 65 ? 'sidebar' : 'main';
      addComponentToStep(kind, slot);
    }
  };

  const handleHotspotPointerDown = (e, hotspot) => {
    if (isPlayMode) return;
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    setSelectedHotspotId(hotspot.id);
    setDraggingHotspotId(hotspot.id);
    setInspectorTab('hotspots');
  };

  const handleHotspotPointerMove = (e, hotspot) => {
    const wsEl = workspaceRef.current;
    if (isPlayMode || draggingHotspotId !== hotspot.id || !wsEl) return;
    e.stopPropagation();
    const rect = wsEl.getBoundingClientRect();
    const scale = isPlayMode ? 1 : zoom;
    const xPct = clamp(((e.clientX - rect.left) / rect.width) * 100, 1, 99);
    const yPx = clamp((e.clientY - rect.top) / scale, -85, 2000);
    updateHotspot(hotspot.id, { x: Math.round(xPct * 10) / 10, yPx: Math.round(yPx) });
  };

  const handleHotspotPointerUp = (e, hotspot) => {
    if (draggingHotspotId !== hotspot.id) return;
    e.stopPropagation();
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore if already released
    }
    setDraggingHotspotId(null);
  };

  const handleHotspotResizeDown = (e, hotspot) => {
    if (isPlayMode) return;
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    setSelectedHotspotId(hotspot.id);
    setResizingHotspotId(hotspot.id);
  };

  const handleHotspotResizeMove = (e, hotspot) => {
    const wsEl = workspaceRef.current;
    if (isPlayMode || resizingHotspotId !== hotspot.id || !wsEl) return;
    e.stopPropagation();
    const rect = wsEl.getBoundingClientRect();
    const scale = isPlayMode ? 1 : zoom;
    const cursorX = ((e.clientX - rect.left) / rect.width) * 100;
    const cursorYPx = (e.clientY - rect.top) / scale;
    const baseYPx =
      hotspot.yPx !== undefined && hotspot.yPx !== null
        ? Number(hotspot.yPx)
        : ((Number(hotspot.y) || 40) / 100) * (rect.height / scale);
    const nextW = clamp(Math.abs(cursorX - hotspot.x) * 2, 3, 80);
    const nextHPx = clamp(Math.abs(cursorYPx - baseYPx) * 2, 18, 300);
    updateHotspot(hotspot.id, { w: Math.round(nextW * 10) / 10, hPx: Math.round(nextHPx) });
  };

  const handleHotspotResizeUp = (e, hotspot) => {
    if (resizingHotspotId !== hotspot.id) return;
    e.stopPropagation();
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore if already released
    }
    setResizingHotspotId(null);
  };

  // Record Action Buttons CRUD
  const getCurrentActionButtons = (step) =>
    Array.isArray(step?.data?.actionButtons)
      ? step.data.actionButtons
      : TEMPLATE_DEFAULTS[step?.type]?.data?.actionButtons || [];

  const activeActionButtons = getCurrentActionButtons(activeStep);

  const addRecordActionButton = () =>
    updateField('actionButtons', [...activeActionButtons, { label: 'New Action', variant: 'neutral' }]);

  const updateRecordActionButton = (btnIdx, patch) => {
    const next = [...activeActionButtons];
    next[btnIdx] = { ...next[btnIdx], ...patch };
    updateField('actionButtons', next);
  };

  const removeRecordActionButton = (btnIdx) =>
    updateField(
      'actionButtons',
      activeActionButtons.filter((_, i) => i !== btnIdx)
    );

  const addActionToAllRecordPages = () => {
    const label = quickGlobalBtnLabel.trim();
    if (!label) return;
    setSteps((prev) =>
      prev.map((st) => {
        if (st.type === 'home') return st;
        const current = getCurrentActionButtons(st);
        if (current.some((b) => b.label === label)) return st;
        return {
          ...st,
          data: { ...st.data, actionButtons: [...current, { label, variant: 'neutral' }] }
        };
      })
    );
    showToast(`Button "${label}" ditambahkan ke semua Record Page`);
  };

  // List View & Image Upload
  const updateListViewColumns = (commaSeparated) => {
    const cols = commaSeparated
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    updateField('columns', cols.length ? cols : ['Name']);
  };

  const addListViewRow = () => {
    const cols = Array.isArray(activeStep?.data?.columns) ? activeStep.data.columns : ['Name'];
    const rows = Array.isArray(activeStep?.data?.rows) ? activeStep.data.rows : [];
    const newRow = cols.map((_, i) => (i === 0 ? `Record Baru ${rows.length + 1}` : '—'));
    updateField('rows', [...rows, newRow]);
  };

  const updateListViewCell = (rowIdx, colIdx, val) => {
    const rows = Array.isArray(activeStep?.data?.rows) ? [...activeStep.data.rows] : [];
    const row = Array.isArray(rows[rowIdx]) ? [...rows[rowIdx]] : [];
    row[colIdx] = val;
    rows[rowIdx] = row;
    updateField('rows', rows);
  };

  const removeListViewRow = (rowIdx) =>
    updateField(
      'rows',
      (activeStep?.data?.rows || []).filter((_, i) => i !== rowIdx)
    );

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      updateField('imageUrl', String(reader.result || ''));
      showToast(`Gambar "${file.name}" berhasil dimuat`);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  // Record Sub-Tabs CRUD
  const getCurrentRecordTabs = (step) => JSON.parse(JSON.stringify(getRecordSubTabs(step)));

  const addRecordSubTab = () => {
    const cur = getCurrentRecordTabs(activeStep);
    const next = [
      ...cur,
      {
        id: nextUid('rtab'),
        label: 'Custom Tab',
        sectionTitle: 'Related Items',
        items: [{ title: 'Sample Record Item', meta: 'Detail info • Today', value: 'Active' }]
      }
    ];
    updateField('recordTabs', next);
    setActiveSubTabByStep((prev) => ({ ...prev, [safeSelectedIdx]: next.length }));
  };

  const updateRecordSubTab = (tIdx, patch) => {
    const cur = getCurrentRecordTabs(activeStep);
    cur[tIdx] = { ...cur[tIdx], ...patch };
    updateField('recordTabs', cur);
  };

  const removeRecordSubTab = (tIdx) => {
    updateField(
      'recordTabs',
      getCurrentRecordTabs(activeStep).filter((_, i) => i !== tIdx)
    );
    setActiveSubTabByStep((prev) => ({ ...prev, [safeSelectedIdx]: 0 }));
  };

  const addRecordSubTabItem = (tIdx) => {
    const cur = getCurrentRecordTabs(activeStep);
    cur[tIdx].items = [
      ...(cur[tIdx].items || []),
      { title: 'New Item', meta: 'Subtitle / Date', value: 'Status' }
    ];
    updateField('recordTabs', cur);
  };

  const updateRecordSubTabItem = (tIdx, itemIdx, patch) => {
    const cur = getCurrentRecordTabs(activeStep);
    const items = [...(cur[tIdx].items || [])];
    items[itemIdx] = { ...items[itemIdx], ...patch };
    cur[tIdx].items = items;
    updateField('recordTabs', cur);
  };

  const removeRecordSubTabItem = (tIdx, itemIdx) => {
    const cur = getCurrentRecordTabs(activeStep);
    cur[tIdx].items = (cur[tIdx].items || []).filter((_, i) => i !== itemIdx);
    updateField('recordTabs', cur);
  };

  // Page Toast & Field Validation Alert
  const updateStepAlert = (patch) => {
    const cur = activeStep?.alert || { type: 'none', title: '', message: '', fieldErrors: [] };
    updateStepProp('alert', { ...cur, ...patch });
  };

  const addAlertFieldError = () => {
    const curErrors = Array.isArray(activeStep?.alert?.fieldErrors)
      ? activeStep.alert.fieldErrors
      : [];
    updateStepAlert({
      fieldErrors: [...curErrors, { field: 'Field Name', error: 'Field wajib diisi' }]
    });
  };

  const updateAlertFieldError = (errIdx, patch) => {
    const curErrors = [...(activeStep?.alert?.fieldErrors || [])];
    curErrors[errIdx] = { ...curErrors[errIdx], ...patch };
    updateStepAlert({ fieldErrors: curErrors });
  };

  const removeAlertFieldError = (errIdx) =>
    updateStepAlert({
      fieldErrors: (activeStep?.alert?.fieldErrors || []).filter((_, i) => i !== errIdx)
    });

  // App Launcher & Global Search CRUD
  const addLauncherApp = () =>
    setLauncherApps((prev) => [
      ...prev,
      {
        id: nextUid('app'),
        name: 'Custom App',
        description: 'Custom Salesforce Lightning application',
        color: '#0176d3',
        targetStepIdx: 0
      }
    ]);
  const updateLauncherApp = (id, patch) =>
    setLauncherApps((prev) => prev.map((a) => (a.id === id ? { ...a, ...patch } : a)));
  const removeLauncherApp = (id) => setLauncherApps((prev) => prev.filter((a) => a.id !== id));

  const addSearchItem = () =>
    setSearchItems((prev) => [
      ...prev,
      {
        id: nextUid('sr'),
        objectType: 'account',
        label: 'New Record',
        subtitle: 'Account • Recently Viewed',
        targetStepIdx: 0
      }
    ]);
  const updateSearchItem = (id, patch) =>
    setSearchItems((prev) => prev.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  const removeSearchItem = (id) => setSearchItems((prev) => prev.filter((s) => s.id !== id));

  // Notifications Bell CRUD
  const addNotification = () => {
    const approvalIdx = steps.findIndex((s) => s.type === 'approval');
    setNotifications((prev) => [
      {
        id: nextUid('notif'),
        type: 'approval',
        title: 'Approval Request: New Deal Discount',
        body: 'Requesting your approval to proceed with the enterprise quote.',
        time: 'Just now',
        unread: true,
        targetStepIdx: approvalIdx >= 0 ? approvalIdx : 0
      },
      ...prev
    ]);
  };
  const updateNotification = (id, patch) =>
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, ...patch } : n)));
  const removeNotification = (id) =>
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  const markAllNotificationsRead = () =>
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  const handleClickNotification = (nIdx) => {
    const targetNotif = notifications[nIdx];
    if (!targetNotif) return;
    setNotifications((prev) => prev.map((n, i) => (i === nIdx ? { ...n, unread: false } : n)));
    setNotifOpen(false);
    const target = clamp(Number(targetNotif.targetStepIdx) || 0, 0, steps.length - 1);
    selectStep(target);
  };

  // Home Dashboard Widgets CRUD
  const getHomeWidgets = () =>
    Array.isArray(activeStep?.data?.dashboardWidgets) && activeStep.data.dashboardWidgets.length
      ? JSON.parse(JSON.stringify(activeStep.data.dashboardWidgets))
      : JSON.parse(JSON.stringify(DEFAULT_DASHBOARD_WIDGETS));

  const addHomeWidget = () => {
    const cur = getHomeWidgets();
    updateField('dashboardWidgets', [
      ...cur,
      {
        id: nextUid('w'),
        title: 'Custom Chart',
        chartType: 'vbar',
        span: 1,
        metricValue: '40B',
        metricMax: 'Sum of Amount',
        dataText: 'Q1 | 18\nQ2 | 32\nQ3 | 27\nQ4 | 40',
        reportLabel: 'View Report',
        targetStepIdx: ''
      }
    ]);
  };

  const updateHomeWidget = (wIdx, patch) => {
    const cur = getHomeWidgets();
    cur[wIdx] = { ...cur[wIdx], ...patch };
    updateField('dashboardWidgets', cur);
  };

  const removeHomeWidget = (wIdx) => {
    const cur = getHomeWidgets().filter((_, i) => i !== wIdx);
    updateField('dashboardWidgets', cur);
  };

  const moveHomeWidget = (wIdx, dir) => {
    const cur = getHomeWidgets();
    const target = wIdx + dir;
    if (target < 0 || target >= cur.length) return;
    [cur[wIdx], cur[target]] = [cur[target], cur[wIdx]];
    updateField('dashboardWidgets', cur);
  };

  // Approval History CRUD & Live Approve/Reject Decision
  const addApprovalHistoryRow = () => {
    const cur = Array.isArray(activeStep?.data?.approvalHistory)
      ? activeStep.data.approvalHistory
      : [];
    updateField('approvalHistory', [
      ...cur,
      {
        stepName: `Step ${cur.length + 1}: Finance Review`,
        date: '12/09/2026 2:00 PM',
        status: 'Pending',
        assignedTo: 'Finance Director',
        actualApprover: 'Finance Director',
        comments: 'Pending review'
      }
    ]);
  };
  const updateApprovalHistoryRow = (rIdx, patch) => {
    const cur = [...(activeStep?.data?.approvalHistory || [])];
    cur[rIdx] = { ...cur[rIdx], ...patch };
    updateField('approvalHistory', cur);
  };
  const removeApprovalHistoryRow = (rIdx) =>
    updateField(
      'approvalHistory',
      (activeStep?.data?.approvalHistory || []).filter((_, i) => i !== rIdx)
    );

  const handleApprovalDecision = (decision, modalComment) => {
    const isApproved = decision === 'Approved';
    const history = Array.isArray(activeStep?.data?.approvalHistory)
      ? [...activeStep.data.approvalHistory]
      : [];
    const approverComment = (
      modalComment !== undefined ? modalComment : activeStep?.data?.approverComments || ''
    ).trim();
    if (history.length > 0) {
      history[0] = {
        ...history[0],
        status: decision,
        ...(approverComment ? { comments: approverComment } : {})
      };
    }
    setSteps((prev) => {
      const copy = [...prev];
      copy[safeSelectedIdx] = {
        ...copy[safeSelectedIdx],
        data: {
          ...copy[safeSelectedIdx].data,
          status: decision,
          ...(modalComment !== undefined ? { approverComments: approverComment } : {}),
          approvalHistory: history
        }
      };
      return copy;
    });
    const title = isApproved
      ? activeStep?.data?.approveToastTitle || 'Approval Request Approved'
      : activeStep?.data?.rejectToastTitle || 'Approval Request Rejected';
    const msg = isApproved
      ? activeStep?.data?.approveToastMsg || ''
      : activeStep?.data?.rejectToastMsg || '';
    showToast(msg ? `${title} — ${msg}` : title);
  };

  const openSubmitApprovalModal = (compId) => {
    const comp =
      activeComponents.find((c) => c.kind === 'submitApproval' && c.id === compId) ||
      activeComponents.find((c) => c.kind === 'submitApproval');
    setApprovalModal({
      mode: 'submit',
      compId: comp?.id || compId || null,
      title: comp?.modalTitle || 'Submit for Approval',
      submitLabel: 'Submit',
      comment: comp?.defaultComment || ''
    });
  };

  const openApproverDecisionModal = (decision) => {
    const isReject = decision === 'Rejected';
    const reqTitle = activeStep?.data?.requestTitle || 'Approval Request';
    setApprovalModal({
      mode: isReject ? 'reject' : 'approve',
      title: `${isReject ? 'Reject' : 'Approve'} ${reqTitle}`,
      submitLabel: isReject ? 'Reject' : 'Approve',
      comment: activeStep?.data?.approverComments || ''
    });
  };

  const confirmApprovalModal = () => {
    if (!approvalModal) return;
    const { mode, compId, comment } = approvalModal;
    const trimmed = (comment || '').trim();
    setApprovalModal(null);

    if (mode === 'approve') {
      handleApprovalDecision('Approved', trimmed);
      return;
    }
    if (mode === 'reject') {
      handleApprovalDecision('Rejected', trimmed);
      return;
    }

    // mode === 'submit'
    const comp =
      activeComponents.find((c) => c.kind === 'submitApproval' && c.id === compId) ||
      activeComponents.find((c) => c.kind === 'submitApproval');
    if (comp) {
      updateComponent(comp.id, { statusText: 'Pending', submittedComment: trimmed });
    }
    const approvalStepIdx = steps.findIndex((s) => s.type === 'approval');
    const explicitTarget =
      comp?.targetStepIdx !== undefined && comp?.targetStepIdx !== ''
        ? Number(comp.targetStepIdx)
        : null;
    const targetIdx =
      explicitTarget !== null
        ? clamp(explicitTarget, 0, steps.length - 1)
        : approvalStepIdx >= 0
          ? approvalStepIdx
          : safeSelectedIdx;

    const recordTitle =
      activeStep?.data?.opptyName ||
      activeStep?.data?.accountName ||
      activeStep?.data?.recordName ||
      'Record';

    setNotifications((prev) => [
      {
        id: nextUid('notif'),
        type: 'approval',
        title: comp?.notifTitle || `Approval Request: ${recordTitle}`,
        body: trimmed || `New approval request submitted for ${recordTitle}.`,
        time: 'Just now',
        unread: true,
        targetStepIdx: targetIdx
      },
      ...prev
    ]);

    if (approvalStepIdx >= 0 && trimmed) {
      setSteps((prev) => {
        const copy = [...prev];
        const ap = copy[approvalStepIdx];
        if (ap?.type === 'approval') {
          copy[approvalStepIdx] = {
            ...ap,
            data: { ...ap.data, submissionComments: trimmed, status: 'Pending' }
          };
        }
        return copy;
      });
    }

    showToast(comp?.submitToast || 'Record submitted for approval.');
    if (explicitTarget !== null) {
      selectStep(targetIdx);
    }
  };

  // Presenter Rail & Stage Interactions
  const handleRailClick = (e) => {
    const el = e.target.closest('[data-rail-action]');
    if (!el) return;
    const action = el.getAttribute('data-rail-action');
    if (action === 'prev') setSelectedIdx((i) => Math.max(0, i - 1));
    else if (action === 'next') setSelectedIdx((i) => Math.min(steps.length - 1, i + 1));
    else if (action === 'goto') setSelectedIdx(Number(el.getAttribute('data-rail-arg')) || 0);
    else if (action === 'collapse') setRailOpen(false);
  };

  const handleStageClick = (e) => {
    const subTabEl = e.target.closest('[data-subtab-idx]');
    if (subTabEl) {
      e.preventDefault();
      const idx = Number(subTabEl.getAttribute('data-subtab-idx')) || 0;
      setActiveSubTabByStep((prev) => ({ ...prev, [safeSelectedIdx]: idx }));
      return;
    }

    if (e.target.closest('[data-open-notifications]')) {
      e.preventDefault();
      setNotifOpen((v) => !v);
      setGlobalSearchOpen(false);
      setLauncherModalOpen(false);
      return;
    }

    if (!e.target.closest('.notif-dropdown') && !e.target.closest('[data-open-notifications]')) {
      setNotifOpen(false);
    }

    const submitApprovalEl = e.target.closest('[data-open-submit-approval]');
    if (submitApprovalEl) {
      e.preventDefault();
      openSubmitApprovalModal(submitApprovalEl.getAttribute('data-open-submit-approval'));
      return;
    }

    const approvalModalEl = e.target.closest('[data-open-approval-modal]');
    if (approvalModalEl) {
      e.preventDefault();
      openApproverDecisionModal(approvalModalEl.getAttribute('data-open-approval-modal'));
      return;
    }

    const approvalBtn = e.target.closest('[data-approval-decision]');
    if (approvalBtn) {
      e.preventDefault();
      handleApprovalDecision(approvalBtn.getAttribute('data-approval-decision'));
      return;
    }

    if (e.target.closest('[data-open-launcher]')) {
      e.preventDefault();
      setLauncherQuery('');
      setLauncherModalOpen(true);
      setGlobalSearchOpen(false);
      setNotifOpen(false);
      return;
    }

    if (e.target.closest('[data-global-search-input]')) {
      setGlobalSearchOpen(true);
      return;
    }

    if (!e.target.closest('.global-search-wrap')) {
      setGlobalSearchOpen(false);
    }

    const navTabEl = e.target.closest('[data-nav-target]');
    if (navTabEl) {
      e.preventDefault();
      const targetIdx = Number(navTabEl.getAttribute('data-nav-target'));
      if (!Number.isNaN(targetIdx) && targetIdx >= 0 && targetIdx < steps.length) {
        selectStep(targetIdx);
        if (!isPlayMode) showToast(`Tab clicked → Step ${targetIdx + 1}`);
      }
      return;
    }

    const w2lBtn = e.target.closest('[data-w2l-submit]');
    if (w2lBtn) {
      e.preventDefault();
      const msg = w2lBtn.getAttribute('data-w2l-submit') || 'Web-to-Lead submitted!';
      showToast(msg);
      if (safeSelectedIdx < steps.length - 1) {
        selectStep(safeSelectedIdx + 1);
      }
      return;
    }

    const actionBtn = e.target.closest('[data-record-action]');
    if (actionBtn) {
      e.preventDefault();
      showToast(`Action: ${actionBtn.getAttribute('data-record-action')}`);
      return;
    }

    const hotspot = e.target.closest('[data-hotspot]');
    if (!hotspot) return;
    e.preventDefault();
    const action = hotspot.getAttribute('data-hotspot');
    if (action === 'next' && safeSelectedIdx < steps.length - 1) {
      selectStep(safeSelectedIdx + 1);
      if (!isPlayMode) showToast(`Navigated to Step ${safeSelectedIdx + 2}`);
    }
  };

  // Export / Import / Reset
  const handleExportHtml = () => {
    exportDemoToSingleHtml(
      appName,
      steps,
      avatarInitials,
      presenter,
      tabRoutes,
      launcherApps,
      searchItems,
      notifications,
      projectName
    );
    showToast(`Exported "${projectName || appName}" HTML`);
  };

  const handleSaveJson = () => {
    const payload = JSON.stringify(
      {
        projectName,
        appName,
        avatarInitials,
        presenter,
        tabRoutes,
        launcherApps,
        searchItems,
        notifications,
        folders,
        steps
      },
      null,
      2
    );
    const slug =
      (projectName || appName || 'salesforce-demo')
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '') || 'salesforce-demo';
    const blob = new Blob([payload], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${slug}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Saved "${slug}.json"`);
  };

  const handleImportJson = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!Array.isArray(parsed.steps) || parsed.steps.length === 0) {
          showToast('Invalid JSON project format');
          return;
        }
        setProjectName(parsed.projectName || parsed.appName || file.name.replace(/\.json$/i, '') || 'B2B Sales Demo');
        setAppName(parsed.appName || 'Sales');
        setAvatarInitials(parsed.avatarInitials || 'AS');
        setPresenter({ ...DEFAULT_PRESENTER, ...(parsed.presenter || {}) });
        setTabRoutes(parsed.tabRoutes || {});
        setLauncherApps(
          Array.isArray(parsed.launcherApps) && parsed.launcherApps.length
            ? parsed.launcherApps
            : DEFAULT_LAUNCHER_APPS
        );
        setSearchItems(Array.isArray(parsed.searchItems) ? parsed.searchItems : DEFAULT_SEARCH_ITEMS);
        setNotifications(
          Array.isArray(parsed.notifications) ? parsed.notifications : DEFAULT_NOTIFICATIONS
        );
        setFolders(Array.isArray(parsed.folders) ? parsed.folders : []);
        setSteps(parsed.steps);
        selectStep(0);
        showToast(`Loaded "${parsed.appName || 'Demo'}"`);
      } catch {
        showToast('Failed to parse JSON file');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleReset = () => {
    if (!window.confirm('Reset seluruh project kembali ke template awal?')) return;
    setProjectName('B2B Sales Demo');
    setAppName('Sales');
    setAvatarInitials('AS');
    setPresenter(DEFAULT_PRESENTER);
    setTabRoutes({});
    setLauncherApps(DEFAULT_LAUNCHER_APPS);
    setSearchItems(DEFAULT_SEARCH_ITEMS);
    setNotifications(DEFAULT_NOTIFICATIONS);
    setFolders([]);
    setSteps(createDefaultSteps());
    selectStep(0);
    showToast('Project reset to default');
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-[#E2E8F0] text-[#0F172A] overflow-hidden select-none">
      <style>{sldsCss}</style>
      <style>{railCss}</style>

      <TopBar
        projectName={projectName}
        onProjectNameChange={setProjectName}
        totalSteps={steps.length}
        isPlayMode={isPlayMode}
        onSetPlayMode={(play) => {
          setIsPlayMode(play);
          if (play) setSelectedHotspotId(null);
        }}
        zoom={zoom}
        onSetZoom={setZoom}
        fileInputRef={fileInputRef}
        onImportJson={handleImportJson}
        onSaveJson={handleSaveJson}
        onSaveNow={handleSaveNow}
        autoSaveEnabled={autoSaveEnabled}
        onToggleAutoSave={() => setAutoSaveEnabled((v) => !v)}
        saveStatus={saveStatus}
        lastSavedAt={lastSavedAt}
        savedProjects={savedProjects}
        onSaveSnapshot={handleSaveSnapshot}
        onLoadSnapshot={handleLoadSnapshot}
        onDeleteSnapshot={handleDeleteSnapshot}
        onReset={handleReset}
        onExportHtml={handleExportHtml}
      />

      <div className="flex-1 flex overflow-hidden min-h-0">
        {!isPlayMode && (
          <LeftSidebar
            steps={steps}
            folders={folders}
            selectedIdx={safeSelectedIdx}
            onSelectStep={selectStep}
            onAddStep={addStep}
            onMoveStep={moveStep}
            onReorderStep={reorderStep}
            onDuplicateStep={duplicateStep}
            onRemoveStep={removeStep}
            onAddFolder={addFolder}
            onRenameFolder={renameFolder}
            onRemoveFolder={removeFolder}
            onAddHotspot={() => addHotspotAt(24, 180)}
            onDragHotspotStart={() => setDragPayloadType('hotspot')}
            onDragHotspotEnd={() => {
              setDragPayloadType(null);
              setIsDragOverStage(false);
            }}
          />
        )}

        {isPlayMode && railOpen && (
          <aside
            ref={railRef}
            className="presenter-rail is-embedded w-[360px] shrink-0 select-none"
            onClick={handleRailClick}
            dangerouslySetInnerHTML={{ __html: railHtml }}
          />
        )}

        <StageCanvas
          steps={steps}
          safeSelectedIdx={safeSelectedIdx}
          activeMeta={activeMeta}
          activeHotspots={activeHotspots}
          selectedHotspotId={selectedHotspotId}
          isPlayMode={isPlayMode}
          railOpen={railOpen}
          onToggleRail={setRailOpen}
          zoom={zoom}
          isFullImage={isFullImage}
          headerHtml={headerHtml}
          sceneHtml={sceneHtml}
          stageRef={stageRef}
          workspaceRef={workspaceRef}
          isDragOverStage={isDragOverStage}
          dragPayloadType={dragPayloadType}
          launcherApps={launcherApps}
          launcherModalOpen={launcherModalOpen}
          launcherQuery={launcherQuery}
          onCloseLauncher={() => setLauncherModalOpen(false)}
          onLauncherQueryChange={setLauncherQuery}
          searchItems={searchItems}
          globalSearchOpen={globalSearchOpen}
          globalSearchQuery={globalSearchQuery}
          onGlobalSearchInput={(q) => {
            setGlobalSearchQuery(q);
            setGlobalSearchOpen(true);
          }}
          onCloseGlobalSearch={() => setGlobalSearchOpen(false)}
          notifications={notifications}
          notifOpen={notifOpen}
          onCloseNotifications={() => setNotifOpen(false)}
          onMarkAllNotificationsRead={markAllNotificationsRead}
          onClickNotification={handleClickNotification}
          onApprovalCommentChange={(val) => updateField('approverComments', val)}
          approvalModal={approvalModal}
          onApprovalModalCommentChange={(val) =>
            setApprovalModal((prev) => (prev ? { ...prev, comment: val } : prev))
          }
          onCloseApprovalModal={() => setApprovalModal(null)}
          onConfirmApprovalModal={confirmApprovalModal}
          onSelectStep={selectStep}
          onAddHotspot={() => addHotspotAt(24, 180)}
          onStageClick={handleStageClick}
          onStageDragOver={handleStageDragOver}
          onStageDragLeave={handleStageDragLeave}
          onStageDrop={handleStageDrop}
          onSelectHotspot={(id) => {
            setSelectedHotspotId(id);
            setInspectorTab('hotspots');
          }}
          onHotspotPointerDown={handleHotspotPointerDown}
          onHotspotPointerMove={handleHotspotPointerMove}
          onHotspotPointerUp={handleHotspotPointerUp}
          onHotspotResizeDown={handleHotspotResizeDown}
          onHotspotResizeMove={handleHotspotResizeMove}
          onHotspotResizeUp={handleHotspotResizeUp}
        />

        {!isPlayMode && (
          <RightInspector
            activeMeta={activeMeta}
            safeSelectedIdx={safeSelectedIdx}
            totalSteps={steps.length}
            inspectorTab={inspectorTab}
            onSelectTab={setInspectorTab}
            activeComponentsCount={activeComponents.length}
            activeHotspotsCount={activeHotspots.length}
          >
            {inspectorTab === 'fields' && (
              <FieldsTab
                steps={steps}
                activeStep={activeStep}
                activeSchema={activeSchema}
                isRecordPage={isRecordPage}
                actionButtons={activeActionButtons}
                imageUploadRef={imageUploadRef}
                isCollapsed={isCollapsed}
                toggleSection={toggleSection}
                openSection={openSection}
                onUpdateCaption={(val) => updateStepProp('caption', val)}
                onUpdateStepProp={updateStepProp}
                onUpdateField={updateField}
                onUpdateFieldLabel={updateFieldLabel}
                onHideTemplateField={hideTemplateField}
                onRestoreTemplateField={restoreTemplateField}
                onUpdateStepAlert={updateStepAlert}
                onAddAlertFieldError={addAlertFieldError}
                onUpdateAlertFieldError={updateAlertFieldError}
                onRemoveAlertFieldError={removeAlertFieldError}
                onAddActionButton={addRecordActionButton}
                onUpdateActionButton={updateRecordActionButton}
                onRemoveActionButton={removeRecordActionButton}
                onSelectSubTab={(idx) =>
                  setActiveSubTabByStep((prev) => ({ ...prev, [safeSelectedIdx]: idx }))
                }
                onAddRecordSubTab={addRecordSubTab}
                onUpdateRecordSubTab={updateRecordSubTab}
                onRemoveRecordSubTab={removeRecordSubTab}
                onAddRecordSubTabItem={addRecordSubTabItem}
                onUpdateRecordSubTabItem={updateRecordSubTabItem}
                onRemoveRecordSubTabItem={removeRecordSubTabItem}
                onAddListField={addListField}
                onUpdateListField={updateListField}
                onRemoveListField={removeListField}
                onUpdateListViewColumns={updateListViewColumns}
                onAddListViewRow={addListViewRow}
                onUpdateListViewCell={updateListViewCell}
                onRemoveListViewRow={removeListViewRow}
                onAddApprovalHistoryRow={addApprovalHistoryRow}
                onUpdateApprovalHistoryRow={updateApprovalHistoryRow}
                onRemoveApprovalHistoryRow={removeApprovalHistoryRow}
                onAddHomeWidget={addHomeWidget}
                onUpdateHomeWidget={updateHomeWidget}
                onRemoveHomeWidget={removeHomeWidget}
                onMoveHomeWidget={moveHomeWidget}
                onOpenHtmlEditor={(cfg) =>
                  setHtmlEditorTarget({ ...cfg, kind: 'stepHtml', stepIdx: safeSelectedIdx })
                }
                onImageUpload={handleImageUpload}
              />
            )}

            {inspectorTab === 'components' && (
              <ComponentsTab
                steps={steps}
                activeComponents={activeComponents}
                isCollapsed={isCollapsed}
                toggleSection={toggleSection}
                onAddComponent={addComponentToStep}
                onUpdateComponent={updateComponent}
                onRemoveComponent={removeComponent}
                onMoveComponent={moveComponent}
                onAddTimelineItem={addTimelineItem}
                onUpdateTimelineItem={updateTimelineItem}
                onRemoveTimelineItem={removeTimelineItem}
                onDragComponentStart={() => setDragPayloadType('component')}
                onDragComponentEnd={() => {
                  setDragPayloadType(null);
                  setIsDragOverStage(false);
                }}
                onOpenHtmlEditor={(cfg) =>
                  setHtmlEditorTarget({ ...cfg, kind: 'compHtml' })
                }
              />
            )}

            {inspectorTab === 'hotspots' && (
              <HotspotsTab
                steps={steps}
                activeHotspots={activeHotspots}
                selectedHotspotId={selectedHotspotId}
                onSelectHotspot={setSelectedHotspotId}
                onAddHotspot={() => addHotspotAt(24, 180)}
                onUpdateHotspot={updateHotspot}
                onRemoveHotspot={removeHotspot}
              />
            )}

            {inspectorTab === 'global' && (
              <GlobalTab
                steps={steps}
                appName={appName}
                avatarInitials={avatarInitials}
                presenter={presenter}
                launcherApps={launcherApps}
                searchItems={searchItems}
                notifications={notifications}
                allNavTabs={allNavTabs}
                tabRoutes={tabRoutes}
                quickGlobalBtnLabel={quickGlobalBtnLabel}
                isCollapsed={isCollapsed}
                toggleSection={toggleSection}
                openSection={openSection}
                onAppNameChange={setAppName}
                onAvatarChange={setAvatarInitials}
                onPresenterChange={(patch) => setPresenter((p) => ({ ...p, ...patch }))}
                onAddLauncherApp={addLauncherApp}
                onUpdateLauncherApp={updateLauncherApp}
                onRemoveLauncherApp={removeLauncherApp}
                onAddSearchItem={addSearchItem}
                onUpdateSearchItem={updateSearchItem}
                onRemoveSearchItem={removeSearchItem}
                onAddNotification={addNotification}
                onUpdateNotification={updateNotification}
                onRemoveNotification={removeNotification}
                onUpdateTabRoute={(tabId, target) =>
                  setTabRoutes((prev) => ({ ...prev, [tabId]: target }))
                }
                onQuickGlobalBtnChange={setQuickGlobalBtnLabel}
                onApplyActionToAll={addActionToAllRecordPages}
              />
            )}
          </RightInspector>
        )}
      </div>

      {htmlEditorTarget && (
        <HtmlEditorModal
          title={htmlEditorTarget.title}
          value={htmlEditorTarget.getValue()}
          showWebToLeadPreset={!!htmlEditorTarget.showWebToLeadPreset}
          onChange={(nextVal) => {
            htmlEditorTarget.onChange(nextVal);
            setHtmlEditorTarget((prev) =>
              prev ? { ...prev, getValue: () => nextVal } : prev
            );
          }}
          onClose={() => setHtmlEditorTarget(null)}
        />
      )}

      {toast && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-[#0F1115] text-white text-[12px] font-medium px-3.5 py-2 rounded-[6px] shadow-[0_8px_24px_rgba(15,23,42,0.28)] z-50 border border-white/10">
          {toast}
        </div>
      )}
    </div>
  );
}
