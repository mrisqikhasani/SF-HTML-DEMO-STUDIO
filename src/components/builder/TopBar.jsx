import { useEffect, useRef, useState } from 'react';
import { formatSaveTime } from '../../utils/builderHelpers.js';
import { Icon } from '../ui/Icons.jsx';

export default function TopBar({
  projectName = 'B2B Sales Demo',
  onProjectNameChange,
  totalSteps = 0,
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
      ? { dot: 'bg-amber-400 animate-pulse', text: 'text-amber-300', label: 'Saving...' }
      : saveStatus === 'error'
        ? { dot: 'bg-red-500', text: 'text-red-300', label: 'Storage Full' }
        : saveStatus === 'unsaved'
          ? { dot: 'bg-amber-300', text: 'text-amber-200', label: 'Unsaved' }
          : {
              dot: 'bg-[#16A34A]',
              text: 'text-[#94A3B8]',
              label: lastSavedAt ? `Saved ${formatSaveTime(lastSavedAt)}` : 'Saved'
            };

  return (
    <header className="builder-topbar h-[44px] text-white px-3 flex items-center justify-between gap-2 shrink-0 z-30">
      {/* Left: Studio Identity, Project Title & Step Counter */}
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="flex items-center gap-2 shrink-0">
          <div className="w-6 h-6 rounded-[5px] bg-[#0176D3] flex items-center justify-center text-white p-1">
            {Icon.bolt}
          </div>
          <span className="text-[13px] font-semibold tracking-[-0.01em] text-white whitespace-nowrap">
            Salesforce Demo Studio
          </span>
        </div>

        <div className="h-4 w-px bg-white/10 hidden md:block" />

        <div className="hidden md:flex items-center gap-1.5">
          <input
            type="text"
            value={projectName}
            onChange={(e) => onProjectNameChange(e.target.value)}
            placeholder="Nama Project..."
            title="Nama Project (dipakai sebagai nama file saat Export HTML & Download JSON)"
            className="w-44 h-[26px] bg-white/[0.06] hover:bg-white/[0.1] focus:bg-white focus:text-[#0F172A] border border-white/10 rounded-[5px] px-2 text-[12px] font-medium text-white outline-none transition"
          />
          <span className="font-studio-mono text-[11px] text-[#94A3B8] px-1.5 py-0.5 rounded-[4px] bg-white/[0.05] border border-white/[0.08]">
            {totalSteps} steps
          </span>
        </div>
      </div>

      {/* Center: Mode & Zoom */}
      <div className="flex items-center gap-2">
        <div className="bg-white/[0.06] p-0.5 rounded-[6px] flex items-center border border-white/[0.08]">
          <button
            type="button"
            onClick={() => onSetPlayMode(false)}
            className={`inline-flex items-center gap-1.5 px-2.5 h-[24px] rounded-[4px] text-[12px] font-medium transition cursor-pointer ${
              !isPlayMode ? 'bg-white text-[#0F172A]' : 'text-[#94A3B8] hover:text-white'
            }`}
          >
            {Icon.edit}
            <span>Design</span>
          </button>
          <button
            type="button"
            onClick={() => onSetPlayMode(true)}
            className={`inline-flex items-center gap-1.5 px-2.5 h-[24px] rounded-[4px] text-[12px] font-medium transition cursor-pointer ${
              isPlayMode ? 'bg-[#0176D3] text-white' : 'text-[#94A3B8] hover:text-white'
            }`}
          >
            {Icon.play}
            <span>Preview</span>
          </button>
        </div>

        {!isPlayMode && (
          <div className="hidden md:flex items-center bg-white/[0.06] rounded-[6px] border border-white/[0.08] p-0.5 gap-0.5 font-studio-mono text-[11px]">
            {[0.75, 0.85, 1].map((z) => (
              <button
                key={z}
                type="button"
                onClick={() => onSetZoom(z)}
                className={`px-1.5 h-[22px] rounded-[4px] cursor-pointer transition ${
                  zoom === z ? 'bg-white/15 text-white' : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                {Math.round(z * 100)}%
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Right: Auto-Save Indicator & Actions */}
      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={() => setSaveMenuOpen((v) => !v)}
          title="Status Auto-Save & Saved Projects (Ctrl+S)"
          className={`hidden xl:inline-flex items-center gap-1.5 h-[28px] px-2 rounded-[5px] text-[11px] font-studio-mono bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.08] cursor-pointer transition ${statusConfig.text}`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${statusConfig.dot}`} />
          <span>{statusConfig.label}</span>
        </button>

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
          className="hidden sm:inline-flex items-center gap-1.5 h-[28px] px-2.5 rounded-[5px] text-[12px] font-medium bg-white/[0.06] hover:bg-white/[0.12] text-[#E2E8F0] border border-white/[0.08] cursor-pointer transition"
        >
          {Icon.upload}
          <span>Import</span>
        </button>

        <div ref={saveMenuRef} className="relative">
          <button
            type="button"
            onClick={() => setSaveMenuOpen((v) => !v)}
            title="Auto-Save, Saved Projects & JSON Backup"
            className="hidden sm:inline-flex items-center gap-1.5 h-[28px] px-2.5 rounded-[5px] text-[12px] font-medium bg-white/[0.06] hover:bg-white/[0.12] text-[#E2E8F0] border border-white/[0.08] cursor-pointer transition"
          >
            {Icon.save}
            <span>Save</span>
            {savedProjects.length > 0 && (
              <span className="font-studio-mono text-[10px] text-[#94A3B8] bg-white/10 px-1 rounded">
                {savedProjects.length}
              </span>
            )}
          </button>

          {saveMenuOpen && (
            <div className="absolute right-0 top-[calc(100%+6px)] w-80 bg-white text-[#0F172A] rounded-[8px] border border-[#E2E8F0] shadow-[0_8px_24px_rgba(15,23,42,0.16)] overflow-hidden z-50">
              <div className="p-3 bg-[#F8FAFC] border-b border-[#E2E8F0] space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[12px] font-semibold text-[#0F172A]">
                      Auto-Save Workspace
                    </div>
                    <div className="text-[11px] text-[#64748B] font-studio-mono">
                      {saveStatus === 'saving'
                        ? 'Saving...'
                        : lastSavedAt
                          ? `Saved ${formatSaveTime(lastSavedAt)}`
                          : 'Ready'}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onToggleAutoSave}
                    className={`w-9 h-5 rounded-full p-0.5 transition cursor-pointer ${
                      autoSaveEnabled ? 'bg-[#16A34A]' : 'bg-[#CBD5E1]'
                    }`}
                    title={autoSaveEnabled ? 'Matikan Auto-Save' : 'Aktifkan Auto-Save'}
                  >
                    <span
                      className={`block w-4 h-4 rounded-full bg-white transition-transform ${
                        autoSaveEnabled ? 'translate-x-4' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={onSaveNow}
                    className="h-[28px] px-2 rounded-[5px] text-[11.5px] font-medium bg-[#0176D3] hover:bg-[#015BA3] text-white cursor-pointer transition"
                  >
                    Save Now (Ctrl+S)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onSaveJson();
                      setSaveMenuOpen(false);
                    }}
                    className="h-[28px] px-2 rounded-[5px] text-[11.5px] font-medium bg-white hover:bg-[#F8FAFC] text-[#0F172A] border border-[#E2E8F0] cursor-pointer transition"
                  >
                    Download JSON
                  </button>
                </div>
              </div>

              <div className="p-3 border-b border-[#E2E8F0] space-y-1.5">
                <label className="block text-[11px] font-semibold text-[#64748B]">
                  Simpan sebagai Project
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
                    placeholder={projectName || 'Nama Project'}
                    className="flex-1 h-[30px] bg-[#F8FAFC] border border-[#E2E8F0] focus:border-[#0176D3] focus:bg-white rounded-[5px] px-2 text-[12px] outline-none min-w-0"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const name =
                        snapshotName.trim() ||
                        projectName.trim() ||
                        `Demo (${formatSaveTime(Date.now())})`;
                      onSaveSnapshot(name);
                      setSnapshotName('');
                    }}
                    className="h-[30px] px-2.5 rounded-[5px] text-[11.5px] font-medium bg-[#0F1115] hover:bg-[#1E293B] text-white cursor-pointer shrink-0"
                  >
                    Simpan
                  </button>
                </div>
              </div>

              <div className="p-2.5 max-h-56 overflow-y-auto builder-scroll space-y-1">
                <div className="px-1 text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748B]">
                  Saved Projects ({savedProjects.length})
                </div>
                {savedProjects.length === 0 ? (
                  <div className="text-[11.5px] text-[#64748B] text-center py-4">
                    Belum ada project tersimpan.
                  </div>
                ) : (
                  savedProjects.map((proj) => (
                    <div
                      key={proj.id}
                      className="flex items-center justify-between gap-2 px-2 py-1.5 rounded-[5px] hover:bg-[#EFF6FF] border border-transparent hover:border-[#E2E8F0] transition"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          onLoadSnapshot(proj);
                          setSaveMenuOpen(false);
                        }}
                        className="flex-1 min-w-0 text-left cursor-pointer"
                      >
                        <div className="text-[12px] font-medium text-[#0F172A] truncate">
                          {proj.name}
                        </div>
                        <div className="text-[10.5px] text-[#64748B] font-studio-mono">
                          {proj.steps?.length || 0} steps · {formatSaveTime(proj.savedAt)}
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteSnapshot(proj.id)}
                        title="Hapus project"
                        className="w-6 h-6 rounded-[4px] hover:bg-red-50 text-[#94A3B8] hover:text-red-600 flex items-center justify-center cursor-pointer shrink-0"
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
          className="hidden xl:inline-flex items-center justify-center w-[28px] h-[28px] rounded-[5px] text-[#94A3B8] hover:text-white hover:bg-white/10 cursor-pointer transition"
        >
          {Icon.reset}
        </button>

        <button
          type="button"
          onClick={onExportHtml}
          className="builder-btn-primary inline-flex items-center gap-1.5 text-white font-semibold text-[12px] h-[28px] px-3 rounded-[5px] cursor-pointer"
        >
          {Icon.export}
          <span>Export HTML</span>
        </button>
      </div>
    </header>
  );
}
