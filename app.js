/* LAM-MathDiag Flagship Homepage Controller */
(function () {
  "use strict";

  const DATA = window.SITE_DATA;
  if (!DATA) return;

  const CFG = DATA.config;
  const dispModel = (m) => (m === "Squirrel AI" ? CFG.modelName : m);
  const dispBench = (b) => (b === "NewBench" ? CFG.newBenchName : b);

  const LOGO_ACCENTS = {
    claude: "#C78E7A",
    gpt: "#49A082",
    gemini: "#6B93D6",
    kimi: "#475569",
    glm: "#3D90A4",
    grok: "#64748B",
    deepseek: "#6C78C4",
  };

  function vendorLogoHTML(vendor) {
    if (vendor === "squirrel") {
      return '<img src="assets/squirrel-icon.png" alt="LAM-MathDiag" />';
    }
    const c = LOGO_ACCENTS[vendor] || "#94A3B8";
    if (vendor === "claude") {
      return `<svg viewBox="0 0 20 20" width="16" height="16"><g stroke="${c}" stroke-width="1.65" stroke-linecap="round"><line x1="10" y1="3.5" x2="10" y2="16.5"/><line x1="3.5" y1="10" x2="16.5" y2="10"/><line x1="5.4" y1="5.4" x2="14.6" y2="14.6"/><line x1="14.6" y1="5.4" x2="5.4" y2="14.6"/></g><circle cx="10" cy="10" r="2.1" fill="${c}"/></svg>`;
    }
    if (vendor === "gpt") {
      return `<svg viewBox="0 0 20 20" width="16" height="16"><circle cx="10" cy="10" r="5.5" fill="none" stroke="${c}" stroke-width="1.55" stroke-dasharray="3.4 2.1"/><circle cx="10" cy="10" r="2.2" fill="none" stroke="${c}" stroke-width="1.4"/></svg>`;
    }
    if (vendor === "gemini") {
      return `<svg viewBox="0 0 20 20" width="16" height="16"><path d="M10 3 C10.8 7.6 12.4 9.2 17 10 C12.4 10.8 10.8 12.4 10 17 C9.2 12.4 7.6 10.8 3 10 C7.6 9.2 9.2 7.6 10 3 Z" fill="${c}"/></svg>`;
    }
    if (vendor === "kimi") {
      return `<svg viewBox="0 0 20 20" width="16" height="16"><path d="M13 5 A5.6 5.6 0 1 0 13 15 A4.2 4.2 0 1 1 13 5 Z" fill="${c}"/><circle cx="13.8" cy="10" r="1.4" fill="${c}"/></svg>`;
    }
    if (vendor === "glm") {
      return `<svg viewBox="0 0 20 20" width="16" height="16"><path d="M5.2 5.6 H14.8 L6 14.4 H15" fill="none" stroke="${c}" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    }
    return `<svg viewBox="0 0 20 20" width="16" height="16"><circle cx="10" cy="10" r="4" fill="${c}"/></svg>`;
  }

  /* =========================================================================
     0. TOPBAR SCROLL PROGRESS & ACTIVE NAV SPY
     ========================================================================= */
  const topbarEl = document.getElementById("topbar");
  const progressEl = document.getElementById("scroll-progress");
  const navAnchors = Array.from(document.querySelectorAll(".nav-links a[data-nav]"));
  const spySections = navAnchors
    .map((a) => ({ id: a.dataset.nav, el: document.getElementById(a.dataset.nav), link: a }))
    .filter((s) => s.el);

  function onScroll() {
    const y = window.scrollY || 0;
    if (topbarEl) topbarEl.classList.toggle("scrolled", y > 12);
    if (progressEl) {
      const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      progressEl.style.width = `${Math.min(100, (y / docH) * 100).toFixed(2)}%`;
    }
    let activeId = "";
    const probe = y + 140;
    for (const s of spySections) {
      if (s.el.offsetTop <= probe) activeId = s.id;
    }
    spySections.forEach((s) => s.link.classList.toggle("active", s.id === activeId));
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* =========================================================================
     1. SPOTLIGHT 2x2 LEADERBOARD
     ========================================================================= */
  let activeJudge = "glm";
  let sortCol = "Overall";
  let sortAsc = false;

  const SPOT_COLS = [
    { key: "Overall", title: "Overall Average", sub: "Macro-average across 6 benchmarks (8,718 items)", hero: true },
    { key: "DrawEduMath", title: "DrawEduMath", sub: "2,030 authentic handwritten K–12 student drafts" },
    { key: "NewBench", title: dispBench("NewBench"), sub: "1,419 curated multimodal drafts · 37 error types" },
    { key: "ErrorRadar", title: "ErrorRadar", sub: "2,376 K–12 problem diagrams & error steps" },
  ];
  const TABLE_COLS = ["Overall", "DrawEduMath", "NewBench", "ErrorRadar", "ScratchMath", "StepVerify", "TutorBench"];

  function renderSpotlight() {
    const grid = document.getElementById("spotlight-grid");
    grid.innerHTML = SPOT_COLS.map((col) => {
      const top5 = [...DATA.leaderboard]
        .sort((a, b) => b[activeJudge][col.key] - a[activeJudge][col.key])
        .slice(0, 5);

      const oursRank = top5.findIndex((m) => m.isOurs) + 1;
      let badgeHTML = `<span class="spot-badge muted">Top 5 Models</span>`;
      if (oursRank === 1) {
        const margin = (top5[0][activeJudge][col.key] - top5[1][activeJudge][col.key]).toFixed(1);
        badgeHTML = `
          <div class="spot-badges">
            <span class="spot-badge">#1 · ${CFG.modelName}</span>
            <span class="spot-delta">+${margin} vs #2</span>
          </div>`;
      }

      const rowsHTML = top5
        .map((m, idx) => {
          const score = m[activeJudge][col.key];
          const pct = Math.min(100, (score / 92) * 100);
          return `
            <div class="bar-row${m.isOurs ? " is-ours" : ""}">
              <div class="bar-rank">${idx + 1}</div>
              <div class="bar-logo">${vendorLogoHTML(m.vendor)}</div>
              <div class="bar-name">${dispModel(m.model)}</div>
              <div class="bar-track"><div class="bar-fill ${m.isOurs ? "ours" : "other"}" style="width:${pct.toFixed(1)}%;"></div></div>
              <div class="bar-val">${score.toFixed(1)}</div>
            </div>`;
        })
        .join("");

      return `
        <div class="spot-card${col.hero ? " hero-card" : ""}">
          <div class="spot-head">
            <div class="spot-title-wrap">
              <div class="spot-title">${col.title}</div>
              <div class="spot-sub-meta">${col.sub}</div>
            </div>
            ${badgeHTML}
          </div>
          ${rowsHTML}
        </div>`;
    }).join("");
  }

  function renderFullTable() {
    const table = document.getElementById("leaderboard-table");
    const thead = table.querySelector("thead");
    const tbody = table.querySelector("tbody");
    const judgeLabel = document.getElementById("table-judge-label");
    if (judgeLabel) {
      judgeLabel.textContent = activeJudge === "glm" ? "GLM-5.3-Flash Judge" : "DeepSeek-V4.1-Flash Judge";
    }

    const best = {};
    const second = {};
    TABLE_COLS.forEach((col) => {
      const vals = [...new Set(DATA.leaderboard.map((m) => m[activeJudge][col]))].sort((a, b) => b - a);
      best[col] = vals[0];
      second[col] = vals[1];
    });

    const arrow = (c) => (sortCol === c ? (sortAsc ? " ↑" : " ↓") : "");
    thead.innerHTML = `<tr>
      <th data-col="model" class="${sortCol === "model" ? "sorted" : ""}">Model${arrow("model")}</th>
      ${TABLE_COLS.map((c) => `<th data-col="${c}" class="${sortCol === c ? "sorted" : ""}">${c === "NewBench" ? dispBench("NewBench") : c}${arrow(c)}</th>`).join("")}
    </tr>`;

    thead.querySelectorAll("th").forEach((th) => {
      th.addEventListener("click", () => {
        const c = th.dataset.col;
        if (sortCol === c) sortAsc = !sortAsc;
        else {
          sortCol = c;
          sortAsc = c === "model";
        }
        renderFullTable();
      });
    });

    const sorted = [...DATA.leaderboard].sort((a, b) => {
      if (sortCol === "model") {
        return sortAsc
          ? dispModel(a.model).localeCompare(dispModel(b.model))
          : dispModel(b.model).localeCompare(dispModel(a.model));
      }
      return sortAsc ? a[activeJudge][sortCol] - b[activeJudge][sortCol] : b[activeJudge][sortCol] - a[activeJudge][sortCol];
    });

    tbody.innerHTML = sorted
      .map((m) => {
        const tds = TABLE_COLS.map((c) => {
          const v = m[activeJudge][c];
          let s = v.toFixed(1);
          if (v === best[c]) s = `<span class="score-best">${s}</span>`;
          else if (v === second[c]) s = `<span class="score-second">${s}</span>`;
          return `<td>${s}</td>`;
        }).join("");
        return `<tr class="${m.isOurs ? "row-ours" : ""}"><td>${dispModel(m.model)}</td>${tds}</tr>`;
      })
      .join("");
  }

  document.getElementById("judge-toggle").addEventListener("click", (e) => {
    const btn = e.target.closest(".judge-btn");
    if (!btn) return;
    activeJudge = btn.dataset.judge;
    document.querySelectorAll("#judge-toggle .judge-btn").forEach((b) => {
      const isAct = b === btn;
      b.classList.toggle("active", isAct);
      b.setAttribute("aria-selected", String(isAct));
    });
    renderSpotlight();
    renderFullTable();
  });

  document.getElementById("toggle-full-table").addEventListener("click", () => {
    const drawer = document.getElementById("full-table-drawer");
    const open = drawer.classList.toggle("open");
    document.getElementById("toggle-full-table").setAttribute("aria-expanded", String(open));
    document.getElementById("table-chevron").textContent = open ? "↑" : "↓";
  });

  const radarToggle = document.getElementById("toggle-radar-fig");
  if (radarToggle) {
    radarToggle.addEventListener("click", () => {
      const drawer = document.getElementById("radar-fig-drawer");
      const open = drawer.classList.toggle("open");
      radarToggle.setAttribute("aria-expanded", String(open));
      document.getElementById("radar-chevron").textContent = open ? "↑" : "↓";
    });
  }

  /* Global lightbox opener for any [data-lightbox] element */
  document.addEventListener("click", (e) => {
    const trig = e.target.closest("[data-lightbox]");
    if (!trig) return;
    const src = trig.getAttribute("data-lightbox");
    if (!src) return;
    document.getElementById("lightbox-img").src = src;
    document.getElementById("img-lightbox").classList.add("open");
  });

  /* =========================================================================
     2. CASE GALLERY (Zero-Orphan Bento Layout + Split-View Appendix Modal)
     ========================================================================= */
  let activeBenchFilter = "All";
  let filteredCases = [...DATA.cases];
  let activeCaseIndex = 0;
  let activeModalTab = "explanation";

  function renderCaseFilters() {
    const bar = document.getElementById("case-bench-filters");
    const benches = ["All", "DrawEduMath", "NewBench", "ErrorRadar", "ScratchMath", "TutorBench", "StepVerify"];
    bar.innerHTML = benches
      .map((b) => `<button class="chip-btn${activeBenchFilter === b ? " active" : ""}" data-bench="${b}">${b === "All" ? "All Cases (10)" : dispBench(b)}</button>`)
      .join("");

    bar.querySelectorAll(".chip-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeBenchFilter = btn.dataset.bench;
        renderCaseFilters();
        renderCasesGrid();
      });
    });
  }

  function tileSpanClass(idx, total) {
    if (total === 1) return " span-full";
    if (total === 2) return " span-half";
    if (total === 10) return (idx < 2 || idx >= 8) ? " span-half" : ""; // 2 + 3 + 3 + 2 = 10 balanced rows
    if (total % 3 === 1 && idx >= total - 4) return " span-half";
    if (total % 3 === 2 && idx >= total - 2) return " span-half";
    return "";
  }

  function renderCasesGrid() {
    filteredCases = activeBenchFilter === "All"
      ? [...DATA.cases]
      : DATA.cases.filter((c) => c.benchmark === activeBenchFilter);

    const grid = document.getElementById("case-grid");
    const total = filteredCases.length;
    grid.innerHTML = filteredCases
      .map((c, idx) => {
        const visual = c.image
          ? `<img src="${c.image}" alt="${c.title}" />`
          : `<div class="case-text-cover">
               <span class="case-text-badge">Text-Only Multi-Step Verification</span>
               <div class="case-text-quote">“${c.problem.slice(0, 155)}…”</div>
             </div>`;
        return `
          <article class="case-tile${tileSpanClass(idx, total)}" data-idx="${idx}" tabindex="0">
            <div class="case-visual">${visual}</div>
            <div class="case-meta">
              <div class="case-tags">
                <span class="case-bench">${dispBench(c.benchmark)}</span>
                <span class="case-err-tag">${c.errorMinor || ""}</span>
              </div>
              <h3 class="case-name">${c.title}</h3>
              <p class="case-blurb">${c.summary}</p>
              <span class="case-cta">Inspect diagnosis <span aria-hidden="true">→</span></span>
            </div>
          </article>`;
      })
      .join("");

    grid.querySelectorAll(".case-tile").forEach((card) => {
      const open = () => openCaseModal(Number(card.dataset.idx));
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function openCaseModal(idx) {
    activeCaseIndex = idx;
    activeModalTab = "explanation";
    renderModalContent();
    document.getElementById("case-modal").classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeCaseModal() {
    document.getElementById("case-modal").classList.remove("open");
    document.body.style.overflow = "";
  }

  function renderModalContent() {
    const c = filteredCases[activeCaseIndex];
    if (!c) return;

    document.getElementById("modal-kicker").textContent = `${dispBench(c.benchmark)} · ${c.errorMinor}`;
    document.getElementById("modal-case-title").textContent = c.title;

    const imgSection = c.image
      ? `<div class="case-img-box" id="modal-zoom-trigger">
           <img src="${c.image}" alt="${c.title}" />
           <span class="zoom-hint">Click to zoom ↗</span>
         </div>`
      : "";

    document.getElementById("modal-left").innerHTML = `
      ${imgSection}
      <div class="info-block">
        <div class="info-block-label">Problem</div>
        <pre>${c.problem}</pre>
      </div>
      <div class="info-block">
        <div class="info-block-label">Student Submission</div>
        <div style="font-weight:700;color:#B91C1C;margin-bottom:6px;">${c.studentAnswer}</div>
        <pre style="color:var(--ink-2);">${c.studentSteps}</pre>
      </div>
      <div class="info-block" style="border-color:#A7F3D0;background:#F4FDF8;">
        <div class="info-block-label" style="color:#047857;">Verified Solution</div>
        <pre>${c.correctAnswer}</pre>
      </div>`;

    const zoomEl = document.getElementById("modal-zoom-trigger");
    if (zoomEl) {
      zoomEl.addEventListener("click", () => {
        document.getElementById("lightbox-img").src = c.image;
        document.getElementById("img-lightbox").classList.add("open");
      });
    }
    renderModalRight(c);
  }

  function renderModalRight(c) {
    const right = document.getElementById("modal-right");
    const tabs = `
      <div class="modal-tabs">
        <button class="modal-tab${activeModalTab === "explanation" ? " active" : ""}" data-tab="explanation">Student Feedback</button>
        <button class="modal-tab${activeModalTab === "fivefield" ? " active" : ""}" data-tab="fivefield">Structured Diagnosis</button>
        <button class="modal-tab${activeModalTab === "precdu" ? " active" : ""}" data-tab="precdu">PRECDU Audit</button>
      </div>`;

    let body = "";
    if (activeModalTab === "explanation") {
      const exp = c.fiveField.student_explanation;
      body = `
        <div class="exp-card warn"><h4>What Went Wrong</h4><div>${exp.what_went_wrong}</div></div>
        <div class="exp-card"><h4>How to Solve It</h4><div>${exp.how_to_solve}</div></div>
        <div class="exp-card good"><h4>Final Answer</h4><div><strong>${exp.final_answer}</strong></div></div>
        <div class="exp-card check"><h4>Verification &amp; Prevention</h4><div>${exp.check}</div></div>`;
    } else if (activeModalTab === "fivefield") {
      const obj = {
        answer_status: c.fiveField.answer_status,
        observed_evidence: c.fiveField.observed_evidence,
        first_error: c.fiveField.first_error,
        correction: c.fiveField.correction,
        student_explanation: c.fiveField.student_explanation,
      };
      body = `<div class="json-box">${JSON.stringify(obj, null, 2)}</div>`;
    } else {
      const dimMap = Object.fromEntries(DATA.rubric.map((d) => [d.id, d]));
      const dimBoxes = ["U", "D", "C", "E", "R", "P"]
        .map((id) => {
          const d = dimMap[id];
          return `<div class="precdu-dim-box" style="border-color:${d.color};">
            <div style="font-size:11px;font-weight:700;color:${d.textColor};">${d.id} · ${d.name}</div>
            <div style="font-size:17px;font-weight:700;margin-top:2px;font-variant-numeric:tabular-nums;">${c.precdu.dims[id].toFixed(2)} <span style="font-size:11px;color:var(--muted);font-weight:400;">/ 4</span></div>
          </div>`;
        })
        .join("");

      const itemRows = DATA.rubric
        .flatMap((d) =>
          d.criteria.map((cr) => {
            const sc = c.precdu.items[cr.id];
            const segs = [1, 2, 3, 4]
              .map((lvl) => `<span class="score-seg" style="background:${lvl <= sc ? d.textColor : "#E2E8F0"};"></span>`)
              .join("");
            return `<div class="precdu-item-row">
              <span style="font-weight:700;color:${d.textColor};">${cr.id}</span>
              <div>
                <div style="font-size:11px;color:var(--ink-2);margin-bottom:2px;">${cr.name}</div>
                <div class="score-dots">${segs}</div>
              </div>
              <span style="font-weight:700;text-align:right;font-variant-numeric:tabular-nums;">${sc}/4</span>
            </div>`;
          })
        )
        .join("");

      body = `
        <div class="precdu-mini-grid">${dimBoxes}</div>
        <div class="info-block" style="background:#F8FAFF;border-color:#CFD9FF;">
          <div class="info-block-label" style="color:var(--brand);">Judge Audit Highlight</div>
          <div>${c.precdu.auditNote}</div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px 18px;margin-top:12px;">${itemRows}</div>`;
    }

    right.innerHTML = tabs + body;
    right.querySelectorAll(".modal-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeModalTab = btn.dataset.tab;
        renderModalRight(c);
      });
    });
  }

  document.getElementById("modal-close").addEventListener("click", closeCaseModal);
  document.getElementById("case-modal").addEventListener("click", (e) => {
    if (e.target.id === "case-modal") closeCaseModal();
  });
  document.getElementById("modal-prev").addEventListener("click", () => {
    activeCaseIndex = (activeCaseIndex - 1 + filteredCases.length) % filteredCases.length;
    renderModalContent();
  });
  document.getElementById("modal-next").addEventListener("click", () => {
    activeCaseIndex = (activeCaseIndex + 1) % filteredCases.length;
    renderModalContent();
  });
  document.getElementById("img-lightbox").addEventListener("click", () => {
    document.getElementById("img-lightbox").classList.remove("open");
  });
  document.getElementById("lightbox-close").addEventListener("click", (e) => {
    e.stopPropagation();
    document.getElementById("img-lightbox").classList.remove("open");
  });
  document.addEventListener("keydown", (e) => {
    const lightbox = document.getElementById("img-lightbox");
    if (e.key === "Escape" && lightbox.classList.contains("open")) {
      lightbox.classList.remove("open");
      return;
    }
    if (!document.getElementById("case-modal").classList.contains("open")) return;
    if (e.key === "Escape") {
      closeCaseModal();
    } else if (e.key === "ArrowLeft") {
      activeCaseIndex = (activeCaseIndex - 1 + filteredCases.length) % filteredCases.length;
      renderModalContent();
    } else if (e.key === "ArrowRight") {
      activeCaseIndex = (activeCaseIndex + 1) % filteredCases.length;
      renderModalContent();
    }
  });

  /* =========================================================================
     3. INTERACTIVE PRECDU WHEEL (Crisp Sans-Serif SVG + Dynamic Center Hub)
     ========================================================================= */
  let selectedCritId = "R2";

  function polar(r, deg) {
    const rad = ((deg - 90) * Math.PI) / 180;
    return [r * Math.cos(rad), r * Math.sin(rad)];
  }
  function arcPath(rIn, rOut, sDeg, eDeg) {
    const [x1, y1] = polar(rOut, sDeg);
    const [x2, y2] = polar(rOut, eDeg);
    const [x3, y3] = polar(rIn, eDeg);
    const [x4, y4] = polar(rIn, sDeg);
    const lg = eDeg - sDeg > 180 ? 1 : 0;
    return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${rOut} ${rOut} 0 ${lg} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} L ${x3.toFixed(2)} ${y3.toFixed(2)} A ${rIn} ${rIn} 0 ${lg} 0 ${x4.toFixed(2)} ${y4.toFixed(2)} Z`;
  }

  function findSelectedRubric() {
    for (const d of DATA.rubric) {
      const hit = d.criteria.find((c) => c.id === selectedCritId);
      if (hit) return { dim: d, crit: hit };
    }
    return { dim: DATA.rubric[4], crit: DATA.rubric[4].criteria[1] };
  }

  function renderRubricWheel() {
    const svg = document.getElementById("precdu-wheel");
    const wheelOrder = ["P", "R", "E", "C", "D", "U"];
    const dimMap = Object.fromEntries(DATA.rubric.map((d) => [d.id, d]));
    const { dim: activeDim } = findSelectedRubric();

    let html = `
      <defs>
        <filter id="wedge-shadow" x="-12%" y="-12%" width="124%" height="124%">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#0B1220" flood-opacity="0.12"/>
        </filter>
      </defs>
      <circle cx="0" cy="0" r="203" fill="none" stroke="#EEF2F7" stroke-width="1" stroke-dasharray="3 4"/>`;

    wheelOrder.forEach((dimId, dIdx) => {
      const dim = dimMap[dimId];
      const sD = -30 + dIdx * 60;
      const eD = sD + 60;
      const mD = (sD + eD) / 2;
      const isDimSel = dim.criteria.some((c) => c.id === selectedCritId);

      html += `<path class="wheel-wedge" data-crit="${dim.criteria[0].id}" d="${arcPath(66, 128, sD + 1, eD - 1)}" fill="${dim.color}" fill-opacity="${isDimSel ? "0.62" : "0.26"}" stroke="${isDimSel ? dim.textColor : "#CBD5E1"}" stroke-width="${isDimSel ? "1.6" : "0.8"}"/>`;
      const [dx, dy] = polar(97, mD);
      const normDeg = ((mD % 360) + 360) % 360;
      const rot = normDeg === 0 || normDeg === 180 ? 0 : (normDeg === 60 || normDeg === 240 ? 60 : -60);
      html += `<g transform="translate(${dx.toFixed(1)}, ${dy.toFixed(1)}) rotate(${rot})" pointer-events="none">`;
      html += `<text x="0" y="-5" text-anchor="middle" dominant-baseline="middle" font-family="Inter, -apple-system, sans-serif" font-size="9.4" font-weight="700" fill="${dim.textColor}">${dim.name}</text>`;
      html += `<text x="0" y="9" text-anchor="middle" dominant-baseline="middle" font-family="Inter, -apple-system, sans-serif" font-size="8.6" font-weight="600" fill="${dim.textColor}" opacity="0.82">${dim.weight}%</text>`;
      html += `</g>`;

      dim.criteria.forEach((cr, cIdx) => {
        const sC = sD + cIdx * 20;
        const eC = sC + 20;
        const mC = (sC + eC) / 2;
        const isSel = cr.id === selectedCritId;
        html += `<path class="wheel-wedge" data-crit="${cr.id}" d="${arcPath(133, 196, sC + 0.8, eC - 0.8)}" fill="${isSel ? dim.color : "#F8FAFC"}" fill-opacity="${isSel ? "0.92" : "1"}" stroke="${isSel ? dim.textColor : "#E2E8F0"}" stroke-width="${isSel ? "2" : "1"}"${isSel ? ' filter="url(#wedge-shadow)"' : ""}/>`;
        const [cx, cy] = polar(164.5, mC);
        html += `<text x="${cx.toFixed(1)}" y="${cy.toFixed(1)}" text-anchor="middle" dominant-baseline="middle" font-family="Inter, -apple-system, sans-serif" font-size="10.5" font-weight="${isSel ? "800" : "600"}" fill="${isSel ? "#0B1220" : dim.textColor}" pointer-events="none">${cr.id}</text>`;
      });
    });

    html += `<circle cx="0" cy="0" r="60" fill="#FFFFFF" stroke="${activeDim.color}" stroke-width="2"/>`;
    html += `<text x="0" y="-12" text-anchor="middle" font-family="Plus Jakarta Sans, Inter, -apple-system, sans-serif" font-size="16" font-weight="800" fill="#1829B5" letter-spacing="0.02em">PRECDU</text>`;
    html += `<text x="0" y="6" text-anchor="middle" font-family="Inter, -apple-system, sans-serif" font-size="10.5" font-weight="700" fill="${activeDim.textColor}">${selectedCritId} · ${activeDim.name}</text>`;
    html += `<text x="0" y="21" text-anchor="middle" font-family="Inter, -apple-system, sans-serif" font-size="8.2" font-weight="600" fill="#8C98AC">U→D→C→E→R→P</text>`;

    svg.innerHTML = html;
    svg.querySelectorAll(".wheel-wedge").forEach((el) => {
      el.addEventListener("click", () => {
        selectedCritId = el.dataset.crit;
        renderRubricWheel();
        renderRubricInspector();
      });
    });
  }

  function renderRubricInspector() {
    const { dim: curDim, crit: curCrit } = findSelectedRubric();
    const el = document.getElementById("rubric-inspector");
    el.innerHTML = `
      <div class="rubric-accent-bar" style="background:linear-gradient(90deg, ${curDim.textColor}, ${curDim.color});"></div>
      <span class="dim-kicker" style="background:${curDim.color}48;color:${curDim.textColor};">
        ${curDim.id} · ${curDim.name} · ${curDim.weight}% Weight
      </span>
      <h3>${curCrit.id} — ${curCrit.name}</h3>
      <p class="dim-desc">${curDim.desc}</p>

      <div class="sub-pills">
        ${curDim.criteria.map((c) => `<button class="sub-pill${c.id === curCrit.id ? " active" : ""}" data-crit="${c.id}">${c.id} · ${c.name}</button>`).join("")}
      </div>

      <div class="progression-grid">
        <div class="tier-card">
          <div class="tier-tag">Level 2 · Clear Baseline Anchor</div>
          <p>${curCrit.levels[2]}</p>
        </div>
        <div class="tier-card mastery">
          <div class="tier-tag">Level 4 · Deep Teaching Value</div>
          <p>${curCrit.levels[4]}</p>
        </div>
      </div>

      <div class="gates-bar">
        <div><span class="gate-pill">G1</span>${curCrit.g1}</div>
        <div><span class="gate-pill">G2</span>${curCrit.g2}</div>
      </div>
    `;

    el.querySelectorAll(".sub-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedCritId = btn.dataset.crit;
        renderRubricWheel();
        renderRubricInspector();
      });
    });
  }

  /* =========================================================================
     4. INTERACTIVE POST-TRAINING ARCHITECTURE SHOWCASE
     ========================================================================= */
  const TRAINING_MODULES = [
    {
      id: "sft",
      step: "01",
      eyebrow: "Grounding",
      tabTitle: "Evidence-First SFT",
      tabSub: "Vision-frozen LoRA adaptation over audited five-field schemas",
      headline: "Evidence-First Supervised Fine-Tuning",
      desc: "Preserves fine-grained visual perception of messy student handwriting while forcing the model to anchor visible evidence before localizing errors, computing verified remedies, and generating feedback.",
      highlights: [
        "<strong>Frozen Visual Perception:</strong> Locks ViT &amp; Aligner weights while attaching LoRA adapters across Transformer projections, keeping native <code>&lt;think&gt;</code> deliberation intact.",
        "<strong>Fact-Audited Data Curation:</strong> Independently verifies every sample into adopt, fact-anchored rewrite, or holdout partitions under assistant-only supervision.",
        "<strong>Causal Five-Field Schema:</strong> Enforces topological ordering from <code>observed_evidence</code> → <code>first_error</code> → <code>correction</code> → <code>student_explanation</code>."
      ],
      image: "assets/training/evidence_sft.png",
      caption: "Evidence-First LoRA SFT architecture: audited multimodal sample construction, frozen ViT/Aligner with LoRA on all linear layers, assistant-only loss masking, and causal five-field grounding.",
      curvesImage: "assets/figures/sft_training_curves.png",
      curvesTitle: "Stage 1 Training Dynamics · Single-Epoch Optimization",
      curvesCaption: "Validation loss converges smoothly from 0.319 to 0.266 (−16.8%) while diagnostic JSON token accuracy rises to 91.42% with bounded LoRA gradient norm (0.25–0.45)."
    },
    {
      id: "rl",
      step: "02",
      eyebrow: "Alignment",
      tabTitle: "HG-PRECDU-GRPO",
      tabSub: "Evidence-gated pedagogical RL with token-level asymmetric DAPO",
      headline: "Hierarchical Gated Reinforcement Learning",
      desc: "Replaces naive scalar rewards with a local dual-verifier and an anti-hallucination evidence gate — ensuring persuasive explanations earn zero positive credit unless factual grounding passes.",
      highlights: [
        "<strong>Anti-Hallucination Fact Gate:</strong> Blocks positive advantage on all pedagogical channels (D, E, R2, R3) whenever JSON integrity or factual status consistency fails.",
        "<strong>Deficit-Adaptive Multi-Channel Credit:</strong> Dynamically upweights lagging high-order tutoring skills (original-error verification R2 and transferable prevention R3).",
        "<strong>Annealed Curriculum &amp; Asymmetric DAPO:</strong> Gradually fades guided scaffolds into pure on-policy rollouts, optimized via token-level clipping [0.80, 1.28] with dual-LoRA KL control."
      ],
      image: "assets/training/hg_precdu_grpo.png",
      caption: "HG-PRECDU-GRPO reinforcement learning loop: scheduled mixed rollouts (4:2 → 6:0), dual local verification, fact-gated group advantage, and canonical-prompt token-level DAPO updates.",
      curvesImage: "assets/figures/rl_training_curves.png",
      curvesTitle: "Stage 2 Training Dynamics · 4 Curriculum Rounds (R0–R3)",
      curvesCaption: "Pure on-policy R2 (+32.9%) and R3 (+43.7%) climb steadily as hints anneal to 6:0, evidence-gate pass rate reaches 72.8%, and length truncation drops by −14.9 pp."
    },
    {
      id: "rsi",
      step: "03",
      eyebrow: "Iteration",
      tabTitle: "Harness-in-the-Loop RSI",
      tabSub: "Symbol-verified failure repair distilled back into standalone weights",
      headline: "Harness-in-the-Loop Data Recursive Self-Improvement",
      desc: "Closes the outer data flywheel by converting hard policy failures into SymPy-verified traces and paired frontier variants — then distilling the entire verification harness directly into standalone weights.",
      highlights: [
        "<strong>Visual Crop &amp; Symbolic Proof:</strong> Isolates fine-grained diagram/handwriting regions via <code>crop_zoom</code> and proves both error refutation and prevention rules inside a <code>SymPy</code> sandbox.",
        "<strong>Paired Frontier Contrast:</strong> Synthesizes matched buggy vs. valid-control responses over rotated, re-labeled scenes to prevent diagram shortcuts and false-error collapse.",
        "<strong>Zero Test-Time Tool Overhead:</strong> Mixes real anchors, repaired traces, and frontier pairs to update weights cleanly — deploying a stronger standalone policy with no external runtime tools."
      ],
      image: "assets/training/harness_rsi.png",
      caption: "Harness-in-the-Loop Data RSI cycle: failure mining, SymPy symbolic execution, paired buggy/control frontier synthesis, and anchor-mixed distillation back into standalone weights."
    }
  ];

  let activeTrainingId = "sft";

  function renderTrainingShowcase() {
    const tabsEl = document.getElementById("training-tabs");
    const stageEl = document.getElementById("training-stage");
    if (!tabsEl || !stageEl) return;

    tabsEl.innerHTML = TRAINING_MODULES.map((m) => `
      <button class="training-tab${m.id === activeTrainingId ? " active" : ""}" data-tid="${m.id}" role="tab" aria-selected="${m.id === activeTrainingId}">
        <div class="training-tab-top">
          <span class="training-tab-eyebrow">${m.eyebrow}</span>
          <span class="training-step-num">${m.step}</span>
        </div>
        <span class="training-tab-title">${m.tabTitle}</span>
        <span class="training-tab-sub">${m.tabSub}</span>
      </button>
    `).join("");

    tabsEl.querySelectorAll(".training-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTrainingId = btn.dataset.tid;
        renderTrainingShowcase();
      });
    });

    const cur = TRAINING_MODULES.find((m) => m.id === activeTrainingId) || TRAINING_MODULES[0];
    const curvesHTML = cur.curvesImage
      ? `<div class="training-curves-wrap">
           <div class="training-curves-label"><span>${cur.curvesTitle}</span></div>
           <div class="training-fig-frame" data-lightbox="${cur.curvesImage}" title="Click to inspect full resolution">
             <img src="${cur.curvesImage}" alt="${cur.curvesTitle}" />
             <div class="training-fig-caption">
               <span>${cur.curvesCaption}</span>
               <span class="training-zoom-pill">Full resolution ↗</span>
             </div>
           </div>
         </div>`
      : "";

    stageEl.innerHTML = `
      <div class="training-stage-head">
        <div>
          <h3>${cur.headline}</h3>
          <p>${cur.desc}</p>
        </div>
        <div class="training-highlights">
          ${cur.highlights.map((h) => `<div class="training-hl">${h}</div>`).join("")}
        </div>
      </div>
      <div class="training-fig-frame" data-lightbox="${cur.image}" title="Click to inspect full resolution">
        <img src="${cur.image}" alt="${cur.headline} diagram" />
        <div class="training-fig-caption">
          <span>${cur.caption}</span>
          <span class="training-zoom-pill">Full resolution ↗</span>
        </div>
      </div>
      ${curvesHTML}
    `;
  }

  /* =========================================================================
     5. EXPANDABLE ALIGNMENT FIGURE TOGGLE
     ========================================================================= */
  document.getElementById("toggle-audit-charts").addEventListener("click", () => {
    const drawer = document.getElementById("audit-charts-drawer");
    const open = drawer.classList.toggle("open");
    document.getElementById("toggle-audit-charts").setAttribute("aria-expanded", String(open));
    document.getElementById("audit-chevron").textContent = open ? "↑" : "↓";
  });

  /* Copy BibTeX */
  document.getElementById("copy-bib").addEventListener("click", () => {
    const text = document.getElementById("bibtex-code").textContent;
    const btn = document.getElementById("copy-bib");
    const done = () => {
      btn.textContent = "Copied ✓";
      setTimeout(() => (btn.textContent = "Copy BibTeX"), 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(done);
    } else {
      done();
    }
  });

  /* Initial Render */
  renderSpotlight();
  renderFullTable();
  renderCaseFilters();
  renderCasesGrid();
  renderRubricWheel();
  renderRubricInspector();
  renderTrainingShowcase();
})();
