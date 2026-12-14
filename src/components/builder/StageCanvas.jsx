import { SCENE_META } from '../../constants/sceneConfig.js';
import { SLDS_ICONS } from '../../constants/sldsIcons.js';
import { clamp } from '../../utils/builderHelpers.js';
import { Icon } from '../ui/Icons.jsx';

export default function StageCanvas({
  steps,
  safeSelectedIdx,
  activeMeta,
  activeHotspots,
  selectedHotspotId,
  isPlayMode,
  railOpen,
  onToggleRail,
  zoom,
  isFullImage,
  headerHtml,
  sceneHtml,
  stageRef,
  workspaceRef,
  isDragOverStage,
  dragPayloadType,
  launcherApps,
  launcherModalOpen,
  launcherQuery,
  launcherModalApproval,
  onCloseLauncher,
  onLauncherQueryChange,
  searchItems,
  globalSearchOpen,
  globalSearchQuery,
  onGlobalSearchInput,
  onCloseGlobalSearch,
  notifications = [],
  notifOpen = false,
  onCloseNotifications,
  onMarkAllNotificationsRead,
  onClickNotification,
  onApprovalCommentChange,
  approvalModal = null,
  onApprovalModalCommentChange,
  onCloseApprovalModal,
  onConfirmApprovalModal,
  onSelectStep,
  onAddHotspot,
  onStageClick,
  onStageDragOver,
  onStageDragLeave,
  onStageDrop,
  onSelectHotspot,
  onHotspotPointerDown,
  onHotspotPointerMove,
  onHotspotPointerUp,
  onHotspotResizeDown,
  onHotspotResizeMove,
  onHotspotResizeUp
}) {
  const iconMap = {
    account: { color: '#5867e8', svg: SLDS_ICONS.account },
    contact: { color: '#9602c7', svg: SLDS_ICONS.contact },
    opportunity: { color: '#ff5d2d', svg: SLDS_ICONS.opportunity },
    lead: { color: '#e5673e', svg: SLDS_ICONS.lead },
    custom: { color: '#06a59a', svg: SLDS_ICONS.custom },
    home: { color: '#0176d3', svg: SLDS_ICONS.home },
    approval: { color: '#50cc7a', svg: SLDS_ICONS.approval }
  };

  return (
    <main className="flex-1 flex flex-col min-w-0 min-h-0 builder-canvas-bg relative">
      {isPlayMode && !railOpen && (
        <button
          type="button"
          onClick={() => onToggleRail(true)}
          title="Tampilkan presenter rail (P)"
          className="absolute left-0 top-1/2 -translate-y-1/2 z-30 w-4 h-14 rounded-r-lg bg-[#0f172a]/50 hover:bg-[#0f172a] text-white text-xs opacity-40 hover:opacity-100 cursor-pointer transition"
        >
          &raquo;
        </button>
      )}

      {/* Canvas Sub-Toolbar (h: 36px, bg: #FFFFFF per DESIGN.md) */}
      <div className="h-[36px] px-3 bg-white border-b border-[#E2E8F0] flex items-center justify-between gap-3 shrink-0 z-10">
        <div className="flex items-center gap-2 text-[12px] min-w-0">
          <span
            className="w-2 h-2 rounded-full shrink-0"
            style={{ backgroundColor: activeMeta.color }}
          />
          <span className="font-studio-mono text-[11.5px] font-semibold text-[#0F172A] whitespace-nowrap">
            Step {safeSelectedIdx + 1} / {steps.length}
          </span>
          <span className="text-[#CBD5E1]">·</span>
          <span className="font-medium text-[#64748B] truncate">{activeMeta.label}</span>
          {isPlayMode && (
            <>
              <span className="ml-1 bg-[#EFF6FF] border border-[#BFDBFE] text-[#0176D3] text-[11px] font-medium px-2 py-0.5 rounded-[4px]">
                Preview
              </span>
              <button
                type="button"
                onClick={() => onToggleRail(!railOpen)}
                className="px-2 h-[24px] rounded-[4px] border border-[#E2E8F0] bg-[#F8FAFC] hover:bg-white text-[11px] font-medium text-[#0F172A] cursor-pointer"
              >
                {railOpen ? 'Hide Rail' : 'Show Rail'}
              </button>
            </>
          )}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {!isPlayMode && (
            <button
              type="button"
              onClick={onAddHotspot}
              className="inline-flex items-center gap-1 h-[26px] px-2 rounded-[5px] border border-[#E2E8F0] bg-[#F8FAFC] hover:bg-[#EFF6FF] hover:border-[#0176D3] text-[11.5px] font-medium text-[#0F172A] hover:text-[#0176D3] cursor-pointer transition"
            >
              {Icon.crosshair}
              <span>Hotspot</span>
            </button>
          )}
          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={safeSelectedIdx === 0}
              onClick={() => onSelectStep(Math.max(0, safeSelectedIdx - 1))}
              className="inline-flex items-center gap-1 h-[26px] px-2 rounded-[5px] border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-[11.5px] font-medium text-[#0F172A] disabled:opacity-35 cursor-pointer"
            >
              {Icon.chevLeft}
              <span>Prev</span>
            </button>
            <button
              type="button"
              disabled={safeSelectedIdx === steps.length - 1}
              onClick={() => onSelectStep(Math.min(steps.length - 1, safeSelectedIdx + 1))}
              className="inline-flex items-center gap-1 h-[26px] px-2 rounded-[5px] border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-[11.5px] font-medium text-[#0F172A] disabled:opacity-35 cursor-pointer"
            >
              <span>Next</span>
              {Icon.chevRight}
            </button>
          </div>
        </div>
      </div>

      {/* Scrollable Stage Area */}
      <div className="flex-1 overflow-auto builder-scroll p-5 pb-20">
        <div
          className="mx-auto transition-all duration-150"
          style={{
            width: isPlayMode ? '100%' : `${100 / zoom}%`,
            maxWidth: isPlayMode ? '1360px' : '1280px',
            transform: isPlayMode ? 'none' : `scale(${zoom})`,
            transformOrigin: 'top left'
          }}
        >
          <div
            ref={stageRef}
            onDragOver={onStageDragOver}
            onDragLeave={onStageDragLeave}
            onDrop={onStageDrop}
            className={`builder-stage-frame relative rounded-xl overflow-hidden bg-[#f3f3f3] transition ${isDragOverStage ? 'ring-4 ring-[#0176d3]/40' : ''
              }`}
          >
            <div
              className={`sf-stage min-h-[600px] relative ${isFullImage ? 'pb-0' : 'pb-6'}`}
              onClick={onStageClick}
              onInput={(e) => {
                if (e.target.matches('[data-global-search-input]')) {
                  onGlobalSearchInput(e.target.value);
                } else if (e.target.matches('[data-approval-comment]') && onApprovalCommentChange) {
                  onApprovalCommentChange(e.target.value);
                }
              }}
            >
              {!isFullImage && <div dangerouslySetInnerHTML={{ __html: headerHtml }} />}

              {/* Live Bell Notifications Dropdown */}
              {!isFullImage && notifOpen && (
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="notif-dropdown"
                >
                  <div className="notif-dropdown-header">
                    <span className="notif-dropdown-title">Notifications</span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={onMarkAllNotificationsRead}
                        className="notif-mark-btn"
                      >
                        Mark all as read
                      </button>
                      <button
                        type="button"
                        onClick={onCloseNotifications}
                        className="text-sm text-[#64748b] hover:text-[#032d60] cursor-pointer"
                      >
                        &times;
                      </button>
                    </div>
                  </div>
                  <div className="notif-list">
                    {notifications.length === 0 ? (
                      <div className="p-4 text-center text-xs text-[#5c5c5c]">
                        No notifications.
                      </div>
                    ) : (
                      notifications.map((n, nIdx) => {
                        const ic = iconMap[n.type] || iconMap.approval;
                        return (
                          <button
                            key={n.id || nIdx}
                            type="button"
                            onClick={() => onClickNotification(nIdx)}
                            className={`notif-item ${n.unread !== false ? 'unread' : ''}`}
                          >
                            <span
                              className="notif-item-icon"
                              style={{ backgroundColor: ic.color }}
                              dangerouslySetInnerHTML={{ __html: ic.svg }}
                            />
                            <span className="notif-item-body">
                              <div className="notif-item-title">{n.title || 'Approval Request'}</div>
                              <div className="notif-item-desc">{n.body || ''}</div>
                              <div className="notif-item-time">{n.time || 'Just now'}</div>
                            </span>
                            {n.unread !== false && <span className="notif-unread-dot" />}
                          </button>
                        );
                      })
                    )}
                  </div>
                </div>
              )}

              {/* Live Global Search Dropdown */}
              {!isFullImage && globalSearchOpen && (
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="absolute top-[46px] left-1/2 -translate-x-1/2 w-[400px] max-w-[90%] bg-white border border-[#d8dde6] rounded-lg shadow-[0_12px_32px_rgba(3,45,96,0.2)] z-[120] overflow-hidden"
                >
                  <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#5c5c5c] bg-[#f8fafc] border-b border-[#ecebea] flex items-center justify-between">
                    <span>Instant Results</span>
                    <button
                      type="button"
                      onClick={onCloseGlobalSearch}
                      className="text-xs text-[#64748b] hover:text-[#032d60] cursor-pointer"
                    >
                      &times;
                    </button>
                  </div>
                  {(() => {
                    const q = globalSearchQuery.trim().toLowerCase();
                    const matches = searchItems.filter(
                      (it) =>
                        !q ||
                        (it.label || '').toLowerCase().includes(q) ||
                        (it.subtitle || '').toLowerCase().includes(q)
                    );
                    if (!matches.length) {
                      return (
                        <div className="p-3 text-center text-xs text-[#5c5c5c]">
                          No matching records found.
                        </div>
                      );
                    }
                    return matches.map((it) => {
                      const target = clamp(Number(it.targetStepIdx) || 0, 0, steps.length - 1);
                      const ic = iconMap[it.objectType] || iconMap.account;
                      return (
                        <div
                          key={it.id}
                          onClick={() => {
                            onSelectStep(target);
                            onCloseGlobalSearch();
                          }}
                          className="flex items-center gap-2.5 px-3 py-2 hover:bg-[#edf4ff] cursor-pointer border-b border-[#f3f3f3] last:border-b-0"
                        >
                          <span
                            className="w-7 h-7 rounded-md flex items-center justify-center shrink-0 scale-90"
                            style={{ backgroundColor: ic.color }}
                            dangerouslySetInnerHTML={{ __html: ic.svg }}
                          />
                          <div className="min-w-0">
                            <div className="text-xs font-semibold text-[#03234d] truncate">
                              {it.label}
                            </div>
                            <div className="text-[11px] text-[#5c5c5c] truncate">{it.subtitle}</div>
                          </div>
                        </div>
                      );
                    });
                  })()}
                </div>
              )}

              {/* Live Salesforce Approval Modal (Submit for Approval / Approve / Reject) */}
              {approvalModal && (
                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    if (e.target === e.currentTarget) onCloseApprovalModal();
                  }}
                  className="absolute inset-0 bg-[#03234d]/48 z-[160] flex items-center justify-center p-6"
                >
                  <div className="sf-modal-shell">
                    <button
                      type="button"
                      onClick={onCloseApprovalModal}
                      title="Close"
                      className="sf-modal-close-fab"
                    >
                      &times;
                    </button>
                    <div className="sf-modal-header">
                      <div className="sf-modal-title">{approvalModal.title}</div>
                    </div>
                    <div className="sf-modal-body">
                      <label className="sf-modal-label">Comments</label>
                      <textarea
                        autoFocus
                        value={approvalModal.comment}
                        onChange={(e) => onApprovalModalCommentChange(e.target.value)}
                        placeholder={
                          approvalModal.mode === 'submit'
                            ? 'Tulis alasan pengajuan approval...'
                            : 'Tulis komentar persetujuan / penolakan...'
                        }
                        className="sf-modal-textarea"
                      />
                    </div>
                    <div className="sf-modal-footer">
                      <button
                        type="button"
                        onClick={onCloseApprovalModal}
                        className="sf-modal-btn-cancel"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={onConfirmApprovalModal}
                        className={`sf-modal-btn-submit ${
                          approvalModal.mode === 'reject' ? 'is-reject' : ''
                        }`}
                      >
                        {approvalModal.submitLabel}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Live 9-Dots App Launcher Modal */}
              {launcherModalOpen && (
                <div
                  onClick={(e) => {
                    if (e.target === e.currentTarget) onCloseLauncher();
                  }}
                  className="absolute inset-0 bg-[#03234d]/45 z-[150] flex items-start justify-center pt-10 px-4"
                >
                  <div className="w-[700px] max-w-full bg-white rounded-xl border border-[#d8dde6] shadow-2xl overflow-hidden">
                    <div className="px-4 py-3 border-b border-[#e5e5e5] flex items-center justify-between">
                      <span className="text-base font-semibold text-[#03234d]">App Launcher</span>
                      <button
                        type="button"
                        onClick={onCloseLauncher}
                        className="w-7 h-7 rounded-md border border-[#d8dde6] hover:bg-slate-100 text-[#5c5c5c] cursor-pointer"
                      >
                        &times;
                      </button>
                    </div>
                    <div className="p-4">
                      <div className="flex items-center gap-2 border border-[#747474] rounded-md px-3 h-9 mb-4 bg-white">
                        <span dangerouslySetInnerHTML={{ __html: SLDS_ICONS.search }} />
                        <input
                          type="text"
                          autoFocus
                          value={launcherQuery}
                          onChange={(e) => onLauncherQueryChange(e.target.value)}
                          placeholder="Search apps and items..."
                          className="flex-1 text-xs outline-none text-[#181818]"
                        />
                      </div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#5c5c5c] mb-2.5">
                        All Apps
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        {launcherApps
                          .filter((a) => {
                            const q = launcherQuery.trim().toLowerCase();
                            return (
                              !q ||
                              (a.name || '').toLowerCase().includes(q) ||
                              (a.description || '').toLowerCase().includes(q)
                            );
                          })
                          .map((app) => {
                            const target = clamp(
                              Number(app.targetStepIdx) || 0,
                              0,
                              steps.length - 1
                            );
                            return (
                              <div
                                key={app.id}
                                onClick={() => {
                                  onSelectStep(target);
                                  onCloseLauncher();
                                }}
                                className="flex items-start gap-3 p-3 rounded-lg border border-[#d8dde6] hover:border-[#0176d3] hover:bg-[#f4f9ff] cursor-pointer transition"
                              >
                                <div
                                  className="w-10 h-10 rounded-lg text-white font-bold text-sm flex items-center justify-center shrink-0"
                                  style={{ backgroundColor: app.color || '#0176d3' }}
                                >
                                  {(app.name || 'AP').slice(0, 2).toUpperCase()}
                                </div>
                                <div className="min-w-0">
                                  <div className="text-xs font-bold text-[#0176d3] truncate">
                                    {app.name}
                                  </div>
                                  <div className="text-[11px] text-[#5c5c5c] leading-snug mt-0.5">
                                    {app.description}
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Launcher Modal submit approval */}
              {launcherModalApproval && (
                <div
                  onClick={(e) => {
                    if (e.target === e.currentTarget) onCloseLauncher();
                  }}
                  className="absolute inset-0 bg-[#03234d]/45 z-[150] flex items-start justify-center pt-10 px-4"
                >
                  <div className="w-[700px] max-w-full bg-white rounded-xl border border-[#d8dde6] shadow-2xl overflow-hidden">
                    <div className="px-4 py-3 border-b border-[#e5e5e5] flex items-center justify-between">
                      <span className="text-base font-semibold text-[#03234d] text-center">Submit for Approval</span>
                      <button
                        type="button"
                        onClick={onCloseLauncher}
                        className="w-7 h-7 rounded-md border border-[#d8dde6] hover:bg-slate-100 text-[#5c5c5c] cursor-pointer"
                      >
                        &times;
                      </button>
                    </div>
                    <div className="p-4">
                      <div className="flex items-center gap-2 border border-[#747474] rounded-md px-3 h-9 mb-4 bg-white">
                        <span dangerouslySetInnerHTML={{ __html: SLDS_ICONS.search }} />
                        <input
                          type="text"
                          autoFocus
                          value={launcherQuery}
                          onChange={(e) => onLauncherQueryChange(e.target.value)}
                          placeholder="Search apps and items..."
                          className="flex-1 text-xs outline-none text-[#181818]"
                        />
                      </div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#5c5c5c] mb-2.5">
                        All Apps
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        {launcherApps
                          .filter((a) => {
                            const q = launcherQuery.trim().toLowerCase();
                            return (
                              !q ||
                              (a.name || '').toLowerCase().includes(q) ||
                              (a.description || '').toLowerCase().includes(q)
                            );
                          })
                          .map((app) => {
                            const target = clamp(
                              Number(app.targetStepIdx) || 0,
                              0,
                              steps.length - 1
                            );
                            return (
                              <div
                                key={app.id}
                                onClick={() => {
                                  onSelectStep(target);
                                  onCloseLauncher();
                                }}
                                className="flex items-start gap-3 p-3 rounded-lg border border-[#d8dde6] hover:border-[#0176d3] hover:bg-[#f4f9ff] cursor-pointer transition"
                              >
                                <div
                                  className="w-10 h-10 rounded-lg text-white font-bold text-sm flex items-center justify-center shrink-0"
                                  style={{ backgroundColor: app.color || '#0176d3' }}
                                >
                                  {(app.name || 'AP').slice(0, 2).toUpperCase()}
                                </div>
                                <div className="min-w-0">
                                  <div className="text-xs font-bold text-[#0176d3] truncate">
                                    {app.name}
                                  </div>
                                  <div className="text-[11px] text-[#5c5c5c] leading-snug mt-0.5">
                                    {app.description}
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Workspace + Placed Hotspots */}
              <div
                ref={workspaceRef}
                className="workspace"
                style={isFullImage ? { padding: 0 } : undefined}
              >
                <div dangerouslySetInnerHTML={{ __html: sceneHtml }} />

                {activeHotspots.map((hs, hIdx) => {
                  const isHsSelected = hs.id === selectedHotspotId && !isPlayMode;
                  const targetIdx = clamp(Number(hs.targetStepIdx) || 0, 0, steps.length - 1);
                  const targetLabel =
                    steps[targetIdx]?.type === 'custom'
                      ? steps[targetIdx]?.data?.objectName || 'Custom'
                      : SCENE_META[steps[targetIdx]?.type]?.shortLabel || `Step ${targetIdx + 1}`;
                  const isBox = (hs.shape || 'box') === 'box';
                  const boxW = clamp(Number(hs.w) || 16, 3, 80);
                  const topStyle =
                    hs.yPx !== undefined && hs.yPx !== null
                      ? `${Math.round(Number(hs.yPx))}px`
                      : `${clamp(Number(hs.y) || 40, 1, 99)}%`;
                  const heightStyle =
                    hs.hPx !== undefined && hs.hPx !== null
                      ? `${clamp(Math.round(Number(hs.hPx)), 18, 300)}px`
                      : `${clamp(Number(hs.h) || 5, 2, 50)}%`;

                  return (
                    <div
                      key={hs.id}
                      style={
                        isBox
                          ? { left: `${hs.x}%`, top: topStyle, width: `${boxW}%`, height: heightStyle }
                          : { left: `${hs.x}%`, top: topStyle }
                      }
                      onPointerDown={(e) => onHotspotPointerDown(e, hs)}
                      onPointerMove={(e) => onHotspotPointerMove(e, hs)}
                      onPointerUp={(e) => onHotspotPointerUp(e, hs)}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (isPlayMode) onSelectStep(targetIdx);
                        else onSelectHotspot(hs.id);
                      }}
                      className={`canvas-hotspot-pin group ${isPlayMode ? 'cursor-pointer' : 'cursor-grab active:cursor-grabbing'
                        }`}
                    >
                      <div
                        className={`absolute left-1/2 bottom-[calc(100%+8px)] -translate-x-1/2 px-2.5 py-1 rounded-md text-[11px] font-semibold whitespace-nowrap shadow-md pointer-events-none transition ${isPlayMode
                            ? 'bg-[#03234d] text-white opacity-0 group-hover:opacity-95'
                            : isHsSelected
                              ? 'bg-[#0176d3] text-white opacity-100'
                              : 'bg-[#03234d] text-white opacity-85 group-hover:opacity-100'
                          }`}
                      >
                        {hs.label || `Go to Step ${targetIdx + 1}`}
                        {!isPlayMode && (
                          <span className="ml-1.5 text-blue-200 font-normal">
                            → S{targetIdx + 1} ({targetLabel})
                          </span>
                        )}
                      </div>

                      {isBox ? (
                        <div
                          className={`canvas-hotspot-box ${isHsSelected ? 'ring-2 ring-offset-1 ring-[#0176d3]' : ''
                            }`}
                        >
                          {!isPlayMode && <span className="canvas-hotspot-badge">{hIdx + 1}</span>}
                          {!isPlayMode && (
                            <div
                              title="Tarik sudut untuk ubah ukuran highlight"
                              onPointerDown={(e) => onHotspotResizeDown(e, hs)}
                              onPointerMove={(e) => onHotspotResizeMove(e, hs)}
                              onPointerUp={(e) => onHotspotResizeUp(e, hs)}
                              className="canvas-hotspot-resize"
                            />
                          )}
                        </div>
                      ) : (
                        <div
                          className={`canvas-hotspot-beacon ${isHsSelected ? 'ring-4 ring-[#0176d3]/35 scale-110' : ''
                            }`}
                        >
                          {hIdx + 1}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Drop Zones */}
            {isDragOverStage && dragPayloadType === 'component' && (
              <div className="absolute inset-0 bg-[#0176d3]/6 pointer-events-none flex flex-col gap-3 p-4 pt-24 z-40">
                <div className="h-20 rounded-xl border-2 border-dashed border-[#032d60] bg-[#e6f1ff]/80 flex items-center justify-center shrink-0">
                  <span className="bg-[#032d60] text-white text-xs font-semibold px-3.5 py-1.5 rounded-full shadow-md">
                    Drop Full Width (Top — Ideal for Sales Path)
                  </span>
                </div>
                <div className="flex-1 grid grid-cols-[2fr_1fr] gap-3">
                  <div className="rounded-xl border-2 border-dashed border-[#0176d3] bg-[#edf4ff]/70 flex items-center justify-center">
                    <span className="bg-[#0176d3] text-white text-xs font-semibold px-3.5 py-1.5 rounded-full shadow-md">
                      Drop in Main Column (Left)
                    </span>
                  </div>
                  <div className="rounded-xl border-2 border-dashed border-[#06a59a] bg-[#f0fdfa]/75 flex items-center justify-center">
                    <span className="bg-[#0f766e] text-white text-xs font-semibold px-3.5 py-1.5 rounded-full shadow-md">
                      Drop in Sidebar (Right)
                    </span>
                  </div>
                </div>
              </div>
            )}

            {isDragOverStage && dragPayloadType !== 'component' && (
              <div className="absolute inset-0 bg-[#0176d3]/5 pointer-events-none flex items-center justify-center z-40">
                <div className="bg-[#032d60] text-white text-xs font-semibold px-4 py-2 rounded-full shadow-lg">
                  Drop anywhere to place Hotspot Box
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
