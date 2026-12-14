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
    <aside className="builder-sidebar-right w-[310px] flex flex-col shrink-0 min-h-0 z-10">
      <div className="px-3 pt-2.5 pb-2 border-b border-[#E2E8F0] bg-white shrink-0">
        <div className="flex items-center gap-2 mb-2">
          <span
            className="w-7 h-7 rounded-[5px] flex items-center justify-center shrink-0 scale-95"
            style={{ backgroundColor: activeMeta.color }}
            dangerouslySetInnerHTML={{ __html: activeMeta.icon }}
          />
          <div className="min-w-0 flex-1">
            <div className="text-[12.5px] font-semibold text-[#0F172A] truncate">
              {activeMeta.label}
            </div>
            <div className="font-studio-mono text-[10.5px] text-[#64748B]">
              Step {safeSelectedIdx + 1} / {totalSteps}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-4 bg-[#F8FAFC] p-0.5 rounded-[6px] border border-[#E2E8F0] text-[11px] font-medium">
          <button
            type="button"
            onClick={() => onSelectTab('fields')}
            className={`h-[26px] rounded-[4px] cursor-pointer transition ${
              inspectorTab === 'fields'
                ? 'bg-white text-[#0176D3] font-semibold border border-[#E2E8F0]'
                : 'text-[#64748B] hover:text-[#0F172A]'
            }`}
          >
            Fields
          </button>
          <button
            type="button"
            onClick={() => onSelectTab('components')}
            className={`h-[26px] rounded-[4px] cursor-pointer transition inline-flex items-center justify-center gap-1 ${
              inspectorTab === 'components'
                ? 'bg-white text-[#0176D3] font-semibold border border-[#E2E8F0]'
                : 'text-[#64748B] hover:text-[#0F172A]'
            }`}
          >
            <span>Comp</span>
            {activeComponentsCount > 0 && (
              <span className="font-studio-mono text-[9.5px] bg-[#EFF6FF] text-[#0176D3] px-1 rounded-[3px]">
                {activeComponentsCount}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => onSelectTab('hotspots')}
            className={`h-[26px] rounded-[4px] cursor-pointer transition inline-flex items-center justify-center gap-1 ${
              inspectorTab === 'hotspots'
                ? 'bg-white text-[#0176D3] font-semibold border border-[#E2E8F0]'
                : 'text-[#64748B] hover:text-[#0F172A]'
            }`}
          >
            <span>Hotspot</span>
            {activeHotspotsCount > 0 && (
              <span className="font-studio-mono text-[9.5px] bg-[#EFF6FF] text-[#0176D3] px-1 rounded-[3px]">
                {activeHotspotsCount}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => onSelectTab('global')}
            className={`h-[26px] rounded-[4px] cursor-pointer transition ${
              inspectorTab === 'global'
                ? 'bg-white text-[#0176D3] font-semibold border border-[#E2E8F0]'
                : 'text-[#64748B] hover:text-[#0F172A]'
            }`}
          >
            Global
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto builder-scroll p-2.5 space-y-2.5 select-text">
        {children}
      </div>
    </aside>
  );
}
