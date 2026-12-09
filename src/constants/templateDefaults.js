export const TEMPLATE_DEFAULTS = {
  home: {
    type: 'home',
    navTab: 'Home',
    caption: 'Buka Key Account dari Home',
    chapter: 'UC1 · B2B Sales Journey',
    chapterMeta: 'Aurel · Sales Executive',
    say: 'Setiap pagi Aurel membuka Home dan langsung melihat key account prioritas beserta target pipeline kuartal ini.',
    doItems: 'Tunjuk badge Q4 Pipeline Target.\nKlik "*PT PLN Icon Plus" di tabel Key Accounts.',
    hotspots: [],
    data: {
      greeting: 'Good Morning, Aurel Stevani',
      workspaceTitle: 'Sales Executive Workspace — B2B Corporate',
      targetBadge: 'Q4 Pipeline Target: IDR 1.50B',
      tableTitle: 'Key Accounts (BUMN & Energy Sector)',
      hotspotAccountName: '*PT PLN Icon Plus',
      accountNumber: 'EGR-ACC-0004',
      industry: 'Telecommunications',
      tier: 'Gold / Strategic Key Account',
      secondaryAccountName: 'PT PLN (Persero) - Kantor Pusat',
      secondaryAccountNumber: 'EGR-ACC-0001',
      secondaryIndustry: 'Energy & Utilities',
      secondaryTier: 'Platinum Enterprise',
      task1Title: 'Review Sampel Fisik Waist Bag',
      task1Sub: '*PT PLN Icon Plus • Due Today',
      actionButtons: [],
      customFields: []
    }
  },
  account: {
    type: 'account',
    navTab: 'Accounts',
    caption: 'Profil lengkap account',
    chapter: 'UC1 · B2B Sales Journey',
    chapterMeta: 'Aurel · Sales Executive',
    say: 'Satu halaman berisi data legal, nilai bisnis, dan aktivitas terakhir — tidak perlu lagi membuka spreadsheet terpisah.',
    doItems: 'Tunjuk Highlights Panel (NPWP, Industry).\nKlik nama PIC "Rangga Aditya" di Activity Timeline.',
    hotspots: [],
    data: {
      accountName: '*PT PLN Icon Plus',
      accountNumber: 'EGR-ACC-0004',
      npwp: '01.988.412.5-093.000',
      phone: '021-5253019',
      industry: 'Telecommunications',
      totalSales: 'IDR 0.00',
      owner: 'Aurel Stevani',
      companyType: 'BUMN',
      parentAccount: 'PT PLN (Persero) - Kantor Pusat',
      website: 'www.plniconplus.co.id',
      tier: 'Gold / Strategic Key Account (12%)',
      employees: '4,800',
      revenue: 'IDR 12,500,000,000,000.00',
      description: 'Sub-holding Beyond kWh PLN. Fokus pengadaan tas selempang teknisi fiber optik (waist bag tahan air).',
      activityTitle: 'Follow-up: Cek Status Produksi Workshop',
      hotspotContactName: 'Rangga Aditya',
      actionButtons: [
        { label: '+ Follow', variant: 'neutral' },
        { label: 'Edit', variant: 'neutral' }
      ],
      customFields: []
    }
  },
  contact: {
    type: 'contact',
    navTab: 'Contacts',
    caption: 'Kenali PIC & deal terkait',
    chapter: 'UC1 · B2B Sales Journey',
    chapterMeta: 'Aurel · Sales Executive',
    say: 'Dari profil PIC, Aurel melihat semua opportunity yang sedang berjalan bersama Rangga.',
    doItems: 'Tunjuk jabatan & kontak PIC.\nKlik opportunity di Related Opportunities.',
    hotspots: [],
    data: {
      contactName: 'Mr. Rangga Aditya',
      accountName: '*PT PLN Icon Plus',
      title: 'Head of Project Support',
      phone: '021-79192517',
      mobile: '081766554433',
      email: 'rangga.aditya@plne.co.id',
      department: 'Engineering Operations',
      owner: 'Aurel Stevani',
      hotspotOpptyName: '*Pengadaan 500 Pcs Waist Bag PLN Icon Plus',
      opptyStage: 'Proposal/Quote',
      opptyAmount: 'IDR 109,300,000.00',
      opptyCloseDate: '12/15/2026',
      activityTitle: 'Koordinasi Pengiriman & Sampel',
      actionButtons: [
        { label: '+ Follow', variant: 'neutral' },
        { label: 'Edit', variant: 'neutral' },
        { label: 'Start Conversation', variant: 'neutral' }
      ],
      customFields: []
    }
  },
  opportunity: {
    type: 'opportunity',
    navTab: 'Opportunities',
    caption: 'Pantau Sales Path deal',
    chapter: 'UC1 · B2B Sales Journey',
    chapterMeta: 'Aurel · Sales Executive',
    say: 'Sales Path menunjukkan deal sudah di tahap Proposal/Quote dengan probabilitas 75%.',
    doItems: 'Tunjuk Sales Path dan Amount.\nKlik "Mark Stage as Complete".',
    hotspots: [],
    data: {
      opptyName: '*Pengadaan 500 Pcs Waist Bag PLN Icon Plus',
      accountName: '*PT PLN Icon Plus',
      amount: 'IDR 109,300,000.00',
      closeDate: '12/15/2026',
      probability: '75%',
      owner: 'Aurel Stevani',
      currentStage: 'Proposal/Quote',
      type: 'Custom Logo (Bordir / Sablon)',
      forecastCategory: 'Best Case',
      leadSource: 'B2B Web Portal',
      quantity: '1,000.00',
      description: 'Permintaan tas selempang teknisi Cordura dengan bordir logo PLN Icon Plus. Sedang tahap review sampel fisik oleh tim HSE.',
      activityTitle: 'Follow-up: Cek Status Produksi Workshop',
      actionButtons: [
        { label: '+ Follow', variant: 'neutral' },
        { label: 'Edit', variant: 'neutral' },
        { label: 'Submit for Approval', variant: 'neutral' }
      ],
      customFields: []
    }
  },
  custom: {
    type: 'custom',
    navTab: 'Custom',
    caption: 'Review record custom object',
    chapter: 'UC2 · Custom Process',
    chapterMeta: '',
    say: '',
    doItems: '',
    hotspots: [],
    data: {
      objectName: 'Work Order',
      recordName: 'WO-2026-0042 — Instalasi Fiber Optik',
      iconColor: '#06a59a',
      sectionTitle: 'Custom Information',
      activityTitle: 'Update Status Lapangan',
      activitySub: 'Tim Teknis • Hari ini',
      actionButtons: [
        { label: '+ Follow', variant: 'neutral' },
        { label: 'Edit', variant: 'neutral' }
      ],
      highlightsFields: [
        { label: 'Status', value: 'In Progress' },
        { label: 'Priority', value: 'High' },
        { label: 'Owner', value: 'Aurel Stevani' },
        { label: 'Due Date', value: '12/20/2026' }
      ],
      customFields: [
        { label: 'Nomor Dokumen', value: 'WO-2026-0042' },
        { label: 'Kategori', value: 'B2B Installation' },
        { label: 'Lokasi Site', value: 'Jakarta Selatan' },
        { label: 'PIC Lapangan', value: 'Rangga Aditya' },
        { label: 'Estimasi Biaya', value: 'IDR 25,000,000.00' },
        { label: 'Catatan', value: 'Menunggu konfirmasi jadwal akses gedung.' }
      ]
    }
  },
  listview: {
    type: 'listview',
    navTab: 'Accounts',
    caption: 'Pilih record dari List View',
    chapter: 'UC1 · B2B Sales Journey',
    chapterMeta: 'Aurel · Sales Executive',
    say: 'Di List View ini, tim sales bisa memfilter seluruh daftar account dan langsung memilih target yang ingin ditindaklanjuti.',
    doItems: 'Tunjuk filter List View di kiri atas.\nKlik salah satu baris record untuk membuka detail.',
    hotspots: [],
    data: {
      objectName: 'Accounts',
      listViewTitle: 'All Key B2B Accounts',
      iconColor: '#5867e8',
      tabTarget: 'Accounts',
      searchPlaceholder: 'Search this list...',
      actionButtons: [
        { label: 'New', variant: 'neutral' },
        { label: 'Import', variant: 'neutral' },
        { label: 'Printable View', variant: 'neutral' }
      ],
      columns: ['Account Name', 'Account Number', 'Industry', 'Tier', 'Owner'],
      rows: [
        ['*PT PLN Icon Plus', 'EGR-ACC-0004', 'Telecommunications', 'Gold / Strategic', 'Aurel Stevani'],
        ['PT PLN (Persero) - Kantor Pusat', 'EGR-ACC-0001', 'Energy & Utilities', 'Platinum Enterprise', 'Aurel Stevani'],
        ['PT Telkom Indonesia Tbk', 'EGR-ACC-0007', 'Telecommunications', 'Platinum Enterprise', 'Budi Santoso'],
        ['PT Pertamina Patra Niaga', 'EGR-ACC-0011', 'Oil & Gas', 'Gold / Strategic', 'Aurel Stevani']
      ],
      customFields: []
    }
  },
  image: {
    type: 'image',
    navTab: 'Home',
    caption: 'Tampilkan Mockup / Screenshot',
    chapter: 'UC2 · Omnichannel / Mockup',
    chapterMeta: 'Customer Experience',
    say: 'Di sini kita menampilkan tampilan aplikasi eksternal / mockup sebagai bagian dari alur end-to-end demo.',
    doItems: 'Jelaskan alur pada gambar.\nKlik area hotspot untuk melanjutkan ke halaman Salesforce berikutnya.',
    hotspots: [],
    data: {
      title: '',
      subtitle: '',
      imageUrl: '',
      displayMode: 'full',
      tabTarget: 'Home',
      customTabName: '',
      actionButtons: [],
      customFields: []
    }
  },
  applauncher: {
    type: 'applauncher',
    navTab: 'Home',
    caption: 'Buka App Launcher & pilih aplikasi',
    chapter: 'UC1 · B2B Sales Journey',
    chapterMeta: 'Aurel · Sales Executive',
    say: 'Dari App Launcher 9-titik, pengguna dapat berpindah antar aplikasi Sales, Service, Marketing, hingga B2B Commerce dalam satu platform.',
    doItems: 'Tunjuk kolom pencarian Search apps and items.\nKlik kartu aplikasi target untuk berpindah.',
    hotspots: [],
    data: {
      modalTitle: 'App Launcher',
      searchPlaceholder: 'Search apps and items...',
      sectionTitle: 'All Apps',
      customFields: []
    }
  },
  approval: {
    type: 'approval',
    navTab: 'Home',
    caption: 'Review & proses Approval Request dari notifikasi Salesforce',
    chapter: 'UC2 · Approval Process',
    chapterMeta: 'Budi · VP of Sales',
    say: 'Approver menerima notifikasi lonceng secara instan, meninjau detail diskon beserta komentar pengajuan, lalu dapat langsung Approve atau Reject dari satu halaman.',
    doItems: 'Tunjuk detail pengajuan & Approval History.\nIsi komentar lalu klik tombol Approve.',
    hotspots: [],
    components: [],
    data: {
      requestTitle: 'Discount 15% — *Pengadaan 500 Pcs Waist Bag PLN Icon Plus',
      relatedTo: '*Pengadaan 500 Pcs Waist Bag PLN Icon Plus',
      relatedObject: 'Opportunity',
      status: 'Pending',
      submittedBy: 'Aurel Stevani',
      assignedTo: 'Budi Santoso (VP of Sales)',
      dateSubmitted: '12/09/2026, 1:45 PM',
      requestedAmount: 'IDR 109,300,000.00',
      discountRequested: '15% (Above Standard 10% Threshold)',
      submissionComments:
        'Strategic enterprise order dari PT PLN Icon Plus (500 pcs). Mohon persetujuan diskon 15% agar PO dapat diterbitkan minggu ini.',
      approverComments: '',
      approveToastTitle: 'Approval Request Approved',
      approveToastMsg: 'Request disetujui dan status Opportunity otomatis diperbarui.',
      rejectToastTitle: 'Approval Request Rejected',
      rejectToastMsg: 'Request ditolak dan notifikasi dikirim kembali ke Submitter.',
      approvalHistory: [
        {
          stepName: 'Step 1: VP Sales Discount Approval',
          date: '12/09/2026 1:45 PM',
          status: 'Pending',
          assignedTo: 'Budi Santoso',
          actualApprover: 'Budi Santoso',
          comments: 'Waiting for VP review'
        },
        {
          stepName: 'Approval Request Submitted',
          date: '12/09/2026 1:44 PM',
          status: 'Submitted',
          assignedTo: 'Aurel Stevani',
          actualApprover: 'Aurel Stevani',
          comments: 'Submitted for 15% enterprise discount approval'
        }
      ],
      actionButtons: [
        { label: 'Approve', variant: 'brand' },
        { label: 'Reject', variant: 'neutral' },
        { label: 'Reassign', variant: 'neutral' }
      ],
      customFields: []
    }
  }
};
