import { Icon } from '../ui/Icons.jsx';

export default function TopBar({
  appName,
  onAppNameChange,
  isPlayMode,
  onSetPlayMode,
  zoom,
  onSetZoom,
  fileInputRef,
  onImportJson,
  onSaveJson,
  onReset,
  onExportHtml
}) {
  return (
    <header className="builder-topbar h-[54px] text-white px-4 flex items-center justify-between gap-3 shrink-0 z-30">
      {/* Left: Product Identity */}
      <div className="flex items-center gap-3 min-w-0">
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-b from-[#1b96ff] to-[#0176d3] flex items-center justify-center shadow-[0_2px_8px_rgba(1,118,211,0.45)] text-white">
            {Icon.bolt}
          </div>
          <div className="leading-tight">
            <div className="text-[13px] font-bold tracking-tight text-white">
              Salesforce Demo Studio
            </div>
            <div className="text-[10px] text-blue-200/90 flex items-center gap-1.5">
              <span>Lightning Page Builder</span>
              <span className="inline-flex items-center gap-1 text-emerald-300 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Saved
              </span>
            </div>
          </div>
        </div>

        <div className="h-5 w-px bg-white/15 hidden lg:block" />

        <div className="hidden lg:flex items-center gap-2">
          <span className="text-[11px] text-blue-200/80">App</span>
          <input
            type="text"
            value={appName}
            onChange={(e) => onAppNameChange(e.target.value)}
            className="w-28 bg-white/10 hover:bg-white/15 focus:bg-white focus:text-[#032d60] border border-white/15 rounded-md px-2.5 py-1 text-xs font-medium text-white outline-none transition"
          />
        </div>
      </div>

      {/* Center: Mode & Zoom */}
      <div className="flex items-center gap-2.5">
        <div className="bg-[#021c3d]/90 p-0.5 rounded-lg flex items-center border border-white/10 shadow-inner">
          <button
            type="button"
            onClick={() => onSetPlayMode(false)}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold transition cursor-pointer ${
              !isPlayMode ? 'bg-white text-[#032d60] shadow-sm' : 'text-blue-200 hover:text-white'
            }`}
          >
            {Icon.edit}
            <span>Design</span>
          </button>
          <button
            type="button"
            onClick={() => onSetPlayMode(true)}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold transition cursor-pointer ${
              isPlayMode ? 'bg-[#0176d3] text-white shadow-sm' : 'text-blue-200 hover:text-white'
            }`}
          >
            {Icon.play}
            <span>Preview</span>
          </button>
        </div>

        {!isPlayMode && (
          <div className="hidden md:flex items-center bg-[#021c3d]/90 rounded-lg border border-white/10 p-0.5 gap-0.5 text-[11px]">
            {[0.75, 0.85, 1].map((z) => (
              <button
                key={z}
                type="button"
                onClick={() => onSetZoom(z)}
                className={`px-2 py-0.5 rounded font-medium cursor-pointer transition ${
                  zoom === z ? 'bg-white/20 text-white' : 'text-blue-200/80 hover:text-white'
                }`}
              >
                {Math.round(z * 100)}%
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-1.5 shrink-0">
        <input
          ref={fileInputRef}
          type="file"
          accept=".json"
          onChange={onImportJson}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          title="Import JSON Project"
          className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium bg-white/10 hover:bg-white/20 text-white border border-white/15 cursor-pointer transition"
        >
          {Icon.upload}
          <span>Import</span>
        </button>
        <button
          type="button"
          onClick={onSaveJson}
          title="Save JSON Project"
          className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium bg-white/10 hover:bg-white/20 text-white border border-white/15 cursor-pointer transition"
        >
          {Icon.save}
          <span>Save</span>
        </button>
        <button
          type="button"
          onClick={onReset}
          title="Reset to Default Template"
          className="hidden xl:inline-flex items-center gap-1 px-2 py-1.5 rounded-md text-xs font-medium text-blue-200 hover:text-white hover:bg-white/10 cursor-pointer transition"
        >
          {Icon.reset}
        </button>
        <button
          type="button"
          onClick={onExportHtml}
          className="builder-btn-primary inline-flex items-center gap-1.5 text-white font-semibold text-xs px-3.5 py-1.5 rounded-md cursor-pointer"
        >
          {Icon.download}
          <span>Export HTML</span>
        </button>
      </div>
    </header>
  );
}
