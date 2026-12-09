// Shrimpy CS — Standalone Pages (Course Overview, IB Command Terms Dojo, Unit Games Arcade, Blueprints)
(function () {
  const P = (window.SHRIMPY_PAGES = {});

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function fmtBold(s) {
    return esc(s).replace(/\*\*([^*]+)\*\*/g, '<strong style="color:var(--primary);">$1</strong>');
  }

  // ==================== 1. COURSE OVERVIEW & ASSESSMENT WEIGHTINGS ====================
  P.renderCourseOverview = function (stage, app) {
    const syl = window.IBCS_SYLLABUS;
    const asmt = syl.assessment;
    const liveUnits = app.getLiveUnits ? app.getLiveUnits() : Object.values(window.IBCS_UNITS || {});
    const liveArcades = app.getLiveArcades ? app.getLiveArcades() : [];

    const unitCtas = liveUnits.map(u => {
      const label = liveUnits.length === 1
        ? `&#129504; Dive into Unit ${esc(u.code)} (Live)`
        : `&#129504; Unit ${esc(u.code)}: ${esc(u.title)}`;
      return `<button class="btn btn-primary" data-jump-unit="${esc(u.unitId)}">${label}</button>`;
    }).join("");

    const arcadeCtas = liveArcades.map(a =>
      `<button class="btn btn-accent" data-jump-arcade="${esc(a.unitId)}">&#127918; ${esc(a.code)} Games Arcade</button>`
    ).join("");

    stage.innerHTML = `
      <div class="shrimpy-banner">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;">
          <div>
            <span class="badge badge-coral">Welcome to Shrimpy CS</span>
            <h1 style="margin:6px 0 4px;font-size:26px;">IBDP Computer Science Studio</h1>
            <p style="margin:0;color:var(--text-muted);font-size:14.5px;">${esc(syl.brand.tagline)} Interactive labs, audited IB exam practice, Python sandboxes, and playable unit arcades.</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${unitCtas}
            ${arcadeCtas}
            <button class="btn btn-secondary" id="ov-jump-ct">&#127919; Command Terms Dojo</button>
          </div>
        </div>
      </div>

      <div class="card">
        <h3><span>&#9878; Assessment Weightings — SL vs. HL</span> <span class="badge badge-sl">External + Internal Assessment</span></h3>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:18px;">
          <div>
            <div style="font-weight:800;font-size:14px;margin-bottom:4px;">Standard Level (SL · ${asmt.slTotalHours} Hours)</div>
            <div class="weight-bar">
              ${asmt.sl.map(c => `<div class="weight-seg" style="width:${c.weight}%;background:${c.color};" title="${esc(c.component)}">${c.weight}%</div>`).join("")}
            </div>
            <table class="data-table" style="margin-top:8px;">
              <thead><tr><th>Component</th><th>Time</th><th>Marks</th><th>Weight</th></tr></thead>
              <tbody>
                ${asmt.sl.map(c => `<tr><td><strong>${esc(c.component)}</strong><div style="font-size:11.5px;color:var(--text-muted);">${esc(c.covers)}</div></td><td>${esc(c.duration)}</td><td>${c.marks}</td><td><strong>${c.weight}%</strong></td></tr>`).join("")}
              </tbody>
            </table>
          </div>
          <div>
            <div style="font-weight:800;font-size:14px;margin-bottom:4px;">Higher Level (HL · ${asmt.hlTotalHours} Hours)</div>
            <div class="weight-bar">
              ${asmt.hl.map(c => `<div class="weight-seg" style="width:${c.weight}%;background:${c.color};" title="${esc(c.component)}">${c.weight}%</div>`).join("")}
            </div>
            <table class="data-table" style="margin-top:8px;">
              <thead><tr><th>Component</th><th>Time</th><th>Marks</th><th>Weight</th></tr></thead>
              <tbody>
                ${asmt.hl.map(c => `<tr><td><strong>${esc(c.component)}</strong><div style="font-size:11.5px;color:var(--text-muted);">${esc(c.covers)}</div></td><td>${esc(c.duration)}</td><td>${c.marks}</td><td><strong>${c.weight}%</strong></td></tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="card">
        <h3><span>&#128187; Internal Assessment (The Computational Solution)</span> <span class="badge badge-coral">30 Marks · 35 Hours · &le;2,000 Words · &le;5-Min Video</span></h3>
        <table class="data-table">
          <thead><tr><th>Criterion</th><th>Focus</th><th>Marks</th><th>What Examiners Look For</th></tr></thead>
          <tbody>
            ${asmt.iaCriteria.map(cr => `<tr><td><strong>${esc(cr.code)}</strong></td><td>${esc(cr.name)}</td><td><strong>${cr.marks}</strong></td><td>${esc(cr.desc)}</td></tr>`).join("")}
          </tbody>
        </table>
      </div>

      <div class="card">
        <h3><span>&#128506; Full Course Roadmap (Themes A &amp; B)</span> <span class="badge badge-auto">Click Any Unit</span></h3>
        ${syl.themes.map(th => `
          <div style="font-size:12px;font-weight:800;text-transform:uppercase;color:var(--text-light);margin:10px 0 8px;">${esc(th.title)}</div>
          <div class="blueprint-grid" style="margin-bottom:14px;">
            ${th.units.map(u => {
              const live = app.isUnitLive ? app.isUnitLive(u.id) : !!(window.IBCS_UNITS && window.IBCS_UNITS[u.id]);
              return `
                <div class="blueprint-card" style="cursor:pointer;border-color:${live ? "var(--primary)" : "var(--border)"};" data-open-unit="${esc(u.id)}">
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                    <span class="topic-code-pill" style="background:${live ? "var(--primary)" : "var(--ocean)"};">${esc(u.code)}</span>
                    <span class="unit-status-badge ${live ? "status-live" : "status-blueprint"}">${live ? "LIVE" : "ROADMAP"}</span>
                  </div>
                  <div style="font-weight:800;font-size:14.5px;margin-bottom:3px;">${esc(u.title)}</div>
                  <div style="font-size:12px;color:var(--text-light);margin-bottom:6px;">${esc(u.hours)}</div>
                  <div style="font-size:12.5px;color:var(--text-muted);">${esc(u.guidingQuestion)}</div>
                </div>`;
            }).join("")}
          </div>`).join("")}
      </div>

      <div class="card">
        <h3><span>&#9201; Recommended Teaching Hours Breakdown</span></h3>
        <table class="data-table">
          <thead><tr><th>Syllabus Component</th><th>SL Hours</th><th>HL Hours</th></tr></thead>
          <tbody>
            ${asmt.hoursBreakdown.map(h => `<tr><td>${esc(h.area)}</td><td>${h.sl ? h.sl + " h" : "—"}</td><td>${h.hl} h</td></tr>`).join("")}
            <tr style="background:var(--surface-alt);font-weight:800;"><td>Total Recommended Course Hours</td><td>${asmt.slTotalHours} h</td><td>${asmt.hlTotalHours} h</td></tr>
          </tbody>
        </table>
      </div>`;

    stage.querySelectorAll("[data-jump-unit]").forEach(btn => btn.onclick = () => {
      const uid = btn.dataset.jumpUnit;
      const unit = window.IBCS_UNITS && window.IBCS_UNITS[uid];
      if (unit && unit.topics && unit.topics.length) app.openTopic(uid, unit.topics[0].id);
    });
    stage.querySelectorAll("[data-jump-arcade]").forEach(btn => btn.onclick = () => {
      app.openArcade(btn.dataset.jumpArcade);
    });
    stage.querySelector("#ov-jump-ct").onclick = () => app.openCommandTerms();
    stage.querySelectorAll("[data-open-unit]").forEach(el => el.onclick = () => {
      const uid = el.dataset.openUnit;
      const unit = window.IBCS_UNITS && window.IBCS_UNITS[uid];
      if (unit && unit.topics && unit.topics.length) app.openTopic(uid, unit.topics[0].id);
      else app.openBlueprint(uid);
    });
  };

  // ==================== 2. IB COMMAND TERMS DOJO ====================
  P.renderCommandTermsDojo = function (stage, app) {
    const ct = window.IBCS_COMMAND_TERMS;
    let subTab = "ref", aoFilter = "ALL", searchQ = "";

    function draw() {
      const filtered = ct.terms.filter(t => {
        const aoOk = aoFilter === "ALL" || String(t.ao) === aoFilter;
        const qOk = !searchQ || t.term.toLowerCase().includes(searchQ) || t.def.toLowerCase().includes(searchQ);
        return aoOk && qOk;
      });

      stage.innerHTML = `
        <div class="shrimpy-banner">
          <span class="badge badge-coral">IB Examiner Toolkit</span>
          <h1 style="margin:6px 0 4px;font-size:24px;">&#127919; IBDP Command Terms Dojo</h1>
          <p style="margin:0;color:var(--text-muted);font-size:14px;">${esc(ct.intro)}</p>
        </div>

        <div class="tab-bar">
          <button class="tab-btn ${subTab === "ref" ? "active" : ""}" data-ct-tab="ref">&#128214; Reference Guide (21 Terms)</button>
          <button class="tab-btn ${subTab === "fc" ? "active" : ""}" data-ct-tab="fc">&#128196; Flip Flashcards</button>
          <button class="tab-btn ${subTab === "match" ? "active" : ""}" data-ct-tab="match">&#129513; Match-Up Arena</button>
          <button class="tab-btn ${subTab === "quiz" ? "active" : ""}" data-ct-tab="quiz">&#10067; Command Term Quiz</button>
        </div>
        <div id="ct-body"></div>`;

      stage.querySelectorAll("[data-ct-tab]").forEach(b => b.onclick = () => { subTab = b.dataset.ctTab; draw(); });
      const body = stage.querySelector("#ct-body");

      if (subTab === "ref") {
        body.innerHTML = `
          <div class="exam-tip-box" style="margin-bottom:14px;">
            <strong>&#129424; Shrimpy's Golden IB Examiner Rules:</strong>
            <ul style="margin:6px 0 0;padding-left:18px;">
              ${ct.examinerRules.map(r => `<li style="margin-bottom:4px;">${esc(r)}</li>`).join("")}
            </ul>
          </div>
          <div class="card">
            <div class="sim-controls" style="justify-content:space-between;">
              <div class="pill-tabs" style="margin:0;">
                ${["ALL", "1", "2", "3"].map(a => `<button class="pill-tab ${aoFilter === a ? "active" : ""}" data-ao="${a}">${a === "ALL" ? "All AOs (21)" : "AO" + a}</button>`).join("")}
              </div>
              <input type="search" id="ct-search" class="search-input" style="max-width:260px;" placeholder="Filter command terms..." value="${esc(searchQ)}"/>
            </div>
            <table class="data-table">
              <thead><tr><th>Command Term</th><th>AO</th><th>Official IB Definition</th><th>Shrimpy Exam Decoder &amp; CS Example</th></tr></thead>
              <tbody>
                ${filtered.map(t => `
                  <tr>
                    <td><strong style="font-size:14px;color:var(--primary);">${esc(t.term)}</strong></td>
                    <td><span class="badge badge-ao${t.ao}">AO${t.ao}</span></td>
                    <td>${esc(t.def)}</td>
                    <td>
                      <div style="font-size:12.5px;margin-bottom:4px;"><strong>Tip:</strong> ${esc(t.shrimpyTip)}</div>
                      <div style="font-size:12px;color:var(--text-muted);font-style:italic;">${fmtBold(t.example)}</div>
                    </td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>`;
        body.querySelectorAll("[data-ao]").forEach(b => b.onclick = () => { aoFilter = b.dataset.ao; draw(); });
        const inp = body.querySelector("#ct-search");
        inp.oninput = e => { searchQ = e.target.value.trim().toLowerCase(); draw(); const n = stage.querySelector("#ct-search"); if (n) { n.focus(); n.setSelectionRange(n.value.length, n.value.length); } };
      } else if (subTab === "fc") {
        const cards = ct.terms.map(t => ({
          front: `${t.term} (AO${t.ao})`,
          back: t.def
        }));
        window.SHRIMPY_WIDGETS.renderFlashcards(body, cards, () => app.awardXp("ct_flashcards", 25, "Command Term Flashcards Mastered (+25 XP)!"));
      } else if (subTab === "match") {
        const pick8 = [...ct.terms].sort(() => Math.random() - 0.5).slice(0, 6).map(t => ({ term: t.term, def: t.def }));
        window.SHRIMPY_WIDGETS.renderMatcher(body, pick8, () => app.awardXp("ct_match_" + Date.now(), 15, "Command Term Match-Up Cleared (+15 XP)!"), "Command Term Match-Up (6 Random Terms)");
        const again = document.createElement("button");
        again.className = "btn btn-secondary";
        again.textContent = "Deal 6 New Command Terms";
        again.onclick = () => draw();
        body.appendChild(again);
      } else {
        window.SHRIMPY_WIDGETS.renderQuickQA(body, ct.quiz, () => app.awardXp("ct_quiz", 30, "Command Term Quiz Aced (+30 XP)!"), "IB Command Term Scenario Quiz");
      }
    }
    draw();
  };

  // ==================== 3. MODULAR UNIT GAMES ARCADE ====================
  P.renderGamesArcade = function (stage, unitId, app) {
    const pack = window.IBCS_GAMES && window.IBCS_GAMES[unitId];
    if (!pack) {
      stage.innerHTML = `<div class="card"><h3>Games Arcade Coming Soon</h3><p>Unit ${esc(unitId)} games will plug in cleanly via <code>games/games-${esc(unitId.toLowerCase())}.js</code>.</p></div>`;
      return null;
    }
    let activeIdx = 0;
    let cleanup = null;

    function mountCurrent() {
      if (cleanup) { cleanup(); cleanup = null; }
      const g = pack.games[activeIdx];
      stage.innerHTML = `
        <div class="shrimpy-banner">
          <span class="badge badge-coral">&#127918; Unit ${esc(unitId)} Arcade</span>
          <h1 style="margin:6px 0 4px;font-size:24px;">${esc(pack.title)}</h1>
          <p style="margin:0;color:var(--text-muted);font-size:14px;">${esc(pack.subtitle)}</p>
        </div>
        <div class="tab-bar">
          ${pack.games.map((gm, i) => `
            <button class="tab-btn ${i === activeIdx ? "active" : ""}" data-gi="${i}">
              ${esc(gm.name)} <span class="badge badge-sl" style="background:rgba(255,255,255,0.22);color:inherit;">${esc(gm.badge)}</span>
            </button>`).join("")}
        </div>
        <div class="card">
          <p class="muted-sm" style="margin:0 0 14px;">${esc(g.desc)}</p>
          <div id="arcade-stage"></div>
        </div>`;
      stage.querySelectorAll("[data-gi]").forEach(b => b.onclick = () => { activeIdx = +b.dataset.gi; mountCurrent(); });
      cleanup = g.mount(stage.querySelector("#arcade-stage"), {
        getHighScore: (key) => app.getArcadeHigh(key),
        recordScore: (key, val, xp) => app.recordArcadeScore(key, val, xp)
      }) || null;
    }
    mountCurrent();
    return () => { if (cleanup) cleanup(); };
  };

  // ==================== 4. BLUEPRINT UNIT PAGE ====================
  P.renderBlueprintUnit = function (stage, unit) {
    stage.innerHTML = `
      <div class="topic-hero">
        <div class="topic-hero-top">
          <span class="topic-code-pill">${esc(unit.code)}</span>
          <span class="unit-status-badge status-blueprint">Course Roadmap · ${esc(unit.hours)}</span>
        </div>
        <h1 class="topic-title">${esc(unit.title)}</h1>
        <p class="topic-statement"><strong>Guiding Question:</strong> ${esc(unit.guidingQuestion)}</p>
      </div>
      <div class="card">
        <h3>Planned Syllabus Coverage</h3>
        <ul style="margin:0;padding-left:18px;">
          ${(unit.plannedSubtopics || []).map(s => `<li style="margin-bottom:6px;"><strong>${esc(s.code)}:</strong> ${esc(s.name)}</li>`).join("")}
        </ul>
      </div>
      <div class="card">
        <h3>Planned Interactive Labs &amp; Unit Games</h3>
        <div class="blueprint-grid">
          ${(unit.plannedLabs || []).map(l => `<div class="blueprint-card"><strong>&#128300; ${esc(l)}</strong><p class="muted-sm">Modular plug-in ready when <code>content/${esc(unit.id.toLowerCase())}.js</code> is added.</p></div>`).join("")}
        </div>
      </div>`;
  };
})();
