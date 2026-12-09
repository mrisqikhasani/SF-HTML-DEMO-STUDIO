import { Icon } from '../../ui/Icons.jsx';

export default function ComponentsTab({
  activeComponents,
  isCollapsed,
  toggleSection,
  onAddComponent,
  onUpdateComponent,
  onRemoveComponent,
  onMoveComponent,
  onAddTimelineItem,
  onUpdateTimelineItem,
  onRemoveTimelineItem,
  onDragComponentStart,
  onDragComponentEnd
}) {
  const libraryItems = [
    {
      kind: 'salesPath',
      title: 'Sales Path (Stage)',
      desc: 'Chevron stages bergaya Salesforce Lightning',
      bg: '#0176d3',
      icon: Icon.path
    },
    {
      kind: 'activityTimeline',
      title: 'Activity Timeline',
      desc: 'Template daftar Task, Call, & Email',
      bg: '#3ba755',
      icon: Icon.timeline
    },
    {
      kind: 'customHtml',
      title: 'Custom HTML',
      desc: 'Tulis / tempel HTML & CSS bebas',
      bg: '#032d60',
      icon: Icon.code
    }
  ];

  return (
    <div className="space-y-3">
      {/* Component Library Accordion */}
      <div className="inspector-card rounded-lg overflow-hidden">
        <button
          type="button"
          onClick={() => toggleSection('comp:library', false)}
          className="inspector-card-header w-full px-3 py-2 flex items-center justify-between text-left cursor-pointer"
        >
          <span className="text-[11px] font-bold text-[#032d60]">Component Library</span>
          <span className="text-[#64748b]">
            {isCollapsed('comp:library', false) ? Icon.chevronRight : Icon.chevronDown}
          </span>
        </button>
        {!isCollapsed('comp:library', false) && (
          <div className="p-3 space-y-2.5 border-t border-[#e5ebf3]">
            <p className="text-[11px] text-[#64748b] leading-snug">
              Tarik komponen ke kolom atas (Full Width), kiri (Main), atau kanan (Sidebar) di layar Salesforce, atau klik untuk langsung menambahkan.
            </p>
            <div className="space-y-2">
              {libraryItems.map((item) => (
                <div
                  key={item.kind}
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer.setData('text/plain', `component:${item.kind}`);
                    e.dataTransfer.effectAllowed = 'copy';
                    onDragComponentStart();
                  }}
                  onDragEnd={onDragComponentEnd}
                  onClick={() => onAddComponent(item.kind)}
                  className="builder-card p-2.5 rounded-lg flex items-center gap-2.5 cursor-grab active:cursor-grabbing"
                >
                  <span
                    className="w-8 h-8 rounded-lg text-white flex items-center justify-center shrink-0 shadow-xs"
                    style={{ backgroundColor: item.bg }}
                  >
                    {item.icon}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-semibold text-[#032d60]">{item.title}</div>
                    <div className="text-[10px] text-[#64748b] truncate">{item.desc}</div>
                  </div>
                  <span className="text-[10px] font-semibold text-[#0176d3] bg-[#edf4ff] px-1.5 py-0.5 rounded">
                    + Add
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Added Components */}
      <div className="flex items-center justify-between pt-1">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#475569]">
          Added on This Page ({activeComponents.length})
        </span>
      </div>

      {activeComponents.length === 0 ? (
        <div className="inspector-card p-4 rounded-lg text-center">
          <div className="text-xs font-semibold text-[#334155]">Belum ada komponen tambahan</div>
          <p className="text-[11px] text-[#64748b] mt-1">
            Drag komponen di atas ke canvas untuk menambahkannya ke Record Page ini.
          </p>
        </div>
      ) : (
        activeComponents.map((comp, cIdx) => {
          const compKey = `comp:item:${comp.id}`;
          const compCollapsed = isCollapsed(compKey, false);

          return (
            <div key={comp.id} className="inspector-card rounded-lg overflow-hidden">
              <div
                onClick={() => toggleSection(compKey, false)}
                className="inspector-card-header px-3 py-2 flex items-center justify-between gap-1 cursor-pointer"
              >
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="text-[#64748b] shrink-0">
                    {compCollapsed ? Icon.chevronRight : Icon.chevronDown}
                  </span>
                  <span className="text-[11px] font-bold text-[#032d60] truncate">
                    {comp.kind === 'salesPath'
                      ? 'Sales Path (Stage)'
                      : comp.kind === 'customHtml'
                        ? 'Custom HTML'
                        : 'Activity Timeline'}
                  </span>
                </div>
                <div
                  className="flex items-center gap-1 shrink-0"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    onClick={() => {
                      const order = ['top', 'main', 'sidebar'];
                      const next = order[(order.indexOf(comp.slot || 'main') + 1) % order.length];
                      onUpdateComponent(comp.id, { slot: next });
                    }}
                    title="Pindah posisi (Full Width / Main / Sidebar)"
                    className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-white border border-[#cbd5e1] text-[#032d60] hover:border-[#0176d3] cursor-pointer"
                  >
                    {comp.slot === 'top' ? 'Full' : comp.slot === 'sidebar' ? 'Sidebar' : 'Main'}
                  </button>
                  <button
                    type="button"
                    disabled={cIdx === 0}
                    onClick={() => onMoveComponent(cIdx, -1)}
                    className="w-5 h-5 rounded hover:bg-white text-[#475569] disabled:opacity-25 flex items-center justify-center cursor-pointer"
                  >
                    {Icon.up}
                  </button>
                  <button
                    type="button"
                    disabled={cIdx === activeComponents.length - 1}
                    onClick={() => onMoveComponent(cIdx, 1)}
                    className="w-5 h-5 rounded hover:bg-white text-[#475569] disabled:opacity-25 flex items-center justify-center cursor-pointer"
                  >
                    {Icon.down}
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemoveComponent(comp.id)}
                    title="Hapus komponen"
                    className="w-5 h-5 rounded hover:bg-red-50 text-red-500 flex items-center justify-center cursor-pointer"
                  >
                    {Icon.trash}
                  </button>
                </div>
              </div>

              {!compCollapsed && (
                <div className="p-3 space-y-2.5 border-t border-[#e5ebf3]">
                  {comp.kind === 'salesPath' ? (
                    <>
                      <div>
                        <label className="block text-[11px] font-semibold text-[#334155] mb-1">
                          Active Stage
                        </label>
                        <select
                          value={comp.currentStage || (comp.stages || [])[0] || ''}
                          onChange={(e) =>
                            onUpdateComponent(comp.id, { currentStage: e.target.value })
                          }
                          className="w-full bg-white border border-[#cbd5e1] focus:border-[#0176d3] rounded-md px-2.5 py-1.5 text-xs text-[#0f172a] outline-none"
                        >
                          {(comp.stages || []).map((st, sIdx) => (
                            <option key={sIdx} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-[#334155] mb-1">
                          Action Button Label
                        </label>
                        <input
                          type="text"
                          value={comp.buttonLabel ?? 'Mark Stage as Complete'}
                          placeholder="Kosongkan untuk sembunyikan tombol"
                          onChange={(e) =>
                            onUpdateComponent(comp.id, { buttonLabel: e.target.value })
                          }
                          className="w-full bg-white border border-[#cbd5e1] focus:border-[#0176d3] rounded-md px-2.5 py-1.5 text-xs text-[#0f172a] outline-none"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-semibold text-[#334155]">
                            Stages ({comp.stages?.length || 0})
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              const nextStages = [
                                ...(comp.stages || []),
                                `Stage ${(comp.stages?.length || 0) + 1}`
                              ];
                              onUpdateComponent(comp.id, { stages: nextStages });
                            }}
                            className="inline-flex items-center gap-1 text-[10px] font-semibold bg-[#0176d3] hover:bg-[#015ba3] text-white px-2 py-0.5 rounded cursor-pointer"
                          >
                            {Icon.plus}
                            <span>Add Stage</span>
                          </button>
                        </div>

                        {(comp.stages || []).map((st, sIdx) => (
                          <div key={sIdx} className="flex items-center gap-1">
                            <input
                              type="text"
                              value={st}
                              onChange={(e) => {
                                const val = e.target.value;
                                const nextStages = [...(comp.stages || [])];
                                const wasActive = comp.currentStage === st;
                                nextStages[sIdx] = val;
                                onUpdateComponent(comp.id, {
                                  stages: nextStages,
                                  ...(wasActive ? { currentStage: val } : {})
                                });
                              }}
                              className="flex-1 bg-white border border-[#cbd5e1] focus:border-[#0176d3] rounded px-2 py-1 text-xs text-[#0f172a] outline-none min-w-0"
                            />
                            <button
                              type="button"
                              disabled={(comp.stages?.length || 0) <= 1}
                              onClick={() => {
                                const nextStages = (comp.stages || []).filter((_, i) => i !== sIdx);
                                onUpdateComponent(comp.id, {
                                  stages: nextStages,
                                  currentStage:
                                    comp.currentStage === st
                                      ? nextStages[0] || ''
                                      : comp.currentStage
                                });
                              }}
                              className="w-6 h-6 rounded hover:bg-red-50 text-red-500 disabled:opacity-25 flex items-center justify-center cursor-pointer shrink-0"
                            >
                              {Icon.trash}
                            </button>
                          </div>
                        ))}
                      </div>
                    </>
                  ) : (
                    <div>
                      <label className="block text-[11px] font-semibold text-[#334155] mb-1">
                        Card Title (Opsional)
                      </label>
                      <input
                        type="text"
                        value={comp.title || ''}
                        placeholder="Judul card..."
                        onChange={(e) => onUpdateComponent(comp.id, { title: e.target.value })}
                        className="w-full bg-white border border-[#cbd5e1] focus:border-[#0176d3] rounded-md px-2.5 py-1.5 text-xs text-[#0f172a] outline-none"
                      />
                    </div>
                  )}

                  {comp.kind === 'activityTimeline' && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-semibold text-[#334155]">
                          Timeline Items ({comp.items?.length || 0})
                        </span>
                        <button
                          type="button"
                          onClick={() => onAddTimelineItem(comp.id)}
                          className="inline-flex items-center gap-1 text-[10px] font-semibold bg-[#0176d3] hover:bg-[#015ba3] text-white px-2 py-0.5 rounded cursor-pointer"
                        >
                          {Icon.plus}
                          <span>Add Item</span>
                        </button>
                      </div>

                      {(comp.items || []).map((it, iIdx) => (
                        <div
                          key={iIdx}
                          className="p-2 rounded-md bg-[#f8fafc] border border-[#e2e8f0] space-y-1.5"
                        >
                          <div className="flex items-center gap-1">
                            <select
                              value={it.badgeType || 'task'}
                              onChange={(e) =>
                                onUpdateTimelineItem(comp.id, iIdx, { badgeType: e.target.value })
                              }
                              className="bg-white border border-[#cbd5e1] rounded px-1.5 py-1 text-[10px] font-semibold text-[#032d60] outline-none"
                            >
                              <option value="task">Task</option>
                              <option value="call">Call</option>
                              <option value="email">Email</option>
                              <option value="event">Meeting</option>
                            </select>
                            <input
                              type="text"
                              value={it.title}
                              placeholder="Judul aktivitas"
                              onChange={(e) =>
                                onUpdateTimelineItem(comp.id, iIdx, { title: e.target.value })
                              }
                              className="flex-1 bg-white border border-[#cbd5e1] rounded px-2 py-1 text-[11px] font-semibold text-[#0f172a] outline-none min-w-0"
                            />
                            <button
                              type="button"
                              onClick={() => onRemoveTimelineItem(comp.id, iIdx)}
                              className="w-6 h-6 rounded hover:bg-red-50 text-red-500 flex items-center justify-center cursor-pointer shrink-0"
                            >
                              {Icon.trash}
                            </button>
                          </div>
                          <div className="grid grid-cols-2 gap-1">
                            <select
                              value={it.group || (it.badgeType === 'task' ? 'upcoming' : 'past')}
                              onChange={(e) =>
                                onUpdateTimelineItem(comp.id, iIdx, { group: e.target.value })
                              }
                              className="bg-white border border-[#cbd5e1] rounded px-1.5 py-1 text-[10px] font-semibold text-[#032d60] outline-none"
                            >
                              <option value="upcoming">Upcoming &amp; Overdue</option>
                              <option value="past">This Month</option>
                            </select>
                            <input
                              type="text"
                              value={it.date || ''}
                              placeholder="Tanggal (mis. Oct 28)"
                              onChange={(e) =>
                                onUpdateTimelineItem(comp.id, iIdx, { date: e.target.value })
                              }
                              className="bg-white border border-[#cbd5e1] rounded px-2 py-1 text-[11px] text-[#0f172a] outline-none min-w-0"
                            />
                          </div>
                          <input
                            type="text"
                            value={it.subtitle}
                            placeholder="Keterangan aktivitas"
                            onChange={(e) =>
                              onUpdateTimelineItem(comp.id, iIdx, { subtitle: e.target.value })
                            }
                            className="w-full bg-white border border-[#cbd5e1] rounded px-2 py-1 text-[11px] text-[#475569] outline-none"
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  {comp.kind === 'customHtml' && (
                    <div>
                      <label className="block text-[11px] font-semibold text-[#334155] mb-1">
                        Custom HTML Code
                      </label>
                      <textarea
                        rows={7}
                        value={comp.html || ''}
                        onChange={(e) => onUpdateComponent(comp.id, { html: e.target.value })}
                        placeholder="<div>Tulis HTML custom di sini...</div>"
                        className="w-full font-mono text-[11px] leading-relaxed bg-[#0f172a] text-[#e2e8f0] border border-[#334155] focus:border-[#38bdf8] rounded-md p-2.5 outline-none resize-y"
                      />
                      <p className="text-[10px] text-[#64748b] mt-1">
                        Mendukung HTML &amp; inline CSS penuh — langsung tampil di preview dan ikut ter-export.
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })
      )}
    </div>
  );
}
