import { useEffect, useRef, useState } from 'react';
import { formatSaveTime } from '../../utils/builderHelpers.js';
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
  onSaveNow,
  autoSaveEnabled = true,
  onToggleAutoSave,
  saveStatus = 'saved',
  lastSavedAt,
  savedProjects = [],
  onSaveSnapshot,
  onLoadSnapshot,
  onDeleteSnapshot,
  onReset,
  onExportHtml
}) {
  const [saveMenuOpen, setSaveMenuOpen] = useState(false);
  const [snapshotName, setSnapshotName] = useState('');
  const saveMenuRef = useRef(null);

  useEffect(() => {
    if (!saveMenuOpen) return;
    const onDocClick = (e) => {
      if (saveMenuRef.current && !saveMenuRef.current.contains(e.target)) {
        setSaveMenuOpen(false);
      }
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setSaveMenuOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [saveMenuOpen]);

  const statusConfig =
    saveStatus === 'saving'
      ? { dot: 'bg-amber-400 animate-pulse', text: 'text-amber-200', label: 'Saving...' }
      : saveStatus === 'error'
        ? { dot: 'bg-red-400', text: 'text-red-300', label: 'Storage Full' }
        : saveStatus === 'unsaved'
          ? { dot: 'bg-amber-300', text: 'text-amber-200', label: 'Unsaved' }
          : {
              dot: 'bg-emerald-400',
              text: 'text-emerald-300',
              label: lastSavedAt ? `Saved · ${formatSaveTime(lastSavedAt)}` : 'Saved'
            };

  return (
    <header className="builder-topbar h-[54px] text-white px-4 flex items-center justify-between gap-3 shrink-0 z-30">
      {/* Left: Product Identity & Interactive Auto-Save Pill */}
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
              <button
                type="button"
                onClick={() => setSaveMenuOpen((v) => !v)}
                title="Klik untuk pengaturan Auto-Save & Saved Projects (Ctrl+S)"
                className={`inline-flex items-center gap-1 font-medium px-1.5 py-0.5 rounded bg-white/10 hover:bg-white/20 cursor-pointer transition ${statusConfig.text}`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${statusConfig.dot}`} />
                <span>{statusConfig.label}</span>
              </button>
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

      {/* Right: Actions + Interactive Save Popover */}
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

        <div ref={saveMenuRef} className="relative">
          <button
            type="button"
            onClick={() => setSaveMenuOpen((v) => !v)}
            title="Auto-Save, Saved Projects & JSON Backup"
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium bg-white/10 hover:bg-white/20 text-white border border-white/15 cursor-pointer transition"
          >
            {Icon.save}
            <span>Save</span>
            {savedProjects.length > 0 && (
              <span className="bg-[#0176d3] text-white text-[9.5px] font-bold px-1.5 rounded-full">
                {savedProjects.length}
              </span>
            )}
          </button>

          {saveMenuOpen && (
            <div className="absolute right-0 top-[calc(100%+8px)] w-80 bg-white text-[#0f172a] rounded-xl border border-[#cbd5e1] shadow-[0_18px_42px_rgba(3,45,96,0.24)] overflow-hidden z-50">
              {/* Auto-Save Toggle & Save Now */}
              <div className="p-3 bg-gradient-to-b from-[#f8fafc] to-white border-b border-[#e5ebf3] space-y-2.5">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-[#032d60]">Auto-Save Workspace</div>
                    <div className="text-[10px] text-[#64748b]">
                      {saveStatus === 'saving'
                        ? 'Menyimpan perubahan...'
                        : lastSavedAt
                          ? `Terakhir tersimpan ${formatSaveTime(lastSavedAt)}`
                          : 'Tersimpan otomatis di browser'}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onToggleAutoSave}
                    className={`w-10 h-5 rounded-full p-0.5 transition cursor-pointer ${
                      autoSaveEnabled ? 'bg-[#2e844a]' : 'bg-[#cbd5e1]'
                    }`}
                    title={autoSaveEnabled ? 'Matikan Auto-Save' : 'Aktifkan Auto-Save'}
                  >
                    <span
                      className={`block w-4 h-4 rounded-full bg-white shadow transition-transform ${
                        autoSaveEnabled ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      onSaveNow();
                    }}
                    className="py-1.5 px-2 rounded-md text-[11px] font-semibold bg-[#0176d3] hover:bg-[#015ba3] text-white cursor-pointer transition"
                  >
                    Save Now (Ctrl+S)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onSaveJson();
                      setSaveMenuOpen(false);
                    }}
                    className="py-1.5 px-2 rounded-md text-[11px] font-semibold bg-white hover:bg-[#f0f7ff] text-[#032d60] border border-[#cbd5e1] cursor-pointer transition"
                  >
                    Download JSON
                  </button>
                </div>
              </div>

              {/* Save Named Project Snapshot */}
              <div className="p-3 border-b border-[#e5ebf3] space-y-1.5">
                <label className="block text-[10.5px] font-bold text-[#334155]">
                  Simpan sebagai Project (Online Browser Slot)
                </label>
                <div className="flex items-center gap-1.5">
                  <input
                    type="text"
                    value={snapshotName}
                    onChange={(e) => setSnapshotName(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && snapshotName.trim()) {
                        onSaveSnapshot(snapshotName.trim());
                        setSnapshotName('');
                      }
                    }}
                    placeholder={`Contoh: Demo ${appName || 'Sales'} v1`}
                    className="flex-1 bg-[#f8fafc] border border-[#cbd5e1] focus:border-[#0176d3] focus:bg-white rounded-md px-2 py-1 text-xs outline-none min-w-0"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const name = snapshotName.trim() || `${appName || 'Demo'} (${formatSaveTime(Date.now())})`;
                      onSaveSnapshot(name);
                      setSnapshotName('');
                    }}
                    className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-[#032d60] hover:bg-[#021c3d] text-white cursor-pointer shrink-0"
                  >
                    Simpan
                  </button>
                </div>
              </div>

              {/* Saved Projects List */}
              <div className="p-2.5 max-h-56 overflow-y-auto builder-scroll space-y-1.5">
                <div className="px-1 text-[10px] font-bold uppercase tracking-wider text-[#64748b]">
                  Saved Projects ({savedProjects.length})
                </div>
                {savedProjects.length === 0 ? (
                  <div className="text-[11px] text-[#64748b] text-center py-4">
                    Belum ada project tersimpan. Simpan versi demo untuk berpindah antar klien dengan 1 klik.
                  </div>
                ) : (
                  savedProjects.map((proj) => (
                    <div
                      key={proj.id}
                      className="flex items-center justify-between gap-2 p-2 rounded-lg bg-[#f8fafc] hover:bg-[#edf4ff] border border-[#e2e8f0] transition"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          onLoadSnapshot(proj);
                          setSaveMenuOpen(false);
                        }}
                        className="flex-1 min-w-0 text-left cursor-pointer"
                      >
                        <div className="text-xs font-semibold text-[#032d60] truncate">
                          {proj.name}
                        </div>
                        <div className="text-[10px] text-[#64748b]">
                          {proj.steps?.length || 0} steps &middot; {formatSaveTime(proj.savedAt)}
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteSnapshot(proj.id)}
                        title="Hapus project"
                        className="w-6 h-6 rounded hover:bg-red-50 text-[#94a3b8] hover:text-red-500 flex items-center justify-center cursor-pointer shrink-0"
                      >
                        {Icon.trash}
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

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
