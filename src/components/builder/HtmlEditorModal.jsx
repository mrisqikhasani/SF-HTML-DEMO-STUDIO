import { useEffect, useState } from 'react';
import { WEB_TO_LEAD_HTML_TEMPLATE } from '../../constants/sceneConfig.js';
import { Icon } from '../ui/Icons.jsx';

const HTML_SNIPPETS = [
  {
    label: '+ Card',
    code: `\n<div style="background:#fff; border:1px solid #d8dde6; border-radius:12px; padding:18px; box-shadow:0 2px 8px rgba(0,0,0,0.06);">\n  <div style="font-size:15px; font-weight:700; color:#03234d;">Card Title</div>\n  <p style="font-size:12.5px; color:#475569; margin-top:6px;">Deskripsi konten di sini...</p>\n</div>\n`
  },
  {
    label: '+ Submit (Next Step)',
    code: `\n<button type="button" data-w2l-submit="Berhasil dikirim ke Salesforce!" style="height:38px; padding:0 20px; border:none; border-radius:999px; background:#0176d3; color:#fff; font-size:13px; font-weight:700; cursor:pointer;">\n  Submit &amp; Lanjut\n</button>\n`
  },
  {
    label: '+ 2-Col Grid',
    code: `\n<div style="display:grid; grid-template-columns:1fr 1fr; gap:14px;">\n  <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:12px;">Kolom Kiri</div>\n  <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:12px;">Kolom Kanan</div>\n</div>\n`
  },
  {
    label: '+ Alert Banner',
    code: `\n<div style="background:#eff6ff; border:1px solid #bfdbfe; border-radius:8px; padding:12px 14px; color:#1e3a8a; font-size:12.5px;">\n  <b>Info:</b> Pesan pemberitahuan penting untuk user.\n</div>\n`
  }
];

export default function HtmlEditorModal({
  title = 'HTML Code Editor',
  value = '',
  showWebToLeadPreset = false,
  onChange,
  onClose
}) {
  const [viewMode, setViewMode] = useState('split'); // 'code' | 'split' | 'preview'

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handleKeyDown = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const next = `${value.slice(0, start)}  ${value.slice(end)}`;
      onChange(next);
      requestAnimationFrame(() => {
        target.selectionStart = target.selectionEnd = start + 2;
      });
    }
  };

  const lineCount = value ? value.split('\n').length : 1;

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 bg-[#031936]/65 backdrop-blur-[2px] z-[200] flex items-center justify-center p-4 sm:p-6 select-text"
    >
      <div className="w-full max-w-6xl h-[84vh] bg-white rounded-[10px] border border-[#E2E8F0] shadow-[0_16px_44px_rgba(15,23,42,0.28)] flex flex-col overflow-hidden">
        {/* Modal Header (#0F1115 Studio Chrome) */}
        <div className="px-3.5 py-2.5 bg-[#0F1115] text-white flex items-center justify-between gap-3 shrink-0 border-b border-white/10">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-7 h-7 rounded-[5px] bg-[#0176D3] flex items-center justify-center shrink-0">
              {Icon.code}
            </span>
            <div className="min-w-0">
              <div className="text-[13px] font-semibold tracking-[-0.01em] truncate">{title}</div>
              <div className="font-studio-mono text-[10.5px] text-[#94A3B8]">
                {lineCount} lines · {value.length} chars · live sync
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* View Mode Toggle */}
            <div className="bg-[#021c3d]/90 p-0.5 rounded-lg border border-white/15 flex items-center text-[11px] font-semibold">
              {[
                { id: 'code', label: 'Code' },
                { id: 'split', label: 'Split' },
                { id: 'preview', label: 'Preview' }
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setViewMode(m.id)}
                  className={`px-2.5 py-1 rounded-md cursor-pointer transition ${
                    viewMode === m.id
                      ? 'bg-white text-[#032d60] shadow-xs'
                      : 'text-blue-200 hover:text-white'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-1.5 rounded-lg bg-[#0176d3] hover:bg-[#1b96ff] text-white text-xs font-semibold cursor-pointer transition"
            >
              Done
            </button>
          </div>
        </div>

        {/* Snippet Toolbar */}
        <div className="px-4 py-2 bg-[#f8fafc] border-b border-[#e2e8f0] flex items-center justify-between gap-2 flex-wrap shrink-0">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#64748b] mr-1">
              Snippets:
            </span>
            {HTML_SNIPPETS.map((sn) => (
              <button
                key={sn.label}
                type="button"
                onClick={() => onChange(`${value}${sn.code}`)}
                className="px-2 py-1 rounded-md text-[11px] font-semibold bg-white hover:bg-[#edf4ff] text-[#032d60] border border-[#cbd5e1] cursor-pointer transition"
              >
                {sn.label}
              </button>
            ))}
            {showWebToLeadPreset && (
              <button
                type="button"
                onClick={() => onChange(WEB_TO_LEAD_HTML_TEMPLATE)}
                className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-[#edf4ff] hover:bg-[#dbeafe] text-[#0176d3] border border-[#93c5fd] cursor-pointer transition"
              >
                Load Web-to-Lead Portal Template
              </button>
            )}
          </div>
          {value && (
            <button
              type="button"
              onClick={() => onChange('')}
              className="text-[11px] font-semibold text-red-500 hover:underline cursor-pointer"
            >
              Clear HTML
            </button>
          )}
        </div>

        {/* Editor + Live Preview Body */}
        <div className="flex-1 min-h-0 flex overflow-hidden">
          {viewMode !== 'preview' && (
            <div
              className={`${
                viewMode === 'split' ? 'w-1/2 border-r border-[#1e293b]' : 'w-full'
              } h-full flex flex-col bg-[#0f172a]`}
            >
              <textarea
                autoFocus
                spellCheck={false}
                value={value}
                onKeyDown={handleKeyDown}
                onChange={(e) => onChange(e.target.value)}
                placeholder="<div>Tulis atau tempel kode HTML & inline CSS di sini...</div>"
                className="flex-1 w-full h-full bg-[#0f172a] text-[#e2e8f0] font-mono text-[12.5px] leading-relaxed p-4 outline-none resize-none builder-scroll"
              />
            </div>
          )}

          {viewMode !== 'code' && (
            <div
              className={`${
                viewMode === 'split' ? 'w-1/2' : 'w-full'
              } h-full overflow-auto builder-scroll bg-[#f3f3f3] p-4`}
            >
              <div className="bg-white rounded-xl border border-[#dce3ee] shadow-sm overflow-hidden min-h-full">
                {value.trim() ? (
                  <div dangerouslySetInnerHTML={{ __html: value }} />
                ) : (
                  <div className="p-10 text-center text-xs text-[#64748b]">
                    Preview HTML akan tampil langsung di sini saat Anda mengetik kode.
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
