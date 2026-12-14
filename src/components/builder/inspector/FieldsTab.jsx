import {
  CUSTOM_ICON_COLORS,
  DEFAULT_DASHBOARD_WIDGETS,
  WEB_TO_LEAD_HTML_TEMPLATE
} from '../../../constants/sceneConfig.js';
import { getRecordSubTabs } from '../../../templates/htmlUtils.js';
import { getStepTitlePreview } from '../../../utils/builderHelpers.js';
import { Icon } from '../../ui/Icons.jsx';
import IconPickerField from './IconPickerField.jsx';

export default function FieldsTab({
  steps = [],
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
  onAddListViewRow,
  onUpdateListViewCell,
  onRemoveListViewRow,
  onAddApprovalHistoryRow,
  onUpdateApprovalHistoryRow,
  onRemoveApprovalHistoryRow,
  onAddHomeWidget,
  onUpdateHomeWidget,
  onRemoveHomeWidget,
  onMoveHomeWidget,
  onOpenHtmlEditor,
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
      <div className="inspector-card rounded-[6px] overflow-hidden">
        <button
          type="button"
          onClick={() => toggleSection('fields:presenterNotes', true)}
          className="inspector-card-header w-full px-2.5 py-2 flex items-center justify-between text-left cursor-pointer"
        >
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748B]">
              Presenter Notes
            </span>
            {(activeStep?.say || activeStep?.doItems) && (
              <span className="text-[9.5px] font-semibold bg-[#EFF6FF] text-[#0176D3] border border-[#BFDBFE] px-1.5 rounded-[4px]">
                Filled
              </span>
            )}
          </div>
          <span className="text-[#64748B]">
            {isCollapsed('fields:presenterNotes', true) ? Icon.chevronRight : Icon.chevronDown}
          </span>
        </button>
        {!isCollapsed('fields:presenterNotes', true) && (
          <div className="p-2.5 space-y-2 border-t border-[#E2E8F0]">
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
          <div key={sectionKey} className="inspector-card rounded-[6px] overflow-hidden">
            <button
              type="button"
              onClick={() => toggleSection(sectionKey, group.defaultCollapsed)}
              className="inspector-card-header w-full px-2.5 py-2 flex items-center justify-between text-left cursor-pointer border-b border-[#E2E8F0]/70"
            >
              <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748B]">
                {group.section} ({visibleGroupFields.length})
              </span>
              <span className="text-[#64748B]">
                {collapsed ? Icon.chevronRight : Icon.chevronDown}
              </span>
            </button>

            {!collapsed && (
              <div className="p-2.5 space-y-2.5">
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
                          ? 'p-2 rounded-[5px] bg-[#EFF6FF] border border-[#BFDBFE] space-y-1.5'
                          : canCustomizeField
                            ? 'p-2 rounded-[5px] bg-[#F8FAFC] border border-[#E2E8F0] space-y-1.5'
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

                      {field.type === 'iconPicker' ? (
                        <IconPickerField
                          value={val}
                          color={activeStep.data?.iconColor || '#06a59a'}
                          onChange={(iconKey) => onUpdateField(field.key, iconKey)}
                        />
                      ) : field.type === 'color' ? (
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

      {/* Home Dashboard Widgets Editor (for Home Page) */}
      {activeStep?.type === 'home' && (() => {
        const homeWidgets =
          Array.isArray(activeStep.data?.dashboardWidgets) && activeStep.data.dashboardWidgets.length
            ? activeStep.data.dashboardWidgets
            : DEFAULT_DASHBOARD_WIDGETS;
        return (
          <div className="inspector-card rounded-lg overflow-hidden">
            <div
              onClick={() => toggleSection('fields:homeDashboardWidgets', true)}
              className="inspector-card-header px-3 py-2 flex items-center justify-between cursor-pointer"
            >
              <span className="text-[11px] font-bold text-[#032d60]">
                Dashboard Widgets ({homeWidgets.length})
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    openSection('fields:homeDashboardWidgets');
                    onAddHomeWidget();
                  }}
                  className="inline-flex items-center gap-1 text-[10px] font-semibold bg-[#0176d3] hover:bg-[#015ba3] text-white px-2 py-0.5 rounded-md cursor-pointer transition"
                >
                  {Icon.plus}
                  <span>Widget</span>
                </button>
                <span className="text-[#64748b]">
                  {isCollapsed('fields:homeDashboardWidgets', true)
                    ? Icon.chevronRight
                    : Icon.chevronDown}
                </span>
              </div>
            </div>
            {!isCollapsed('fields:homeDashboardWidgets', true) && (
              <div className="p-2.5 space-y-2 border-t border-[#e5ebf3]">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-semibold text-[#475569]">Grid Dashboard</span>
                  <div className="grid grid-cols-2 gap-1">
                    {[2, 3].map((c) => {
                      const active = (Number(activeStep.data?.dashboardColumns) || 3) === c;
                      return (
                        <button
                          key={c}
                          type="button"
                          onClick={() => onUpdateField('dashboardColumns', c)}
                          className={`px-2 py-0.5 rounded text-[10px] font-semibold border cursor-pointer ${
                            active
                              ? 'bg-[#0176d3] text-white border-[#0176d3]'
                              : 'bg-white text-[#334155] border-[#cbd5e1]'
                          }`}
                        >
                          {c} Kolom
                        </button>
                      );
                    })}
                  </div>
                </div>
                {homeWidgets.map((w, wIdx) => (
                  <div
                    key={w.id || wIdx}
                    className="p-2 rounded-md bg-[#f8fafc] border border-[#e2e8f0] space-y-1.5"
                  >
                    <div className="flex items-center gap-1">
                      <input
                        type="text"
                        value={w.title}
                        placeholder="Judul Widget"
                        onChange={(e) => onUpdateHomeWidget(wIdx, { title: e.target.value })}
                        className="flex-1 bg-white border border-[#cbd5e1] rounded px-2 py-1 text-[11px] font-semibold text-[#032d60] outline-none min-w-0"
                      />
                      <button
                        type="button"
                        onClick={() => onMoveHomeWidget(wIdx, -1)}
                        disabled={wIdx === 0}
                        title="Geser naik"
                        className="w-5 h-5 rounded hover:bg-white text-[#475569] disabled:opacity-25 flex items-center justify-center cursor-pointer shrink-0"
                      >
                        {Icon.up}
                      </button>
                      <button
                        type="button"
                        onClick={() => onMoveHomeWidget(wIdx, 1)}
                        disabled={wIdx === homeWidgets.length - 1}
                        title="Geser turun"
                        className="w-5 h-5 rounded hover:bg-white text-[#475569] disabled:opacity-25 flex items-center justify-center cursor-pointer shrink-0"
                      >
                        {Icon.down}
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveHomeWidget(wIdx)}
                        className="w-5 h-5 rounded hover:bg-red-50 text-red-500 flex items-center justify-center cursor-pointer shrink-0"
                      >
                        {Icon.trash}
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-1">
                      <select
                        value={w.chartType || 'gauge'}
                        onChange={(e) => onUpdateHomeWidget(wIdx, { chartType: e.target.value })}
                        className="bg-white border border-[#cbd5e1] rounded px-1 py-1 text-[10px] font-semibold text-[#032d60] outline-none"
                      >
                        <option value="kpi">KPI Metric</option>
                        <option value="gauge">Gauge</option>
                        <option value="funnel">Funnel</option>
                        <option value="donut">Donut</option>
                        <option value="table">Table</option>
                        <option value="vbar">Vertical Bar</option>
                        <option value="hbar">Leaderboard</option>
                      </select>
                      <select
                        value={Number(w.span) || 1}
                        onChange={(e) => onUpdateHomeWidget(wIdx, { span: Number(e.target.value) })}
                        className="bg-white border border-[#cbd5e1] rounded px-1 py-1 text-[10px] text-[#334155] outline-none"
                      >
                        <option value={1}>1 Kolom</option>
                        <option value={2}>2 Kolom</option>
                        <option value={3}>3 Kolom</option>
                      </select>
                    </div>
                    <div className="grid grid-cols-2 gap-1">
                      <input
                        type="text"
                        value={w.metricValue || ''}
                        placeholder={w.chartType === 'gauge' ? 'Nilai Sekarang (mis. IDR 120B)' : 'Nilai Utama'}
                        onChange={(e) => onUpdateHomeWidget(wIdx, { metricValue: e.target.value })}
                        className="bg-white border border-[#cbd5e1] rounded px-1.5 py-1 text-[10px] text-[#0f172a] outline-none min-w-0"
                      />
                      <input
                        type="text"
                        value={w.metricMax || ''}
                        placeholder={w.chartType === 'gauge' ? 'Target Max (mis. IDR 250B)' : 'Sub-label / Satuan'}
                        onChange={(e) => onUpdateHomeWidget(wIdx, { metricMax: e.target.value })}
                        className="bg-white border border-[#cbd5e1] rounded px-1.5 py-1 text-[10px] text-[#475569] outline-none min-w-0"
                      />
                    </div>
                    <div>
                      <label className="block text-[9.5px] font-semibold text-[#64748b] mb-0.5">
                        {w.chartType === 'gauge'
                          ? 'Skala Gauge (1 baris = Label | Angka, baris terakhir = Max)'
                          : w.chartType === 'kpi'
                            ? 'Badge Trend (opsional, mis. +18% vs Q3)'
                            : 'Isi Data Chart (1 baris = Label | Nilai)'}
                      </label>
                      <textarea
                        rows={3}
                        value={w.dataText || ''}
                        placeholder={'Contoh:\nPT PLN Icon Plus | 109\nPT Telkom | 85'}
                        onChange={(e) => onUpdateHomeWidget(wIdx, { dataText: e.target.value })}
                        className="w-full bg-white border border-[#cbd5e1] focus:border-[#0176d3] rounded px-2 py-1 text-[10.5px] font-mono text-[#0f172a] outline-none resize-y"
                      />
                    </div>
                    <input
                      type="text"
                      value={w.reportLabel || ''}
                      placeholder="View Report (...)"
                      onChange={(e) => onUpdateHomeWidget(wIdx, { reportLabel: e.target.value })}
                      className="w-full bg-white border border-[#cbd5e1] rounded px-2 py-1 text-[10.5px] text-[#0250d9] outline-none"
                    />
                    <select
                      value={
                        w.targetStepIdx !== undefined && w.targetStepIdx !== ''
                          ? String(w.targetStepIdx)
                          : ''
                      }
                      onChange={(e) =>
                        onUpdateHomeWidget(wIdx, {
                          targetStepIdx: e.target.value === '' ? '' : Number(e.target.value)
                        })
                      }
                      className="w-full bg-white border border-[#cbd5e1] rounded px-2 py-1 text-[10px] text-[#0f172a] outline-none"
                    >
                      <option value="">View Report → (Belum ditautkan)</option>
                      {steps.map((st, sIdx) => (
                        <option key={sIdx} value={String(sIdx)}>
                          View Report → Step {sIdx + 1}: {getStepTitlePreview(st).slice(0, 22)}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })()}

      {/* List View / Report Table Editor (Columns & Rows) */}
      {(activeStep?.type === 'listview' || activeStep?.type === 'report') && (
        <div className="inspector-card rounded-lg overflow-hidden">
          <div className="inspector-card-header px-3 py-2 border-b border-[#e5ebf3] flex items-center justify-between">
            <span className="text-[11px] font-bold text-[#032d60]">
              {activeStep.type === 'report' ? 'Report Data Table' : 'List View Table'} ({activeStep.data?.rows?.length || 0} Rows)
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
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-semibold text-[#334155]">
                  Kolom Tabel ({(activeStep.data?.columns || []).length})
                </label>
                <button
                  type="button"
                  onClick={() => {
                    const cols = Array.isArray(activeStep.data?.columns)
                      ? activeStep.data.columns
                      : ['Name'];
                    onUpdateField('columns', [...cols, `Column ${cols.length + 1}`]);
                  }}
                  className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-[#0176d3] hover:underline cursor-pointer"
                >
                  + Add Column
                </button>
              </div>
              <div className="space-y-1">
                {(activeStep.data?.columns || ['Name']).map((colName, cIdx, allCols) => (
                  <div key={cIdx} className="flex items-center gap-1">
                    <input
                      type="text"
                      value={colName}
                      placeholder={`Nama Kolom ${cIdx + 1}`}
                      onChange={(e) => {
                        const nextCols = [...allCols];
                        nextCols[cIdx] = e.target.value;
                        onUpdateField('columns', nextCols);
                      }}
                      className="flex-1 bg-white border border-[#cbd5e1] focus:border-[#0176d3] rounded px-2 py-1 text-xs text-[#0f172a] outline-none min-w-0"
                    />
                    <button
                      type="button"
                      disabled={allCols.length <= 1}
                      onClick={() => {
                        if (allCols.length <= 1) return;
                        onUpdateField(
                          'columns',
                          allCols.filter((_, i) => i !== cIdx)
                        );
                      }}
                      title="Hapus kolom"
                      className="w-6 h-6 rounded hover:bg-red-50 text-red-500 disabled:opacity-25 flex items-center justify-center cursor-pointer shrink-0"
                    >
                      {Icon.trash}
                    </button>
                  </div>
                ))}
              </div>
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

      {/* Image / External HTML Mockup Editor */}
      {activeStep?.type === 'image' && (
        <div className="inspector-card rounded-lg overflow-hidden">
          <div className="inspector-card-header px-3 py-2 border-b border-[#e5ebf3] flex items-center justify-between">
            <span className="text-[11px] font-bold text-[#032d60]">
              External Mockup / Portal Canvas
            </span>
            {(activeStep.data?.contentType || 'image') === 'image' && activeStep.data?.imageUrl && (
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
            {/* Content Type Switcher: Image vs Custom HTML */}
            <div>
              <label className="block text-[11px] font-semibold text-[#334155] mb-1">
                Tipe Konten
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  { id: 'image', label: 'Image / Upload' },
                  { id: 'html', label: 'Custom HTML' }
                ].map((opt) => {
                  const active = (activeStep.data?.contentType || 'image') === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onUpdateField('contentType', opt.id)}
                      className={`py-1.5 rounded-md text-[11px] font-semibold border cursor-pointer transition ${
                        active
                          ? 'bg-[#032d60] text-white border-[#032d60]'
                          : 'bg-white text-[#334155] border-[#cbd5e1] hover:bg-slate-50'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#334155] mb-1">
                Tampilan Halaman
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  { id: 'full', label: 'Full Page (External)' },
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
                  ? 'Full Page tampil tanpa header & tab Salesforce (ideal untuk External Portal / Web-to-Lead).'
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
                    <option value="Leads">Leads (Existing)</option>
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
                      placeholder="Contoh: Portal, WhatsApp, Analytics"
                      onChange={(e) => onUpdateField('customTabName', e.target.value)}
                      className="w-full bg-white border border-[#cbd5e1] focus:border-[#0176d3] rounded-md px-2.5 py-1.5 text-xs text-[#0f172a] outline-none"
                    />
                  </div>
                )}
              </div>
            )}

            {(activeStep.data?.contentType || 'image') === 'html' ? (
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => onUpdateField('htmlContent', WEB_TO_LEAD_HTML_TEMPLATE)}
                  className="builder-btn-primary w-full inline-flex items-center justify-center gap-1.5 text-white text-xs font-semibold py-2 rounded-md cursor-pointer"
                >
                  {Icon.code}
                  <span>Pakai Template Web-to-Lead Portal</span>
                </button>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-[11px] font-semibold text-[#334155]">
                      Kode HTML External Portal
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenHtmlEditor({
                          title: 'External Portal HTML Editor',
                          showWebToLeadPreset: true,
                          getValue: () => activeStep.data?.htmlContent || '',
                          onChange: (next) => onUpdateField('htmlContent', next)
                        })
                      }
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold bg-[#032d60] hover:bg-[#0176d3] text-white cursor-pointer transition"
                    >
                      {Icon.code}
                      <span>Open Modal Editor</span>
                    </button>
                  </div>
                  <textarea
                    rows={8}
                    value={activeStep.data?.htmlContent || ''}
                    placeholder="<div>Tempel kode HTML & inline CSS portal Anda di sini...</div>"
                    onChange={(e) => onUpdateField('htmlContent', e.target.value)}
                    className="w-full font-mono text-[11px] leading-relaxed bg-[#0f172a] text-[#e2e8f0] border border-[#334155] focus:border-[#38bdf8] rounded-md p-2.5 outline-none resize-y"
                  />
                  <p className="text-[10px] text-[#64748b] mt-1 leading-snug">
                    Tip: Tambahkan atribut <code>data-w2l-submit=&quot;Pesan Toast&quot;</code> pada tombol Submit agar otomatis memunculkan Toast &amp; lanjut ke step berikutnya (mis. halaman Lead).
                  </p>
                </div>
              </div>
            ) : (
              <>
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
              </>
            )}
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
