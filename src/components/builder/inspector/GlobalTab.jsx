import { SCENE_META } from '../../../constants/sceneConfig.js';
import { resolveTabRoute } from '../../../templates/htmlUtils.js';
import { clamp, getStepTitlePreview } from '../../../utils/builderHelpers.js';
import { Icon } from '../../ui/Icons.jsx';

export default function GlobalTab({
  steps,
  appName,
  avatarInitials,
  presenter,
  launcherApps,
  searchItems,
  notifications = [],
  allNavTabs,
  tabRoutes,
  quickGlobalBtnLabel,
  isCollapsed,
  toggleSection,
  openSection,
  onAppNameChange,
  onAvatarChange,
  onPresenterChange,
  onAddLauncherApp,
  onUpdateLauncherApp,
  onRemoveLauncherApp,
  onAddSearchItem,
  onUpdateSearchItem,
  onRemoveSearchItem,
  onAddNotification,
  onUpdateNotification,
  onRemoveNotification,
  onUpdateTabRoute,
  onQuickGlobalBtnChange,
  onApplyActionToAll
}) {
  return (
    <div className="space-y-2.5">
      {/* Header Branding */}
      <div className="inspector-card rounded-lg overflow-hidden">
        <button
          type="button"
          onClick={() => toggleSection('global:branding', false)}
          className="inspector-card-header w-full px-3 py-2 flex items-center justify-between text-left cursor-pointer"
        >
          <span className="text-[11px] font-bold text-[#032d60]">Header Branding</span>
          <span className="text-[#64748b]">
            {isCollapsed('global:branding', false) ? Icon.chevronRight : Icon.chevronDown}
          </span>
        </button>
        {!isCollapsed('global:branding', false) && (
          <div className="p-3 space-y-2.5 border-t border-[#e5ebf3]">
            <div>
              <label className="block text-[11px] font-semibold text-[#334155] mb-1">
                App Name
              </label>
              <input
                type="text"
                value={appName}
                onChange={(e) => onAppNameChange(e.target.value)}
                className="w-full bg-white border border-[#cbd5e1] focus:border-[#0176d3] rounded-md px-2.5 py-1.5 text-xs text-[#0f172a] outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#334155] mb-1">
                Avatar Initials (2 letters)
              </label>
              <input
                type="text"
                maxLength={2}
                value={avatarInitials}
                onChange={(e) => onAvatarChange(e.target.value.toUpperCase())}
                className="w-20 uppercase text-center font-bold bg-white border border-[#cbd5e1] focus:border-[#0176d3] rounded-md px-2.5 py-1.5 text-xs text-[#0f172a] outline-none"
              />
            </div>
          </div>
        )}
      </div>

      {/* Presenter Rail */}
      <div className="inspector-card rounded-lg overflow-hidden">
        <button
          type="button"
          onClick={() => toggleSection('global:presenterRail', true)}
          className="inspector-card-header w-full px-3 py-2 flex items-center justify-between text-left cursor-pointer"
        >
          <span className="text-[11px] font-bold text-[#032d60]">Presenter Rail</span>
          <span className="text-[#64748b]">
            {isCollapsed('global:presenterRail', true) ? Icon.chevronRight : Icon.chevronDown}
          </span>
        </button>
        {!isCollapsed('global:presenterRail', true) && (
          <div className="p-3 space-y-2.5 border-t border-[#e5ebf3]">
            <p className="text-[11px] text-[#64748b] leading-snug">
              Sidebar catatan di kiri file export. Tekan « atau <b>[</b> untuk menutup, <b>P</b> untuk menyembunyikan total saat tampil ke customer.
            </p>
            <div>
              <label className="block text-[11px] font-semibold text-[#334155] mb-1">
                Session Info
              </label>
              <input
                type="text"
                value={presenter.sessionInfo}
                onChange={(e) => onPresenterChange({ sessionInfo: e.target.value })}
                placeholder="Healthcare Session · 27 Oct 2026 · Data 360"
                className="w-full bg-white border border-[#cbd5e1] focus:border-[#0176d3] rounded-md px-2.5 py-1.5 text-xs text-[#0f172a] outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#334155] mb-1">
                Demo Title
              </label>
              <input
                type="text"
                value={presenter.title}
                onChange={(e) => onPresenterChange({ title: e.target.value })}
                className="w-full bg-white border border-[#cbd5e1] focus:border-[#0176d3] rounded-md px-2.5 py-1.5 text-xs font-semibold text-[#0f172a] outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#334155] mb-1">
                Subtitle
              </label>
              <input
                type="text"
                value={presenter.subtitle}
                onChange={(e) => onPresenterChange({ subtitle: e.target.value })}
                className="w-full bg-white border border-[#cbd5e1] focus:border-[#0176d3] rounded-md px-2.5 py-1.5 text-xs text-[#0f172a] outline-none"
              />
            </div>
          </div>
        )}
      </div>

      {/* App Launcher */}
      <div className="inspector-card rounded-lg overflow-hidden">
        <div
          onClick={() => toggleSection('global:appLauncher', true)}
          className="inspector-card-header px-3 py-2 flex items-center justify-between cursor-pointer"
        >
          <span className="text-[11px] font-bold text-[#032d60]">
            App Launcher ({launcherApps.length} Apps)
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                openSection('global:appLauncher');
                onAddLauncherApp();
              }}
              className="inline-flex items-center gap-1 text-[10px] font-semibold bg-[#0176d3] hover:bg-[#015ba3] text-white px-2 py-0.5 rounded cursor-pointer"
            >
              {Icon.plus}
              <span>App</span>
            </button>
            <span className="text-[#64748b]">
              {isCollapsed('global:appLauncher', true) ? Icon.chevronRight : Icon.chevronDown}
            </span>
          </div>
        </div>
        {!isCollapsed('global:appLauncher', true) && (
          <div className="p-2.5 space-y-2 border-t border-[#e5ebf3]">
            <p className="text-[10px] text-[#64748b] leading-snug">
              Muncul saat ikon 9-titik (Waffle) diklik atau pada halaman App Launcher.
            </p>
            {launcherApps.map((app) => (
              <div
                key={app.id}
                className="p-2 rounded-md bg-[#f8fafc] border border-[#e2e8f0] space-y-1.5"
              >
                <div className="flex items-center gap-1.5">
                  <input
                    type="color"
                    value={app.color || '#0176d3'}
                    onChange={(e) => onUpdateLauncherApp(app.id, { color: e.target.value })}
                    title="Warna Ikon App"
                    className="w-6 h-6 rounded border border-[#cbd5e1] cursor-pointer shrink-0 p-0"
                  />
                  <input
                    type="text"
                    value={app.name}
                    placeholder="Nama App (mis. Sales)"
                    onChange={(e) => onUpdateLauncherApp(app.id, { name: e.target.value })}
                    className="flex-1 bg-white border border-[#cbd5e1] rounded px-2 py-1 text-[11px] font-semibold text-[#032d60] outline-none min-w-0"
                  />
                  <button
                    type="button"
                    onClick={() => onRemoveLauncherApp(app.id)}
                    className="w-6 h-6 rounded hover:bg-red-50 text-red-500 flex items-center justify-center cursor-pointer shrink-0"
                  >
                    {Icon.trash}
                  </button>
                </div>
                <input
                  type="text"
                  value={app.description}
                  placeholder="Deskripsi singkat..."
                  onChange={(e) => onUpdateLauncherApp(app.id, { description: e.target.value })}
                  className="w-full bg-white border border-[#cbd5e1] rounded px-2 py-1 text-[11px] text-[#475569] outline-none"
                />
                <select
                  value={clamp(Number(app.targetStepIdx) || 0, 0, steps.length - 1)}
                  onChange={(e) =>
                    onUpdateLauncherApp(app.id, { targetStepIdx: Number(e.target.value) })
                  }
                  className="w-full bg-white border border-[#cbd5e1] rounded px-2 py-1 text-[11px] text-[#0f172a] outline-none"
                >
                  {steps.map((st, sIdx) => (
                    <option key={sIdx} value={sIdx}>
                      Target → Step {sIdx + 1}: {getStepTitlePreview(st).slice(0, 24)}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Global Search Instant Results */}
      <div className="inspector-card rounded-lg overflow-hidden">
        <div
          onClick={() => toggleSection('global:searchResults', true)}
          className="inspector-card-header px-3 py-2 flex items-center justify-between cursor-pointer"
        >
          <span className="text-[11px] font-bold text-[#032d60]">
            Global Search ({searchItems.length} Results)
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                openSection('global:searchResults');
                onAddSearchItem();
              }}
              className="inline-flex items-center gap-1 text-[10px] font-semibold bg-[#0176d3] hover:bg-[#015ba3] text-white px-2 py-0.5 rounded cursor-pointer"
            >
              {Icon.plus}
              <span>Result</span>
            </button>
            <span className="text-[#64748b]">
              {isCollapsed('global:searchResults', true) ? Icon.chevronRight : Icon.chevronDown}
            </span>
          </div>
        </div>
        {!isCollapsed('global:searchResults', true) && (
          <div className="p-2.5 space-y-2 border-t border-[#e5ebf3]">
            <p className="text-[10px] text-[#64748b] leading-snug">
              Hasil instan yang muncul saat kotak Search Salesforce di header atas diklik / diketik.
            </p>
            {searchItems.map((it) => (
              <div
                key={it.id}
                className="p-2 rounded-md bg-[#f8fafc] border border-[#e2e8f0] space-y-1.5"
              >
                <div className="flex items-center gap-1">
                  <select
                    value={it.objectType || 'account'}
                    onChange={(e) => onUpdateSearchItem(it.id, { objectType: e.target.value })}
                    className="bg-white border border-[#cbd5e1] rounded px-1.5 py-1 text-[10px] font-semibold text-[#032d60] outline-none"
                  >
                    <option value="account">Account</option>
                    <option value="contact">Contact</option>
                    <option value="opportunity">Oppty</option>
                    <option value="custom">Custom</option>
                    <option value="home">Home</option>
                  </select>
                  <input
                    type="text"
                    value={it.label}
                    placeholder="Nama Record"
                    onChange={(e) => onUpdateSearchItem(it.id, { label: e.target.value })}
                    className="flex-1 bg-white border border-[#cbd5e1] rounded px-2 py-1 text-[11px] font-semibold text-[#0f172a] outline-none min-w-0"
                  />
                  <button
                    type="button"
                    onClick={() => onRemoveSearchItem(it.id)}
                    className="w-6 h-6 rounded hover:bg-red-50 text-red-500 flex items-center justify-center cursor-pointer shrink-0"
                  >
                    {Icon.trash}
                  </button>
                </div>
                <input
                  type="text"
                  value={it.subtitle}
                  placeholder="Sub-keterangan (mis. Account • Telecommunications)"
                  onChange={(e) => onUpdateSearchItem(it.id, { subtitle: e.target.value })}
                  className="w-full bg-white border border-[#cbd5e1] rounded px-2 py-1 text-[11px] text-[#475569] outline-none"
                />
                <select
                  value={clamp(Number(it.targetStepIdx) || 0, 0, steps.length - 1)}
                  onChange={(e) =>
                    onUpdateSearchItem(it.id, { targetStepIdx: Number(e.target.value) })
                  }
                  className="w-full bg-white border border-[#cbd5e1] rounded px-2 py-1 text-[11px] text-[#0f172a] outline-none"
                >
                  {steps.map((st, sIdx) => (
                    <option key={sIdx} value={sIdx}>
                      Klik → Step {sIdx + 1}: {getStepTitlePreview(st).slice(0, 24)}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bell Notifications (Approval Requests) */}
      <div className="inspector-card rounded-lg overflow-hidden">
        <div
          onClick={() => toggleSection('global:notifications', true)}
          className="inspector-card-header px-3 py-2 flex items-center justify-between cursor-pointer"
        >
          <span className="text-[11px] font-bold text-[#032d60]">
            Notifications Bell ({notifications.length})
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                openSection('global:notifications');
                onAddNotification();
              }}
              className="inline-flex items-center gap-1 text-[10px] font-semibold bg-[#0176d3] hover:bg-[#015ba3] text-white px-2 py-0.5 rounded-md cursor-pointer transition"
            >
              {Icon.plus}
              <span>Notif</span>
            </button>
            <span className="text-[#64748b]">
              {isCollapsed('global:notifications', true) ? Icon.chevronRight : Icon.chevronDown}
            </span>
          </div>
        </div>
        {!isCollapsed('global:notifications', true) && (
          <div className="p-2.5 space-y-2 border-t border-[#e5ebf3]">
            <p className="text-[10px] text-[#64748b] leading-snug">
              Notifikasi lonceng di pojok kanan atas header (mis. Approval Request). Saat diklik, langsung membuka halaman Approval tujuan.
            </p>
            {notifications.map((n) => (
              <div
                key={n.id}
                className="p-2 rounded-md bg-[#f8fafc] border border-[#e2e8f0] space-y-1.5"
              >
                <div className="flex items-center gap-1">
                  <select
                    value={n.type || 'approval'}
                    onChange={(e) => onUpdateNotification(n.id, { type: e.target.value })}
                    className="bg-white border border-[#cbd5e1] rounded px-1.5 py-1 text-[10px] font-semibold text-[#032d60] outline-none"
                  >
                    <option value="approval">Approval</option>
                    <option value="opportunity">Oppty</option>
                    <option value="account">Account</option>
                    <option value="contact">Contact</option>
                  </select>
                  <input
                    type="text"
                    value={n.title}
                    placeholder="Judul Notifikasi"
                    onChange={(e) => onUpdateNotification(n.id, { title: e.target.value })}
                    className="flex-1 bg-white border border-[#cbd5e1] rounded px-2 py-1 text-[11px] font-semibold text-[#0f172a] outline-none min-w-0"
                  />
                  <button
                    type="button"
                    onClick={() => onRemoveNotification(n.id)}
                    className="w-6 h-6 rounded hover:bg-red-50 text-red-500 flex items-center justify-center cursor-pointer shrink-0"
                  >
                    {Icon.trash}
                  </button>
                </div>
                <input
                  type="text"
                  value={n.body}
                  placeholder="Isi pesan notifikasi..."
                  onChange={(e) => onUpdateNotification(n.id, { body: e.target.value })}
                  className="w-full bg-white border border-[#cbd5e1] rounded px-2 py-1 text-[11px] text-[#475569] outline-none"
                />
                <div className="flex items-center gap-1.5">
                  <input
                    type="text"
                    value={n.time || ''}
                    placeholder="2 minutes ago"
                    onChange={(e) => onUpdateNotification(n.id, { time: e.target.value })}
                    className="w-28 bg-white border border-[#cbd5e1] rounded px-2 py-1 text-[10px] text-[#64748b] outline-none"
                  />
                  <label className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#334155] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={n.unread !== false}
                      onChange={(e) => onUpdateNotification(n.id, { unread: e.target.checked })}
                    />
                    Unread
                  </label>
                </div>
                <select
                  value={clamp(Number(n.targetStepIdx) || 0, 0, steps.length - 1)}
                  onChange={(e) =>
                    onUpdateNotification(n.id, { targetStepIdx: Number(e.target.value) })
                  }
                  className="w-full bg-white border border-[#cbd5e1] rounded px-2 py-1 text-[11px] text-[#0f172a] outline-none"
                >
                  {steps.map((st, sIdx) => (
                    <option key={sIdx} value={sIdx}>
                      Klik → Step {sIdx + 1}: {getStepTitlePreview(st).slice(0, 24)}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Interactive Tab Navigation */}
      <div className="inspector-card rounded-lg overflow-hidden">
        <button
          type="button"
          onClick={() => toggleSection('global:tabNav', true)}
          className="inspector-card-header w-full px-3 py-2 flex items-center justify-between text-left cursor-pointer"
        >
          <span className="text-[11px] font-bold text-[#032d60]">
            Interactive Tab Navigation ({allNavTabs.length})
          </span>
          <span className="text-[#64748b]">
            {isCollapsed('global:tabNav', true) ? Icon.chevronRight : Icon.chevronDown}
          </span>
        </button>
        {!isCollapsed('global:tabNav', true) && (
          <div className="p-3 space-y-2.5 border-t border-[#e5ebf3]">
            <p className="text-[11px] text-[#64748b] leading-snug">
              Arahkan setiap tab pada <code>.slds-context-bar</code> ke step tertentu agar bisa diklik spontan saat presentasi.
            </p>
            {allNavTabs.map((tab) => {
              const autoIdx = resolveTabRoute(tab.id, steps, {});
              const currentVal =
                tabRoutes[tab.id] !== undefined && tabRoutes[tab.id] !== ''
                  ? String(tabRoutes[tab.id])
                  : '';

              return (
                <div key={tab.id}>
                  <label className="block text-[11px] font-semibold text-[#334155] mb-1">
                    Tab: {tab.label.replace(' ▾', '')}
                  </label>
                  <select
                    value={currentVal}
                    onChange={(e) => onUpdateTabRoute(tab.id, e.target.value)}
                    className="w-full bg-white border border-[#cbd5e1] focus:border-[#0176d3] rounded-md px-2.5 py-1.5 text-xs text-[#0f172a] outline-none"
                  >
                    <option value="">
                      {autoIdx !== null
                        ? `Auto → Step ${autoIdx + 1} (${getStepTitlePreview(steps[autoIdx]).slice(0, 22)})`
                        : 'Auto (Belum ada step cocok)'}
                    </option>
                    {steps.map((st, sIdx) => {
                      const stLabel =
                        st.type === 'custom'
                          ? st.data?.objectName || 'Custom'
                          : st.type === 'listview'
                            ? `${st.data?.objectName || 'List'} View`
                            : SCENE_META[st.type]?.shortLabel || st.type;
                      return (
                        <option key={sIdx} value={String(sIdx)}>
                          Step {sIdx + 1} — {stLabel}: {getStepTitlePreview(st).slice(0, 22)}
                        </option>
                      );
                    })}
                    <option value="none">Nonaktif (tidak berpindah)</option>
                  </select>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Add Action to All Record Pages */}
      <div className="inspector-card rounded-lg overflow-hidden">
        <button
          type="button"
          onClick={() => toggleSection('global:pushAction', true)}
          className="inspector-card-header w-full px-3 py-2 flex items-center justify-between text-left cursor-pointer"
        >
          <span className="text-[11px] font-bold text-[#032d60]">
            Add Action to All Record Pages
          </span>
          <span className="text-[#64748b]">
            {isCollapsed('global:pushAction', true) ? Icon.chevronRight : Icon.chevronDown}
          </span>
        </button>
        {!isCollapsed('global:pushAction', true) && (
          <div className="p-3 space-y-2.5 border-t border-[#e5ebf3]">
            <p className="text-[11px] text-[#64748b] leading-snug">
              Tambahkan satu tombol aksi sekaligus ke Highlights Panel di semua halaman Record (Account, Contact, Opportunity, Custom).
            </p>
            <div className="flex items-center gap-1.5">
              <input
                type="text"
                value={quickGlobalBtnLabel}
                placeholder="Contoh: New Case, Log a Call"
                onChange={(e) => onQuickGlobalBtnChange(e.target.value)}
                className="flex-1 bg-white border border-[#cbd5e1] focus:border-[#0176d3] rounded-md px-2.5 py-1.5 text-xs text-[#0f172a] outline-none"
              />
              <button
                type="button"
                onClick={onApplyActionToAll}
                className="builder-btn-primary inline-flex items-center gap-1 text-white text-xs font-semibold px-3 py-1.5 rounded-md cursor-pointer shrink-0"
              >
                {Icon.plus}
                <span>Apply</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
