// Shrimpy CS — Core App Controller, State, Mastery & Shrimpy XP Engine
(function () {
  const STORE_KEY = "shrimpy_cs_v2_state";

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function fmt(str) {
    if (window.SHRIMPY_WIDGETS && typeof window.SHRIMPY_WIDGETS.formatInlineText === "function") {
      return window.SHRIMPY_WIDGETS.formatInlineText(str);
    }
    return esc(str)
      .replace(/`([^`\n]+)`/g, '<code class="inline-code">$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong class="cmd-bold">$1</strong>')
      .replace(/\r?\n/g, "<br/>");
  }

  function loadState() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
      return {
        xp: raw.xp || 0,
        xpEvents: raw.xpEvents || {},
        progress: raw.progress || {},       // { "A4.1.1": { sim: bool, prac: bool, py: bool, exam: bool, exp: [idx] } }
        examScores: raw.examScores || {},   // { "A4.1.1-Q1": earned }
        arcadeBest: raw.arcadeBest || {}    // { "a4_paradigm_dash": score }
      };
    } catch {
      return { xp: 0, xpEvents: {}, progress: {}, examScores: {}, arcadeBest: {} };
    }
  }

  let state = loadState();
  function saveState() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch {}
  }

  // ==================== MULTI-UNIT AUTO-DISCOVERY ====================
  function isUnitLive(uid) {
    return !!(window.IBCS_UNITS && window.IBCS_UNITS[uid] && Array.isArray(window.IBCS_UNITS[uid].topics) && window.IBCS_UNITS[uid].topics.length > 0);
  }

  function hasUnitArcade(uid) {
    return !!(window.IBCS_GAMES && window.IBCS_GAMES[uid] && Array.isArray(window.IBCS_GAMES[uid].games) && window.IBCS_GAMES[uid].games.length > 0);
  }

  function getLiveUnits() {
    const ordered = [];
    const seen = new Set();
    if (window.IBCS_SYLLABUS && Array.isArray(window.IBCS_SYLLABUS.themes)) {
      window.IBCS_SYLLABUS.themes.forEach(th => {
        (th.units || []).forEach(u => {
          if (isUnitLive(u.id)) {
            ordered.push(window.IBCS_UNITS[u.id]);
            seen.add(u.id);
          }
        });
      });
    }
    Object.keys(window.IBCS_UNITS || {}).forEach(uid => {
      if (!seen.has(uid) && isUnitLive(uid)) {
        ordered.push(window.IBCS_UNITS[uid]);
        seen.add(uid);
      }
    });
    return ordered;
  }

  function getLiveArcades() {
    const ordered = [];
    const seen = new Set();
    if (window.IBCS_SYLLABUS && Array.isArray(window.IBCS_SYLLABUS.themes)) {
      window.IBCS_SYLLABUS.themes.forEach(th => {
        (th.units || []).forEach(u => {
          if (hasUnitArcade(u.id)) {
            ordered.push({ unitId: u.id, code: u.code || u.id, title: u.title || u.id, pack: window.IBCS_GAMES[u.id] });
            seen.add(u.id);
          }
        });
      });
    }
    Object.keys(window.IBCS_GAMES || {}).forEach(uid => {
      if (!seen.has(uid) && hasUnitArcade(uid)) {
        ordered.push({ unitId: uid, code: uid, title: uid, pack: window.IBCS_GAMES[uid] });
        seen.add(uid);
      }
    });
    return ordered;
  }

  function getGameScoreKey(unitId, g) {
    return g.scoreKey || `${unitId.toLowerCase()}_${String(g.id || "game").replace(/-/g, "_")}`;
  }

  function copyText(text, onDone) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onDone).catch(() => fallbackCopy(text, onDone));
    } else {
      fallbackCopy(text, onDone);
    }
  }

  function fallbackCopy(text, onDone) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      if (onDone) onDone();
    } catch {}
  }

  const initialUnits = getLiveUnits();
  const initialUnit = initialUnits[0] || null;
  const initialOpen = {};
  initialUnits.forEach(u => { initialOpen[u.unitId] = true; });

  const app = {
    view: "overview",       // "overview" | "command-terms" | "topic" | "arcade" | "blueprint"
    unitId: initialUnit ? initialUnit.unitId : "A4",
    topicId: initialUnit && initialUnit.topics[0] ? initialUnit.topics[0].id : "A4.1.1",
    activeTab: "simulation",
    levelFilter: "ALL",
    searchQuery: "",
    openUnits: initialOpen,
    openSubtopics: {},
    activeCleanup: null
  };

  function cleanupView() {
    if (app.activeCleanup) { app.activeCleanup(); app.activeCleanup = null; }
  }

  function getRank(xp) {
    const ranks = window.IBCS_SYLLABUS.brand.ranks;
    let cur = ranks[0], next = ranks[1] || null;
    for (let i = 0; i < ranks.length; i++) {
      if (xp >= ranks[i].minXp) { cur = ranks[i]; next = ranks[i + 1] || null; }
    }
    return { cur, next };
  }

  function toast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.remove("hidden");
    clearTimeout(toast._tm);
    toast._tm = setTimeout(() => t.classList.add("hidden"), 2600);
  }

  function awardXp(eventKey, amount, msg) {
    if (state.xpEvents[eventKey]) return;
    state.xpEvents[eventKey] = true;
    state.xp += amount;
    saveState();
    updateTopStats();
    if (msg) toast(msg);
  }

  function getTopicProg(tid) {
    if (!state.progress[tid]) state.progress[tid] = { sim: false, prac: false, py: false, exam: false, exp: [] };
    return state.progress[tid];
  }

  function topicMasteryStats(topic) {
    const p = getTopicProg(topic.id);
    const tabs = topic.tabs || {};
    const needed = [];
    if (tabs.simulation) needed.push(p.sim);
    if (tabs.practice) needed.push(p.prac);
    if (tabs.pythonLab) needed.push(p.py);
    if (tabs.examPractice) needed.push(p.exam);
    const done = needed.filter(Boolean).length;
    return { done, total: needed.length };
  }

  function globalMasteryPct() {
    const units = getLiveUnits();
    if (!units.length) return 0;
    let d = 0, t = 0;
    units.forEach(unit => {
      unit.topics.forEach(top => {
        if (app.levelFilter !== "ALL" && top.level !== app.levelFilter) return;
        const st = topicMasteryStats(top);
        d += st.done; t += st.total;
      });
    });
    return t ? Math.round((d / t) * 100) : 0;
  }

  function updateTopStats() {
    const pct = globalMasteryPct();
    document.getElementById("global-xp-text").textContent = state.xp + " XP";
    document.getElementById("global-progress-text").textContent = pct + "% Mastery";
    document.getElementById("global-progress-fill").style.width = pct + "%";
  }

  // ==================== SIDEBAR NAVIGATION ====================
  function renderSidebar() {
    const nav = document.getElementById("course-nav");
    const syl = window.IBCS_SYLLABUS;
    const q = app.searchQuery.toLowerCase();

    let html = `
      <button class="nav-special-btn ${app.view === "overview" ? "active" : ""}" id="nav-overview">
        <span>&#127968; Course Overview &amp; Weights</span>
        <span class="badge badge-coral">Home</span>
      </button>
      <button class="nav-special-btn ${app.view === "command-terms" ? "active" : ""}" id="nav-ct">
        <span>&#127919; IB Command Terms Dojo</span>
        <span class="badge badge-ao2">21</span>
      </button>`;

    syl.themes.forEach(theme => {
      html += `<div class="theme-heading">${esc(theme.title)}</div>`;
      theme.units.forEach(u => {
        const isLive = isUnitLive(u.id);
        const isOpen = !!app.openUnits[u.id] || (q.length > 0 && isLive);
        html += `<div class="unit-group ${isOpen ? "is-open" : ""}">
          <button class="unit-header-btn" data-toggle-unit="${u.id}">
            <span>${esc(u.code)} · ${esc(u.title)}</span>
            <span class="unit-status-badge ${isLive ? "status-live" : "status-blueprint"}">${isLive ? "LIVE" : "MAP"}</span>
          </button>`;

        if (isLive) {
          const unitData = window.IBCS_UNITS[u.id];
          const grouped = {};
          unitData.topics.forEach(top => {
            if (app.levelFilter !== "ALL" && top.level !== app.levelFilter) return;
            if (q && !(top.id.toLowerCase().includes(q) || top.title.toLowerCase().includes(q) || top.statement.toLowerCase().includes(q))) return;
            const grpName = top.subtopicGroup || `${u.code} Topics`;
            if (!grouped[grpName]) grouped[grpName] = [];
            grouped[grpName].push(top);
          });
          html += `<div class="unit-topics">`;
          Object.entries(grouped).forEach(([grp, list]) => {
            const subKey = `${u.id}::${grp}`;
            const hasActiveTopic = app.view === "topic" && list.some(t => t.id === app.topicId);
            const isSubOpen = !!app.openSubtopics[subKey] || q.length > 0;
            html += `<div class="subtopic-group ${isSubOpen ? "is-open" : ""}">
              <button class="subtopic-toggle-btn ${hasActiveTopic ? "has-active" : ""}" data-toggle-subtopic="${esc(subKey)}" aria-expanded="${isSubOpen ? "true" : "false"}">
                <span class="subtopic-toggle-left">
                  <span class="subtopic-chevron" aria-hidden="true">${isSubOpen ? "&#9662;" : "&#9656;"}</span>
                  <span class="subtopic-name">${esc(grp)}</span>
                </span>
                <span class="subtopic-count">${list.length}</span>
              </button>
              <div class="subtopic-list">`;
            list.forEach(top => {
              const st = topicMasteryStats(top);
              const isActive = app.view === "topic" && app.topicId === top.id;
              html += `
                <button class="topic-btn ${isActive ? "active" : ""}" data-open-topic="${top.id}" data-unit="${u.id}">
                  <div class="topic-btn-left">
                    <div class="topic-code-row">
                      <span>${esc(top.id)}</span>
                      <span class="badge ${top.level === "SL" ? "badge-sl" : "badge-hl"}">${top.level}</span>
                    </div>
                    <div class="topic-short-title">${esc(top.shortTitle)}</div>
                  </div>
                  <div class="mastery-dots" title="${st.done}/${st.total} tabs completed">
                    ${Array.from({ length: st.total }, (_, i) => `<span class="m-dot ${i < st.done ? "done" : ""}"></span>`).join("")}
                  </div>
                </button>`;
            });
            html += `</div></div>`;
          });
          if (hasUnitArcade(u.id)) {
            const gameCount = window.IBCS_GAMES[u.id].games.length;
            html += `
              <button class="topic-btn arcade-link ${app.view === "arcade" && app.unitId === u.id ? "active" : ""}" data-open-arcade="${u.id}">
                <div class="topic-btn-left">
                  <div class="topic-code-row">&#127918; ${esc(u.code)} Games Arcade</div>
                  <div class="topic-short-title">${gameCount} Playable Revision Mini-Game${gameCount === 1 ? "" : "s"}</div>
                </div>
                <span class="unit-status-badge status-arcade">PLAY</span>
              </button>`;
          }
          html += `</div>`;
        }
        html += `</div>`;
      });
    });

    nav.innerHTML = html;

    nav.querySelector("#nav-overview").onclick = () => openOverview();
    nav.querySelector("#nav-ct").onclick = () => openCommandTerms();
    nav.querySelectorAll("[data-toggle-unit]").forEach(b => b.onclick = () => {
      const uid = b.dataset.toggleUnit;
      if (isUnitLive(uid)) {
        app.openUnits[uid] = !app.openUnits[uid];
        renderSidebar();
      } else {
        openBlueprint(uid);
      }
    });
    nav.querySelectorAll("[data-toggle-subtopic]").forEach(b => b.onclick = () => {
      const sk = b.dataset.toggleSubtopic;
      app.openSubtopics[sk] = !app.openSubtopics[sk];
      renderSidebar();
    });
    nav.querySelectorAll("[data-open-topic]").forEach(b => b.onclick = () => {
      openTopic(b.dataset.unit, b.dataset.openTopic);
      document.getElementById("sidebar").classList.remove("open");
    });
    nav.querySelectorAll("[data-open-arcade]").forEach(b => b.onclick = () => {
      openArcade(b.dataset.openArcade);
      document.getElementById("sidebar").classList.remove("open");
    });
  }

  // ==================== TOPIC RENDERER & RIGHT PANEL ====================
  function renderExplainer(topic) {
    const panel = document.getElementById("explainer-panel");
    const ex = topic.explainer || {};
    const compares = ex.codeCompare
      ? (Array.isArray(ex.codeCompare) ? ex.codeCompare : [ex.codeCompare]).filter(c => c && (c.python || c.java))
      : [];

    const codeCompareHtml = compares.length ? `
      <div class="explainer-section">
        <div class="explainer-label">&#128187; Syntax Reference (Python | Java)</div>
        ${compares.map((item, idx) => {
          const hasPy = !!item.python;
          const hasJava = !!item.java;
          const defaultLang = hasPy ? "python" : "java";
          const initialCode = defaultLang === "python" ? item.python : item.java;
          return `
            <div class="code-compare-card" data-cc-idx="${idx}" data-cc-lang="${defaultLang}">
              <div class="code-compare-head">
                <span class="code-compare-title">${esc(item.title || "Code Pattern")}</span>
                <div class="code-compare-actions">
                  <div class="code-lang-tabs" role="tablist">
                    ${hasPy ? `<button type="button" class="code-lang-btn ${defaultLang === "python" ? "active" : ""}" data-cc-set="python">Python</button>` : ""}
                    ${hasJava ? `<button type="button" class="code-lang-btn ${defaultLang === "java" ? "active" : ""}" data-cc-set="java">Java</button>` : ""}
                  </div>
                  <button type="button" class="code-copy-btn" data-cc-copy>Copy</button>
                </div>
              </div>
              <pre class="code-compare-pre">${esc(initialCode)}</pre>
              ${item.note ? `<div class="code-compare-note">${fmt(item.note)}</div>` : ""}
            </div>`;
        }).join("")}
      </div>` : "";

    panel.innerHTML = `
      <div class="explainer-section">
        <div class="explainer-label">&#129424; Shrimpy's Plain-English Intuition</div>
        <div class="intuition-box">${fmt(ex.intuition)}</div>
      </div>
      ${codeCompareHtml}
      <div class="explainer-section">
        <div class="explainer-label">&#128204; Key Syllabus Takeaways</div>
        <ul style="margin:0;padding-left:17px;font-size:13px;color:var(--text-muted);">
          ${(ex.keyPoints || []).map(k => `<li style="margin-bottom:6px;">${fmt(k)}</li>`).join("")}
        </ul>
      </div>
      <div class="explainer-section">
        <div class="explainer-label">&#9888; IB Examiner Tip</div>
        <div class="exam-tip-box">${fmt(ex.examTip)}</div>
      </div>
      <div class="explainer-section">
        <div class="explainer-label">&#128218; Essential Vocabulary</div>
        ${(ex.vocab || []).map(v => `<div class="vocab-card"><div class="vocab-term">${esc(v.term)}</div><div class="vocab-def">${fmt(v.def)}</div></div>`).join("")}
      </div>`;

    panel.querySelectorAll(".code-compare-card").forEach(card => {
      const idx = +card.dataset.ccIdx;
      const item = compares[idx];
      const pre = card.querySelector(".code-compare-pre");
      const copyBtn = card.querySelector("[data-cc-copy]");

      card.querySelectorAll("[data-cc-set]").forEach(btn => {
        btn.onclick = () => {
          const lang = btn.dataset.ccSet;
          card.dataset.ccLang = lang;
          card.querySelectorAll("[data-cc-set]").forEach(b => b.classList.toggle("active", b === btn));
          pre.textContent = lang === "python" ? (item.python || "") : (item.java || "");
        };
      });

      if (copyBtn) {
        copyBtn.onclick = () => {
          const lang = card.dataset.ccLang || "python";
          const txt = lang === "python" ? (item.python || "") : (item.java || "");
          copyText(txt, () => {
            copyBtn.textContent = "Copied!";
            toast(`Copied ${lang === "python" ? "Python" : "Java"} snippet!`);
            setTimeout(() => { copyBtn.textContent = "Copy"; }, 1400);
          });
        };
      }
    });
  }

  function renderTopicStage() {
    cleanupView();
    document.body.classList.remove("wide-stage");
    const unit = window.IBCS_UNITS[app.unitId];
    if (!unit || !unit.topics || !unit.topics.length) {
      openOverview();
      return;
    }
    const topic = unit.topics.find(t => t.id === app.topicId) || unit.topics[0];
    app.topicId = topic.id;
    const tabs = topic.tabs || {};
    if (!tabs[app.activeTab]) {
      const order = ["simulation", "practice", "pythonLab", "examPractice"];
      app.activeTab = order.find(k => tabs[k]) || "simulation";
    }

    document.getElementById("header-unit-label").textContent = `${unit.code} ${unit.title} · ${topic.id}`;
    renderExplainer(topic);

    const p = getTopicProg(topic.id);
    const stage = document.getElementById("main-stage");
    const qCount = (topic.examQuestions || []).length;
    const tabDefs = [
      { id: "simulation", label: "Interactive Lab", icon: "&#128300;", done: p.sim },
      { id: "practice", label: "Practice & Check", icon: "&#9989;", done: p.prac },
      { id: "pythonLab", label: "Python Lab", icon: "&#128013;", done: p.py },
      { id: "examPractice", label: `IB Exam Suite (${qCount} Qs)`, icon: "&#128221;", done: p.exam }
    ];

    stage.innerHTML = `
      <div class="topic-hero">
        <div class="topic-hero-top">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="topic-code-pill">${esc(topic.id)}</span>
            <span class="badge ${topic.level === "SL" ? "badge-sl" : "badge-hl"}">${topic.level}</span>
            <span style="font-size:12px;color:var(--text-light);font-weight:600;">${esc(topic.subtopicGroup)}</span>
          </div>
          <div style="display:flex;gap:6px;">
            <button class="btn btn-sm btn-secondary" id="btn-prev-topic">&larr; Prev</button>
            <button class="btn btn-sm btn-secondary" id="btn-next-topic">Next &rarr;</button>
          </div>
        </div>
        <h1 class="topic-title">${esc(topic.title)}</h1>
        <p class="topic-statement">${esc(topic.statement)}</p>
      </div>

      <div class="tab-bar">
        ${tabDefs.map(td => {
          const enabled = !!tabs[td.id];
          const reason = (topic.disabledReasons && topic.disabledReasons[td.id]) || "Not required for this topic";
          return `<button class="tab-btn ${app.activeTab === td.id ? "active" : ""} ${!enabled ? "tab-disabled" : ""}" data-tab="${td.id}" ${!enabled ? `disabled title="${esc(reason)}"` : ""}>
            <span>${td.icon}</span> ${td.label}
            ${!enabled ? '<span class="tab-na-pill">N/A</span>' : `<span class="tab-check ${td.done ? "done" : ""}">${td.done ? "&#10003;" : ""}</span>`}
          </button>`;
        }).join("")}
      </div>
      <div id="tab-content"></div>`;

    const allTopics = unit.topics;
    const curIdx = allTopics.findIndex(t => t.id === topic.id);
    stage.querySelector("#btn-prev-topic").onclick = () => openTopic(app.unitId, allTopics[(curIdx - 1 + allTopics.length) % allTopics.length].id);
    stage.querySelector("#btn-next-topic").onclick = () => openTopic(app.unitId, allTopics[(curIdx + 1) % allTopics.length].id);
    stage.querySelectorAll("[data-tab]").forEach(b => b.onclick = () => {
      if (b.disabled) return;
      app.activeTab = b.dataset.tab;
      renderTopicStage();
    });

    const content = stage.querySelector("#tab-content");
    if (app.activeTab === "simulation") {
      content.innerHTML = `
        <div class="card">
          <h3><span>&#128300; Interactive Simulation Sandbox</span> <span class="badge badge-coral">Hands-On</span></h3>
          <div class="sim-stage" id="sim-mount"></div>
        </div>
        <div class="card">
          <h3><span>&#129514; Guided Lab Experiments</span> <span class="badge badge-auto">Tick to Complete Lab (+15 XP)</span></h3>
          <ul class="experiment-list">
            ${(topic.experiments || []).map((ex, i) => `
              <li class="experiment-item ${p.exp.includes(i) ? "checked" : ""}" data-exi="${i}">
                <input type="checkbox" ${p.exp.includes(i) ? "checked" : ""}/>
                <span>${fmt(ex)}</span>
              </li>`).join("")}
          </ul>
        </div>`;
      const mountEl = content.querySelector("#sim-mount");
      if (window.IBCS_SIMS && typeof window.IBCS_SIMS[topic.simId] === "function") {
        const simCleanup = window.IBCS_SIMS[topic.simId](mountEl);
        if (typeof simCleanup === "function") app.activeCleanup = simCleanup;
      } else {
        mountEl.innerHTML = `
          <div class="sim-placeholder">
            <div class="sim-placeholder-icon">&#128300;</div>
            <h4>Interactive Lab Plug-In Ready</h4>
            <p>Simulation <code>${esc(topic.simId || topic.id)}</code> is not loaded yet. Drop in <code>sims/sims-${esc(unit.unitId.toLowerCase())}.js</code> to activate this hands-on lab.</p>
          </div>`;
      }
      content.querySelectorAll("[data-exi]").forEach(li => li.onclick = () => {
        const i = +li.dataset.exi;
        if (p.exp.includes(i)) p.exp = p.exp.filter(x => x !== i);
        else p.exp.push(i);
        const totalExp = (topic.experiments || []).length;
        if (totalExp > 0 && p.exp.length >= totalExp && !p.sim) {
          p.sim = true;
          awardXp(`sim_${topic.id}`, 15, `${topic.id} Lab Completed (+15 XP)!`);
        }
        saveState(); updateTopStats(); renderSidebar(); renderTopicStage();
      });
    } else if (app.activeTab === "practice") {
      const pr = topic.practice || {};
      const markPrac = () => {
        if (!p.prac) {
          p.prac = true;
          saveState();
          awardXp(`prac_${topic.id}`, 20, `${topic.id} Practice Checked (+20 XP)!`);
          updateTopStats(); renderSidebar();
        }
      };
      const addSlot = () => { const d = document.createElement("div"); content.appendChild(d); return d; };
      if (pr.flashcards) window.SHRIMPY_WIDGETS.renderFlashcards(addSlot(), pr.flashcards, markPrac);
      if (pr.cloze) window.SHRIMPY_WIDGETS.renderCloze(addSlot(), pr.cloze, markPrac);
      if (pr.sequencer) window.SHRIMPY_WIDGETS.renderSequencer(addSlot(), pr.sequencer, markPrac);
      if (pr.sortIt) window.SHRIMPY_WIDGETS.renderSortIt(addSlot(), pr.sortIt, markPrac);
      if (pr.mythbuster) window.SHRIMPY_WIDGETS.renderMythbuster(addSlot(), pr.mythbuster, markPrac);
      if (pr.matcher) window.SHRIMPY_WIDGETS.renderMatcher(addSlot(), pr.matcher, markPrac);
      if (pr.quickQA) window.SHRIMPY_WIDGETS.renderQuickQA(addSlot(), pr.quickQA, markPrac);
    } else if (app.activeTab === "pythonLab") {
      window.SHRIMPY_WIDGETS.renderPythonLab(content, topic.pythonLab, () => {
        if (!p.py) {
          p.py = true; saveState();
          awardXp(`py_${topic.id}`, 15, `${topic.id} Python Lab Run (+15 XP)!`);
          updateTopStats(); renderSidebar(); renderTopicStage();
        }
      });
    } else if (app.activeTab === "examPractice") {
      window.SHRIMPY_WIDGETS.renderExamSuite(content, topic, state.examScores, (qId, earned, maxM) => {
        state.examScores[qId] = earned;
        p.exam = true;
        saveState();
        awardXp(`exam_${qId}`, 15, `Exam Q Scored (${earned}/${maxM}) +15 XP!`);
        updateTopStats(); renderSidebar();
      });
    }
  }

  // ==================== VIEW ROUTERS ====================
  function openOverview() {
    cleanupView();
    app.view = "overview";
    document.body.classList.add("wide-stage");
    document.getElementById("header-unit-label").textContent = "Course Overview & Assessment";
    window.SHRIMPY_PAGES.renderCourseOverview(document.getElementById("main-stage"), publicApi);
    renderSidebar();
  }

  function openCommandTerms() {
    cleanupView();
    app.view = "command-terms";
    document.body.classList.add("wide-stage");
    document.getElementById("header-unit-label").textContent = "IB Command Terms Dojo (21 Official Verbs)";
    window.SHRIMPY_PAGES.renderCommandTermsDojo(document.getElementById("main-stage"), publicApi);
    renderSidebar();
  }

  function openTopic(uid, tid) {
    cleanupView();
    const unit = window.IBCS_UNITS[uid];
    if (!unit || !unit.topics || !unit.topics.length) {
      openBlueprint(uid);
      return;
    }
    app.view = "topic"; app.unitId = uid; app.topicId = tid || unit.topics[0].id; app.openUnits[uid] = true;
    const top = unit.topics.find(t => t.id === app.topicId) || unit.topics[0];
    app.topicId = top.id;
    if (top && top.subtopicGroup) {
      app.openSubtopics[`${uid}::${top.subtopicGroup}`] = true;
    }
    renderTopicStage();
    renderSidebar();
  }

  function openArcade(uid) {
    cleanupView();
    app.view = "arcade"; app.unitId = uid; app.openUnits[uid] = true;
    document.body.classList.add("wide-stage");
    document.getElementById("header-unit-label").textContent = `Unit ${uid} Games Arcade`;
    app.activeCleanup = window.SHRIMPY_PAGES.renderGamesArcade(document.getElementById("main-stage"), uid, publicApi);
    renderSidebar();
  }

  function openBlueprint(uid) {
    cleanupView();
    app.view = "blueprint"; app.unitId = uid;
    document.body.classList.add("wide-stage");
    let found = null;
    window.IBCS_SYLLABUS.themes.forEach(th => th.units.forEach(u => { if (u.id === uid) found = u; }));
    if (found) {
      document.getElementById("header-unit-label").textContent = `${found.code} ${found.title} (Course Roadmap)`;
      window.SHRIMPY_PAGES.renderBlueprintUnit(document.getElementById("main-stage"), found);
    }
    renderSidebar();
  }

  // ==================== PROGRESS & REPORT MODAL ====================
  function openProgressModal() {
    const modal = document.getElementById("progress-modal");
    const back = document.getElementById("progress-backdrop");
    const body = document.getElementById("progress-modal-body");
    const { cur, next } = getRank(state.xp);
    const liveUnits = getLiveUnits();
    const liveArcades = getLiveArcades();
    const masteryLabel = liveUnits.length === 1
      ? `Unit ${liveUnits[0].code} Mastery`
      : `Overall Course Mastery (${liveUnits.length} Units)`;

    const arcadeSections = liveArcades.map(a => `
      <h3 style="margin:0 0 8px;font-size:14px;">Unit ${esc(a.code)} Arcade High Scores</h3>
      <div class="metric-grid" style="margin-bottom:16px;">
        ${a.pack.games.map(g => {
          const sk = getGameScoreKey(a.unitId, g);
          const best = state.arcadeBest[sk] || 0;
          const valText = g.maxScore ? `${best}/${g.maxScore}` : `${best}`;
          return `<div class="metric-box"><div class="metric-label">${esc(g.shortName || g.name)}</div><div class="metric-value">${esc(valText)}</div></div>`;
        }).join("")}
      </div>`).join("");

    const tableRows = liveUnits.map(unit => {
      const headerRow = liveUnits.length > 1
        ? `<tr class="progress-unit-row"><td colspan="6">Unit ${esc(unit.code)} · ${esc(unit.title)}</td></tr>`
        : "";
      const topicRows = unit.topics.map(t => {
        const p = getTopicProg(t.id);
        const tabs = t.tabs || {};
        const qs = t.examQuestions || [];
        const maxMarks = qs.reduce((s, q) => s + q.marks, 0);
        const gotMarks = qs.reduce((s, q) => s + (state.examScores[q.id] || 0), 0);
        const attempted = qs.some(q => state.examScores[q.id] !== undefined);
        const cell = (enabled, done) => !enabled ? '<span class="muted-sm">N/A</span>' : (done ? "&#9989;" : "—");
        return `<tr>
          <td><strong>${esc(t.id)}</strong> ${esc(t.shortTitle)}</td>
          <td><span class="badge ${t.level === "SL" ? "badge-sl" : "badge-hl"}">${t.level}</span></td>
          <td>${cell(tabs.simulation, p.sim)}</td>
          <td>${cell(tabs.practice, p.prac)}</td>
          <td>${cell(tabs.pythonLab, p.py)}</td>
          <td><strong>${!tabs.examPractice ? '<span class="muted-sm">N/A</span>' : (attempted ? `${gotMarks}/${maxMarks}` : "—")}</strong></td>
        </tr>`;
      }).join("");
      return headerRow + topicRows;
    }).join("");

    body.innerHTML = `
      <div class="shrimpy-banner" style="padding:16px 18px;margin-bottom:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div>
            <div style="font-size:12px;font-weight:800;text-transform:uppercase;color:var(--primary);">Current Shrimpy Rank</div>
            <div style="font-size:22px;font-weight:800;">${cur.icon} ${esc(cur.title)} · ${state.xp} XP</div>
            <div class="muted-sm">${next ? `${next.minXp - state.xp} XP until ${next.title}!` : "Maximum Reef Mastery Achieved!"}</div>
          </div>
          <div style="text-align:right;">
            <div style="font-size:26px;font-weight:800;color:var(--accent);">${globalMasteryPct()}%</div>
            <div class="muted-sm">${esc(masteryLabel)}</div>
          </div>
        </div>
      </div>

      ${arcadeSections}

      <h3 style="margin:0 0 8px;font-size:14px;">Topic-by-Topic Mastery &amp; Exam Scores</h3>
      <table class="progress-table">
        <thead><tr><th>Topic</th><th>Lvl</th><th>Lab</th><th>Practice</th><th>Python</th><th>Exam Score</th></tr></thead>
        <tbody>${tableRows}</tbody>
      </table>`;

    modal.classList.remove("hidden");
    back.classList.remove("hidden");
    resetResetZone();
  }

  function closeProgressModal() {
    document.getElementById("progress-modal").classList.add("hidden");
    document.getElementById("progress-backdrop").classList.add("hidden");
  }

  function resetResetZone() {
    const z = document.getElementById("reset-confirm-zone");
    z.innerHTML = `<button class="btn btn-danger-ghost" id="btn-ask-reset">Reset Local Progress</button>`;
    z.querySelector("#btn-ask-reset").onclick = () => {
      z.innerHTML = `<span style="font-size:12.5px;font-weight:700;color:var(--danger);margin-right:8px;">Erase all XP &amp; scores?</span>
        <button class="btn btn-sm btn-primary" style="background:var(--danger);" id="btn-do-reset">Yes, Reset</button>
        <button class="btn btn-sm btn-secondary" id="btn-cancel-reset">Cancel</button>`;
      z.querySelector("#btn-cancel-reset").onclick = resetResetZone;
      z.querySelector("#btn-do-reset").onclick = () => {
        state = { xp: 0, xpEvents: {}, progress: {}, examScores: {}, arcadeBest: {} };
        saveState(); updateTopStats(); renderSidebar(); closeProgressModal();
        toast("Local progress cleared.");
      };
    };
  }

  function exportPrintableReport() {
    const liveUnits = getLiveUnits();
    const liveArcades = getLiveArcades();
    const { cur } = getRank(state.xp);
    const masteryLabel = liveUnits.length === 1
      ? `Unit ${liveUnits[0].code} Mastery`
      : `Overall Mastery (${liveUnits.length} Units)`;

    const arcadeHtml = liveArcades.length ? `
      <h2>Arcade High Scores</h2>
      <table>
        <thead><tr><th>Unit</th><th>Mini-Game</th><th>Best Score</th></tr></thead>
        <tbody>
          ${liveArcades.map(a => a.pack.games.map(g => {
            const sk = getGameScoreKey(a.unitId, g);
            const best = state.arcadeBest[sk] || 0;
            const valText = g.maxScore ? `${best}/${g.maxScore}` : `${best}`;
            return `<tr><td>${esc(a.code)}</td><td>${esc(g.shortName || g.name)}</td><td><strong>${esc(valText)}</strong></td></tr>`;
          }).join("")).join("")}
        </tbody>
      </table>` : "";

    const rows = liveUnits.map(unit => {
      const divider = liveUnits.length > 1
        ? `<tr class="unit-sep"><td colspan="6">Unit ${esc(unit.code)} · ${esc(unit.title)}</td></tr>`
        : "";
      const tRows = unit.topics.map(t => {
        const p = getTopicProg(t.id);
        const tabs = t.tabs || {};
        const qs = t.examQuestions || [];
        const maxM = qs.reduce((s, q) => s + q.marks, 0);
        const gotM = qs.reduce((s, q) => s + (state.examScores[q.id] || 0), 0);
        const cell = (enabled, done) => !enabled ? "N/A" : (done ? "Done" : "-");
        return `<tr><td>${esc(t.id)} ${esc(t.title)}</td><td>${esc(t.level)}</td><td>${cell(tabs.simulation, p.sim)}</td><td>${cell(tabs.practice, p.prac)}</td><td>${cell(tabs.pythonLab, p.py)}</td><td>${!tabs.examPractice ? "N/A" : `${gotM}/${maxM}`}</td></tr>`;
      }).join("");
      return divider + tRows;
    }).join("");

    const w = window.open("", "_blank");
    if (!w) { toast("Allow pop-ups to open the printable report."); return; }
    w.document.write(`<!DOCTYPE html><html><head><title>Shrimpy CS Student Report</title>
      <style>body{font-family:sans-serif;padding:28px;color:#0f172a;}h2{font-size:16px;margin-top:20px;}table{width:100%;border-collapse:collapse;margin-top:10px;}th,td{border:1px solid #cbd5e1;padding:7px 10px;text-align:left;font-size:13px;}th{background:#f1f5f9;}tr.unit-sep td{background:#fff7ed;color:#c2410c;font-weight:700;text-transform:uppercase;font-size:12px;}</style></head>
      <body><h1>Shrimpy CS — IBDP Computer Science Progress Report</h1>
      <p><strong>Date:</strong> ${esc(new Date().toLocaleDateString())} &nbsp;|&nbsp; <strong>Rank:</strong> ${esc(cur.title)} (${state.xp} XP) &nbsp;|&nbsp; <strong>${esc(masteryLabel)}:</strong> ${globalMasteryPct()}%</p>
      ${arcadeHtml}
      <h2>Topic Mastery &amp; Exam Scores</h2>
      <table><thead><tr><th>Topic</th><th>Level</th><th>Lab</th><th>Practice</th><th>Python</th><th>Exam Marks</th></tr></thead><tbody>${rows}</tbody></table>
      <script>window.print();</script></body></html>`);
    w.document.close();
  }

  // ==================== PUBLIC API & INIT ====================
  const publicApi = {
    openOverview, openCommandTerms, openTopic, openArcade, openBlueprint, toast, awardXp,
    isUnitLive, hasUnitArcade, getLiveUnits, getLiveArcades,
    getArcadeHigh: (k) => state.arcadeBest[k] || 0,
    recordArcadeScore: (k, val, xp) => {
      const prev = state.arcadeBest[k] || 0;
      if (val > prev) state.arcadeBest[k] = val;
      if (xp > 0) { state.xp += xp; }
      saveState(); updateTopStats();
      return state.arcadeBest[k];
    }
  };
  window.SHRIMPY_APP = publicApi;

  // Bind global controls
  document.getElementById("brand-home").onclick = openOverview;
  document.getElementById("btn-sidebar-toggle").onclick = (e) => {
    e.stopPropagation();
    document.getElementById("sidebar").classList.toggle("open");
  };
  document.querySelectorAll(".seg-btn").forEach(btn => btn.onclick = () => {
    document.querySelectorAll(".seg-btn").forEach(x => x.classList.remove("active"));
    btn.classList.add("active");
    app.levelFilter = btn.dataset.level;
    updateTopStats(); renderSidebar();
  });
  document.getElementById("topic-search").oninput = (e) => {
    app.searchQuery = e.target.value.trim();
    renderSidebar();
  };
  document.getElementById("btn-projector").onclick = (e) => {
    document.body.classList.toggle("projector-mode");
    e.currentTarget.classList.toggle("active");
  };
  document.getElementById("btn-teacher-mode").onclick = () => {
    const liveUnits = getLiveUnits();
    if (!liveUnits.length) {
      toast("No live units loaded yet.");
      return;
    }
    if (app.view !== "topic" || !isUnitLive(app.unitId)) {
      openTopic(liveUnits[0].unitId, liveUnits[0].topics[0].id);
    }
    const unit = window.IBCS_UNITS[app.unitId];
    const topic = unit.topics.find(t => t.id === app.topicId) || unit.topics[0];
    window.SHRIMPY_EDITOR.open(unit, topic, () => { renderTopicStage(); renderSidebar(); });
  };
  document.getElementById("btn-progress-modal").onclick = openProgressModal;
  document.getElementById("btn-close-progress").onclick = closeProgressModal;
  document.getElementById("btn-done-progress").onclick = closeProgressModal;
  document.getElementById("progress-backdrop").onclick = closeProgressModal;
  document.getElementById("btn-export-report").onclick = exportPrintableReport;

  updateTopStats();
  openOverview();
})();
