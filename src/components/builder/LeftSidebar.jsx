import { useEffect, useRef, useState } from 'react';
import { PAGE_CATALOG, SCENE_META } from '../../constants/sceneConfig.js';
import { getStepTitlePreview } from '../../utils/builderHelpers.js';
import { Icon } from '../ui/Icons.jsx';

export default function LeftSidebar({
  steps,
  folders = [],
  selectedIdx,
  onSelectStep,
  onAddStep,
  onMoveStep,
  onReorderStep,
  onDuplicateStep,
  onRemoveStep,
  onAddFolder,
  onRenameFolder,
  onRemoveFolder,
  onAddHotspot,
  onDragHotspotStart,
  onDragHotspotEnd
}) {
  const [pagePickerOpen, setPagePickerOpen] = useState(false);
  const [pageSearch, setPageSearch] = useState('');
  const [collapsedFolders, setCollapsedFolders] = useState({});
  const [editingFolderId, setEditingFolderId] = useState(null);
  const [draggingIdx, setDraggingIdx] = useState(null);
  const [dragOverStepIdx, setDragOverStepIdx] = useState(null);
  const [dragOverFolderId, setDragOverFolderId] = useState(null);
  const pagePickerRef = useRef(null);

  useEffect(() => {
    if (!pagePickerOpen) return;
    const onDocClick = (e) => {
      if (pagePickerRef.current && !pagePickerRef.current.contains(e.target)) {
        setPagePickerOpen(false);
      }
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setPagePickerOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [pagePickerOpen]);

  const q = pageSearch.trim().toLowerCase();
  const filteredGroups = PAGE_CATALOG.map((g) => ({
    ...g,
    types: g.types.filter((t) => {
      if (!q) return true;
      const m = SCENE_META[t];
      return (
        m.label.toLowerCase().includes(q) ||
        m.shortLabel.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q) ||
        g.group.toLowerCase().includes(q)
      );
    })
  })).filter((g) => g.types.length > 0);

  const validFolderIds = new Set(folders.map((f) => f.id));
  const indexedSteps = steps.map((step, idx) => ({ step, idx }));
  const rootSteps = indexedSteps.filter(({ step }) => !step.folderId || !validFolderIds.has(step.folderId));

  const clearDragState = () => {
    setDraggingIdx(null);
    setDragOverStepIdx(null);
    setDragOverFolderId(null);
  };

  const renderStepCard = (s, idx, folderId) => {
    const isSelected = idx === selectedIdx;
    const isDragTarget = dragOverStepIdx === idx && draggingIdx !== null && draggingIdx !== idx;
    const rawMeta = SCENE_META[s.type] || SCENE_META.home;
    const badgeColor =
      s.type === 'custom' || s.type === 'listview'
        ? s.data?.iconColor || rawMeta.color
        : rawMeta.color;
    const badgeLabel =
      s.type === 'custom'
        ? s.data?.objectName || rawMeta.shortLabel
        : s.type === 'listview'
          ? `${s.data?.objectName || 'List'} View`
          : rawMeta.shortLabel;
    const titlePreview = getStepTitlePreview(s);
    const hsCount = Array.isArray(s.hotspots) ? s.hotspots.length : 0;

    return (
      <div
        key={idx}
        draggable
        onDragStart={(e) => {
          e.stopPropagation();
          setDraggingIdx(idx);
          e.dataTransfer.setData('text/plain', `reorder-step:${idx}`);
          e.dataTransfer.effectAllowed = 'move';
        }}
        onDragOver={(e) => {
          if (draggingIdx === null) return;
          e.preventDefault();
          e.stopPropagation();
          e.dataTransfer.dropEffect = 'move';
          if (dragOverStepIdx !== idx) setDragOverStepIdx(idx);
          if (dragOverFolderId !== null) setDragOverFolderId(null);
        }}
        onDrop={(e) => {
          e.preventDefault();
          e.stopPropagation();
          const from = draggingIdx;
          clearDragState();
          if (from !== null && (from !== idx || (steps[from]?.folderId || null) !== (folderId || null))) {
            onReorderStep(from, idx, folderId || null);
          }
        }}
        onDragEnd={clearDragState}
        onClick={() => onSelectStep(idx)}
        className={`group rounded-[5px] px-2 py-1.5 cursor-grab active:cursor-grabbing transition ${
          isSelected ? 'builder-card-active' : 'builder-card'
        } ${draggingIdx === idx ? 'opacity-45' : ''} ${
          isDragTarget ? 'ring-1 ring-[#0176D3] border-t-2 border-t-[#0176D3]' : ''
        }`}
      >
        <div className="flex items-center justify-between gap-1 mb-0.5">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="text-[#94A3B8] group-hover:text-[#475569] shrink-0" title="Drag untuk ubah urutan atau pindah folder">
              {Icon.grip}
            </span>
            <span
              className="w-5 h-5 rounded-[4px] font-studio-mono flex items-center justify-center text-[11px] font-semibold text-white shrink-0"
              style={{ backgroundColor: badgeColor }}
            >
              {idx + 1}
            </span>
            <span className="text-[11px] font-semibold text-[#64748B] truncate">
              {badgeLabel}
            </span>
            {hsCount > 0 && (
              <span className="font-studio-mono text-[10px] font-medium text-[#0176D3] bg-white border border-[#E2E8F0] px-1 rounded-[4px]">
                {hsCount}
              </span>
            )}
          </div>

          <div
            className="flex items-center gap-0.5 opacity-60 group-hover:opacity-100 transition"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => onMoveStep(idx, -1)}
              disabled={idx === 0}
              title="Move up"
              className="w-5 h-5 rounded hover:bg-white text-[#475569] disabled:opacity-25 flex items-center justify-center cursor-pointer"
            >
              {Icon.up}
            </button>
            <button
              type="button"
              onClick={() => onMoveStep(idx, 1)}
              disabled={idx === steps.length - 1}
              title="Move down"
              className="w-5 h-5 rounded hover:bg-white text-[#475569] disabled:opacity-25 flex items-center justify-center cursor-pointer"
            >
              {Icon.down}
            </button>
            <button
              type="button"
              onClick={() => onDuplicateStep(idx)}
              title="Duplicate step"
              className="w-5 h-5 rounded hover:bg-white text-[#0176d3] flex items-center justify-center cursor-pointer"
            >
              {Icon.copy}
            </button>
            <button
              type="button"
              onClick={() => onRemoveStep(idx)}
              title="Delete step"
              className="w-5 h-5 rounded hover:bg-red-50 text-red-500 flex items-center justify-center cursor-pointer"
            >
              {Icon.trash}
            </button>
          </div>
        </div>

        <div className="text-[12.5px] font-medium text-[#0F172A] truncate pl-6">{titlePreview}</div>
        <div className="text-[11px] text-[#64748B] truncate pl-6">
          {s.chapter ? `${s.chapter} · ` : ''}
          {s.caption || 'Belum ada judul step'}
        </div>
      </div>
    );
  };

  return (
    <aside className="builder-sidebar-left w-[260px] flex flex-col shrink-0 min-h-0 z-10">
      {/* Add Page Searchable Dropdown + Draggable Hotspot */}
      <div className="p-2.5 border-b border-[#E2E8F0]">
        <div ref={pagePickerRef} className="relative">
          <button
            type="button"
            onClick={() => {
              setPagePickerOpen((v) => !v);
              setPageSearch('');
            }}
            className="builder-btn-primary w-full h-[32px] inline-flex items-center justify-between px-2.5 rounded-[5px] text-[12px] font-semibold text-white cursor-pointer"
          >
            <span className="inline-flex items-center gap-1.5">
              {Icon.plus}
              <span>Add Screen</span>
            </span>
            <span className="opacity-85">
              {pagePickerOpen ? Icon.chevronDown : Icon.chevronRight}
            </span>
          </button>

          {pagePickerOpen && (
            <div className="absolute left-0 right-0 top-[calc(100%+6px)] z-40 bg-white border border-[#E2E8F0] rounded-[8px] shadow-[0_8px_24px_rgba(15,23,42,0.14)] overflow-hidden">
              <div className="p-2 border-b border-[#E2E8F0] bg-[#F8FAFC]">
                <input
                  type="text"
                  autoFocus
                  value={pageSearch}
                  onChange={(e) => setPageSearch(e.target.value)}
                  placeholder="Search pages..."
                  className="w-full h-[30px] bg-white border border-[#E2E8F0] focus:border-[#0176D3] rounded-[5px] px-2 text-[12px] text-[#0F172A] outline-none"
                />
              </div>
              <div className="max-h-72 overflow-y-auto builder-scroll p-1.5 space-y-2">
                {filteredGroups.length === 0 ? (
                  <div className="text-[11.5px] text-[#64748B] text-center py-4">
                    Tidak ada page yang cocok dengan &ldquo;{pageSearch}&rdquo;
                  </div>
                ) : (
                  filteredGroups.map((g) => (
                    <div key={g.group}>
                      <div className="px-1.5 pb-1 text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#64748B]">
                        {g.group}
                      </div>
                      <div className="space-y-0.5">
                        {g.types.map((type) => {
                          const meta = SCENE_META[type];
                          return (
                            <button
                              key={type}
                              type="button"
                              onClick={() => {
                                onAddStep(type);
                                setPagePickerOpen(false);
                                setPageSearch('');
                              }}
                              className="w-full group flex items-center gap-2 p-1.5 rounded-[5px] hover:bg-[#EFF6FF] cursor-pointer text-left transition"
                            >
                              <span
                                className="w-6 h-6 rounded-[4px] flex items-center justify-center shrink-0 scale-90"
                                style={{ backgroundColor: meta.color }}
                                dangerouslySetInnerHTML={{ __html: meta.icon }}
                              />
                              <div className="min-w-0 flex-1">
                                <div className="text-[12px] font-medium text-[#0F172A] group-hover:text-[#0176D3] truncate">
                                  {meta.label}
                                </div>
                                <div className="text-[10.5px] text-[#64748B] truncate">
                                  {meta.description}
                                </div>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Draggable Hotspot Tool (Clean Flat Studio Control) */}
        <div className="mt-2.5 pt-2.5 border-t border-[#E2E8F0]">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748B]">
              Hotspot Tool
            </span>
            <span className="text-[10.5px] text-[#64748B]">Drag to canvas</span>
          </div>
          <div
            draggable
            onDragStart={(e) => {
              e.dataTransfer.setData('text/plain', 'new-hotspot');
              e.dataTransfer.effectAllowed = 'copy';
              onDragHotspotStart();
            }}
            onDragEnd={onDragHotspotEnd}
            onClick={onAddHotspot}
            title="Tarik ke area mana saja di layar Salesforce, atau klik untuk menaruh hotspot"
            className="flex items-center gap-2 px-2 py-1.5 rounded-[5px] cursor-grab active:cursor-grabbing border border-dashed border-[#CBD5E1] hover:border-[#0176D3] bg-[#F8FAFC] hover:bg-[#EFF6FF] transition"
          >
            <span className="w-6 h-6 rounded-[4px] bg-[#0176D3] text-white flex items-center justify-center shrink-0">
              {Icon.crosshair}
            </span>
            <div className="min-w-0">
              <div className="text-[12px] font-medium text-[#0F172A]">Hotspot Box</div>
              <div className="text-[10.5px] text-[#64748B] truncate">
                Drag &amp; link to target step
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Step Flow Timeline Header + Add Folder */}
      <div className="px-2.5 pt-2.5 pb-1.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748B]">
            Flow
          </span>
          <span className="font-studio-mono text-[10.5px] font-medium text-[#64748B] bg-[#F8FAFC] border border-[#E2E8F0] px-1.5 rounded-[4px]">
            {steps.length}
          </span>
        </div>
        <button
          type="button"
          onClick={onAddFolder}
          title="Buat folder sub-journey baru"
          className="inline-flex items-center gap-1 text-[11px] font-medium text-[#0F172A] bg-[#F8FAFC] hover:bg-[#EFF6FF] hover:text-[#0176D3] border border-[#E2E8F0] px-2 h-[24px] rounded-[5px] cursor-pointer transition"
        >
          {Icon.folder}
          <span>Folder</span>
        </button>
      </div>

      {/* Drag & Drop Folders + Steps Tree */}
      <div className="flex-1 overflow-y-auto builder-scroll px-2.5 pb-3 space-y-1.5">
        {/* Folders */}
        {folders.map((folder) => {
          const folderSteps = indexedSteps.filter(({ step }) => step.folderId === folder.id);
          const isCollapsed = !!collapsedFolders[folder.id];
          const isOver = dragOverFolderId === folder.id;

          return (
            <div
              key={folder.id}
              onDragOver={(e) => {
                if (draggingIdx === null) return;
                e.preventDefault();
                e.dataTransfer.dropEffect = 'move';
                if (dragOverFolderId !== folder.id) setDragOverFolderId(folder.id);
                if (dragOverStepIdx !== null) setDragOverStepIdx(null);
              }}
              onDragLeave={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget) && dragOverFolderId === folder.id) {
                  setDragOverFolderId(null);
                }
              }}
              onDrop={(e) => {
                e.preventDefault();
                const from = draggingIdx;
                clearDragState();
                if (from === null) return;
                const lastInFolder = folderSteps[folderSteps.length - 1];
                const targetIdx = lastInFolder ? lastInFolder.idx : from;
                onReorderStep(from, targetIdx, folder.id);
              }}
              className={`rounded-lg border transition ${
                isOver
                  ? 'border-[#0176d3] bg-[#edf4ff] ring-2 ring-[#0176d3]/30'
                  : 'border-[#dce3ee] bg-[#f8fafc]'
              }`}
            >
              <div className="px-2.5 py-1.5 flex items-center justify-between gap-1">
                <div className="flex items-center gap-1.5 min-w-0 flex-1">
                  <button
                    type="button"
                    onClick={() =>
                      setCollapsedFolders((prev) => ({ ...prev, [folder.id]: !prev[folder.id] }))
                    }
                    className="text-[#64748b] hover:text-[#032d60] cursor-pointer shrink-0"
                  >
                    {isCollapsed ? Icon.chevronRight : Icon.chevronDown}
                  </button>
                  <span className="text-[#0176d3] shrink-0">{Icon.folder}</span>
                  {editingFolderId === folder.id ? (
                    <input
                      type="text"
                      autoFocus
                      value={folder.name}
                      onChange={(e) => onRenameFolder(folder.id, e.target.value)}
                      onBlur={() => setEditingFolderId(null)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === 'Escape') setEditingFolderId(null);
                      }}
                      className="flex-1 min-w-0 bg-white border border-[#0176d3] rounded px-1.5 py-0.5 text-[11px] font-bold text-[#032d60] outline-none"
                    />
                  ) : (
                    <button
                      type="button"
                      onDoubleClick={() => setEditingFolderId(folder.id)}
                      onClick={() =>
                        setCollapsedFolders((prev) => ({ ...prev, [folder.id]: !prev[folder.id] }))
                      }
                      title="Klik untuk buka/tutup, double-click untuk rename"
                      className="text-[11px] font-bold text-[#032d60] truncate text-left cursor-pointer flex-1"
                    >
                      {folder.name}
                    </button>
                  )}
                  <span className="text-[9.5px] font-semibold text-[#64748b] bg-white border border-[#e2e8f0] px-1.5 rounded-full shrink-0">
                    {folderSteps.length}
                  </span>
                </div>

                <div className="flex items-center gap-0.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setEditingFolderId(folder.id)}
                    title="Ubah nama folder"
                    className="w-5 h-5 rounded hover:bg-white text-[#64748b] hover:text-[#0176d3] flex items-center justify-center cursor-pointer"
                  >
                    {Icon.edit}
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemoveFolder(folder.id)}
                    title="Hapus folder (page di dalam tetap aman)"
                    className="w-5 h-5 rounded hover:bg-red-50 text-[#94a3b8] hover:text-red-500 flex items-center justify-center cursor-pointer"
                  >
                    {Icon.trash}
                  </button>
                </div>
              </div>

              {!isCollapsed && (
                <div className="px-2 pb-2 space-y-1.5">
                  {folderSteps.length === 0 ? (
                    <div className="text-[10px] text-[#64748b] text-center py-2.5 border border-dashed border-[#cbd5e1] rounded-md bg-white/70">
                      Drag page ke sini untuk mengelompokkan
                    </div>
                  ) : (
                    folderSteps.map(({ step, idx }) => renderStepCard(step, idx, folder.id))
                  )}
                </div>
              )}
            </div>
          );
        })}

        {/* Root / Unfiled Steps */}
        <div
          onDragOver={(e) => {
            if (draggingIdx === null) return;
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
            if (dragOverFolderId !== '__root__') setDragOverFolderId('__root__');
            if (dragOverStepIdx !== null) setDragOverStepIdx(null);
          }}
          onDragLeave={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget) && dragOverFolderId === '__root__') {
              setDragOverFolderId(null);
            }
          }}
          onDrop={(e) => {
            e.preventDefault();
            const from = draggingIdx;
            clearDragState();
            if (from === null) return;
            const lastRoot = rootSteps[rootSteps.length - 1];
            const targetIdx = lastRoot ? lastRoot.idx : steps.length - 1;
            onReorderStep(from, targetIdx, null);
          }}
          className={`space-y-2 rounded-lg transition ${
            folders.length > 0 && dragOverFolderId === '__root__'
              ? 'p-1.5 bg-[#edf4ff] ring-2 ring-[#0176d3]/30'
              : ''
          }`}
        >
          {folders.length > 0 && (
            <div className="px-1 pt-1 text-[10px] font-bold uppercase tracking-wider text-[#64748b]">
              Pages Lainnya ({rootSteps.length})
            </div>
          )}
          {rootSteps.map(({ step, idx }) => renderStepCard(step, idx, null))}
          {folders.length > 0 && rootSteps.length === 0 && draggingIdx !== null && (
            <div className="text-[10px] text-[#0176d3] text-center py-2 border border-dashed border-[#93c5fd] rounded-md bg-[#f0f7ff]">
              Drop di sini untuk keluarkan dari folder
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
