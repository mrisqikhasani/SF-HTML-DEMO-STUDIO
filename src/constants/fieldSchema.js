import { OPPORTUNITY_STAGES } from './sceneConfig.js';

export const FIELD_SCHEMA = {
  home: [
    {
      section: 'Header Workspace',
      fields: [
        { key: 'greeting', label: 'Sapaan Pengguna', placeholder: 'Contoh: Good Morning, Budi' },
        { key: 'workspaceTitle', label: 'Judul Workspace', placeholder: 'Sales Executive Workspace' },
        { key: 'targetBadge', label: 'Badge Target Pipeline', placeholder: 'Q4 Pipeline Target: IDR 1.50B' }
      ]
    },
    {
      section: 'Tabel Key Accounts (Baris Utama)',
      fields: [
        { key: 'tableTitle', label: 'Judul Tabel', placeholder: 'Key Accounts' },
        { key: 'hotspotAccountName', label: 'Nama Account Baris 1' },
        { key: 'accountNumber', label: 'Nomor Account' },
        { key: 'industry', label: 'Industri' },
        { key: 'tier', label: 'Tier / Kategori' }
      ]
    },
    {
      section: 'Baris Account Tambahan (Opsional)',
      defaultCollapsed: true,
      fields: [
        { key: 'secondaryAccountName', label: 'Nama Account Baris 2' },
        { key: 'secondaryAccountNumber', label: 'Nomor Account Baris 2' },
        { key: 'secondaryIndustry', label: 'Industri Baris 2' },
        { key: 'secondaryTier', label: 'Tier Baris 2' }
      ]
    },
    {
      section: "Today's Tasks",
      fields: [
        { key: 'task1Title', label: 'Judul Tugas' },
        { key: 'task1Sub', label: 'Sub-keterangan Tugas' }
      ]
    }
  ],
  account: [
    {
      section: 'Ringkasan Account (Highlights)',
      fields: [
        { key: 'objectName', label: 'Nama Object (Header)', placeholder: 'Account', isMeta: true },
        { key: 'accountName', label: 'Account Name' },
        { key: 'accountNumber', label: 'Account Number' },
        { key: 'npwp', label: 'NPWP' },
        { key: 'phone', label: 'Phone' },
        { key: 'industry', label: 'Industry' },
        { key: 'totalSales', label: 'Total Sales' }
      ]
    },
    {
      section: 'Activity Timeline & Key Contact',
      fields: [
        { key: 'activityTitle', label: 'Judul Aktivitas', isMeta: true },
        { key: 'hotspotContactName', label: 'Nama Contact PIC', isMeta: true }
      ]
    },
    {
      section: 'Detail Informasi Perusahaan',
      defaultCollapsed: true,
      fields: [
        { key: 'sectionTitle', label: 'Judul Section Bawah', placeholder: 'Additional Information', isMeta: true },
        { key: 'owner', label: 'Account Owner' },
        { key: 'companyType', label: 'Company Type' },
        { key: 'parentAccount', label: 'Parent Account' },
        { key: 'website', label: 'Website' },
        { key: 'tier', label: 'Account Tier' },
        { key: 'employees', label: 'Employees' },
        { key: 'revenue', label: 'Annual Revenue' },
        { key: 'description', label: 'Description', type: 'textarea' }
      ]
    }
  ],
  contact: [
    {
      section: 'Profil Contact (PIC)',
      fields: [
        { key: 'objectName', label: 'Nama Object (Header)', placeholder: 'Contact', isMeta: true },
        { key: 'contactName', label: 'Name' },
        { key: 'accountName', label: 'Account Name' },
        { key: 'title', label: 'Title' },
        { key: 'department', label: 'Department' },
        { key: 'email', label: 'Email' },
        { key: 'phone', label: 'Phone' },
        { key: 'mobile', label: 'Mobile' },
        { key: 'owner', label: 'Contact Owner' }
      ]
    },
    {
      section: 'Related Opportunity',
      fields: [
        { key: 'sectionTitle', label: 'Judul Section Tabel', placeholder: 'Related Opportunities (1)', isMeta: true },
        { key: 'hotspotOpptyName', label: 'Opportunity Name' },
        { key: 'opptyStage', label: 'Stage', type: 'select', options: OPPORTUNITY_STAGES },
        { key: 'opptyAmount', label: 'Amount' },
        { key: 'opptyCloseDate', label: 'Close Date' }
      ]
    },
    {
      section: 'Activity Timeline',
      defaultCollapsed: true,
      fields: [
        { key: 'activityTitle', label: 'Judul Aktivitas Terakhir', isMeta: true }
      ]
    }
  ],
  opportunity: [
    {
      section: 'Sales Path & Ringkasan Deal',
      fields: [
        { key: 'objectName', label: 'Nama Object (Header)', placeholder: 'Opportunity', isMeta: true },
        { key: 'opptyName', label: 'Opportunity Name' },
        {
          key: 'currentStage',
          label: 'Stage',
          type: 'select',
          options: OPPORTUNITY_STAGES,
          hint: 'Mengubah warna hijau (selesai) dan biru tua (aktif) pada bar Sales Path.'
        },
        { key: 'accountName', label: 'Account Name' },
        { key: 'amount', label: 'Amount' },
        { key: 'closeDate', label: 'Close Date' },
        { key: 'probability', label: 'Probability (%)' },
        { key: 'owner', label: 'Opportunity Owner' }
      ]
    },
    {
      section: 'Detail Order & Informasi Tambahan',
      defaultCollapsed: true,
      fields: [
        { key: 'sectionTitle', label: 'Judul Section Bawah', placeholder: 'Opportunity Information', isMeta: true },
        { key: 'type', label: 'Type' },
        { key: 'forecastCategory', label: 'Forecast Category' },
        { key: 'leadSource', label: 'Lead Source' },
        { key: 'quantity', label: 'Total Order Quantity' },
        { key: 'description', label: 'Description', type: 'textarea' },
        { key: 'activityTitle', label: 'Judul Activity Timeline', isMeta: true }
      ]
    }
  ],
  custom: [
    {
      section: 'Identitas Custom Object',
      fields: [
        { key: 'objectName', label: 'Nama Object (Label)', placeholder: 'Contoh: Work Order, Survey, Project' },
        { key: 'recordName', label: 'Judul Record', placeholder: 'Contoh: WO-2026-0042' },
        { key: 'iconColor', label: 'Warna Ikon Object', type: 'color' },
        { key: 'sectionTitle', label: 'Judul Section Detail', placeholder: 'Custom Information' }
      ]
    },
    {
      section: 'Hotspot & Activity Timeline',
      fields: [
        {
          key: 'hotspotLabel',
          label: 'Teks Tombol Hotspot',
          isHotspot: true,
          hint: 'Tombol biru berkedip di kanan atas record untuk lanjut ke step berikutnya. Kosongkan jika tidak perlu.'
        },
        { key: 'activityTitle', label: 'Judul Activity Timeline' },
        { key: 'activitySub', label: 'Sub-keterangan Activity' }
      ]
    }
  ],
  listview: [
    {
      section: 'Identitas List View',
      fields: [
        { key: 'objectName', label: 'Nama Object', placeholder: 'Contoh: Accounts, Opportunities, Leads' },
        { key: 'listViewTitle', label: 'Judul List View', placeholder: 'Contoh: Recently Viewed, All Open Deals' },
        {
          key: 'tabTarget',
          label: 'Tab Aktif di Context Bar',
          type: 'select',
          options: ['Home', 'Accounts', 'Contacts', 'Opportunities']
        },
        { key: 'iconColor', label: 'Warna Ikon Object', type: 'color' },
        { key: 'searchPlaceholder', label: 'Placeholder Search List', placeholder: 'Search this list...' }
      ]
    }
  ],
  image: [
    {
      section: 'Judul & Keterangan (Opsional)',
      defaultCollapsed: true,
      fields: [
        { key: 'title', label: 'Judul Canvas (Opsional)', placeholder: 'Contoh: WhatsApp Customer Journey' },
        { key: 'subtitle', label: 'Keterangan Singkat (Opsional)', placeholder: 'Deskripsi singkat tampilan...' }
      ]
    }
  ],
  applauncher: [
    {
      section: 'App Launcher Modal',
      fields: [
        { key: 'modalTitle', label: 'Judul Modal', placeholder: 'App Launcher' },
        { key: 'searchPlaceholder', label: 'Placeholder Pencarian', placeholder: 'Search apps and items...' },
        { key: 'sectionTitle', label: 'Judul Bagian Apps', placeholder: 'All Apps' }
      ]
    }
  ],
  approval: [
    {
      section: 'Approval Request Summary',
      fields: [
        { key: 'requestTitle', label: 'Judul Approval Request', placeholder: 'Discount 15% — PT PLN Icon Plus' },
        { key: 'relatedTo', label: 'Related To (Record)', placeholder: '*Pengadaan 500 Pcs Waist Bag' },
        { key: 'relatedObject', label: 'Object Terkait', placeholder: 'Opportunity / Quote / Expense' },
        {
          key: 'status',
          label: 'Status Awal',
          type: 'select',
          options: ['Pending', 'Approved', 'Rejected']
        }
      ]
    },
    {
      section: 'Submitter & Approver Info',
      defaultCollapsed: true,
      fields: [
        { key: 'submittedBy', label: 'Submitted By' },
        { key: 'assignedTo', label: 'Assigned To (Approver)' },
        { key: 'dateSubmitted', label: 'Date Submitted' },
        { key: 'requestedAmount', label: 'Amount / Nilai' },
        { key: 'discountRequested', label: 'Detail Request (mis. Diskon)' },
        { key: 'submissionComments', label: 'Submission Comments', type: 'textarea' }
      ]
    },
    {
      section: 'Feedback Toast (Saat Approve / Reject)',
      defaultCollapsed: true,
      fields: [
        { key: 'approveToastTitle', label: 'Judul Toast Approve' },
        { key: 'approveToastMsg', label: 'Pesan Toast Approve' },
        { key: 'rejectToastTitle', label: 'Judul Toast Reject' },
        { key: 'rejectToastMsg', label: 'Pesan Toast Reject' }
      ]
    }
  ]
};
