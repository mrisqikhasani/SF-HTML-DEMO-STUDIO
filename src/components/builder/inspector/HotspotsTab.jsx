import { SCENE_META } from '../../../constants/sceneConfig.js';
import { clamp, getStepTitlePreview } from '../../../utils/builderHelpers.js';
import { Icon } from '../../ui/Icons.jsx';

export default function HotspotsTab({
  steps,
  activeHotspots,
  selectedHotspotId,
  onSelectHotspot,
  onAddHotspot,
  onUpdateHotspot,
  onRemoveHotspot
}) {
  return (
    <div className="space-y-3">
      <div className="inspector-card p-2.5 rounded-[6px] bg-[#F8FAFC] border-[#E2E8F0]">
        <div className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748B] mb-1">
          Interactive Hotspots
        </div>
        <p className="text-[11.5px] text-[#64748B] leading-snug mb-2">
          Seret area biru langsung di layar Salesforce untuk mengatur posisi &amp; ukuran, lalu pilih step tujuan.
        </p>
        <button
          type="button"
          onClick={onAddHotspot}
          className="builder-btn-primary w-full h-[30px] inline-flex items-center justify-center gap-1.5 text-white text-[12px] font-semibold rounded-[5px] cursor-pointer"
        >
          {Icon.crosshair}
          <span>Add Hotspot Box</span>
        </button>
      </div>

      {activeHotspots.length === 0 ? (
        <div className="inspector-card p-5 rounded-lg text-center">
          <div className="text-xs font-semibold text-[#334155]">Belum ada Hotspot</div>
          <p className="text-[11px] text-[#64748b] mt-1">
            Drag &ldquo;Hotspot Box&rdquo; dari panel kiri ke canvas, atau klik tombol di atas.
          </p>
        </div>
      ) : (
        activeHotspots.map((hs, idx) => {
          const isSel = hs.id === selectedHotspotId;
          return (
            <div
              key={hs.id}
              onClick={() => onSelectHotspot(hs.id)}
              className={`rounded-lg p-3 space-y-2.5 cursor-pointer transition ${
                isSel ? 'builder-card-active' : 'inspector-card'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#0176d3] text-white text-[10px] font-bold flex items-center justify-center">
                    {idx + 1}
                  </span>
                  <span className="text-xs font-bold text-[#032d60]">Hotspot #{idx + 1}</span>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onRemoveHotspot(hs.id);
                  }}
                  title="Delete hotspot"
                  className="w-6 h-6 rounded hover:bg-red-50 text-red-500 flex items-center justify-center cursor-pointer"
                >
                  {Icon.trash}
                </button>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#334155] mb-1">
                  Tooltip Label
                </label>
                <input
                  type="text"
                  value={hs.label}
                  onChange={(e) => onUpdateHotspot(hs.id, { label: e.target.value })}
                  placeholder="Contoh: Klik untuk buka Opportunity"
                  className="w-full bg-white border border-[#cbd5e1] focus:border-[#0176d3] rounded-md px-2.5 py-1.5 text-xs text-[#0f172a] outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#334155] mb-1">
                  Target Step (Arahkan ke)
                </label>
                <select
                  value={clamp(Number(hs.targetStepIdx) || 0, 0, steps.length - 1)}
                  onChange={(e) =>
                    onUpdateHotspot(hs.id, { targetStepIdx: Number(e.target.value) })
                  }
                  className="w-full bg-white border border-[#cbd5e1] focus:border-[#0176d3] rounded-md px-2.5 py-1.5 text-xs text-[#0f172a] outline-none"
                >
                  {steps.map((st, sIdx) => {
                    const stLabel =
                      st.type === 'custom'
                        ? st.data?.objectName || 'Custom'
                        : SCENE_META[st.type]?.shortLabel || st.type;
                    return (
                      <option key={sIdx} value={sIdx}>
                        Step {sIdx + 1} — {stLabel}: {getStepTitlePreview(st).slice(0, 26)}
                      </option>
                    );
                  })}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#334155] mb-1">
                  Tampilan Hotspot
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  {[
                    { id: 'box', label: 'Highlight Box' },
                    { id: 'dot', label: 'Dot Pin' }
                  ].map((opt) => {
                    const active = (hs.shape || 'box') === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => onUpdateHotspot(hs.id, { shape: opt.id })}
                        className={`py-1 rounded-md text-[11px] font-semibold border cursor-pointer transition ${
                          active
                            ? 'bg-[#0176d3] text-white border-[#0176d3]'
                            : 'bg-white text-[#334155] border-[#cbd5e1] hover:bg-slate-50'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {(hs.shape || 'box') === 'box' && (
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <div className="flex justify-between text-[10px] text-[#475569] mb-0.5">
                      <span>Lebar</span>
                      <span>{Math.round(hs.w || 16)}%</span>
                    </div>
                    <input
                      type="range"
                      min="3"
                      max="60"
                      step="0.5"
                      value={hs.w || 16}
                      onChange={(e) => onUpdateHotspot(hs.id, { w: Number(e.target.value) })}
                      className="w-full accent-[#0176d3]"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-[10px] text-[#475569] mb-0.5">
                      <span>Tinggi</span>
                      <span>{Math.round(hs.hPx || 32)}px</span>
                    </div>
                    <input
                      type="range"
                      min="18"
                      max="220"
                      step="2"
                      value={hs.hPx || 32}
                      onChange={(e) => onUpdateHotspot(hs.id, { hPx: Number(e.target.value) })}
                      className="w-full accent-[#0176d3]"
                    />
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between text-[10px] text-[#64748b] pt-1 border-t border-[#e5ebf3]">
                <span>
                  Position: X {hs.x}% • Y{' '}
                  {hs.yPx !== undefined && hs.yPx !== null ? `${Math.round(hs.yPx)}px` : `${hs.y}%`}
                </span>
                <span>Drag / resize on canvas</span>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}
