export default function RightInspector({
  activeMeta,
  safeSelectedIdx,
  totalSteps,
  inspectorTab,
  onSelectTab,
  activeComponentsCount,
  activeHotspotsCount,
  children
}) {
  return (
    <aside className="builder-sidebar-right w-80 border-l border-[#dce3ee] flex flex-col shrink-0 min-h-0 z-10">
      <div className="px-3.5 pt-3 pb-2.5 border-b border-[#e5ebf3] bg-gradient-to-b from-white to-[#f8fafc] shrink-0">
        <div className="flex items-center gap-2.5 mb-2.5">
          <span
            className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 shadow-sm"
            style={{ backgroundColor: activeMeta.color }}
            dangerouslySetInnerHTML={{ __html: activeMeta.icon }}
          />
          <div className="min-w-0">
            <div className="text-xs font-bold text-[#032d60] truncate">{activeMeta.label}</div>
            <div className="text-[11px] text-[#64748b]">
              Step {safeSelectedIdx + 1} of {totalSteps}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-4 bg-[#eef2f7] p-0.5 rounded-lg border border-[#dce3ee] text-[10px] font-semibold">
          <button
            type="button"
            onClick={() => onSelectTab('fields')}
            className={`py-1 rounded-md cursor-pointer transition ${
              inspectorTab === 'fields'
                ? 'bg-white text-[#032d60] shadow-xs'
                : 'text-[#64748b] hover:text-[#1e293b]'
            }`}
          >
            Fields
          </button>
          <button
            type="button"
            onClick={() => onSelectTab('components')}
            className={`py-1 rounded-md cursor-pointer transition inline-flex items-center justify-center gap-0.5 ${
              inspectorTab === 'components'
                ? 'bg-white text-[#032d60] shadow-xs'
                : 'text-[#64748b] hover:text-[#1e293b]'
            }`}
          >
            <span>Comp</span>
            {activeComponentsCount > 0 && (
              <span className="bg-[#06a59a] text-white text-[9px] px-1 rounded-full">
                {activeComponentsCount}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => onSelectTab('hotspots')}
            className={`py-1 rounded-md cursor-pointer transition inline-flex items-center justify-center gap-0.5 ${
              inspectorTab === 'hotspots'
                ? 'bg-white text-[#032d60] shadow-xs'
                : 'text-[#64748b] hover:text-[#1e293b]'
            }`}
          >
            <span>Hotspot</span>
            {activeHotspotsCount > 0 && (
              <span className="bg-[#0176d3] text-white text-[9px] px-1 rounded-full">
                {activeHotspotsCount}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => onSelectTab('global')}
            className={`py-1 rounded-md cursor-pointer transition ${
              inspectorTab === 'global'
                ? 'bg-white text-[#032d60] shadow-xs'
                : 'text-[#64748b] hover:text-[#1e293b]'
            }`}
          >
            Global
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto builder-scroll p-3.5 space-y-3.5 select-text">
        {children}
      </div>
    </aside>
  );
}
