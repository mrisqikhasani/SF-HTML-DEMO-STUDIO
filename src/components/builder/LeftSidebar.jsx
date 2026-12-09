import { useEffect, useRef, useState } from 'react';
import { PAGE_CATALOG, SCENE_META } from '../../constants/sceneConfig.js';
import { getStepTitlePreview } from '../../utils/builderHelpers.js';
import { Icon } from '../ui/Icons.jsx';

export default function LeftSidebar({
  steps,
  selectedIdx,
  onSelectStep,
  onAddStep,
  onMoveStep,
  onDuplicateStep,
  onRemoveStep,
  onAddHotspot,
  onDragHotspotStart,
  onDragHotspotEnd
}) {
  const [pagePickerOpen, setPagePickerOpen] = useState(false);
  const [pageSearch, setPageSearch] = useState('');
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

  return (
    <aside className="builder-sidebar-left w-72 border-r border-[#dce3ee] flex flex-col shrink-0 min-h-0 z-10">
      {/* Searchable Add Page Dropdown + Draggable Hotspot */}
      <div className="p-3.5 border-b border-[#e5ebf3]">
        <div ref={pagePickerRef} className="relative">
          <button
            type="button"
            onClick={() => {
              setPagePickerOpen((v) => !v);
              setPageSearch('');
            }}
            className="builder-btn-primary w-full inline-flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold text-white cursor-pointer"
          >
            <span className="inline-flex items-center gap-1.5">
              {Icon.plus}
              <span>Add Page</span>
            </span>
            <span className="opacity-85">
              {pagePickerOpen ? Icon.chevronDown : Icon.chevronRight}
            </span>
          </button>

          {pagePickerOpen && (
            <div className="absolute left-0 right-0 top-[calc(100%+6px)] z-40 bg-white border border-[#cbd5e1] rounded-xl shadow-[0_14px_34px_rgba(3,45,96,0.18)] overflow-hidden">
              <div className="p-2 border-b border-[#e5ebf3] bg-[#f8fafc]">
                <input
                  type="text"
                  autoFocus
                  value={pageSearch}
                  onChange={(e) => setPageSearch(e.target.value)}
                  placeholder="Search pages (e.g. list, mockup, account)..."
                  className="w-full bg-white border border-[#cbd5e1] focus:border-[#0176d3] rounded-md px-2.5 py-1.5 text-xs text-[#0f172a] outline-none"
                />
              </div>
              <div className="max-h-72 overflow-y-auto builder-scroll p-2 space-y-2.5">
                {filteredGroups.length === 0 ? (
                  <div className="text-[11px] text-[#64748b] text-center py-4">
                    Tidak ada page yang cocok dengan &ldquo;{pageSearch}&rdquo;
                  </div>
                ) : (
                  filteredGroups.map((g) => (
                    <div key={g.group}>
                      <div className="px-1.5 pb-1 text-[10px] font-bold uppercase tracking-wider text-[#64748b]">
                        {g.group}
                      </div>
                      <div className="space-y-1">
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
                              className="w-full group flex items-center gap-2.5 p-1.5 rounded-lg hover:bg-[#f0f7ff] cursor-pointer text-left transition"
                            >
                              <span
                                className="w-7 h-7 rounded-md flex items-center justify-center shrink-0 shadow-xs scale-90"
                                style={{ backgroundColor: meta.color }}
                                dangerouslySetInnerHTML={{ __html: meta.icon }}
                              />
                              <div className="min-w-0 flex-1">
                                <div className="text-xs font-semibold text-[#0f172a] group-hover:text-[#0176d3] truncate">
                                  {meta.label}
                                </div>
                                <div className="text-[10px] text-[#64748b] truncate">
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

        {/* Draggable Hotspot Tool */}
        <div className="mt-3 pt-3 border-t border-[#e5ebf3]">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#475569]">
              Interactive Hotspot
            </span>
            <span className="text-[10px] text-[#0176d3] font-medium">Drag &amp; Drop</span>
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
            className="builder-card flex items-center gap-2.5 px-2.5 py-2 rounded-lg cursor-grab active:cursor-grabbing border-dashed border-[#93c5fd] bg-gradient-to-r from-[#f0f7ff] to-white"
          >
            <span className="w-7 h-7 rounded-full bg-gradient-to-b from-[#38bdf8] to-[#0176d3] text-white flex items-center justify-center shrink-0 shadow-sm">
              {Icon.crosshair}
            </span>
            <div className="min-w-0">
              <div className="text-xs font-semibold text-[#032d60]">Hotspot Box</div>
              <div className="text-[10px] text-[#475569] truncate">
                Drag ke canvas &amp; pilih step tujuan
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Step Flow Timeline */}
      <div className="px-3.5 pt-3 pb-2 flex items-center justify-between">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#475569]">
          Demo Flow
        </span>
        <span className="text-[11px] font-semibold text-[#0176d3] bg-[#edf4ff] px-2 py-0.5 rounded-full">
          {steps.length} Steps
        </span>
      </div>

      <div className="flex-1 overflow-y-auto builder-scroll px-3.5 pb-4 space-y-2">
        {steps.map((s, idx) => {
          const isSelected = idx === selectedIdx;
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
              onClick={() => onSelectStep(idx)}
              className={`group rounded-lg p-2.5 cursor-pointer transition ${
                isSelected ? 'builder-card-active' : 'builder-card'
              }`}
            >
              <div className="flex items-center justify-between gap-1 mb-1">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span
                    className="w-5 h-5 rounded flex items-center justify-center text-[10px] font-bold text-white shrink-0 shadow-xs"
                    style={{ backgroundColor: badgeColor }}
                  >
                    {idx + 1}
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-wide text-[#032d60] truncate">
                    {badgeLabel}
                  </span>
                  {hsCount > 0 && (
                    <span className="text-[10px] font-semibold text-[#0176d3] bg-white border border-[#bfdbfe] px-1.5 rounded-full">
                      {hsCount} pin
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

              <div className="text-xs font-medium text-[#0f172a] truncate pl-6">{titlePreview}</div>
              <div className="text-[11px] text-[#64748b] truncate pl-6 mt-0.5">
                {s.chapter ? `${s.chapter} · ` : ''}
                {s.caption || 'Belum ada judul step'}
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
