import { SLDS_ICONS } from './sldsIcons.js';

export const OPPORTUNITY_STAGES = [
  'Discovery',
  'Qualification',
  'Sample & Mockup',
  'Proposal/Quote',
  'Negotiation',
  'Closed'
];

export const LEAD_STATUSES = [
  'New',
  'Working',
  'Nurturing',
  'Unqualified',
  'Converted',
];

export const CUSTOM_ICON_COLORS = [
  { label: 'Teal', value: '#06a59a' },
  { label: 'Blue', value: '#0176d3' },
  { label: 'Indigo', value: '#5867e8' },
  { label: 'Purple', value: '#9602c7' },
  { label: 'Orange', value: '#ff5d2d' },
  { label: 'Green', value: '#2e844a' },
  { label: 'Pink', value: '#e3066a' }
];

export const PAGE_CATALOG = [
  { group: 'Standard Salesforce', types: ['home', 'lead', 'account', 'contact', 'opportunity', 'approval'] },
  { group: 'Analytics & Lists', types: ['report', 'listview', 'applauncher', 'custom'] },
  { group: 'Media & External Mockup', types: ['image'] }
];

export const DEFAULT_PRESENTER = {
  sessionInfo: 'Sales Experience Session · Sales Cloud · Agentforce',
  title: 'B2B Sales Journey',
  subtitle: 'PT PLN Icon Plus · dari key account sampai closed deal'
};

export const DEFAULT_RECORD_TABS = {
  account: [
    {
      id: 'rel-contacts',
      label: 'Related',
      sectionTitle: 'Related Contacts & Opportunities',
      items: [
        { title: 'Mr. Rangga Aditya', meta: 'Head of Project Support • 081766554433', value: 'Primary PIC' },
        { title: '*Pengadaan 500 Pcs Waist Bag PLN Icon Plus', meta: 'Proposal/Quote • Close 12/15/2026', value: 'IDR 109,300,000.00' }
      ]
    },
    {
      id: 'tab-sales',
      label: 'Sales',
      sectionTitle: 'Sales Pipeline & Quotes',
      items: [
        { title: 'Q-2026-0198 — Waist Bag Cordura 500 Pcs', meta: 'Quote • Status: Presented', value: 'IDR 109,300,000.00' },
        { title: 'Annual B2B Volume Agreement', meta: 'Contract • Active', value: 'Gold Tier (12%)' }
      ]
    },
    {
      id: 'tab-service',
      label: 'Service',
      sectionTitle: 'Support Cases & SLA',
      items: [
        { title: 'CASE-00412 — Request Revisi Bordir Logo', meta: 'Priority: Medium • Owner: CS Team', value: 'In Progress' },
        { title: 'CASE-00389 — Pengiriman Sampel Fisik HSE', meta: 'Priority: High • Closed Yesterday', value: 'Closed' }
      ]
    }
  ],
  contact: [
    {
      id: 'tab-related',
      label: 'Related',
      sectionTitle: 'Related Campaigns & Notes',
      items: [
        { title: 'B2B Energy & Utilities Roadshow 2026', meta: 'Campaign Member • Responded', value: 'Attended' }
      ]
    },
    {
      id: 'tab-sales',
      label: 'Sales',
      sectionTitle: 'Active Deals',
      items: [
        { title: '*Pengadaan 500 Pcs Waist Bag PLN Icon Plus', meta: 'Role: Decision Maker', value: 'IDR 109,300,000.00' }
      ]
    },
    {
      id: 'tab-service',
      label: 'Service',
      sectionTitle: 'Contact Cases',
      items: [
        { title: 'CASE-00412 — Konfirmasi Jadwal Sample Review', meta: 'Opened 2 days ago', value: 'Open' }
      ]
    }
  ],
  opportunity: [
    {
      id: 'tab-related',
      label: 'Related',
      sectionTitle: 'Contact Roles',
      items: [
        { title: 'Mr. Rangga Aditya', meta: 'Head of Project Support • Primary', value: 'Decision Maker' }
      ]
    },
    {
      id: 'tab-products',
      label: 'Products',
      sectionTitle: 'Opportunity Products (Line Items)',
      items: [
        { title: 'Waist Bag Teknisi Cordura Waterproof', meta: 'Qty: 500 Pcs • Unit: IDR 195,000', value: 'IDR 97,500,000.00' },
        { title: 'Custom Bordir Logo PLN Icon Plus', meta: 'Qty: 500 Pcs • Unit: IDR 23,600', value: 'IDR 11,800,000.00' }
      ]
    },
    {
      id: 'tab-quotes',
      label: 'Quotes',
      sectionTitle: 'Quotes',
      items: [
        { title: 'Q-2026-0198 — Final Proposal', meta: 'Synced • Valid until 12/31/2026', value: 'IDR 109,300,000.00' }
      ]
    }
  ],
  lead: [
    {
      id: 'tab-related',
      label: 'Related',
      sectionTitle: 'Campaign History',
      items: [
        { title: 'B2B Enterprise Summit Jakarta 2026', meta: 'Campaign Member • Responded', value: 'Hot Lead' }
      ]
    },
    {
      id: 'tab-notes',
      label: 'Notes & Files',
      sectionTitle: 'Qualification Notes',
      items: [
        { title: 'Initial Discovery Brief.pdf', meta: 'File • Uploaded Today', value: '820 KB' }
      ]
    }
  ],
  custom: [
    {
      id: 'tab-related',
      label: 'Related',
      sectionTitle: 'Related Records',
      items: [
        { title: 'Attachment — Berita Acara Survey.pdf', meta: 'File • Uploaded Today', value: '1.4 MB' }
      ]
    }
  ]
};

export const DEFAULT_LAUNCHER_APPS = [
  { id: 'app-sales', name: 'Sales', description: 'Manage leads, accounts, contacts, and opportunities', color: '#0176d3', targetStepIdx: 0 },
  { id: 'app-service', name: 'Service', description: 'Case management, omnichannel support, & SLAs', color: '#9602c7', targetStepIdx: 1 },
  { id: 'app-marketing', name: 'Marketing', description: 'Campaigns, journeys, & lead nurturing', color: '#59a29a', targetStepIdx: 2 },
  { id: 'app-commerce', name: 'B2B Commerce', description: 'B2B storefront, orders, & custom quotes', color: '#06a59a', targetStepIdx: 3 }
];

export const DEFAULT_SEARCH_ITEMS = [
  { id: 'sr-1', objectType: 'account', label: '*PT PLN Icon Plus', subtitle: 'Account • EGR-ACC-0004 • Telecommunications', targetStepIdx: 1 },
  { id: 'sr-2', objectType: 'contact', label: 'Mr. Rangga Aditya', subtitle: 'Contact • Head of Project Support • *PT PLN Icon Plus', targetStepIdx: 2 },
  { id: 'sr-3', objectType: 'opportunity', label: '*Pengadaan 500 Pcs Waist Bag PLN Icon Plus', subtitle: 'Opportunity • Proposal/Quote • IDR 109,300,000.00', targetStepIdx: 3 }
];

export const DEFAULT_DASHBOARD_WIDGETS = [
  {
    id: 'w-closed',
    title: 'My Closed Business',
    chartType: 'gauge',
    span: 1,
    metricValue: 'IDR 175B',
    metricMax: 'IDR 175B',
    dataText: 'IDR 0 | 0\nIDR 70B | 70\nIDR 105B | 105\nIDR 175B | 175',
    reportLabel: 'View Report (My Closed Business)',
    targetStepIdx: ''
  },
  {
    id: 'w-pipeline',
    title: 'My Pipeline',
    chartType: 'funnel',
    span: 1,
    metricValue: '6.8M',
    metricMax: 'Sum of Amount (USD)',
    dataText: 'Qualification | 2.6M\nProposal | 1.8M\nNegotiation | 1.4M\nDiscovery | 1.0M',
    reportLabel: 'View Report (My Pipeline)',
    targetStepIdx: ''
  },
  {
    id: 'w-activities',
    title: 'My Activities',
    chartType: 'donut',
    span: 1,
    metricValue: '31',
    metricMax: 'Record Count',
    dataText: 'Call | 12\nMeeting | 9\nPrep | 6\nEmail | 4',
    reportLabel: 'View Report (My Activities)',
    targetStepIdx: ''
  },
  {
    id: 'w-top-accounts',
    title: 'My Top Accounts',
    chartType: 'table',
    span: 1,
    metricValue: 'Sum of Amount',
    metricMax: '',
    dataText:
      'AJC Corporation | IDR 11,577,608,000\nDisplaytech | IDR 10,197,083,333\nHomeland Company | IDR 8,841,666,666\nKriya Maju Sejahtera | IDR 7,366,666,666',
    reportLabel: 'View Report (My Top Accounts)',
    targetStepIdx: ''
  },
  {
    id: 'w-forecast',
    title: 'My Forecast',
    chartType: 'vbar',
    span: 1,
    metricValue: '40B',
    metricMax: 'Sum of Amount (IDR)',
    dataText: 'May | 12\nJun | 36\nJul | 31\nAug | 22\nSep | 15',
    reportLabel: 'View Report (My Forecast)',
    targetStepIdx: ''
  },
  {
    id: 'w-leaderboard',
    title: 'Team Leaderboard',
    chartType: 'hbar',
    span: 1,
    metricValue: '175B',
    metricMax: 'Sum of Amount (IDR)',
    dataText: 'Arif P. | 175B\nZulfa | 49B\nEly | 22B',
    reportLabel: 'View Report (Sales Leaderboard)',
    targetStepIdx: ''
  }
];

export const DEFAULT_NOTIFICATIONS = [
  {
    id: 'notif-1',
    type: 'approval',
    title: 'Approval Request: Discount 15% — PT PLN Icon Plus',
    body: 'Aurel Stevani is requesting approval for *Pengadaan 500 Pcs Waist Bag PLN Icon Plus.',
    time: '2 minutes ago',
    unread: true,
    targetStepIdx: 3
  }
];

export const SCENE_META = {
  home: {
    label: 'Home Workspace',
    shortLabel: 'Home',
    description: "Dashboard ringkasan, Key Accounts, & Today's Tasks",
    color: '#0176d3',
    navTab: 'Home',
    icon: SLDS_ICONS.home
  },
  account: {
    label: 'Account Page',
    shortLabel: 'Account',
    description: 'Profil perusahaan, detail B2B, & Activity Timeline',
    color: '#5867e8',
    navTab: 'Accounts',
    icon: SLDS_ICONS.account
  },
  contact: {
    label: 'Contact Page',
    shortLabel: 'Contact',
    description: 'Profil PIC/Contact & daftar Related Opportunities',
    color: '#9602c7',
    navTab: 'Contacts',
    icon: SLDS_ICONS.contact
  },
  opportunity: {
    label: 'Opportunity Page',
    shortLabel: 'Opportunity',
    description: 'Sales Path tahapan deal, nominal, & detail order',
    color: '#ff5d2d',
    navTab: 'Opportunities',
    icon: SLDS_ICONS.opportunity
  },
  lead: {
    label: 'Lead Page',
    shortLabel: 'Lead',
    description: 'Lead Path (Status), Qualification Details, Rating, & Convert action',
    color: '#59a29a',
    navTab: 'Leads',
    icon: SLDS_ICONS.lead
  },
  custom: {
    label: 'Custom Object',
    shortLabel: 'Custom',
    description: 'Halaman Record umum untuk Custom Object + tambah field bebas',
    color: '#06a59a',
    navTab: 'Custom',
    icon: SLDS_ICONS.custom
  },
  listview: {
    label: 'List View',
    shortLabel: 'List View',
    description: 'Tabel daftar record bergaya Salesforce List View (editable rows & columns)',
    color: '#0b5cab',
    navTab: 'Accounts',
    icon: SLDS_ICONS.listview
  },
  image: {
    label: 'Image / Mockup',
    shortLabel: 'Mockup',
    description: 'Upload screenshot, diagram, atau mockup + pasang hotspot interaktif di atasnya',
    color: '#e3066a',
    navTab: 'Home',
    icon: SLDS_ICONS.image
  },
  applauncher: {
    label: 'App Launcher (9-Dots)',
    shortLabel: 'App Launcher',
    description: 'Modal 9-Dots Waffle dengan pencarian & kartu aplikasi (Sales, Service, Commerce)',
    color: '#032d60',
    navTab: 'Home',
    icon: SLDS_ICONS.applauncher
  },
  approval: {
    label: 'Approval Request',
    shortLabel: 'Approval',
    description: 'Halaman Approval Request khas Salesforce (Approve, Reject, Comments, & History)',
    color: '#50cc7a',
    navTab: 'Home',
    icon: SLDS_ICONS.approval
  },
  report: {
    label: 'Report',
    shortLabel: 'Report',
    description: 'Halaman Report Salesforce dengan KPI summary, chart, dan tabel detail',
    color: '#20a888',
    navTab: 'Home',
    icon: SLDS_ICONS.report
  }
};

export const WEB_TO_LEAD_HTML_TEMPLATE = `<div style="min-height:600px; background:linear-gradient(135deg,#f0f7ff 0%,#ffffff 55%,#eef2ff 100%); font-family:'Salesforce Sans',-apple-system,sans-serif; color:#0f172a; padding:28px 24px 48px;">
  <div style="max-width:960px; margin:0 auto;">
    <div style="display:flex; align-items:center; justify-content:space-between; padding-bottom:20px; border-bottom:1px solid #e2e8f0; margin-bottom:28px;">
      <div style="display:flex; align-items:center; gap:10px;">
        <div style="width:36px; height:36px; border-radius:10px; background:linear-gradient(135deg,#0176d3,#032d60); color:#fff; font-weight:800; font-size:15px; display:flex; align-items:center; justify-content:center;">NE</div>
        <div>
          <div style="font-size:16px; font-weight:700; color:#032d60;">Nusantara Enterprise Portal</div>
          <div style="font-size:11px; color:#64748b;">External B2B Inquiry &amp; Web-to-Lead</div>
        </div>
      </div>
      <div style="display:flex; gap:16px; font-size:12.5px; color:#475569; font-weight:600;">
        <span>Products</span><span>Solutions</span><span style="color:#0176d3;">Request Quote</span>
      </div>
    </div>

    <div style="display:grid; grid-template-columns:1.1fr 1fr; gap:28px; align-items:start;">
      <div style="padding-top:12px;">
        <span style="display:inline-block; background:#e0f2fe; color:#0369a1; font-size:11px; font-weight:700; padding:4px 12px; border-radius:999px; margin-bottom:14px;">B2B CORPORATE INQUIRY</span>
        <h1 style="font-size:30px; font-weight:800; color:#032d60; line-height:1.2; margin:0 0 12px;">Ajukan Penawaran &amp; Konsultasi Enterprise</h1>
        <p style="font-size:14px; color:#475569; line-height:1.6; margin:0 0 22px;">
          Isi formulir di samping untuk terhubung langsung dengan tim Sales Enterprise kami. Permintaan Anda otomatis tercatat sebagai <b>Lead</b> di Salesforce CRM.
        </p>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
          <div style="background:#fff; border:1px solid #e2e8f0; border-radius:10px; padding:14px;">
            <div style="font-size:20px; font-weight:800; color:#0176d3;">&lt; 15 Menit</div>
            <div style="font-size:11.5px; color:#64748b; margin-top:2px;">SLA respon pertama tim Sales</div>
          </div>
          <div style="background:#fff; border:1px solid #e2e8f0; border-radius:10px; padding:14px;">
            <div style="font-size:20px; font-weight:800; color:#2e844a;">Auto-Sync</div>
            <div style="font-size:11.5px; color:#64748b; margin-top:2px;">Terhubung ke Salesforce Web-to-Lead</div>
          </div>
        </div>
      </div>

      <div style="background:#fff; border:1px solid #dbe4f0; border-radius:14px; padding:24px; box-shadow:0 14px 34px rgba(3,45,96,0.10);">
        <div style="font-size:16px; font-weight:700; color:#032d60; margin-bottom:4px;">Request a Consultation</div>
        <div style="font-size:12px; color:#64748b; margin-bottom:16px;">Lengkapi data di bawah untuk mengirim inquiry.</div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:10px;">
          <div>
            <label style="display:block; font-size:11px; font-weight:600; color:#334155; margin-bottom:4px;">Full Name *</label>
            <input type="text" value="Ms. Nadia Pratiwi" style="width:100%; border:1px solid #cbd5e1; border-radius:8px; padding:8px 10px; font-size:12.5px;" />
          </div>
          <div>
            <label style="display:block; font-size:11px; font-weight:600; color:#334155; margin-bottom:4px;">Job Title</label>
            <input type="text" value="Procurement Manager" style="width:100%; border:1px solid #cbd5e1; border-radius:8px; padding:8px 10px; font-size:12.5px;" />
          </div>
        </div>
        <div style="margin-bottom:10px;">
          <label style="display:block; font-size:11px; font-weight:600; color:#334155; margin-bottom:4px;">Company Name *</label>
          <input type="text" value="PT Nusantara Energi Mandiri" style="width:100%; border:1px solid #cbd5e1; border-radius:8px; padding:8px 10px; font-size:12.5px;" />
        </div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:10px;">
          <div>
            <label style="display:block; font-size:11px; font-weight:600; color:#334155; margin-bottom:4px;">Work Email *</label>
            <input type="email" value="nadia.pratiwi@nusantaraenergi.co.id" style="width:100%; border:1px solid #cbd5e1; border-radius:8px; padding:8px 10px; font-size:12.5px;" />
          </div>
          <div>
            <label style="display:block; font-size:11px; font-weight:600; color:#334155; margin-bottom:4px;">Phone</label>
            <input type="text" value="081299887766" style="width:100%; border:1px solid #cbd5e1; border-radius:8px; padding:8px 10px; font-size:12.5px;" />
          </div>
        </div>
        <div style="margin-bottom:16px;">
          <label style="display:block; font-size:11px; font-weight:600; color:#334155; margin-bottom:4px;">Project Requirements</label>
          <textarea rows="3" style="width:100%; border:1px solid #cbd5e1; border-radius:8px; padding:8px 10px; font-size:12.5px; font-family:inherit;">Tertarik pengadaan 800 unit perlengkapan operasional lapangan untuk proyek Q1 2027.</textarea>
        </div>
        <button type="button" data-w2l-submit="Web-to-Lead terkirim! Lead baru masuk ke Salesforce." style="width:100%; height:40px; border:none; border-radius:999px; background:linear-gradient(180deg,#1b96ff 0%,#0176d3 100%); color:#fff; font-size:13.5px; font-weight:700; cursor:pointer; box-shadow:0 6px 16px rgba(1,118,211,0.3);">
          Submit Inquiry (Web-to-Lead)
        </button>
      </div>
    </div>
  </div>
</div>`;

export const COMPONENT_TEMPLATES = {
  salesPath: {
    kind: 'salesPath',
    label: 'Sales Path (Stage)',
    description: 'Bar tahapan chevron bergaya Salesforce Lightning + tombol Mark Complete',
    defaultSlot: 'top',
    title: '',
    stages: ['Discovery', 'Qualification', 'Proposal/Quote', 'Negotiation', 'Closed'],
    currentStage: 'Proposal/Quote',
    buttonLabel: 'Mark Stage as Complete'
  },
  activityTimeline: {
    kind: 'activityTimeline',
    label: 'Activity Timeline',
    description: 'Activity & Chatter bergaya SLDS Plus (split-pill actions, filters, grouped timeline)',
    defaultSlot: 'sidebar',
    title: 'Activity',
    items: [
      {
        group: 'upcoming',
        badgeType: 'task',
        title: 'Send Letter',
        date: 'Oct 28',
        subtitle: 'You have an upcoming task with Rangga Aditya'
      },
      {
        group: 'past',
        badgeType: 'email',
        title: 'Follow-up Proposal & Pricing — PT PLN Icon Plus',
        date: '10:27 AM | Yesterday',
        subtitle: 'aurel.stevani@company.co.id sent an email to rangga.aditya@plne.co.id'
      },
      {
        group: 'past',
        badgeType: 'call',
        title: 'Discovery Call dengan Tim Procurement',
        date: '2 days ago',
        subtitle: 'Logged a call with Rangga Aditya'
      }
    ]
  },
  dashboard: {
    kind: 'dashboard',
    label: 'Dashboard (Custom Charts)',
    description: 'Embedded Salesforce Dashboard dengan widget Gauge, Funnel, Donut, Bar & link View Report',
    defaultSlot: 'main',
    title: 'Sales Rep Dashboard',
    dashboardTitle: '* Sales Rep Simple Dashboard',
    asOfText: 'As of Dec 10, 2026, 9:59 AM',
    viewingAs: 'Arif Paulus',
    widgets: DEFAULT_DASHBOARD_WIDGETS
  },
  submitApproval: {
    kind: 'submitApproval',
    label: 'Submit for Approval',
    description: 'Kartu Approval History + tombol & modal Submit for Approval khas Salesforce',
    defaultSlot: 'sidebar',
    title: 'Approval History',
    buttonLabel: 'Submit for Approval',
    modalTitle: 'Submit for Approval',
    defaultComment:
      'Mohon persetujuan diskon enterprise 15% untuk order 500 pcs PT PLN Icon Plus.',
    submitToast: 'Record submitted for approval.',
    notifTitle: 'Approval Request: Discount 15% — PT PLN Icon Plus',
    statusText: 'Not Submitted',
    targetStepIdx: ''
  },
  customHtml: {
    kind: 'customHtml',
    label: 'Custom HTML',
    description: 'Embed blok HTML/CSS bebas (banner, KPI, tabel, widget)',
    defaultSlot: 'main',
    title: 'Custom HTML Block',
    html: `<div style="padding:14px; border-radius:10px; background:linear-gradient(135deg,#eef4ff 0%,#ffffff 100%); border:1px solid #c5dbf7;">
  <div style="font-size:12px; font-weight:700; color:#0176d3; text-transform:uppercase; letter-spacing:0.5px;">Custom Widget</div>
  <div style="font-size:16px; font-weight:700; color:#03234d; margin-top:4px;">Approval Readiness: 92%</div>
  <p style="font-size:12px; color:#475569; margin-top:6px; line-height:1.5;">
    Anda dapat mengubah kode HTML ini di tab <b>Components</b> untuk membuat tampilan custom sesuai kebutuhan demo.
  </p>
</div>`
  }
};
