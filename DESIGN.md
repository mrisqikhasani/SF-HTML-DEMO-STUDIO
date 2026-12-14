# DESIGN.md — Salesforce Demo Studio Builder

## 1. Prinsip Desain & Anti-Slop Rules
* **Tool-First Density:** Ini adalah *authoring tool* (alat kerja), bukan halaman marketing. Hindari kartu besar dengan padding berlebihan (`p-6`/`p-8`) atau shadow tebal (`shadow-xl`). Gunakan padding ringkas (`8px`–`12px`) dan pembatas garis tipis `1px solid` untuk memisahkan panel.
* **Strict Surface Hierarchy (No Random Colors):** Gunakan palet netral dingin (*slate/zinc*) untuk seluruh *chrome* (toolbar, sidebar, inspector). Warna biru aksen (`#0176D3` / `#2563EB`) **hanya** digunakan untuk indikator *step* aktif, seleksi blok di kanvas, dan tombol aksi utama (*Export HTML*).
* **Strict Canvas Isolation:** Kanvas tengah merender preview Salesforce SLDS di dalam `<iframe>` terisolasi agar CSS builder dan CSS SLDS tidak saling menimpa.
* **No Emoji as UI Icons:** Seluruh kontrol builder (undo, redo, tambah step, hotspot, sembunyikan blok, export) wajib menggunakan ikon SVG monokrom (`14px`–`16px`, stroke `1.75px`).

---

## 2. Color Tokens (Chrome & Studio Canvas)

| Token | Hex | Kegunaan |
| :--- | :--- | :--- |
| `--bg-app` | `#0F1115` | Latar belakang *top toolbar* (gelap seperti Figma/Linear untuk membedakan kontrol aplikasi dari kanvas). |
| `--bg-panel` | `#FFFFFF` | Latar belakang *Left Sidebar* (Timeline Step) dan *Right Inspector* (Properties). |
| `--bg-panel-subtle` | `#F8FAFC` | Latar belakang header bagian (*section header*), tab tidak aktif, dan *input field*. |
| `--bg-canvas-well` | `#E2E8F0` | Area "meja kerja" di sekitar `<iframe>` preview agar layar Salesforce tampak mengambang rapi. |
| `--border-hairline` | `#E2E8F0` | Garis pemisah antar-panel, pembatas daftar *step*, dan garis tepi input. |
| `--text-primary` | `#0F172A` | Teks judul panel, label aktif, dan nilai input. |
| `--text-secondary` | `#64748B` | Label form, subjudul, dan metadata. |
| `--accent-primary` | `#0176D3` | Tombol *Export HTML*, border seleksi blok, dan indikator *step* aktif (selaras dengan Salesforce Brand Blue). |
| `--accent-soft` | `#EFF6FF` | Highlight latar belakang *step* yang sedang dipilih di sidebar kiri. |
| `--status-hotspot` | `#066AFE` | Cincin indikator titik klik (*hotspot*) pada kanvas. |
| `--status-saved` | `#16A34A` | Indikator status *Auto-save* tersimpan. |

---

## 3. Tipografi & Skala Ukuran
* **UI Font:** `Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`
* **Code / Coordinates / Counters:** `JetBrains Mono, ui-monospace, SFMono-Regular, monospace`
* **Hierarki Ukuran:**
  * **Top Bar Title:** `13px`, Semi-Bold (`600`), tracking `-0.01em`.
  * **Panel Section Header:** `11px`, Bold (`700`), `uppercase`, letter-spacing `0.06em`, warna `--text-secondary`.
  * **Step List Item:** `12.5px`, Medium (`500`), dengan nomor urut `11px` monospace di dalam badge kotak kecil (`20x20px`, `border-radius: 4px`).
  * **Inspector Form Label:** `11.5px`, Semi-Bold (`600`), warna `--text-secondary`.
  * **Inspector Input / Select:** `12.5px`, tinggi tetap `30px`, `border-radius: 5px`.

---

## 4. Arsitektur Layout (3-Pane Studio Grid)

```text
+-------------------------------------------------------------------------+
| TOP BAR (h: 44px, bg: #0F1115)                                          |
| [Logo] [Project Title Input] [Total: 4 Steps]  [Auto-save] [Preview] [Export]
+---------------+-----------------------------------------+---------------+
| LEFT RAIL     | CENTER STAGE (flex: 1, bg: #E2E8F0)     | RIGHT PANEL   |
| (w: 260px)    | +-------------------------------------+ | (w: 310px)    |
|               | | Canvas Toolbar (h: 36px, bg: #FFF)  | |               |
| + Add Screen  | | [← Prev] [Step 1 / 4] [Next →]      | | Tabs:         |
| ------------- | +-------------------------------------+ | [Step][Block] |
| [1] Home      | |                                     | | ------------- |
| [2] Account   | |         <iframe> SLDS Stage         | | Form Fields   |
| [3] Contact   | |       (100% Isolated Preview)       | | (Compact 2-col|
| [4] Oppty     | |                                     | |  where valid) |
+---------------+-----------------------------------------+---------------+