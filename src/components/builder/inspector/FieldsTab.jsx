import { CUSTOM_ICON_COLORS } from '../../../constants/sceneConfig.js';
import { getRecordSubTabs } from '../../../templates/htmlUtils.js';
import { Icon } from '../../ui/Icons.jsx';

export default function FieldsTab({
  activeStep,
  activeSchema,
  isRecordPage,
  actionButtons,
  imageUploadRef,
  isCollapsed,
  toggleSection,
  openSection,
  onUpdateCaption,
  onUpdateStepProp,
  onUpdateField,
  onUpdateFieldLabel,
  onHideTemplateField,
  onRestoreTemplateField,
  onUpdateStepAlert,
  onAddAlertFieldError,
  onUpdateAlertFieldError,
  onRemoveAlertFieldError,
  onAddActionButton,
  onUpdateActionButton,
  onRemoveActionButton,
  onSelectSubTab,
  onAddRecordSubTab,
  onUpdateRecordSubTab,
  onRemoveRecordSubTab,
  onAddRecordSubTabItem,
  onUpdateRecordSubTabItem,
  onRemoveRecordSubTabItem,
  onAddListField,
  onUpdateListField,
  onRemoveListField,
  onUpdateListViewColumns,
  onAddListViewRow,
  onUpdateListViewCell,
  onRemoveListViewRow,
  onAddApprovalHistoryRow,
  onUpdateApprovalHistoryRow,
  onRemoveApprovalHistoryRow,
  onImageUpload
}) {
  const recordSubTabs = isRecordPage ? getRecordSubTabs(activeStep) : [];
  const hiddenFields = Array.isArray(activeStep?.data?.hiddenFields)
    ? activeStep.data.hiddenFields
    : [];
  const fieldLabels =
    activeStep?.data?.fieldLabels && typeof activeStep.data.fieldLabels === 'object'
      ? activeStep.data.fieldLabels
      : {};
  const customFieldsSectionTitle =
    (activeStep?.data?.customFieldsTitle || '').trim() || 'Custom Fields';

  return (
    <>
      {/* Presenter Notes Accordion (collapsed by default) */}
      <div className="inspector-card rounded-lg overflow-hidden">
        <button
          type="button"
          onClick={() => toggleSection('fields:presenterNotes', true)}
          className="w-full px-3 py-2 bg-gradient-to-b from-[#131c31] to-[#0e1526] flex items-center justify-between text-left cursor-pointer"
        >
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-[11px] font-bold text-white">Presenter Notes</span>
            {(activeStep?.say || activeStep?.doItems) && (
              <span className="text-[9px] font-semibold bg-[#3b6cf6] text-white px-1.5 py-0.5 rounded-full">
                Filled
              </span>
            )}
          </div>
          <span className="text-[#93b4ff]">
            {isCollapsed('fields:presenterNotes', true) ? Icon.chevronRight : Icon.chevronDown}
          </span>
        </button>
        {!isCollapsed('fields:presenterNotes', true) && (
          <div className="p-3 space-y-2.5 border-t border-[#1e293b]">
            <div>
              <label className="block text-[11px] font-semibold text-[#334155] mb-1">
                Judul Step (di daftar rail)
              </label>
              <input
                type="text"
                value={activeStep?.caption || ''}
                onChange={(e) => onUpdateCaption(e.target.value)}
                placeholder="Contoh: Same slot, right doctor"
                className="w-full bg-white border border-[#cbd5e1] focus:border-[#0176d3] focus:ring-2 focus:ring-[#0176d3]/15 rounded-md px-2.5 py-1.5 text-xs text-[#0f172a] outline-none transition"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] font-semibold text-[#334155] mb-1">
                  Chapter / Use Case
                </label>
                <input
                  type="text"
                  value={activeStep?.chapter || ''}
                  onChange={(e) => onUpdateStepProp('chapter', e.target.value)}
                  placeholder="UC1 · ASSIST"
                  className="w-full bg-white border border-[#cbd5e1] focus:border-[#0176d3] rounded-md px-2.5 py-1.5 text-xs text-[#0f172a] outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#334155] mb-1">
                  Persona
                </label>
                <input
                  type="text"
                  value={activeStep?.chapterMeta || ''}
                  onChange={(e) => onUpdateStepProp('chapterMeta', e.target.value)}
                  placeholder="Dimas · relations"
                  className="w-full bg-white border border-[#cbd5e1] focus:border-[#0176d3] rounded-md px-2.5 py-1.5 text-xs text-[#0f172a] outline-none"
                />
              </div>
            </div>
            <p className="text-[10px] text-[#64748b] -mt-1 leading-snug">
              Step berurutan dengan nama chapter yang sama dikelompokkan jadi satu.
            </p>
            <div>
              <label className="block text-[11px] font-bold text-[#2f5ce0] mb-1 uppercase tracking-wide">
                Say
              </label>
              <textarea
                rows={3}
                value={activeStep?.say || ''}
                onChange={(e) => onUpdateStepProp('say', e.target.value)}
                placeholder="Narasi yang diucapkan presenter di step ini..."
                className="w-full bg-white border border-[#cbd5e1] focus:border-[#0176d3] rounded-md px-2.5 py-1.5 text-xs italic text-[#0f172a] outline-none resize-y"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-[#15803d] mb-1 uppercase tracking-wide">
                Do
              </label>
              <textarea
                rows={3}
                value={activeStep?.doItems || ''}
                onChange={(e) => onUpdateStepProp('doItems', e.target.value)}
                placeholder={'Satu aksi per baris, contoh:\nTunjuk Sales Path.\nKlik "Confirm".'}
                className="w-full bg-white border border-[#cbd5e1] focus:border-[#0176d3] rounded-md px-2.5 py-1.5 text-xs text-[#0f172a] outline-none resize-y"
              />
              <p className="text-[10px] text-[#64748b] mt-1">Setiap baris jadi satu bullet.</p>
            </div>
          </div>
        )}
      </div>

      {/* Standard Grouped Fields */}
      {activeSchema.map((group) => {
        const sectionKey = `${activeStep.type}:${group.section}`;
        const collapsed = isCollapsed(sectionKey, group.defaultCollapsed);
        const visibleGroupFields = group.fields.filter((f) => !hiddenFields.includes(f.key));
        const hiddenGroupFields = group.fields.filter((f) => hiddenFields.includes(f.key));

        return (
          <div key={sectionKey} className="inspector-card rounded-lg overflow-hidden">
            <button
              type="button"
              onClick={() => toggleSection(sectionKey, group.defaultCollapsed)}
              className="inspector-card-header w-full px-3 py-2 flex items-center justify-between text-left cursor-pointer border-b border-[#e5ebf3]/70"
            >
              <span className="text-[11px] font-bold text-[#032d60]">
                {group.section} ({visibleGroupFields.length})
              </span>
              <span className="text-[#64748b]">
                {collapsed ? Icon.chevronRight : Icon.chevronDown}
              </span>
            </button>

            {!collapsed && (
              <div className="p-3 space-y-3">
                {visibleGroupFields.map((field) => {
                  const val = activeStep.data?.[field.key] ?? '';
                  const labelVal =
                    fieldLabels[field.key] !== undefined ? fieldLabels[field.key] : field.label;
                  const canCustomizeField = field.type !== 'color' && !field.isMeta;
                  return (
                    <div
                      key={field.key}
                      className={
                        field.isHotspot
                          ? 'p-2.5 rounded-md bg-gradient-to-b from-[#f0f7ff] to-[#e6f1ff] border border-[#bfdbfe] space-y-1.5'
                          : canCustomizeField
                            ? 'p-2 rounded-md bg-[#f8fafc] border border-[#e2e8f0] space-y-1.5'
                            : ''
                      }
                    >
                      <div className="flex items-center justify-between gap-1">
                        {canCustomizeField ? (
                          <input
                            type="text"
                            value={labelVal}
                            placeholder={`Nama Field (${field.label})`}
                            title="Ubah nama/label field di layar Salesforce"
                            onChange={(e) => onUpdateFieldLabel(field.key, e.target.value)}
                            className="flex-1 min-w-0 bg-white border border-[#cbd5e1] focus:border-[#0176d3] rounded px-2 py-1 text-[11px] font-semibold text-[#032d60] outline-none transition"
                          />
                        ) : (
                          <label className="text-[11px] font-semibold text-[#334155] mb-1 block">
                            {field.label}
                          </label>
                        )}
                        <div className="flex items-center gap-1 shrink-0">
                          {field.isHotspot && (
                            <span className="text-[10px] font-semibold bg-[#0176d3] text-white px-1.5 py-0.5 rounded">
                              Inline Link
                            </span>
                          )}
                          {canCustomizeField && (
                            <button
                              type="button"
                              onClick={() => onHideTemplateField(field.key)}
                              title="Hapus field ini dari halaman"
                              className="w-6 h-6 rounded hover:bg-red-50 text-[#94a3b8] hover:text-red-500 flex items-center justify-center cursor-pointer transition"
                            >
                              {Icon.trash}
                            </button>
                          )}
                        </div>
                      </div>

                      {field.type === 'color' ? (
                        <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
                          {CUSTOM_ICON_COLORS.map((c) => {
                            const active = (val || '#06a59a') === c.value;
                            return (
                              <button
                                key={c.value}
                                type="button"
                                title={c.label}
                                onClick={() => onUpdateField(field.key, c.value)}
                                className={`w-6 h-6 rounded-full cursor-pointer transition shadow-xs ${
                                  active
                                    ? 'ring-2 ring-offset-2 ring-[#0176d3] scale-110'
                                    : 'opacity-80 hover:opacity-100'
                                }`}
                                style={{ backgroundColor: c.value }}
                              />
                            );
                          })}
                        </div>
                      ) : field.type === 'textarea' ? (
                        <textarea
                          rows={3}
                          value={val}
                          placeholder={field.placeholder || ''}
                          onChange={(e) => onUpdateField(field.key, e.target.value)}
                          className="w-full bg-white border border-[#cbd5e1] focus:border-[#0176d3] focus:ring-2 focus:ring-[#0176d3]/15 rounded-md px-2.5 py-1.5 text-xs text-[#0f172a] outline-none transition resize-y"
                        />
                      ) : field.type === 'select' ? (
                        <select
                          value={val}
                          onChange={(e) => onUpdateField(field.key, e.target.value)}
                          className="w-full bg-white border border-[#cbd5e1] focus:border-[#0176d3] focus:ring-2 focus:ring-[#0176d3]/15 rounded-md px-2.5 py-1.5 text-xs text-[#0f172a] outline-none transition"
                        >
                          {(field.options || []).map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <input
                          type="text"
                          value={val}
                          placeholder={field.placeholder || ''}
                          onChange={(e) => onUpdateField(field.key, e.target.value)}
                          className="w-full bg-white border border-[#cbd5e1] focus:border-[#0176d3] focus:ring-2 focus:ring-[#0176d3]/15 rounded-md px-2.5 py-1.5 text-xs text-[#0f172a] outline-none transition"
                        />
                      )}

                      {field.hint && (
                        <p className="text-[10px] text-[#015ba3] mt-1 leading-snug">{field.hint}</p>
                      )}
                    </div>
                  );
                })}
                {hiddenGroupFields.length > 0 && (
                  <div className="pt-2 border-t border-dashed border-[#cbd5e1]">
                    <div className="text-[10px] font-semibold text-[#64748b] mb-1.5">
                      Field terhapus (klik untuk tampilkan lagi):
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {hiddenGroupFields.map((hf) => (
                        <button
                          key={hf.key}
                          type="button"
                          onClick={() => onRestoreTemplateField(hf.key)}
                          className="inline-flex items-center gap-1 text-[10px] font-semibold bg-[#f1f5f9] hover:bg-[#edf4ff] text-[#334155] hover:text-[#0176d3] border border-[#cbd5e1] px-2 py-0.5 rounded-full cursor-pointer transition"
                        >
                          <span>+ {fieldLabels[hf.key] || hf.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}

      {/* Salesforce Toast & Field Validation Error Accordion */}
      <div className="inspector-card rounded-lg overflow-hidden">
        <button
          type="button"
          onClick={() => toggleSection('fields:toastAlert', true)}
          className="inspector-card-header w-full px-3 py-2 flex items-center justify-between text-left cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold text-[#032d60]">Toast / Validation Error</span>
            {activeStep?.alert?.type && activeStep.alert.type !== 'none' && (
              <span
                className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full text-white uppercase ${
                  activeStep.alert.type === 'error'
                    ? 'bg-[#ba0517]'
                    : activeStep.alert.type === 'warning'
                      ? 'bg-[#dd7a01]'
                      : 'bg-[#2e844a]'
                }`}
              >
                {activeStep.alert.type}
              </span>
            )}
          </div>
          <span className="text-[#64748b]">
            {isCollapsed('fields:toastAlert', true) ? Icon.chevronRight : Icon.chevronDown}
          </span>
        </button>
        {!isCollapsed('fields:toastAlert', true) && (
          <div className="p-3 space-y-2.5 border-t border-[#e5ebf3]">
            <div className="grid grid-cols-4 gap-1">
              {[
                { id: 'none', label: 'Off' },
                { id: 'success', label: 'Success' },
                { id: 'error', label: 'Error' },
                { id: 'warning', label: 'Warn' }
              ].map((opt) => {
                const curType = activeStep?.alert?.type || 'none';
                const active = curType === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onUpdateStepAlert({ type: opt.id })}
                    className={`py-1 rounded text-[10px] font-semibold border cursor-pointer transition ${
                      active
                        ? opt.id === 'error'
                          ? 'bg-[#ba0517] text-white border-[#ba0517]'
                          : opt.id === 'success'
                            ? 'bg-[#2e844a] text-white border-[#2e844a]'
                            : opt.id === 'warning'
                              ? 'bg-[#dd7a01] text-white border-[#dd7a01]'
                              : 'bg-[#032d60] text-white border-[#032d60]'
                        : 'bg-white text-[#334155] border-[#cbd5e1] hover:bg-slate-50'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {activeStep?.alert?.type && activeStep.alert.type !== 'none' && (
              <>
                <div>
                  <label className="block text-[11px] font-semibold text-[#334155] mb-1">
                    Judul Toast
                  </label>
                  <input
                    type="text"
                    value={activeStep.alert.title || ''}
                    placeholder={
                      activeStep.alert.type === 'error'
                        ? 'We hit a snag.'
                        : 'Record Saved Successfully'
                    }
                    onChange={(e) => onUpdateStepAlert({ title: e.target.value })}
                    className="w-full bg-white border border-[#cbd5e1] focus:border-[#0176d3] rounded-md px-2.5 py-1.5 text-xs text-[#0f172a] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#334155] mb-1">
                    Pesan Utama
                  </label>
                  <input
                    type="text"
                    value={activeStep.alert.message || ''}
                    placeholder="Contoh: Review the errors on this page."
                    onChange={(e) => onUpdateStepAlert({ message: e.target.value })}
                    className="w-full bg-white border border-[#cbd5e1] focus:border-[#0176d3] rounded-md px-2.5 py-1.5 text-xs text-[#0f172a] outline-none"
                  />
                </div>

                {activeStep.alert.type === 'error' && (
                  <div className="pt-1 border-t border-[#e5ebf3] space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-[#ba0517]">
                        Field Validation Errors
                      </span>
                      <button
                        type="button"
                        onClick={onAddAlertFieldError}
                        className="inline-flex items-center gap-1 text-[10px] font-semibold bg-[#ba0517] hover:bg-[#8e030f] text-white px-2 py-0.5 rounded cursor-pointer"
                      >
                        {Icon.plus}
                        <span>Add Field Error</span>
                      </button>
                    </div>
                    {(activeStep.alert.fieldErrors || []).map((fe, errIdx) => (
                      <div
                        key={errIdx}
                        className="p-2 rounded-md bg-red-50/70 border border-red-200 space-y-1.5"
                      >
                        <div className="flex items-center gap-1">
                          <input
                            type="text"
                            value={fe.field}
                            placeholder="Nama Field (mis. Close Date)"
                            onChange={(e) =>
                              onUpdateAlertFieldError(errIdx, { field: e.target.value })
                            }
                            className="flex-1 bg-white border border-red-200 focus:border-[#ba0517] rounded px-2 py-1 text-[11px] font-semibold text-[#0f172a] outline-none min-w-0"
                          />
                          <button
                            type="button"
                            onClick={() => onRemoveAlertFieldError(errIdx)}
                            className="w-6 h-6 rounded hover:bg-red-100 text-[#ba0517] flex items-center justify-center cursor-pointer shrink-0"
                          >
                            {Icon.trash}
                          </button>
                        </div>
                        <input
                          type="text"
                          value={fe.error}
                          placeholder="Pesan error validasi..."
                          onChange={(e) =>
                            onUpdateAlertFieldError(errIdx, { error: e.target.value })
                          }
                          className="w-full bg-white border border-red-200 focus:border-[#ba0517] rounded px-2 py-1 text-[11px] text-[#0f172a] outline-none"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>

      {/* Record Page Action Buttons (Highlights Panel) */}
      <div className="inspector-card rounded-lg overflow-hidden">
        <div
          onClick={() => toggleSection('fields:recordActions', true)}
          className="inspector-card-header px-3 py-2 flex items-center justify-between cursor-pointer"
        >
          <span className="text-[11px] font-bold text-[#032d60]">
            Record Action Buttons ({actionButtons.length})
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                openSection('fields:recordActions');
                onAddActionButton();
              }}
              className="inline-flex items-center gap-1 text-[10px] font-semibold bg-[#0176d3] hover:bg-[#015ba3] text-white px-2 py-0.5 rounded-md cursor-pointer transition"
            >
              {Icon.plus}
              <span>Add</span>
            </button>
            <span className="text-[#64748b]">
              {isCollapsed('fields:recordActions', true) ? Icon.chevronRight : Icon.chevronDown}
            </span>
          </div>
        </div>
        {!isCollapsed('fields:recordActions', true) && (
          <div className="p-2.5 space-y-2 border-t border-[#e5ebf3]">
            {actionButtons.length === 0 ? (
              <div className="text-[11px] text-[#64748b] text-center py-2">
                Tambahkan tombol aksi di pojok kanan atas Record Page (mis. New Quote, Log a Call).
              </div>
            ) : (
              actionButtons.map((btn, bIdx) => (
                <div key={bIdx} className="flex items-center gap-1.5">
                  <input
                    type="text"
                    value={btn.label}
                    placeholder="Nama tombol..."
                    onChange={(e) => onUpdateActionButton(bIdx, { label: e.target.value })}
                    className="flex-1 bg-white border border-[#cbd5e1] focus:border-[#0176d3] rounded px-2 py-1 text-xs text-[#0f172a] outline-none min-w-0"
                  />
                  <button
                    type="button"
                    title="Toggle warna tombol (Outline / Primary Blue)"
                    onClick={() =>
                      onUpdateActionButton(bIdx, {
                        variant: btn.variant === 'brand' ? 'neutral' : 'brand'
                      })
                    }
                    className={`px-2 py-1 rounded text-[10px] font-semibold border cursor-pointer shrink-0 transition ${
                      btn.variant === 'brand'
                        ? 'bg-[#0176d3] text-white border-[#0176d3]'
                        : 'bg-white text-[#0176d3] border-[#cbd5e1] hover:bg-slate-50'
                    }`}
                  >
                    {btn.variant === 'brand' ? 'Primary' : 'Outline'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemoveActionButton(bIdx)}
                    title="Remove button"
                    className="w-6 h-6 rounded hover:bg-red-50 text-red-500 flex items-center justify-center cursor-pointer shrink-0"
                  >
                    {Icon.trash}
                  </button>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Record Sub-Tabs Accordion (Details default + custom Related / Sales / Service) */}
      {isRecordPage && (
        <div className="inspector-card rounded-lg overflow-hidden">
          <div
            onClick={() => toggleSection('fields:recordSubTabs', true)}
            className="inspector-card-header px-3 py-2 flex items-center justify-between cursor-pointer"
          >
            <span className="text-[11px] font-bold text-[#032d60]">
              Record Sub-Tabs ({recordSubTabs.length + 1})
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  openSection('fields:recordSubTabs');
                  onAddRecordSubTab();
                }}
                className="inline-flex items-center gap-1 text-[10px] font-semibold bg-[#0176d3] hover:bg-[#015ba3] text-white px-2 py-0.5 rounded-md cursor-pointer transition"
              >
                {Icon.plus}
                <span>Tab</span>
              </button>
              <span className="text-[#64748b]">
                {isCollapsed('fields:recordSubTabs', true) ? Icon.chevronRight : Icon.chevronDown}
              </span>
            </div>
          </div>
          {!isCollapsed('fields:recordSubTabs', true) && (
            <div className="p-2.5 space-y-2.5 border-t border-[#e5ebf3]">
              <div className="flex items-center justify-between px-2 py-1.5 rounded bg-[#edf4ff] border border-[#bfdbfe] text-[11px]">
                <span className="font-bold text-[#032d60]">Details (Default Utama)</span>
                <button
                  type="button"
                  onClick={() => onSelectSubTab(0)}
                  className="text-[10px] font-semibold text-[#0176d3] hover:underline cursor-pointer"
                >
                  Lihat
                </button>
              </div>

              {recordSubTabs.map((rtab, tIdx) => (
                <div
                  key={rtab.id || tIdx}
                  className="p-2 rounded-md bg-[#f8fafc] border border-[#e2e8f0] space-y-2"
                >
                  <div className="flex items-center gap-1">
                    <input
                      type="text"
                      value={rtab.label}
                      placeholder="Nama Tab (mis. Sales, Service)"
                      onChange={(e) => onUpdateRecordSubTab(tIdx, { label: e.target.value })}
                      className="flex-1 bg-white border border-[#cbd5e1] rounded px-2 py-1 text-[11px] font-bold text-[#032d60] outline-none min-w-0"
                    />
                    <button
                      type="button"
                      onClick={() => onSelectSubTab(tIdx + 1)}
                      className="px-1.5 py-1 rounded text-[10px] font-semibold bg-white border border-[#cbd5e1] text-[#0176d3] hover:bg-[#edf4ff] cursor-pointer shrink-0"
                    >
                      Lihat
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveRecordSubTab(tIdx)}
                      title="Hapus tab"
                      className="w-6 h-6 rounded hover:bg-red-50 text-red-500 flex items-center justify-center cursor-pointer shrink-0"
                    >
                      {Icon.trash}
                    </button>
                  </div>

                  <input
                    type="text"
                    value={rtab.sectionTitle || ''}
                    placeholder="Judul Section (mis. Support Cases)"
                    onChange={(e) => onUpdateRecordSubTab(tIdx, { sectionTitle: e.target.value })}
                    className="w-full bg-white border border-[#cbd5e1] rounded px-2 py-1 text-[11px] text-[#334155] outline-none"
                  />

                  <div className="space-y-1.5 pt-1 border-t border-[#e2e8f0]">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-semibold text-[#475569]">
                        Items ({rtab.items?.length || 0})
                      </span>
                      <button
                        type="button"
                        onClick={() => onAddRecordSubTabItem(tIdx)}
                        className="text-[10px] font-semibold text-[#0176d3] hover:underline cursor-pointer"
                      >
                        + Add Item
                      </button>
                    </div>
                    {(rtab.items || []).map((it, iIdx) => (
                      <div
                        key={iIdx}
                        className="p-1.5 rounded bg-white border border-[#e2e8f0] space-y-1"
                      >
                        <div className="flex items-center gap-1">
                          <input
                            type="text"
                            value={it.title}
                            placeholder="Judul item"
                            onChange={(e) =>
                              onUpdateRecordSubTabItem(tIdx, iIdx, { title: e.target.value })
                            }
                            className="flex-1 border border-[#e2e8f0] rounded px-1.5 py-0.5 text-[11px] font-semibold text-[#0f172a] outline-none min-w-0"
                          />
                          <button
                            type="button"
                            onClick={() => onRemoveRecordSubTabItem(tIdx, iIdx)}
                            className="w-5 h-5 rounded hover:bg-red-50 text-red-500 flex items-center justify-center cursor-pointer shrink-0"
                          >
                            {Icon.trash}
                          </button>
                        </div>
                        <div className="grid grid-cols-2 gap-1">
                          <input
                            type="text"
                            value={it.meta}
                            placeholder="Detail / Tanggal"
                            onChange={(e) =>
                              onUpdateRecordSubTabItem(tIdx, iIdx, { meta: e.target.value })
                            }
                            className="border border-[#e2e8f0] rounded px-1.5 py-0.5 text-[10px] text-[#475569] outline-none min-w-0"
                          />
                          <input
                            type="text"
                            value={it.value}
                            placeholder="Value / Status"
                            onChange={(e) =>
                              onUpdateRecordSubTabItem(tIdx, iIdx, { value: e.target.value })
                            }
                            className="border border-[#e2e8f0] rounded px-1.5 py-0.5 text-[10px] font-semibold text-[#032d60] outline-none min-w-0"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Custom Fields Builder — Available on ALL Page Types */}
      <div className="inspector-card rounded-lg overflow-hidden">
        <div
          onClick={() => toggleSection('fields:customFields', activeStep?.type !== 'custom')}
          className="inspector-card-header px-3 py-2 flex items-center justify-between cursor-pointer"
        >
          <span className="text-[11px] font-bold text-[#032d60] truncate pr-1">
            {customFieldsSectionTitle} ({activeStep.data?.customFields?.length || 0})
          </span>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                openSection('fields:customFields');
                onAddListField('customFields', 'Custom Field');
              }}
              className="inline-flex items-center gap-1 text-[10px] font-semibold bg-[#0176d3] hover:bg-[#015ba3] text-white px-2 py-0.5 rounded-md cursor-pointer transition"
            >
              {Icon.plus}
              <span>Add</span>
            </button>
            <span className="text-[#64748b]">
              {isCollapsed('fields:customFields', activeStep?.type !== 'custom')
                ? Icon.chevronRight
                : Icon.chevronDown}
            </span>
          </div>
        </div>
        {!isCollapsed('fields:customFields', activeStep?.type !== 'custom') && (
          <div className="p-2.5 space-y-2 border-t border-[#e5ebf3]">
            <div>
              <label className="block text-[10px] font-semibold text-[#64748b] mb-1">
                Nama Section di Halaman Salesforce
              </label>
              <input
                type="text"
                value={activeStep.data?.customFieldsTitle ?? 'Custom Fields'}
                placeholder="Contoh: Additional Information / Detail Kontrak"
                onChange={(e) => onUpdateField('customFieldsTitle', e.target.value)}
                className="w-full bg-white border border-[#cbd5e1] focus:border-[#0176d3] rounded px-2 py-1 text-xs font-semibold text-[#032d60] outline-none"
              />
            </div>
            {(activeStep.data?.customFields || []).length === 0 ? (
              <div className="text-[11px] text-[#64748b] text-center py-2">
                Tambahkan field &amp; value custom ke halaman ini.
              </div>
            ) : (
              (activeStep.data?.customFields || []).map((item, fIdx) => (
                <div
                  key={fIdx}
                  className="p-2 rounded-md bg-[#f8fafc] border border-[#e2e8f0] space-y-1.5"
                >
                  <div className="flex items-center gap-1">
                    <input
                      type="text"
                      value={item.label}
                      placeholder="Field Label"
                      onChange={(e) =>
                        onUpdateListField('customFields', fIdx, 'label', e.target.value)
                      }
                      className="flex-1 bg-white border border-[#cbd5e1] focus:border-[#0176d3] rounded px-2 py-1 text-[11px] font-semibold text-[#032d60] outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => onRemoveListField('customFields', fIdx)}
                      title="Remove field"
                      className="w-6 h-6 rounded hover:bg-red-50 text-red-500 flex items-center justify-center cursor-pointer shrink-0"
                    >
                      {Icon.trash}
                    </button>
                  </div>
                  <input
                    type="text"
                    value={item.value}
                    placeholder="Field Value"
                    onChange={(e) =>
                      onUpdateListField('customFields', fIdx, 'value', e.target.value)
                    }
                    className="w-full bg-white border border-[#cbd5e1] focus:border-[#0176d3] rounded px-2 py-1 text-xs text-[#0f172a] outline-none"
                  />
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Approval History Editor (for Approval Request Page) */}
      {activeStep?.type === 'approval' && (
        <div className="inspector-card rounded-lg overflow-hidden">
          <div
            onClick={() => toggleSection('fields:approvalHistory', true)}
            className="inspector-card-header px-3 py-2 flex items-center justify-between cursor-pointer"
          >
            <span className="text-[11px] font-bold text-[#032d60]">
              Approval History ({activeStep.data?.approvalHistory?.length || 0})
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  openSection('fields:approvalHistory');
                  onAddApprovalHistoryRow();
                }}
                className="inline-flex items-center gap-1 text-[10px] font-semibold bg-[#0176d3] hover:bg-[#015ba3] text-white px-2 py-0.5 rounded-md cursor-pointer transition"
              >
                {Icon.plus}
                <span>Add</span>
              </button>
              <span className="text-[#64748b]">
                {isCollapsed('fields:approvalHistory', true) ? Icon.chevronRight : Icon.chevronDown}
              </span>
            </div>
          </div>
          {!isCollapsed('fields:approvalHistory', true) && (
            <div className="p-2.5 space-y-2 border-t border-[#e5ebf3]">
              {(activeStep.data?.approvalHistory || []).map((row, rIdx) => (
                <div
                  key={rIdx}
                  className="p-2 rounded-md bg-[#f8fafc] border border-[#e2e8f0] space-y-1.5"
                >
                  <div className="flex items-center gap-1">
                    <input
                      type="text"
                      value={row.stepName}
                      placeholder="Nama Step"
                      onChange={(e) =>
                        onUpdateApprovalHistoryRow(rIdx, { stepName: e.target.value })
                      }
                      className="flex-1 bg-white border border-[#cbd5e1] rounded px-2 py-1 text-[11px] font-semibold text-[#032d60] outline-none min-w-0"
                    />
                    <button
                      type="button"
                      onClick={() => onRemoveApprovalHistoryRow(rIdx)}
                      className="w-6 h-6 rounded hover:bg-red-50 text-red-500 flex items-center justify-center cursor-pointer shrink-0"
                    >
                      {Icon.trash}
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <select
                      value={row.status || 'Pending'}
                      onChange={(e) => onUpdateApprovalHistoryRow(rIdx, { status: e.target.value })}
                      className="bg-white border border-[#cbd5e1] rounded px-1.5 py-1 text-[11px] text-[#0f172a] outline-none"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Approved">Approved</option>
                      <option value="Rejected">Rejected</option>
                      <option value="Submitted">Submitted</option>
                    </select>
                    <input
                      type="text"
                      value={row.date || ''}
                      placeholder="Tanggal"
                      onChange={(e) => onUpdateApprovalHistoryRow(rIdx, { date: e.target.value })}
                      className="bg-white border border-[#cbd5e1] rounded px-2 py-1 text-[11px] text-[#475569] outline-none min-w-0"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <input
                      type="text"
                      value={row.assignedTo || ''}
                      placeholder="Assigned To"
                      onChange={(e) =>
                        onUpdateApprovalHistoryRow(rIdx, { assignedTo: e.target.value })
                      }
                      className="bg-white border border-[#cbd5e1] rounded px-2 py-1 text-[11px] text-[#0f172a] outline-none min-w-0"
                    />
                    <input
                      type="text"
                      value={row.actualApprover || ''}
                      placeholder="Actual Approver"
                      onChange={(e) =>
                        onUpdateApprovalHistoryRow(rIdx, { actualApprover: e.target.value })
                      }
                      className="bg-white border border-[#cbd5e1] rounded px-2 py-1 text-[11px] text-[#0f172a] outline-none min-w-0"
                    />
                  </div>
                  <input
                    type="text"
                    value={row.comments || ''}
                    placeholder="Comments"
                    onChange={(e) => onUpdateApprovalHistoryRow(rIdx, { comments: e.target.value })}
                    className="w-full bg-white border border-[#cbd5e1] rounded px-2 py-1 text-[11px] text-[#475569] outline-none"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* List View Table Editor (Columns & Rows) */}
      {activeStep?.type === 'listview' && (
        <div className="inspector-card rounded-lg overflow-hidden">
          <div className="inspector-card-header px-3 py-2 border-b border-[#e5ebf3] flex items-center justify-between">
            <span className="text-[11px] font-bold text-[#032d60]">
              List View Table ({activeStep.data?.rows?.length || 0} Rows)
            </span>
            <button
              type="button"
              onClick={onAddListViewRow}
              className="inline-flex items-center gap-1 text-[11px] font-semibold bg-[#0176d3] hover:bg-[#015ba3] text-white px-2 py-0.5 rounded-md cursor-pointer transition"
            >
              {Icon.plus}
              <span>Add Row</span>
            </button>
          </div>
          <div className="p-2.5 space-y-2.5">
            <div>
              <label className="block text-[11px] font-semibold text-[#334155] mb-1">
                Kolom Tabel (pisahkan dengan koma)
              </label>
              <input
                type="text"
                value={(activeStep.data?.columns || []).join(', ')}
                onChange={(e) => onUpdateListViewColumns(e.target.value)}
                placeholder="Account Name, Industry, Tier, Owner"
                className="w-full bg-white border border-[#cbd5e1] focus:border-[#0176d3] rounded-md px-2.5 py-1.5 text-xs text-[#0f172a] outline-none"
              />
            </div>

            <div className="space-y-2">
              {(activeStep.data?.rows || []).map((row, rIdx) => (
                <div
                  key={rIdx}
                  className="p-2 rounded-md bg-[#f8fafc] border border-[#e2e8f0] space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-[#032d60]">Row #{rIdx + 1}</span>
                    <button
                      type="button"
                      onClick={() => onRemoveListViewRow(rIdx)}
                      title="Hapus baris"
                      className="w-5 h-5 rounded hover:bg-red-50 text-red-500 flex items-center justify-center cursor-pointer"
                    >
                      {Icon.trash}
                    </button>
                  </div>
                  {(activeStep.data?.columns || []).map((colName, cIdx) => (
                    <input
                      key={cIdx}
                      type="text"
                      value={Array.isArray(row) ? row[cIdx] || '' : ''}
                      placeholder={colName}
                      onChange={(e) => onUpdateListViewCell(rIdx, cIdx, e.target.value)}
                      className="w-full bg-white border border-[#cbd5e1] focus:border-[#0176d3] rounded px-2 py-1 text-[11px] text-[#0f172a] outline-none"
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Image / Mockup Mode, Tab & Upload Editor */}
      {activeStep?.type === 'image' && (
        <div className="inspector-card rounded-lg overflow-hidden">
          <div className="inspector-card-header px-3 py-2 border-b border-[#e5ebf3] flex items-center justify-between">
            <span className="text-[11px] font-bold text-[#032d60]">Mockup / Image Canvas</span>
            {activeStep.data?.imageUrl && (
              <button
                type="button"
                onClick={() => onUpdateField('imageUrl', '')}
                className="text-[10px] font-semibold text-red-500 hover:underline cursor-pointer"
              >
                Clear Image
              </button>
            )}
          </div>
          <div className="p-3 space-y-3">
            <div>
              <label className="block text-[11px] font-semibold text-[#334155] mb-1">
                Tampilan Halaman
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  { id: 'full', label: 'Full Image' },
                  { id: 'salesforce', label: 'Inside Salesforce' }
                ].map((opt) => {
                  const active = (activeStep.data?.displayMode || 'full') === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onUpdateField('displayMode', opt.id)}
                      className={`py-1.5 rounded-md text-[11px] font-semibold border cursor-pointer transition ${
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
              <p className="text-[10px] text-[#64748b] mt-1 leading-snug">
                {(activeStep.data?.displayMode || 'full') === 'full'
                  ? 'Full Image tampil tanpa header & tab Salesforce.'
                  : 'Tampil di dalam frame Salesforce dengan tab pilihan Anda.'}
              </p>
            </div>

            {activeStep.data?.displayMode === 'salesforce' && (
              <div className="p-2.5 rounded-md bg-[#f8fafc] border border-[#e2e8f0] space-y-2">
                <div>
                  <label className="block text-[11px] font-semibold text-[#334155] mb-1">
                    Tab di Context Bar
                  </label>
                  <select
                    value={activeStep.data?.tabTarget || 'Home'}
                    onChange={(e) => onUpdateField('tabTarget', e.target.value)}
                    className="w-full bg-white border border-[#cbd5e1] focus:border-[#0176d3] rounded-md px-2.5 py-1.5 text-xs text-[#0f172a] outline-none"
                  >
                    <option value="Home">Home (Existing)</option>
                    <option value="Accounts">Accounts (Existing)</option>
                    <option value="Contacts">Contacts (Existing)</option>
                    <option value="Opportunities">Opportunities (Existing)</option>
                    <option value="__custom__">+ Buat Custom Tab Baru</option>
                  </select>
                </div>
                {activeStep.data?.tabTarget === '__custom__' && (
                  <div>
                    <label className="block text-[11px] font-semibold text-[#334155] mb-1">
                      Nama Custom Tab
                    </label>
                    <input
                      type="text"
                      value={activeStep.data?.customTabName || ''}
                      placeholder="Contoh: WhatsApp, Analytics, Portal"
                      onChange={(e) => onUpdateField('customTabName', e.target.value)}
                      className="w-full bg-white border border-[#cbd5e1] focus:border-[#0176d3] rounded-md px-2.5 py-1.5 text-xs text-[#0f172a] outline-none"
                    />
                  </div>
                )}
              </div>
            )}

            <input
              ref={imageUploadRef}
              type="file"
              accept="image/*"
              onChange={onImageUpload}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => imageUploadRef.current?.click()}
              className="builder-btn-primary w-full inline-flex items-center justify-center gap-1.5 text-white text-xs font-semibold py-2 rounded-md cursor-pointer"
            >
              {Icon.upload}
              <span>Upload Image (PNG / JPG / WebP)</span>
            </button>
            <p className="text-[10px] text-[#64748b] leading-snug">
              Gambar otomatis di-embed langsung ke file Single HTML (aman dipakai presentasi offline).
            </p>
            <div>
              <label className="block text-[11px] font-semibold text-[#334155] mb-1">
                Atau Tempel Image URL
              </label>
              <input
                type="text"
                value={
                  (activeStep.data?.imageUrl || '').startsWith('data:')
                    ? ''
                    : activeStep.data?.imageUrl || ''
                }
                placeholder="https://example.com/mockup.png"
                onChange={(e) => onUpdateField('imageUrl', e.target.value)}
                className="w-full bg-white border border-[#cbd5e1] focus:border-[#0176d3] rounded-md px-2.5 py-1.5 text-xs text-[#0f172a] outline-none"
              />
            </div>
          </div>
        </div>
      )}

      {/* Highlights Bar Fields (for Custom Object) */}
      {activeStep?.type === 'custom' && (
        <div className="inspector-card rounded-lg overflow-hidden">
          <div
            onClick={() => toggleSection('fields:highlightsBar', true)}
            className="inspector-card-header px-3 py-2 flex items-center justify-between cursor-pointer"
          >
            <span className="text-[11px] font-bold text-[#032d60]">
              Highlights Bar ({activeStep.data?.highlightsFields?.length || 0})
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  openSection('fields:highlightsBar');
                  onAddListField('highlightsFields', 'Metric');
                }}
                className="inline-flex items-center gap-1 text-[10px] font-semibold bg-[#0176d3] hover:bg-[#015ba3] text-white px-2 py-0.5 rounded-md cursor-pointer transition"
              >
                {Icon.plus}
                <span>Add</span>
              </button>
              <span className="text-[#64748b]">
                {isCollapsed('fields:highlightsBar', true) ? Icon.chevronRight : Icon.chevronDown}
              </span>
            </div>
          </div>
          {!isCollapsed('fields:highlightsBar', true) && (
            <div className="p-2.5 space-y-2 border-t border-[#e5ebf3]">
              {(activeStep.data?.highlightsFields || []).map((item, hIdx) => (
                <div
                  key={hIdx}
                  className="grid grid-cols-[1fr_1fr_auto] gap-1.5 items-center"
                >
                  <input
                    type="text"
                    value={item.label}
                    placeholder="Label"
                    onChange={(e) =>
                      onUpdateListField('highlightsFields', hIdx, 'label', e.target.value)
                    }
                    className="bg-white border border-[#cbd5e1] focus:border-[#0176d3] rounded px-2 py-1 text-[11px] font-semibold text-[#032d60] outline-none min-w-0"
                  />
                  <input
                    type="text"
                    value={item.value}
                    placeholder="Value"
                    onChange={(e) =>
                      onUpdateListField('highlightsFields', hIdx, 'value', e.target.value)
                    }
                    className="bg-white border border-[#cbd5e1] focus:border-[#0176d3] rounded px-2 py-1 text-[11px] text-[#0f172a] outline-none min-w-0"
                  />
                  <button
                    type="button"
                    onClick={() => onRemoveListField('highlightsFields', hIdx)}
                    title="Remove"
                    className="w-6 h-6 rounded hover:bg-red-50 text-red-500 flex items-center justify-center cursor-pointer"
                  >
                    {Icon.trash}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
}
