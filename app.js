(() => {
  const MODS = window.RX_MODULES;
  const DOMS = window.RX_DOMAINS;
  const AGENTS = window.RX_AGENTS;
  const INTERACT = window.RX_INTERACT;
  const I18N = window.RX_I18N;

  let currentLang = "en";
  let lastFocused = null;
  let playTimer = null;
  let playSec = 0;

  // Populate demo product dropdown
  const dProduct = document.getElementById("d-product");
  dProduct.innerHTML = [
    `<option value="Full Unified Suite">Full Unified Suite (PVOne.AI)</option>`,
    ...MODS.map((m) => `<option value="${m.name}">${m.name}</option>`),
    ...DOMS.map((d) => `<option value="${d.name} (${d.recLabel})">${d.name} — ${d.recLabel}</option>`)
  ].join("");

  // Build Desktop Dropdown Menus (NAV-02, NAV-03, USA-03)
  function buildDropdowns() {
    const grp = (id, title) => {
      const items = MODS.filter((m) => m.group === id);
      return `<div><div class="dd-group-title">${title} (${items.length})</div>${items.map((m) => `<button type="button" class="dd-link" data-module-open="${m.id}"><strong>${m.name}</strong><span>${m.groupLabel}</span></button>`).join("")}</div>`;
    };
    document.getElementById("menu-platform").innerHTML = `<div class="dd-grid">${grp("case", "Case Management")}${grp("reporting", "Reporting")}${grp("signal", "Signal")}${grp("data", "Shared Data")}</div>`;

    document.getElementById("menu-solutions").innerHTML = DOMS.map((d) =>
      `<button type="button" class="dd-link" data-domain-open="${d.id}"><strong>${d.icon} ${d.name}</strong><span>Recommended: ${d.recLabel}</span></button>`
    ).join("");

    document.getElementById("menu-pvone").innerHTML = `
      <a href="#pvone-ai" class="dd-link"><strong>PVOne.AI Overview</strong><span>1 intelligence layer across all 3 groups</span></a>
      <a href="#pvone-ai" class="dd-link"><strong>AI Agent Directory</strong><span>Approved agents by workflow</span></a>
      <a href="#pvone-ai" class="dd-link"><strong>Governance Trace</strong><span>Suggestion vs. human decision</span></a>
    `;

    document.getElementById("menu-interact").innerHTML = `
      <button type="button" class="dd-link" data-interact-jump="Webinar"><strong>Webinars</strong><span>Upcoming &amp; recorded sessions</span></button>
      <button type="button" class="dd-link" data-interact-jump="Case Study"><strong>Case Studies</strong><span>Outcomes &amp; workflows</span></button>
      <button type="button" class="dd-link" data-interact-jump="Event"><strong>Events</strong><span>Global roundtables &amp; briefings</span></button>
      <button type="button" class="dd-link" data-interact-jump="Podcast"><strong>Podcasts</strong><span>Audio + accessible transcripts</span></button>
    `;

    document.getElementById("menu-company").innerHTML = `
      <a href="#company" class="dd-link"><strong>About &amp; Contact</strong><span>Sales, support &amp; inquiries</span></a>
      <a href="#value" class="dd-link"><strong>Build vs. Buy &amp; ROI</strong><span>Transparent ownership economics</span></a>
      <a href="#value" class="dd-link"><strong>Trust Center</strong><span>Validation &amp; security overview</span></a>
      <button type="button" class="dd-link" id="dd-safety-link"><strong>Safety Reporting</strong><span>Direct pharmacovigilance handoff</span></button>
    `;

    // Mobile drawer: all 14 modules immediately visible on open (USA-04)
    const mobGroup = (id, title) => {
      const items = MODS.filter((m) => m.group === id);
      return `<div class="mob-group"><div class="mob-group-title">${title} (${items.length})</div><div class="mob-links">${items.map((m) => `<button type="button" class="mob-link" data-module-open="${m.id}">${m.name}</button>`).join("")}</div></div>`;
    };
    document.getElementById("mobile-drawer-content").innerHTML =
      mobGroup("case", "Case Management") +
      mobGroup("reporting", "Reporting") +
      mobGroup("signal", "Signal") +
      mobGroup("data", "Shared Data") +
      `<div class="mob-group"><div class="mob-group-title">Quick Links</div><div class="mob-links">
        <a class="mob-link" href="#solutions">8 Domains</a>
        <a class="mob-link" href="#pvone-ai">PVOne.AI</a>
        <a class="mob-link" href="#interact">Webinars &amp; Interact</a>
        <a class="mob-link" href="#value">Build vs. Buy</a>
      </div></div>`;
  }
  buildDropdowns();

  // Dropdown Toggle Logic (1 open at a time, Escape restores focus)
  const triggers = document.querySelectorAll(".nav-trigger");
  function closeAllMenus(restoreFocus = false) {
    triggers.forEach((t) => {
      const wasOpen = t.getAttribute("aria-expanded") === "true";
      t.setAttribute("aria-expanded", "false");
      document.getElementById(`menu-${t.dataset.menu}`).hidden = true;
      if (wasOpen && restoreFocus) t.focus();
    });
  }
  triggers.forEach((t) => {
    t.addEventListener("click", (e) => {
      e.stopPropagation();
      const target = document.getElementById(`menu-${t.dataset.menu}`);
      const isOpen = t.getAttribute("aria-expanded") === "true";
      closeAllMenus(false);
      if (!isOpen) {
        t.setAttribute("aria-expanded", "true");
        target.hidden = false;
      }
    });
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".nav-item")) closeAllMenus(false);
  });

  // Mobile Menu
  const mobToggle = document.getElementById("mobile-toggle");
  const mobDrawer = document.getElementById("mobile-drawer");
  mobToggle.addEventListener("click", () => {
    const open = mobToggle.getAttribute("aria-expanded") === "true";
    mobToggle.setAttribute("aria-expanded", String(!open));
    mobDrawer.hidden = open;
  });

  // Render Modules (4 / 5 / 4 / 1 = 14)
  const modGrid = document.getElementById("module-grid");
  function renderModules(filter = "all") {
    const list = filter === "all" ? MODS : MODS.filter((m) => m.group === filter);
    modGrid.innerHTML = list.map((m) => `
      <button type="button" class="module-card ${m.core ? "is-core" : ""} ${m.group === "data" ? "is-data" : ""}" data-module-open="${m.id}">
        <div class="mod-meta"><span class="mod-group">${m.groupLabel}${m.core ? " · Core" : ""}</span><span class="mod-id">${m.code}</span></div>
        <h3>${m.name}</h3>
        <p>${m.summary}</p>
        <span class="mod-link">View example →</span>
      </button>
    `).join("");
  }
  document.querySelectorAll("[data-mod-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-mod-filter]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderModules(btn.dataset.modFilter);
    });
  });
  renderModules("all");

  // Render 8 Domains
  const domGrid = document.getElementById("domain-grid");
  function renderDomains(filter = "all") {
    const list = filter === "all" ? DOMS : DOMS.filter((d) => d.recModule === filter);
    domGrid.innerHTML = list.map((d) => `
      <button type="button" class="domain-card" data-domain-open="${d.id}">
        <span class="dom-icon" aria-hidden="true">${d.icon}</span>
        <h3>${d.name}</h3>
        <p>${d.problem}</p>
        <span class="dom-rec">Recommended: ${d.recLabel}</span>
      </button>
    `).join("");
  }
  document.querySelectorAll("[data-dom-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-dom-filter]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderDomains(btn.dataset.domFilter);
    });
  });
  renderDomains("all");

  // Render PVOne.AI Agents
  const agentList = document.getElementById("agent-list");
  function renderAgents(wf = "intake") {
    agentList.innerHTML = (AGENTS[wf] || []).map((a) => `
      <div class="agent-item">
        <strong>${a.name}</strong>
        <p>${a.purpose}</p>
        <span class="agent-meta">Trigger: ${a.trigger} · Review: ${a.review}</span>
      </div>
    `).join("");
  }
  document.querySelectorAll("[data-agent-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-agent-filter]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderAgents(btn.dataset.agentFilter);
    });
  });
  renderAgents("intake");

  // Render Interact Hub
  const interactGrid = document.getElementById("interact-grid");
  function renderInteract(filter = "all") {
    const list = filter === "all" ? INTERACT : INTERACT.filter((i) => i.type === filter);
    interactGrid.innerHTML = list.map((i) => `
      <article class="res-card">
        <div class="res-top"><span class="res-type">${i.type}</span><span class="res-date">${i.date}</span></div>
        <h3>${i.title}</h3>
        <p>${i.summary}</p>
        ${i.isMedia
          ? `<button type="button" class="btn btn-primary btn-sm res-action" data-play-media="${i.id}">▶ ${i.action}</button>`
          : `<button type="button" class="btn btn-outline btn-sm res-action" data-demo-open data-demo-product="Full Unified Suite">${i.action}</button>`}
      </article>
    `).join("");
  }
  document.querySelectorAll("[data-res-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-res-filter]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderInteract(btn.dataset.resFilter);
    });
  });
  renderInteract("all");

  // Modal helpers with focus restore
  function openModal(id) {
    lastFocused = document.activeElement;
    closeAllMenus(false);
    mobDrawer.hidden = true;
    mobToggle.setAttribute("aria-expanded", "false");
    document.getElementById(id).hidden = false;
  }
  function closeModal(id) {
    document.getElementById(id).hidden = true;
    if (id === "film-modal" && playTimer) { clearInterval(playTimer); playTimer = null; document.getElementById("player-toggle").textContent = "▶ Play"; }
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }
  document.querySelectorAll("[data-close-modal]").forEach((b) => {
    b.addEventListener("click", () => closeModal(b.dataset.closeModal));
  });
  document.querySelectorAll(".modal-backdrop").forEach((m) => {
    m.addEventListener("click", (e) => { if (e.target === m) closeModal(m.id); });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAllMenus(true);
      document.querySelectorAll(".modal-backdrop:not([hidden])").forEach((m) => closeModal(m.id));
    }
  });

  // Open Module / Domain Detail
  let detailDemoProduct = "Full Unified Suite";
  function showModuleDetail(id) {
    const m = MODS.find((x) => x.id === id);
    if (!m) return;
    detailDemoProduct = m.name;
    document.getElementById("dm-crumb").textContent = `Home / Platform / ${m.groupLabel}`;
    document.getElementById("dm-title").textContent = m.name;
    document.getElementById("dm-body").innerHTML = `
      <p>${m.summary}</p>
      <div class="dm-example"><strong>${m.exampleTitle}</strong><span>${m.example}</span></div>
      <div class="dm-meta">
        <div class="dm-chip"><span>Module ID</span>${m.code}${m.core ? " (Core Product)" : ""}</div>
        <div class="dm-chip"><span>PVOne.AI Assistance</span>${m.aiUse}</div>
      </div>
    `;
    openModal("detail-modal");
  }
  function showDomainDetail(id) {
    const d = DOMS.find((x) => x.id === id);
    if (!d) return;
    detailDemoProduct = d.recLabel;
    document.getElementById("dm-crumb").textContent = `Home / Solutions / ${d.name}`;
    document.getElementById("dm-title").textContent = `${d.icon} ${d.name}`;
    document.getElementById("dm-body").innerHTML = `
      <p>${d.problem}</p>
      <div class="dm-example"><strong>Reviewed Synthetic Scenario</strong><span>${d.example}</span></div>
      <div class="dm-meta">
        <div class="dm-chip"><span>Recommended Module</span>${d.recLabel}</div>
        <div class="dm-chip"><span>Availability</span>Launch scope · Demo ready</div>
      </div>
    `;
    openModal("detail-modal");
  }
  document.getElementById("dm-demo-btn").addEventListener("click", () => {
    closeModal("detail-modal");
    openDemoModal(detailDemoProduct);
  });

  // Open Demo Modal with preselected product (DEM-01..DEM-04, USA-10)
  function openDemoModal(product = "Full Unified Suite") {
    demoSubmittedRef = null;
    demoSubmitBtn.disabled = false;
    document.getElementById("demo-form").hidden = false;
    document.getElementById("demo-success").hidden = true;
    if ([...dProduct.options].some((o) => o.value === product)) dProduct.value = product;
    openModal("demo-modal");
    setTimeout(() => document.getElementById("d-name").focus(), 40);
  }

  // Global Event Delegation
  document.addEventListener("click", (e) => {
    const modBtn = e.target.closest("[data-module-open]");
    if (modBtn) { showModuleDetail(modBtn.dataset.moduleOpen); return; }

    const domBtn = e.target.closest("[data-domain-open]");
    if (domBtn) { showDomainDetail(domBtn.dataset.domainOpen); return; }

    const demoBtn = e.target.closest("[data-demo-open]");
    if (demoBtn) { openDemoModal(demoBtn.dataset.demoProduct || "Full Unified Suite"); return; }

    const intJump = e.target.closest("[data-interact-jump]");
    if (intJump) {
      closeAllMenus(false);
      const t = intJump.dataset.interactJump;
      document.querySelectorAll("[data-res-filter]").forEach((b) => b.classList.toggle("active", b.dataset.resFilter === t));
      renderInteract(t);
      document.getElementById("interact").scrollIntoView({ behavior: "smooth" });
      return;
    }

    const playBtn = e.target.closest("[data-play-media]");
    if (playBtn) {
      const item = INTERACT.find((x) => x.id === playBtn.dataset.playMedia);
      if (item) openFilm(item.title, item.type, item.transcript);
      return;
    }

    if (e.target.closest("#dd-safety-link") || e.target.closest("#open-safety") || e.target.closest("#open-safety-footer")) {
      openModal("safety-modal");
    }
  });

  // Film / Webinar Player (HOM-02)
  const captions = [
    "00:00 — You discover medicines. We power drug safety.",
    "00:25 — 3 Core Products & 14 Connected Modules share PV DataHub.",
    "00:55 — PVOne.AI suggests; your safety reviewers always decide.",
    "01:15 — Request a tailored demo with zero clutter or extra clicks."
  ];
  function openFilm(title, kicker, transcript) {
    playSec = 0;
    document.getElementById("film-title").textContent = title;
    document.getElementById("film-kicker").textContent = kicker;
    document.getElementById("film-transcript").textContent = transcript;
    document.getElementById("player-bar").style.width = "0%";
    document.getElementById("player-time").textContent = "00:00 / 01:30";
    document.getElementById("player-caption").textContent = captions[0];
    openModal("film-modal");
  }
  const defaultTranscript = "Welcome to RxLogix. You discover medicines — we power drug safety. One cloud-native platform unites 3 Core Products, 14 Connected Modules, 8 Safety Domains, and PVOne.AI intelligence on a single PV DataHub foundation.";
  document.getElementById("open-film").addEventListener("click", () => openFilm("RxLogix Unified Safety Platform Overview", "90-Second Brand Film (Preview)", defaultTranscript));
  document.getElementById("open-film-card").addEventListener("click", () => openFilm("RxLogix Unified Safety Platform Overview", "90-Second Brand Film (Preview)", defaultTranscript));

  document.getElementById("player-toggle").addEventListener("click", (e) => {
    if (playTimer) {
      clearInterval(playTimer); playTimer = null; e.target.textContent = "▶ Play";
    } else {
      e.target.textContent = "⏸ Pause";
      playTimer = setInterval(() => {
        playSec = Math.min(90, playSec + 3);
        document.getElementById("player-bar").style.width = `${(playSec / 90) * 100}%`;
        const mm = String(Math.floor(playSec / 60)).padStart(2, "0");
        const ss = String(playSec % 60).padStart(2, "0");
        document.getElementById("player-time").textContent = `${mm}:${ss} / 01:30`;
        document.getElementById("player-caption").textContent = captions[Math.min(captions.length - 1, Math.floor(playSec / 24))];
        if (playSec >= 90) { clearInterval(playTimer); playTimer = null; e.target.textContent = "▶ Replay"; }
      }, 450);
    }
  });
  document.getElementById("caption-toggle").addEventListener("click", (e) => {
    const cap = document.getElementById("player-caption");
    const on = e.target.getAttribute("aria-pressed") === "true";
    e.target.setAttribute("aria-pressed", String(!on));
    e.target.textContent = on ? "CC: Off" : "CC: On";
    cap.hidden = on;
  });

  // Search with Abbreviation & Typo Correction (UTI-01, USA-08)
  const searchInput = document.getElementById("search-input");
  const searchResults = document.getElementById("search-results");
  document.getElementById("open-search").addEventListener("click", () => {
    openModal("search-modal");
    renderSearch("");
    setTimeout(() => searchInput.focus(), 40);
  });
  function renderSearch(qRaw) {
    const q = qRaw.trim().toLowerCase();
    let typoNote = "";
    let query = q;
    if (q.includes("reprot")) {
      query = "pv reports";
      typoNote = `<div class="search-typo">Showing results for <strong>PV Reports</strong> (did you mean "PV Reports"?)</div>`;
    }
    const modHits = MODS.filter((m) =>
      !query ||
      m.name.toLowerCase().includes(query) ||
      m.summary.toLowerCase().includes(query) ||
      m.alias.some((a) => a.toLowerCase().includes(query))
    );
    const domHits = DOMS.filter((d) =>
      query && (d.name.toLowerCase().includes(query) || d.problem.toLowerCase().includes(query))
    );
    const html = [
      ...modHits.slice(0, 6).map((m) => `<button type="button" class="search-hit" data-module-open="${m.id}"><div><strong>${m.name}</strong><span>${m.groupLabel} · ${m.summary}</span></div><span>Module →</span></button>`),
      ...domHits.slice(0, 3).map((d) => `<button type="button" class="search-hit" data-domain-open="${d.id}"><div><strong>${d.icon} ${d.name}</strong><span>Domain · Recommended: ${d.recLabel}</span></div><span>Domain →</span></button>`)
    ].join("");
    searchResults.innerHTML = typoNote + (html || `<p class="form-hint">No matches found. Try <strong>PVR</strong>, <strong>PVCM</strong>, <strong>aggregate reporting</strong>, or open Request a Demo.</p>`);
  }
  searchInput.addEventListener("input", () => renderSearch(searchInput.value));

  // ROI Calculator (VAL-05)
  const roiBen = document.getElementById("roi-benefit");
  const roiCost = document.getElementById("roi-cost");
  const roiRes = document.getElementById("roi-result");
  const roiErr = document.getElementById("roi-error");
  function calcROI() {
    const b = Number(roiBen.value);
    const c = Number(roiCost.value);
    if (Number.isNaN(b) || Number.isNaN(c) || b < 0 || c < 0) {
      roiErr.hidden = false; roiRes.textContent = "Invalid"; return;
    }
    roiErr.hidden = true;
    if (c === 0) { roiRes.textContent = "Unavailable"; return; }
    const pct = ((b - c) / c) * 100;
    roiRes.textContent = `${pct % 1 === 0 ? pct : pct.toFixed(1)}%`;
  }
  roiBen.addEventListener("input", calcROI);
  roiCost.addEventListener("input", calcROI);

  // Demo Form Validation & Duplicate Prevention (DEM-02, DEM-03, DEM-04, USA-10)
  const demoForm = document.getElementById("demo-form");
  const demoSubmitBtn = document.getElementById("demo-submit-btn");
  let demoSubmittedRef = null;
  demoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (demoSubmittedRef) { return; }
    const nameEl = document.getElementById("d-name");
    const emailEl = document.getElementById("d-email");
    const orgEl = document.getElementById("d-org");
    const setErr = (id, msg) => {
      const el = document.getElementById(id);
      el.textContent = msg;
      el.hidden = !msg;
    };
    setErr("err-name", nameEl.value.trim() ? "" : "Please enter your full name.");
    setErr("err-email", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim()) ? "" : "Please enter a valid work email address.");
    setErr("err-org", orgEl.value.trim() ? "" : "Please enter your organization name.");

    const firstInvalid = [nameEl, emailEl, orgEl].find((el, i) => !document.getElementById(["err-name", "err-email", "err-org"][i]).hidden);
    if (firstInvalid) { firstInvalid.focus(); return; }

    demoSubmitBtn.disabled = true;
    const rand = window.crypto?.getRandomValues
      ? Array.from(window.crypto.getRandomValues(new Uint8Array(4)), (b) => b.toString(16).padStart(2, "0")).join("").toUpperCase()
      : Math.random().toString(36).slice(2, 8).toUpperCase();
    demoSubmittedRef = "RXL-" + rand;
    document.getElementById("demo-ref").textContent = demoSubmittedRef;
    document.getElementById("demo-receipt-msg").textContent = `Product context: ${dProduct.value} · Territory: ${document.getElementById("d-country").value}. No external data transmitted.`;
    demoForm.hidden = true;
    document.getElementById("demo-success").hidden = false;
  });

  // Cookie Preferences (UTI-03)
  document.getElementById("open-cookies").addEventListener("click", () => openModal("cookie-modal"));
  document.getElementById("cookie-reject").addEventListener("click", () => {
    document.getElementById("cookie-status").textContent = "Current status: Optional tracking declined.";
  });
  document.getElementById("cookie-accept").addEventListener("click", () => {
    document.getElementById("cookie-status").textContent = "Current status: Optional tracking accepted (demo mode — nothing sent).";
  });

  // Language Switch EN <-> JA (UTI-02)
  document.getElementById("lang-toggle").addEventListener("click", () => {
    currentLang = currentLang === "en" ? "ja" : "en";
    const dict = I18N[currentLang];
    document.documentElement.lang = currentLang;
    document.getElementById("lang-toggle").textContent = dict.langBtn;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      if (dict[el.dataset.i18n]) el.textContent = dict[el.dataset.i18n];
    });
  });
})();
