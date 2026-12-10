import { useMemo, useState } from 'react';
import { SLDS_ICONS } from '../../../constants/sldsIcons.js';
import { SLDS_ICON_LIBRARY } from '../../../utils/sldsIconLibrary.js';

const ALL_ICON_ENTRIES = Object.entries(SLDS_ICON_LIBRARY).map(([key, item]) => ({
  key,
  label: item?.label || key,
  svg: item?.svg || ''
}));

export default function IconPickerField({ value = '', color = '#06a59a', onChange }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  const selectedEntry = value ? SLDS_ICON_LIBRARY[value] : null;
  const previewSvg = selectedEntry?.svg || SLDS_ICONS.custom;

  const { visible, total } = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matched = q
      ? ALL_ICON_ENTRIES.filter(
          (it) => it.key.toLowerCase().includes(q) || it.label.toLowerCase().includes(q)
        )
      : ALL_ICON_ENTRIES;
    return { visible: matched.slice(0, 42), total: matched.length };
  }, [query]);

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2 p-2 rounded-md bg-[#f8fafc] border border-[#e2e8f0]">
        <span
          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 shadow-xs"
          style={{ backgroundColor: color || '#06a59a' }}
          dangerouslySetInnerHTML={{ __html: previewSvg }}
        />
        <div className="min-w-0 flex-1">
          <div className="text-[11px] font-semibold text-[#032d60] truncate">
            {selectedEntry ? selectedEntry.label : 'Default Custom Icon'}
          </div>
          <div className="text-[10px] text-[#64748b]">
            {ALL_ICON_ENTRIES.length} ikon SLDS tersedia
          </div>
        </div>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="px-2 py-1 rounded text-[10px] font-semibold bg-white border border-[#cbd5e1] text-[#0176d3] hover:bg-[#edf4ff] cursor-pointer shrink-0"
        >
          {open ? 'Tutup' : 'Pilih'}
        </button>
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            title="Reset ke ikon default"
            className="px-1.5 py-1 rounded text-[10px] font-semibold text-[#64748b] hover:text-red-500 cursor-pointer shrink-0"
          >
            Reset
          </button>
        )}
      </div>

      {open && (
        <div className="p-2 rounded-lg bg-white border border-[#cbd5e1] shadow-sm space-y-2">
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari ikon (mis. case, contract, car, heart, file)..."
            className="w-full bg-[#f8fafc] border border-[#cbd5e1] focus:border-[#0176d3] focus:bg-white rounded px-2 py-1 text-[11px] text-[#0f172a] outline-none"
          />
          <div className="grid grid-cols-6 gap-1.5 max-h-48 overflow-y-auto builder-scroll pr-0.5">
            {visible.map((it) => {
              const active = value === it.key;
              return (
                <button
                  key={it.key}
                  type="button"
                  title={it.label}
                  onClick={() => {
                    onChange(it.key);
                    setOpen(false);
                  }}
                  className={`h-9 rounded-md flex items-center justify-center cursor-pointer transition ${
                    active
                      ? 'ring-2 ring-offset-1 ring-[#0176d3] scale-105'
                      : 'hover:opacity-90 hover:scale-105'
                  }`}
                  style={{ backgroundColor: color || '#06a59a' }}
                  dangerouslySetInnerHTML={{ __html: it.svg }}
                />
              );
            })}
          </div>
          <div className="text-[10px] text-[#64748b] flex items-center justify-between">
            <span>
              Menampilkan {visible.length} dari {total} ikon
            </span>
            {total > visible.length && <span>Ketik untuk menyaring</span>}
          </div>
        </div>
      )}
    </div>
  );
}
