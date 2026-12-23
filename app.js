const MODULES = [
  {
    id: "case-management",
    name: "PV Case Management",
    code: "MOD-01",
    category: "intake",
    categoryLabel: "Intake & Cases",
    short: "Core safety case lifecycle management.",
    description: "Streamlines end-to-end adverse event case processing from intake and triage through medical review, coding, and closure on a single cloud-native workspace.",
    inputs: "Structured & unstructured ICSRs, literature, clinical trial feeds",
    outputs: "Validated safety cases ready for E2B exchange & aggregate reporting",
    bullets: ["AI-assisted intake & triage", "Unified workflow routing", "Full audit traceability"]
  },
  {
    id: "pv-central",
    name: "PV Central",
    code: "MOD-02",
    category: "intake",
    categoryLabel: "Intake & Cases",
    short: "Unified intake & case operations hub.",
    description: "Centralizes pharmacovigilance intake channels, operational queues, and cross-functional collaboration into one unified safety control center.",
    inputs: "Partner feeds, email/portal submissions, affiliate intake",
    outputs: "Prioritized, deduplicated case queues for processing teams",
    bullets: ["Centralized intake tracking", "Role-based queue visibility", "Cross-team handoff clarity"]
  },
  {
    id: "pv-gateway",
    name: "PV Gateway",
    code: "MOD-03",
    category: "intake",
    categoryLabel: "Intake & Cases",
    short: "Global E2B regulatory submission gateway.",
    description: "Automates electronic safety report exchange (E2B) with health authorities and business partners, tracking transmission status and acknowledgments.",
    inputs: "Finalized safety reports from PV Case Management",
    outputs: "Confirmed E2B submissions & regulatory acknowledgment logs",
    bullets: ["Automated E2B exchange", "Partner & authority routing", "Submission status visibility"]
  },
  {
    id: "pv-signal",
    name: "PV Signal / Surveillance",
    code: "MOD-04",
    category: "signal",
    categoryLabel: "Signal & Risk",
    short: "Signal detection & surveillance suite.",
    description: "Supports proactive identification, validation, assessment, and tracking of emerging safety signals across spontaneous and structured data sources.",
    inputs: "Case series, PV DataHub warehouse, surveillance feeds",
    outputs: "Documented signal evaluations & risk escalation workflows",
    bullets: ["End-to-end signal lifecycle", "Collaborative medical review", "Escalation to risk planning"]
  },
  {
    id: "pv-risk-manager",
    name: "PV Risk Manager",
    code: "MOD-05",
    category: "signal",
    categoryLabel: "Signal & Risk",
    short: "GVP & FDA REMS risk management.",
    description: "Manages risk minimization plans, regulatory commitments, and effectiveness evaluations aligned with GVP and FDA REMS requirements.",
    inputs: "Validated safety signals & regulatory risk requirements",
    outputs: "Tracked RMP/REMS deliverables & compliance documentation",
    bullets: ["GVP & FDA REMS alignment", "Milestone & owner tracking", "Effectiveness monitoring"]
  },
  {
    id: "pv-reports",
    name: "PV Reports",
    code: "MOD-06",
    category: "reporting",
    categoryLabel: "Reporting & Compliance",
    short: "Aggregate reporting (PBRER, DSUR, PSUR).",
    description: "Coordinates planning, data extraction, authoring, and governance for periodic aggregate safety reports including PBRER, DSUR, and PSUR.",
    inputs: "Locked safety case datasets & scheduled report calendars",
    outputs: "Submission-ready aggregate safety report sections & packages",
    bullets: ["PBRER, DSUR & PSUR support", "Calendar & dependency tracking", "Repeatable authoring templates"]
  },
  {
    id: "pv-publisher",
    name: "PV Publisher",
    code: "MOD-07",
    category: "reporting",
    categoryLabel: "Reporting & Compliance",
    short: "Automated report assembly & publishing.",
    description: "Consolidates narrative sections, line listings, and tables into clean, inspection-ready regulatory dossiers with consistent formatting.",
    inputs: "Approved report artifacts from PV Reports",
    outputs: "Final compiled regulatory dossiers ready for submission",
    bullets: ["Automated dossier assembly", "Consistent template output", "Version-controlled sign-off"]
  },
  {
    id: "pv-compliance",
    name: "PV Compliance Suite",
    code: "MOD-08",
    category: "reporting",
    categoryLabel: "Reporting & Compliance",
    short: "Submission timeliness & KPI governance.",
    description: "Monitors regulatory obligations, submission adherence, and operational bottlenecks to help safety organizations stay inspection-ready.",
    inputs: "Workflow timestamps, gateway acks & reporting calendars",
    outputs: "Compliance dashboards & exception follow-up records",
    bullets: ["Timeliness monitoring", "Root-cause visibility", "Inspection-ready summaries"]
  },
  {
    id: "pv-quality",
    name: "PV Quality",
    code: "MOD-09",
    category: "reporting",
    categoryLabel: "Reporting & Compliance",
    short: "Quality oversight & CAPA tracking.",
    description: "Supports ongoing safety quality reviews, issue management, and corrective/preventive action workflows directly tied to operational safety data.",
    inputs: "Case audit samples, compliance deviations & QA findings",
    outputs: "Closed-loop CAPA actions & documented quality metrics",
    bullets: ["Structured quality reviews", "Closed-loop CAPA workflows", "Audit trail transparency"]
  },
  {
    id: "pv-analytics",
    name: "PV Analytics",
    code: "MOD-10",
    category: "data",
    categoryLabel: "Data & Cloud",
    short: "Self-service safety intelligence & BI.",
    description: "Delivers interactive operational and clinical safety analytics across the unified platform so teams can query, visualize, and act without data silos.",
    inputs: "Harmonized data models inside PV DataHub",
    outputs: "Actionable dashboards, ad-hoc queries & executive views",
    bullets: ["Unified cross-module KPIs", "Self-service query layer", "Built for safety operations"]
  },
  {
    id: "pv-datahub",
    name: "PV DataHub",
    code: "MOD-11",
    category: "data",
    categoryLabel: "Data & Cloud",
    short: "Unified safety data lake foundation.",
    description: "Connects case processing, signal surveillance, reporting, and analytics on one harmonized cloud data layer—removing brittle point-to-point integrations.",
    inputs: "Internal PV modules & authorized external data sources",
    outputs: "Clean, governed safety data foundation for PVOne.AI",
    bullets: ["Single source of safety truth", "AI-ready data architecture", "Cloud-native scalability"]
  }
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    label: "Intake & Triage",
    title: "Capture and prioritize every safety report",
    body: "Unify incoming adverse event reports across channels inside PV Central so teams eliminate duplicate manual entry and route priority cases immediately.",
    chips: ["PV Central", "PVOne.AI"],
    bullets: [
      "Consolidated intake queues across sources",
      "Structured metadata extraction support",
      "Clear ownership from first receipt"
    ]
  },
  {
    step: "02",
    label: "Case Processing",
    title: "Process cases on one governed workflow",
    body: "PV Case Management guides data entry, coding, medical assessment, and quality checks inside a cloud-native workspace with full audit traceability.",
    chips: ["PV Case Management", "PV Quality"],
    bullets: [
      "Consistent workflow states across regions",
      "Built-in review checkpoints",
      "Direct readiness for E2B exchange"
    ]
  },
  {
    step: "03",
    label: "E2B Exchange",
    title: "Transmit regulatory reports with visibility",
    body: "PV Gateway automates outbound and inbound E2B submissions to global health authorities and partners while tracking acknowledgments in one place.",
    chips: ["PV Gateway", "PV Compliance Suite"],
    bullets: [
      "Automated routing to partners & authorities",
      "Acknowledgment & exception tracking",
      "Submission timeliness oversight"
    ]
  },
  {
    step: "04",
    label: "Signal Surveillance",
    title: "Detect and evaluate emerging safety signals",
    body: "Connected directly to PV DataHub, PV Signal and the Surveillance Suite help safety teams review trends, validate signals, and escalate risks systematically.",
    chips: ["PV Signal", "PV Analytics", "PV DataHub"],
    bullets: [
      "No waiting on fragmented exports",
      "Documented signal assessment history",
      "Seamless handoff into risk management"
    ]
  },
  {
    step: "05",
    label: "Aggregate Reports",
    title: "Assemble PBRER, DSUR & PSUR packages",
    body: "PV Reports and PV Publisher coordinate periodic reporting schedules, reusable data pulls, and dossier assembly for faster, cleaner regulatory sign-off.",
    chips: ["PV Reports", "PV Publisher"],
    bullets: [
      "Centralized reporting calendars",
      "Consistent regulatory formatting",
      "Version-controlled review cycles"
    ]
  },
  {
    step: "06",
    label: "Risk & Compliance",
    title: "Maintain continuous GVP & REMS readiness",
    body: "PV Risk Manager, Compliance Suite, and PV Quality close the loop with milestone tracking, CAPA workflows, and transparent audit readiness.",
    chips: ["PV Risk Manager", "PV Compliance Suite", "PV Quality"],
    bullets: [
      "Aligned with GVP & FDA REMS obligations",
      "Unified operational compliance metrics",
      "Inspection-ready governance records"
    ]
  }
];

// Architecture Nodes (9 key nodes for clean 3x3 grid)
const ARCH_NODES = MODULES.slice(0, 9);
const archNodesEl = document.getElementById("arch-nodes");
const detailCategory = document.getElementById("detail-category");
const detailTitle = document.getElementById("detail-title");
const detailDesc = document.getElementById("detail-desc");
const detailInputs = document.getElementById("detail-inputs");
const detailOutputs = document.getElementById("detail-outputs");

function selectArchNode(id) {
  const mod = ARCH_NODES.find((m) => m.id === id) || ARCH_NODES[0];
  detailCategory.textContent = mod.categoryLabel;
  detailTitle.textContent = mod.name;
  detailDesc.textContent = mod.description;
  detailInputs.textContent = mod.inputs;
  detailOutputs.textContent = mod.outputs;

  document.querySelectorAll(".arch-node").forEach((btn) => {
    const active = btn.dataset.id === mod.id;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });
}

if (archNodesEl) {
  archNodesEl.innerHTML = ARCH_NODES.map(
    (m) => `
      <button type="button" class="arch-node" role="tab" data-id="${m.id}" aria-selected="false">
        <strong>${m.name}</strong>
        <span>${m.categoryLabel}</span>
      </button>
    `
  ).join("");
  archNodesEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".arch-node");
    if (btn) selectArchNode(btn.dataset.id);
  });
  selectArchNode(ARCH_NODES[0].id);
}

// Module Filter Grid
const moduleGrid = document.getElementById("module-grid");
function renderModules(filter = "all") {
  const list = filter === "all" ? MODULES : MODULES.filter((m) => m.category === filter);
  moduleGrid.innerHTML = list.map(
    (m) => `
      <article class="module-card">
        <div class="module-top">
          <span class="module-tag">${m.categoryLabel}</span>
          <span class="module-code">${m.code}</span>
        </div>
        <h3>${m.name}</h3>
        <p>${m.description}</p>
        <ul class="module-bullets">
          ${m.bullets.map((b) => `<li>${b}</li>`).join("")}
        </ul>
      </article>
    `
  ).join("");
}

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderModules(btn.dataset.filter);
  });
});
renderModules("all");

// Workflow Stepper
const stepperTabs = document.getElementById("stepper-tabs");
const stepperPanel = document.getElementById("stepper-panel");

function selectStep(idx) {
  const s = WORKFLOW_STEPS[idx] || WORKFLOW_STEPS[0];
  document.querySelectorAll(".step-tab").forEach((tab, i) => {
    const active = i === idx;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });
  stepperPanel.innerHTML = `
    <div class="step-panel-main">
      <span class="section-kicker">Step ${s.step} of 06</span>
      <h3>${s.title}</h3>
      <p>${s.body}</p>
      <div class="step-chips">${s.chips.map((c) => `<span class="step-chip">${c}</span>`).join("")}</div>
    </div>
    <div class="step-panel-side">
      <h4>Operational Outcomes</h4>
      <ul>${s.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>
    </div>
  `;
}

if (stepperTabs) {
  stepperTabs.innerHTML = WORKFLOW_STEPS.map(
    (s, i) => `
      <button type="button" class="step-tab" role="tab" data-step="${i}" aria-selected="false">
        <span class="step-num">${s.step}</span>
        <span class="step-label">${s.label}</span>
      </button>
    `
  ).join("");
  stepperTabs.addEventListener("click", (e) => {
    const tab = e.target.closest(".step-tab");
    if (tab) selectStep(Number(tab.dataset.step));
  });
  selectStep(0);
}

// Deployment Toggle
const deployGrid = document.getElementById("deploy-grid");
document.querySelectorAll(".toggle-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".toggle-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const mode = btn.dataset.deploy;
    deployGrid.classList.toggle("single", mode !== "both");
    document.querySelectorAll(".deploy-card").forEach((card) => {
      const tier = card.dataset.tier;
      card.hidden = mode !== "both" && tier !== mode;
    });
  });
});

// Mobile Navigation Toggle
const mobileToggle = document.getElementById("mobile-toggle");
const mobileNav = document.getElementById("mobile-nav");
if (mobileToggle && mobileNav) {
  mobileToggle.addEventListener("click", () => {
    const expanded = mobileToggle.getAttribute("aria-expanded") === "true";
    mobileToggle.setAttribute("aria-expanded", String(!expanded));
    mobileNav.hidden = expanded;
  });
  mobileNav.querySelectorAll("a, button").forEach((el) => {
    el.addEventListener("click", () => {
      mobileToggle.setAttribute("aria-expanded", "false");
      mobileNav.hidden = true;
    });
  });
}

// Interactive Briefing Modal
const modal = document.getElementById("demo-modal");
const form = document.getElementById("demo-form");
const successBox = document.getElementById("demo-success");
const successMsg = document.getElementById("demo-success-msg");

function openModal() {
  form.hidden = false;
  successBox.hidden = true;
  modal.hidden = false;
  document.getElementById("f-name").focus();
}
function closeModal() {
  modal.hidden = true;
}

document.querySelectorAll("[data-open-modal='demo']").forEach((btn) => {
  btn.addEventListener("click", openModal);
});
["modal-close", "modal-cancel", "modal-done"].forEach((id) => {
  const el = document.getElementById(id);
  if (el) el.addEventListener("click", closeModal);
});
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hidden) closeModal();
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("f-name").value.trim();
  const email = document.getElementById("f-email").value.trim();
  const focus = document.getElementById("f-focus").value;
  if (!name || !email || !email.includes("@")) {
    alert("Please enter a valid name and work email address.");
    return;
  }
  form.hidden = true;
  successBox.hidden = false;
  successMsg.textContent = `Thanks, ${name}. Your briefing preview for "${focus}" (${email}) is validated locally. No data was transmitted.`;
  form.reset();
});
