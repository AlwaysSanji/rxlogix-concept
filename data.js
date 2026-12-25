// Exact 14 Connected Modules (MOD-01..MOD-14) grouped 4 / 5 / 4 / 1
window.RX_MODULES = [
  // Case Management (4)
  {
    id: "pv-case-management", code: "MOD-01", group: "case", groupLabel: "Case Management", core: true,
    name: "PV Case Management", alias: ["PVCM", "cases", "manage cases", "ICSR"],
    summary: "Track every safety case from receipt through follow-up and final review.",
    exampleTitle: "Synthetic Case Workflow (MOD-01)",
    example: "Receipt detects missing concomitant medication date → automated follow-up request sent → response linked → medical reviewer closes verified case.",
    aiUse: "Assists field extraction and completeness checks; safety reviewer signs off."
  },
  {
    id: "pv-triage", code: "MOD-02", group: "case", groupLabel: "Case Management", core: false,
    name: "PV Triage", alias: ["intake", "prioritization", "PVT"],
    summary: "Intake and prioritize incoming reports with clear next actions.",
    exampleTitle: "Two-Report Priority Example (MOD-02)",
    example: "Report A (serious hospitalized event) → High Priority: route to expedited processing. Report B (mild non-serious rash) → Routine: standard queue.",
    aiUse: "Flags urgency cues and duplicate candidates for human triage review."
  },
  {
    id: "pv-gateway", code: "MOD-03", group: "case", groupLabel: "Case Management", core: false,
    name: "PV Gateway", alias: ["E2B", "exchange", "submissions", "PVG"],
    summary: "Automate electronic E2B safety data exchange and acknowledgments.",
    exampleTitle: "Sample Electronic Exchange (MOD-03)",
    example: "Sender: Global Safety Hub → Recipient: Health Authority Portal (E2B R3) → Acknowledgement: ACK-OK recorded with timestamp.",
    aiUse: "Monitors validation errors prior to transmission; operations approves retries."
  },
  {
    id: "pv-portal", code: "MOD-04", group: "case", groupLabel: "Case Management", core: false,
    name: "PV Portal", alias: ["follow-up", "missing information", "PVP"],
    summary: "Collect missing safety follow-up details directly into case review.",
    exampleTitle: "Synthetic Follow-Up Form (MOD-04)",
    example: "Missing item: dose start date → Reporter submits date via portal form → Linked directly back to active case review queue.",
    aiUse: "Suggests targeted follow-up questions based on missing required fields."
  },

  // Reporting (5)
  {
    id: "pv-reports", code: "MOD-05", group: "reporting", groupLabel: "Reporting", core: true,
    name: "PV Reports", alias: ["PVR", "aggregate reporting", "PBRER", "DSUR", "PSUR", "ad hoc"],
    summary: "Run periodic aggregate reports (PBRER, DSUR, PSUR) and ad hoc queries.",
    exampleTitle: "Periodic vs. Ad Hoc Reporting (MOD-05)",
    example: "Periodic: Scheduled annual PBRER line listing. Ad hoc: One-off query filtering serious events for Cohort X (Jan–Jun) returning 12 synthetic cases.",
    aiUse: "Accelerates query drafting and narrative summaries under author review."
  },
  {
    id: "pv-central", code: "MOD-06", group: "reporting", groupLabel: "Reporting", core: false,
    name: "PV Central", alias: ["oversight", "workload", "PVC"],
    summary: "Operational oversight of pending workload and tasks needing attention.",
    exampleTitle: "Workload Oversight Example (MOD-06)",
    example: "Queue shows 18 pending reports across 3 regions; 1 upcoming deadline flagged Amber for team lead reassignment.",
    aiUse: "Highlights bottleneck trends for operational supervisors."
  },
  {
    id: "pv-quality", code: "MOD-07", group: "reporting", groupLabel: "Reporting", core: false,
    name: "PV Quality", alias: ["CAPA", "quality", "audit", "PVQ"],
    summary: "Trace quality findings from detection through resolution.",
    exampleTitle: "Quality Issue Trace (MOD-07)",
    example: "Finding: Late coding check on Case #SYN-204 → Owner: Safety QA Lead → Resolution: CAPA action completed & verified.",
    aiUse: "Surfaces recurring quality patterns across sampled cases."
  },
  {
    id: "pv-publisher", code: "MOD-08", group: "reporting", groupLabel: "Reporting", core: false,
    name: "PV Publisher", alias: ["publishing", "dossier", "authoring"],
    summary: "Connect input tables to structured report sections and final outputs.",
    exampleTitle: "Authoring-to-Output Flow (MOD-08)",
    example: "Input: Table 4.2 (Event Summary) → Section: Benefit-Risk Overview → Output: Compiled submission-ready dossier package.",
    aiUse: "Checks formatting consistency and cross-table references."
  },
  {
    id: "pv-agreements", code: "MOD-09", group: "reporting", groupLabel: "Reporting", core: false,
    name: "PV Agreements", alias: ["SDEA", "partners", "obligations"],
    summary: "Track partner safety obligations, due dates, and responsible roles.",
    exampleTitle: "Partner Obligation Example (MOD-09)",
    example: "Parties: Sponsor & Regional Partner → Obligation: Quarterly reconciliation → Due: 15th of month → Owner: Alliance Manager.",
    aiUse: "Extracts milestone dates from uploaded agreements for review."
  },

  // Signal (4)
  {
    id: "pv-signal", code: "MOD-10", group: "signal", groupLabel: "Signal", core: true,
    name: "PV Signal", alias: ["PVS", "detect signals", "signal detection", "surveillance"],
    summary: "Evaluate emerging safety alerts and record final dispositions.",
    exampleTitle: "Sample Signal Alert (MOD-10)",
    example: "Alert: Synthetic Drug A / Event Y → Supporting cases reviewed → Medical assessment logged → Disposition: Continue Monitoring.",
    aiUse: "Prioritizes disproportionality alerts; Safety Officer records disposition."
  },
  {
    id: "pv-risk-manager", code: "MOD-11", group: "signal", groupLabel: "Signal", core: false,
    name: "PV Risk Manager", alias: ["RMP", "REMS", "GVP", "risk"],
    summary: "Pair identified risks with mitigation actions and follow-up measures.",
    exampleTitle: "Risk Mitigation Example (MOD-11)",
    example: "Risk: Severe skin reaction → Mitigation: Updated prescriber guide → Follow-up measure: Quarterly distribution check.",
    aiUse: "Tracks commitment deadlines and alerts owners before due dates."
  },
  {
    id: "pv-analytics", code: "MOD-12", group: "signal", groupLabel: "Signal", core: false,
    name: "PV Analytics", alias: ["analytics", "BI", "scientific comparison"],
    summary: "Run scientific comparisons with aligned charts and plain-language summaries.",
    exampleTitle: "Aligned Comparison Example (MOD-12)",
    example: "Population: Synthetic Adult Cohort (Q1–Q2) → Chart & text summary both report 4.2% vs. 3.8% observed rate (illustrative data).",
    aiUse: "Generates draft chart summaries grounded in the selected query."
  },
  {
    id: "pv-clinical", code: "MOD-13", group: "signal", groupLabel: "Signal", core: false,
    name: "PV Clinical", alias: ["clinical trial", "study safety"],
    summary: "Streamline clinical trial safety review across study groups.",
    exampleTitle: "Synthetic Trial Review (MOD-13)",
    example: "Event: Transient dizziness → Study Group: Phase III Arm B → Review Question: Causality vs. baseline cohort.",
    aiUse: "Summarizes prior similar events for the medical monitor."
  },

  // Shared Data (1)
  {
    id: "pv-datahub", code: "MOD-14", group: "data", groupLabel: "Shared Data", core: false,
    name: "PV DataHub", alias: ["data lake", "warehouse", "shared data"],
    summary: "Common data foundation powering both PV Reports and PV Signal.",
    exampleTitle: "Two-Source Data Flow (MOD-14)",
    example: "Sources: Case Database + Clinical Feed → Unified inside PV DataHub → Simultaneously powers PV Reports & PV Signal with zero brittle exports.",
    aiUse: "Supplies clean, governed data for PVOne.AI intelligence."
  }
];

// Exact 8 Domains (DOM-01..DOM-08)
window.RX_DOMAINS = [
  { id: "human-health", icon: "🩺", name: "Human Health", recModule: "pv-case-management", recLabel: "PV Case Management",
    problem: "Manage suspected adverse events from receipt to regulatory review.",
    example: "Synthetic suspected event report triggers automated follow-up question for missing dosage duration before medical review." },
  { id: "animal-health", icon: "🐾", name: "Animal Health", recModule: "pv-case-management", recLabel: "PV Case Management",
    problem: "Track veterinary safety reports by species and suspected reaction.",
    example: "Synthetic canine vaccination report captures species, weight, and reaction timeline for veterinary safety review." },
  { id: "medical-devices", icon: "⚙️", name: "Medical Devices", recModule: "pv-triage", recLabel: "PV Triage",
    problem: "Prioritize device incidents quickly and escalate critical malfunctions.",
    example: "Synthetic infusion pump alarm malfunction identifies device model and triggers high-priority triage routing." },
  { id: "cosmetovigilance", icon: "✨", name: "Cosmetovigilance", recModule: "pv-signal", recLabel: "PV Signal",
    problem: "Spot emerging skin or ingredient reaction clusters early.",
    example: "Synthetic cosmetic cream report logs localized skin reaction and groups matching batches for signal review." },
  { id: "product-safety-complaints", icon: "📦", name: "Product Safety & Complaints", recModule: "pv-quality", recLabel: "PV Quality",
    problem: "Connect product quality complaints with associated safety concerns.",
    example: "Synthetic packaging seal defect links quality complaint directly to safety QA review and CAPA tracking." },
  { id: "medical-affairs", icon: "🔬", name: "Medical Affairs", recModule: "pv-analytics", recLabel: "PV Analytics",
    problem: "Answer scientific evidence questions with aligned safety data.",
    example: "Synthetic clinician evidence question pulls matching cohort period analysis from PV Analytics." },
  { id: "medical-inquiries", icon: "💬", name: "Medical Inquiries", recModule: "pv-portal", recLabel: "PV Portal",
    problem: "Capture information requests and identify hidden safety follow-ups.",
    example: "Synthetic dosing inquiry reveals a potential adverse event and routes a structured follow-up via PV Portal." },
  { id: "medication-errors", icon: "💊", name: "Medication Errors", recModule: "pv-reports", recLabel: "PV Reports",
    problem: "Document intended vs. reported dosing errors for preventive reporting.",
    example: "Synthetic report compares intended 10mg dose vs. reported 20mg dose and aggregates trends inside PV Reports." }
];

// PVOne.AI Agents (PVO-02)
window.RX_AGENTS = {
  intake: [
    { name: "Case Intake Extractor", purpose: "Extracts structured fields from unstructured safety text.", trigger: "New ICSR receipt", review: "Triage reviewer confirms fields" },
    { name: "Follow-Up Question Assistant", purpose: "Drafts concise missing-data questions for PV Portal.", trigger: "Missing mandatory field", review: "Case processor approves send" }
  ],
  reporting: [
    { name: "Aggregate Narrative Drafter", purpose: "Prepares draft PBRER/DSUR summary sections from locked tables.", trigger: "Report table lock", review: "Medical writer & QPPV sign-off" },
    { name: "Quality Pattern Spotter", purpose: "Flags repeated coding inconsistencies across sampled cases.", trigger: "Weekly QA cycle", review: "PV Quality lead assigns CAPA" }
  ],
  signal: [
    { name: "Signal Alert Prioritizer", purpose: "Ranks emerging product-event pairs with supporting synthetic context.", trigger: "DataHub refresh", review: "Safety scientist records disposition" },
    { name: "Trial Safety Summarizer", purpose: "Groups prior similar study events for clinical monitors.", trigger: "New trial SAE", review: "Medical monitor decides escalation" }
  ]
};

// Interact Hub Items (RES-01..RES-08, USA-07, USA-14)
window.RX_INTERACT = [
  { id: "web-signal", type: "Webinar", date: "Recorded · 01:30 preview", action: "Watch Recording", isMedia: true,
    title: "Modernizing Signal Detection with PVOne.AI",
    summary: "See how safety teams move from raw alerts to documented dispositions with human-in-the-loop review.",
    transcript: "Welcome to Modernizing Signal Detection with PVOne.AI. In this session, we trace a synthetic product-event alert from PV DataHub directly into PV Signal, review the AI-prioritized evidence bundle, and record the safety scientist's final disposition with complete audit traceability." },
  { id: "web-reports", type: "Webinar", date: "Upcoming · Live Q&A", action: "Register", isMedia: false,
    title: "Streamlining PBRER, DSUR & PSUR Authoring",
    summary: "Live walkthrough comparing fragmented spreadsheets with unified PV Reports and PV Publisher workflows." },
  { id: "cs-unified", type: "Case Study", date: "Synthetic Example", action: "View Summary", isMedia: false,
    title: "Consolidating Legacy Safety Tools onto PV DataHub",
    summary: "Anonymized architecture example showing how eliminating duplicate exports reduced manual reconciliation steps." },
  { id: "ev-summit", type: "Event", date: "Upcoming · Global", action: "Request Info", isMedia: false,
    title: "Pharmacovigilance Innovation Briefing 2027",
    summary: "Regional roundtable on GVP, FDA REMS readiness, and governed AI adoption for safety operations." },
  { id: "pod-ai", type: "Podcast", date: "Audio · Transcript", action: "Play Preview", isMedia: true,
    title: "Safety Voices: AI Governance That Passes Inspection",
    summary: "Discussion on confidence scores, model versioning, and why reviewers must always own final safety decisions.",
    transcript: "Episode highlight: Regulators do not prohibit AI — they expect traceability. Every PVOne.AI suggestion stores the input, model version, confidence score, reviewer edit, and recorded decision." },
  { id: "cs-triage", type: "Case Study", date: "Synthetic Example", action: "View Summary", isMedia: false,
    title: "Accelerating Medical Device Incident Triage",
    summary: "How structured prioritization separated urgent malfunctions from routine complaints on day one." }
];

// Localization EN / JA (UTI-02)
window.RX_I18N = {
  en: {
    langBtn: "日本語",
    nav_platform: "Platform", nav_solutions: "Solutions", nav_pvone: "PVOne.AI", nav_interact: "Interact", nav_company: "Company",
    cta_demo: "Request a Demo", cta_explore: "Explore the Platform", cta_film: "Watch Film", cta_submit: "Submit Request",
    hero_eyebrow: "Unified Drug Safety & Pharmacovigilance Platform",
    hero_h1: "You discover medicines. We power drug safety.",
    hero_sub: "One cloud-native platform connecting case management, aggregate reporting, signal surveillance, and PVOne.AI intelligence — so safety teams move faster with fewer clicks.",
    hero_note: "Concept showcase built with synthetic data · aligned to the 113-row RxLogix specification.",
    eq_3: "Core Products", eq_14: "Connected Modules", eq_8: "Domains", eq_1: "Intelligence Layer",
    demo_kicker: "1-Click Request", demo_title: "Request a Demo",
    lbl_name: "Full Name *", lbl_email: "Work Email *", lbl_org: "Organization *", lbl_country: "Country *", lbl_product: "Product Interest"
  },
  ja: {
    langBtn: "EN",
    nav_platform: "プラットフォーム", nav_solutions: "ソリューション", nav_pvone: "PVOne.AI", nav_interact: "インタラクト", nav_company: "企業情報",
    cta_demo: "デモを申し込む", cta_explore: "プラットフォームを見る", cta_film: "紹介動画を見る", cta_submit: "送信する",
    hero_eyebrow: "統合型ファーマコビジランス・安全性プラットフォーム",
    hero_h1: "あなたが創薬する。私たちが安全性を支える。",
    hero_sub: "症例管理、定期報告、シグナル検出、PVOne.AIを一つに統合。少ないクリックで、より迅速で監査可能な安全性業務を実現します。",
    hero_note: "合成データを用いたコンセプト試作 · 113項目の要件シート準拠。",
    eq_3: "コア製品", eq_14: "連携モジュール", eq_8: "対象領域", eq_1: "AI知能レイヤー",
    demo_kicker: "1クリック申し込み", demo_title: "デモを申し込む",
    lbl_name: "お名前 *", lbl_email: "勤務先メール *", lbl_org: "組織名 *", lbl_country: "国・地域 *", lbl_product: "関心のある製品"
  }
};
