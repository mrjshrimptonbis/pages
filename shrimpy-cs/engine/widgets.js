// Shrimpy CS — Reusable Learning Activity, Python Lab & IB Exam Suite Widgets
(function () {
  const W = (window.SHRIMPY_WIDGETS = {});

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function formatInlineText(text) {
    // Split by inline code (`...`) first so code contents aren't mangled by bold or newline rules
    const parts = String(text == null ? "" : text).split(/(`[^`\n]+`)/g);
    return parts.map(part => {
      if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
        return '<code class="inline-code">' + esc(part.slice(1, -1)) + '</code>';
      }
      // Escape HTML, format **bold**, and convert newlines to <br/>
      return esc(part)
        .replace(/\*\*([^*]+)\*\*/g, '<strong class="cmd-bold">$1</strong>')
        .replace(/\r?\n/g, "<br/>");
    }).join("");
  }

  function formatRichText(text) {
    if (text == null) return "";
    const raw = String(text);
    // Match fenced code blocks (triple backticks with optional language)
    const fenceRegex = /```([a-zA-Z0-9_-]*)\s*\n?([\s\S]*?)```/g;
    let out = "";
    let lastIdx = 0;
    let match;

    while ((match = fenceRegex.exec(raw)) !== null) {
      if (match.index > lastIdx) {
        out += '<div class="rich-prose">' + formatInlineText(raw.slice(lastIdx, match.index)) + "</div>";
      }
      const lang = (match[1] || "code").toLowerCase();
      const body = match[2].replace(/\n$/, "");
      const isPy = lang === "py" || lang === "python";
      const renderedCode = isPy ? highlightPython(body) : esc(body);
      out += '<div class="exam-code-block">' +
        '<div class="exam-code-header"><span>' + esc(isPy ? "Python" : lang.toUpperCase()) + '</span></div>' +
        '<pre class="exam-code-pre"><code>' + renderedCode + '</code></pre>' +
        '</div>';
      lastIdx = fenceRegex.lastIndex;
    }

    if (lastIdx < raw.length) {
      const tail = raw.slice(lastIdx);
      if (tail.trim().length > 0) {
        out += '<div class="rich-prose">' + formatInlineText(tail) + "</div>";
      }
    }

    return out || formatInlineText(raw);
  }

  W.formatInlineText = formatInlineText;
  W.formatRichText = formatRichText;

  function formatBoldPrompt(text) {
    return formatRichText(text);
  }

  function highlightPython(code) {
    const lines = String(code).split("\n");
    return lines.map(line => {
      const idx = line.indexOf("#");
      const main = idx >= 0 ? line.slice(0, idx) : line;
      const cmt = idx >= 0 ? line.slice(idx) : "";
      let h = esc(main)
        .replace(/(&quot;[^&]*?&quot;|'[^']*?')/g, '<span class="py-str">$1</span>')
        .replace(/\b(def|return|for|in|if|else|elif|while|import|from|as|and|or|not|True|False|None|break|continue|range|len|sum|min|max|sorted|round|print|abs|set|list|zip|enumerate)\b/g, '<span class="py-kw">$1</span>')
        .replace(/\b(\d+(?:\.\d+)?)\b/g, '<span class="py-num">$1</span>');
      if (cmt) h += '<span class="py-cmt">' + esc(cmt) + '</span>';
      return h;
    }).join("\n");
  }

  const FLOWCHART_SHAPES = {
    terminator: `<svg viewBox="0 0 180 64" width="160" height="56" style="display:block;margin:0 auto 10px;" aria-label="Rounded pill terminator shape"><rect x="14" y="10" width="152" height="44" rx="22" fill="#fff7ed" stroke="#ea580c" stroke-width="2.5"/></svg>`,
    process:    `<svg viewBox="0 0 180 64" width="160" height="56" style="display:block;margin:0 auto 10px;" aria-label="Rectangle process shape"><rect x="18" y="10" width="144" height="44" rx="4" fill="#fff7ed" stroke="#ea580c" stroke-width="2.5"/></svg>`,
    decision:   `<svg viewBox="0 0 180 84" width="160" height="72" style="display:block;margin:0 auto 10px;" aria-label="Diamond decision shape"><polygon points="90,6 168,42 90,78 12,42" fill="#fff7ed" stroke="#ea580c" stroke-width="2.5"/></svg>`,
    io:         `<svg viewBox="0 0 180 64" width="160" height="56" style="display:block;margin:0 auto 10px;" aria-label="Parallelogram input/output shape"><polygon points="34,10 168,10 146,54 12,54" fill="#fff7ed" stroke="#ea580c" stroke-width="2.5"/></svg>`,
    connector:  `<svg viewBox="0 0 80 64" width="76" height="56" style="display:block;margin:0 auto 10px;" aria-label="Circle connector shape"><circle cx="40" cy="32" r="22" fill="#fff7ed" stroke="#ea580c" stroke-width="2.5"/></svg>`,
    flowline:   `<svg viewBox="0 0 180 48" width="160" height="42" style="display:block;margin:0 auto 10px;" aria-label="Directed arrow flowline"><defs><marker id="fc-sh-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="#ea580c"/></marker></defs><line x1="20" y1="24" x2="154" y2="24" stroke="#ea580c" stroke-width="3" marker-end="url(#fc-sh-arr)"/></svg>`
  };

  // ---- 1. FLASHCARDS ----
  W.renderFlashcards = function (container, cards, onComplete) {
    if (!cards || !cards.length) return;
    let idx = 0, flipped = false;
    const known = new Set();

    function draw() {
      const c = cards[idx];
      container.innerHTML = `
        <div class="card">
          <h3><span>&#128196; Interactive Flip Flashcards</span> <span class="badge badge-coral">${known.size} / ${cards.length} Mastered</span></h3>
          <div class="fc-stage">
            <div class="fc-card ${flipped ? "flipped" : ""}" id="fc-box" role="button" tabindex="0" aria-pressed="${flipped ? "true" : "false"}">
              <div class="fc-side-tag">${flipped ? "Answer / Concept" : "Prompt / Term"} (${idx + 1} of ${cards.length})</div>
              <div class="fc-main">${!flipped && c.shape && FLOWCHART_SHAPES[c.shape] ? FLOWCHART_SHAPES[c.shape] : ""}${formatInlineText(flipped ? c.back : c.front)}</div>
              <div class="fc-hint">Click card to flip &#8635;</div>
            </div>
          </div>
          <div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-sm btn-secondary" id="fc-prev">&larr; Prev</button>
            <button class="btn btn-sm btn-accent" id="fc-got">&#9989; Got It!</button>
            <button class="btn btn-sm btn-secondary" id="fc-rev">&#128260; Review Again</button>
            <button class="btn btn-sm btn-secondary" id="fc-next">Next &rarr;</button>
          </div>
        </div>`;
      const fcBox = container.querySelector("#fc-box");
      fcBox.onclick = () => { flipped = !flipped; draw(); };
      fcBox.onkeydown = (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          flipped = !flipped;
          draw();
          const nextBox = container.querySelector("#fc-box");
          if (nextBox) nextBox.focus();
        }
      };
      container.querySelector("#fc-prev").onclick = () => { idx = (idx - 1 + cards.length) % cards.length; flipped = false; draw(); };
      container.querySelector("#fc-next").onclick = () => { idx = (idx + 1) % cards.length; flipped = false; draw(); };
      container.querySelector("#fc-got").onclick = () => {
        known.add(idx);
        if (known.size === cards.length && onComplete) onComplete();
        idx = (idx + 1) % cards.length; flipped = false; draw();
      };
      container.querySelector("#fc-rev").onclick = () => { known.delete(idx); idx = (idx + 1) % cards.length; flipped = false; draw(); };
    }
    draw();
  };

  // ---- 2. CLOZE PARAGRAPH ----
  W.renderCloze = function (container, cloze, onComplete) {
    if (!cloze) return;
    const filled = cloze.answers.map(() => null);
    let selectedWord = null, checked = false;
    const shuffledBank = [...cloze.bank].sort(() => Math.random() - 0.5);

    function draw() {
      const usedSet = new Set(filled.filter(Boolean));
      const htmlParts = [];
      cloze.segments.forEach((seg, i) => {
        htmlParts.push(formatInlineText(seg));
        if (i < cloze.answers.length) {
          const val = filled[i];
          let cls = "cloze-blank";
          if (checked) cls += (val && val.toLowerCase() === cloze.answers[i].toLowerCase()) ? " correct" : " wrong";
          htmlParts.push(`<span class="${cls}" data-bi="${i}">${val ? esc(val) : "_____"}</span>`);
        }
      });
      const score = checked ? cloze.answers.filter((a, i) => filled[i] && filled[i].toLowerCase() === a.toLowerCase()).length : 0;

      container.innerHTML = `
        <div class="card">
          <h3><span>&#9997; Fill-in-the-Blanks</span> <span class="badge badge-sl">Active Recall</span></h3>
          <p class="muted-sm" style="margin-bottom:10px;">${formatInlineText(cloze.prompt)} Click a word from the bank, then click a blank.</p>
          <div class="word-bank">
            ${shuffledBank.map(w => `<button class="word-chip ${selectedWord === w ? "selected" : ""} ${usedSet.has(w) ? "used" : ""}" data-w="${esc(w)}">${esc(w)}</button>`).join("")}
          </div>
          <div class="cloze-paragraph">${htmlParts.join("")}</div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <button class="btn btn-sm btn-primary" id="cl-chk">Check Answers</button>
            <button class="btn btn-sm btn-secondary" id="cl-rst">Reset</button>
            ${checked ? `<span style="font-size:13px;font-weight:700;color:${score === cloze.answers.length ? "var(--success)" : "var(--amber)"};">${score} / ${cloze.answers.length} correct</span>` : ""}
          </div>
        </div>`;
      container.querySelectorAll("[data-w]").forEach(b => b.onclick = () => { selectedWord = b.dataset.w; draw(); });
      container.querySelectorAll("[data-bi]").forEach(b => b.onclick = () => {
        const bi = +b.dataset.bi;
        if (selectedWord) { filled[bi] = selectedWord; selectedWord = null; checked = false; draw(); }
        else if (filled[bi]) { filled[bi] = null; checked = false; draw(); }
      });
      container.querySelector("#cl-chk").onclick = () => {
        checked = true;
        const ok = cloze.answers.every((a, i) => filled[i] && filled[i].toLowerCase() === a.toLowerCase());
        if (ok && onComplete) onComplete();
        draw();
      };
      container.querySelector("#cl-rst").onclick = () => { filled.fill(null); selectedWord = null; checked = false; draw(); };
    }
    draw();
  };

  // ---- 3. STEP SEQUENCER ----
  W.renderSequencer = function (container, seq, onComplete) {
    if (!seq || !seq.steps) return;
    let items = seq.steps.map((text, idx) => ({ text, correctIdx: idx })).sort(() => Math.random() - 0.5);
    if (items.every((it, i) => it.correctIdx === i) && items.length > 1) [items[0], items[1]] = [items[1], items[0]];
    let checked = false;

    function draw() {
      const correctCount = checked ? items.filter((it, i) => it.correctIdx === i).length : 0;
      container.innerHTML = `
        <div class="card">
          <h3><span>&#128290; Algorithm Step Sequencer</span> <span class="badge badge-hl">Ordering</span></h3>
          <p class="muted-sm" style="margin-bottom:10px;">${formatInlineText(seq.prompt)}</p>
          <div class="seq-list">
            ${items.map((it, i) => `
              <div class="seq-row ${checked ? (it.correctIdx === i ? "correct" : "wrong") : ""}">
                <div style="display:flex;align-items:center;gap:10px;"><span class="seq-num">${i + 1}</span><span>${formatInlineText(it.text)}</span></div>
                <div style="display:flex;gap:4px;flex-shrink:0;">
                  <button class="btn btn-sm btn-secondary" data-up="${i}" ${i === 0 ? "disabled" : ""}>&#9650;</button>
                  <button class="btn btn-sm btn-secondary" data-dn="${i}" ${i === items.length - 1 ? "disabled" : ""}>&#9660;</button>
                </div>
              </div>`).join("")}
          </div>
          <div style="display:flex;gap:8px;align-items:center;">
            <button class="btn btn-sm btn-primary" id="sq-chk">Check Sequence</button>
            ${checked ? `<span style="font-size:13px;font-weight:700;color:${correctCount === items.length ? "var(--success)" : "var(--danger)"};">${correctCount} / ${items.length} in position</span>` : ""}
          </div>
        </div>`;
      container.querySelectorAll("[data-up]").forEach(b => b.onclick = () => { const i = +b.dataset.up; [items[i - 1], items[i]] = [items[i], items[i - 1]]; checked = false; draw(); });
      container.querySelectorAll("[data-dn]").forEach(b => b.onclick = () => { const i = +b.dataset.dn; [items[i + 1], items[i]] = [items[i], items[i + 1]]; checked = false; draw(); });
      container.querySelector("#sq-chk").onclick = () => {
        checked = true;
        if (items.every((it, i) => it.correctIdx === i) && onComplete) onComplete();
        draw();
      };
    }
    draw();
  };

  // ---- 4. SORT IT! CATEGORIZER ----
  W.renderSortIt = function (container, sortIt, onComplete) {
    if (!sortIt || !sortIt.cards) return;
    const deck = [...sortIt.cards].sort(() => Math.random() - 0.5);
    let idx = 0, fb = "";
    const placed = {};
    sortIt.buckets.forEach(b => placed[b] = []);

    function draw() {
      const done = idx >= deck.length;
      container.innerHTML = `
        <div class="card">
          <h3><span>&#128194; Sort It! Categorizer</span> <span class="badge badge-coral">${idx} / ${deck.length} Sorted</span></h3>
          <p class="muted-sm" style="margin-bottom:10px;">${formatInlineText(sortIt.prompt)}</p>
          ${!done ? `<div class="sort-card-pill">Current Card: ${formatInlineText(deck[idx].text)}</div>` : `<div style="padding:10px 12px;border-radius:9px;background:var(--success-soft);color:#166534;font-weight:700;margin-bottom:8px;">&#127881; All cards sorted cleanly!</div>`}
          ${fb ? `<div style="font-size:12.5px;font-weight:700;margin-bottom:8px;color:${fb.startsWith("Nice") ? "var(--success)" : "var(--danger)"};">${formatInlineText(fb)}</div>` : ""}
          <div class="sort-buckets">
            ${sortIt.buckets.map(b => `
              <div class="sort-bucket" data-bkt="${esc(b)}">
                <div class="sort-bucket-title">${esc(b)} ${!done ? "&#8595;" : ""}</div>
                ${placed[b].map(t => `<div class="sort-placed">&#10003; ${formatInlineText(t)}</div>`).join("")}
              </div>`).join("")}
          </div>
        </div>`;
      if (!done) {
        container.querySelectorAll("[data-bkt]").forEach(el => el.onclick = () => {
          const pick = el.dataset.bkt;
          if (pick === deck[idx].bucket) {
            placed[pick].push(deck[idx].text);
            idx++;
            fb = "Nice! Right bucket.";
            if (idx >= deck.length && onComplete) onComplete();
          } else {
            fb = "Not quite—try another category bucket!";
          }
          draw();
        });
      }
    }
    draw();
  };

  // ---- 5. MYTHBUSTER TRUE / FALSE ----
  W.renderMythbuster = function (container, myths, onComplete) {
    if (!myths || !myths.length) return;
    const answers = myths.map(() => null);

    function draw() {
      const solved = answers.filter((a, i) => a === myths[i].isTrue).length;
      container.innerHTML = `
        <div class="card">
          <h3><span>&#128165; Shrimpy Mythbuster (True / False)</span> <span class="badge badge-coral">${solved} / ${myths.length} Busted</span></h3>
          ${myths.map((m, i) => {
            const ans = answers[i];
            const ok = ans !== null && ans === m.isTrue;
            return `
              <div class="myth-card" style="border-color:${ans === null ? "var(--border)" : ok ? "var(--success)" : "var(--danger)"};">
                <div style="font-weight:700;font-size:13.5px;margin-bottom:8px;">"${formatInlineText(m.statement)}"</div>
                <div style="display:flex;gap:8px;margin-bottom:${ans !== null ? "8px" : "0"};">
                  <button class="btn btn-sm ${ans === true ? "btn-primary" : "btn-secondary"}" data-mi="${i}" data-val="true">True</button>
                  <button class="btn btn-sm ${ans === false ? "btn-primary" : "btn-secondary"}" data-mi="${i}" data-val="false">False (Myth)</button>
                </div>
                ${ans !== null ? `<div style="font-size:12.5px;color:${ok ? "#166534" : "var(--danger)"};font-weight:600;">${formatInlineText(m.feedback)}</div>` : ""}
              </div>`;
          }).join("")}
        </div>`;
      container.querySelectorAll("[data-mi]").forEach(b => b.onclick = () => {
        answers[+b.dataset.mi] = b.dataset.val === "true";
        if (answers.every((a, i) => a === myths[i].isTrue) && onComplete) onComplete();
        draw();
      });
    }
    draw();
  };

  // ---- 6. TERM MATCHER ----
  W.renderMatcher = function (container, pairs, onComplete, titleOverride) {
    if (!pairs || !pairs.length) return;
    const lefts = pairs.map((p, i) => ({ id: i, text: p.term }));
    const rights = pairs.map((p, i) => ({ id: i, text: p.def })).sort(() => Math.random() - 0.5);
    const matched = new Set();
    let selL = null, wrongR = null;

    function draw() {
      container.innerHTML = `
        <div class="card">
          <h3><span>&#129513; ${esc(titleOverride || "Term-to-Definition Match-Up")}</span> <span class="badge badge-auto">${matched.size} / ${pairs.length} Matched</span></h3>
          <p class="muted-sm" style="margin-bottom:10px;">Select a term on the left, then click its matching definition on the right.</p>
          <div class="match-grid">
            <div class="match-col">
              ${lefts.map(l => `<button class="match-item ${matched.has(l.id) ? "matched" : selL === l.id ? "selected" : ""}" data-l="${l.id}" ${matched.has(l.id) ? "disabled" : ""}>${formatInlineText(l.text)}</button>`).join("")}
            </div>
            <div class="match-col">
              ${rights.map(r => `<button class="match-item ${matched.has(r.id) ? "matched" : wrongR === r.id ? "wrong-flash" : ""}" data-r="${r.id}" ${matched.has(r.id) ? "disabled" : ""}>${formatInlineText(r.text)}</button>`).join("")}
            </div>
          </div>
        </div>`;
      container.querySelectorAll("[data-l]").forEach(b => b.onclick = () => { selL = +b.dataset.l; wrongR = null; draw(); });
      container.querySelectorAll("[data-r]").forEach(b => b.onclick = () => {
        if (selL === null) return;
        const rId = +b.dataset.r;
        if (rId === selL) {
          matched.add(rId); selL = null; wrongR = null;
          if (matched.size === pairs.length && onComplete) onComplete();
        } else {
          wrongR = rId;
        }
        draw();
      });
    }
    draw();
  };

  // ---- 7. QUICK CONCEPT CHECK Q&A ----
  W.renderQuickQA = function (container, items, onComplete, titleOverride) {
    if (!items || !items.length) return;
    const picks = items.map(() => null);

    function draw() {
      const right = picks.filter((p, i) => p === items[i].answerIndex).length;
      container.innerHTML = `
        <div class="card">
          <h3><span>&#10067; ${esc(titleOverride || "Quick Concept Check")}</span> <span class="badge badge-sl">${right} / ${items.length} Correct</span></h3>
          ${items.map((item, qi) => `
            <div style="margin-bottom:14px;padding-bottom:12px;border-bottom:1px solid var(--border);">
              <div style="font-weight:700;font-size:14px;margin-bottom:8px;">Q${qi + 1}. ${formatInlineText(item.q)}</div>
              ${item.options.map((opt, oi) => {
                let cls = "qa-option";
                if (picks[qi] !== null) {
                  if (oi === item.answerIndex) cls += " correct";
                  else if (oi === picks[qi]) cls += " wrong";
                }
                return `<button class="${cls}" data-qi="${qi}" data-oi="${oi}">${formatInlineText(opt)}</button>`;
              }).join("")}
              ${picks[qi] !== null ? `<div style="font-size:12.5px;color:var(--text-muted);margin-top:4px;"><strong>Explanation:</strong> ${formatInlineText(item.explanation)}</div>` : ""}
            </div>`).join("")}
        </div>`;
      container.querySelectorAll("[data-qi]").forEach(b => b.onclick = () => {
        picks[+b.dataset.qi] = +b.dataset.oi;
        if (picks.every((p, i) => p === items[i].answerIndex) && onComplete) onComplete();
        draw();
      });
    }
    draw();
  };

  // ---- 8. PYTHON LAB ----
  W.renderPythonLab = function (container, lab, onComplete) {
    if (!lab) return;
    let shownOut = false;
    function draw() {
      container.innerHTML = `
        <div class="card">
          <h3><span>&#128013; ${esc(lab.title)}</span> <span class="badge badge-hl">Pure Python (Zero Dependencies)</span></h3>
          <div class="code-shell">
            <div class="code-toolbar">
              <span>main.py</span>
              <div style="display:flex;gap:6px;">
                <button class="btn btn-sm btn-secondary" id="py-copy">Copy Code</button>
                <button class="btn btn-sm btn-accent" id="py-run">&#9654; Run Simulation</button>
              </div>
            </div>
            <pre class="code-pre"><code>${highlightPython(lab.code)}</code></pre>
          </div>
          ${shownOut ? `
            <div style="font-size:12px;font-weight:700;text-transform:uppercase;color:var(--text-light);margin-bottom:4px;">Simulated Console Output</div>
            <div class="terminal-out">${esc(lab.output)}</div>` : ""}
          <div class="intuition-box">
            <strong>&#128640; Shrimpy Coding Challenge:</strong> ${formatInlineText(lab.challenge)}
          </div>
        </div>`;
      container.querySelector("#py-copy").onclick = () => {
        if (navigator.clipboard) navigator.clipboard.writeText(lab.code);
        window.SHRIMPY_APP && window.SHRIMPY_APP.toast("Python code copied to clipboard!");
      };
      container.querySelector("#py-run").onclick = () => {
        shownOut = true;
        if (onComplete) onComplete();
        draw();
      };
    }
    draw();
  };

  // ---- 9. IB EXAM SUITE (3 Audited Questions per Topic: Auto-Marked + Guided Self-Marking) ----
  W.renderExamSuite = function (container, topic, savedScores, onSaveScore) {
    const qs = topic.examQuestions || [];
    if (!qs.length) return;
    let activeIdx = 0;

    // Local draft state per question
    const drafts = qs.map(() => ({
      text: "", pick: null, multi: new Set(), numVal: "", checked: false,
      showRubric: false, showModel: false, ticks: new Set()
    }));

    function draw() {
      const q = qs[activeIdx];
      const d = drafts[activeIdx];
      const isAuto = q.type.startsWith("auto_");
      const ctObj = (window.IBCS_COMMAND_TERMS && window.IBCS_COMMAND_TERMS.terms || []).find(t => t.term.toLowerCase() === q.commandTerm.toLowerCase());

      container.innerHTML = `
        <div class="card">
          <h3>
            <span>&#128221; IBDP Exam Suite — ${esc(topic.id)}</span>
            <span class="badge badge-coral">Strict &le;1 Command Term Rule</span>
          </h3>
          <div class="exam-q-tabs">
            ${qs.map((item, i) => {
              const sc = savedScores[item.id];
              return `<button class="exam-q-tab ${i === activeIdx ? "active" : ""} ${sc !== undefined ? "scored" : ""}" data-eq="${i}">
                Q${i + 1}: ${esc(item.commandTerm)} [${item.marks}]
                <span class="badge ${item.type.startsWith("auto_") ? "badge-auto" : "badge-ao2"}">${item.type.startsWith("auto_") ? "Auto" : "Self-Mark"}</span>
                ${sc !== undefined ? `<strong style="color:${i === activeIdx ? "#86efac" : "var(--success)"}">${sc}/${item.marks}</strong>` : ""}
              </button>`;
            }).join("")}
          </div>

          <div class="exam-prompt-box">
            <div style="margin-bottom:8px;">
              <span class="command-pill">${esc(q.commandTerm)}</span>
              <span class="marks-pill">[${q.marks} ${q.marks === 1 ? "mark" : "marks"}]</span>
              ${ctObj ? `<span class="badge badge-ao${ctObj.ao}">AO${ctObj.ao}</span>` : ""}
            </div>
            <div style="font-size:15px;line-height:1.6;">${formatBoldPrompt(q.prompt)}</div>
            ${ctObj ? `<div style="margin-top:8px;font-size:12px;color:var(--text-muted);"><strong>Command Decoder (${esc(ctObj.term)}):</strong> ${esc(ctObj.shrimpyTip)}</div>` : ""}
          </div>

          <div id="exam-work-area"></div>
        </div>`;

      container.querySelectorAll("[data-eq]").forEach(b => b.onclick = () => { activeIdx = +b.dataset.eq; draw(); });
      const work = container.querySelector("#exam-work-area");

      if (q.type === "auto_mcq") {
        work.innerHTML = `
          ${q.options.map((opt, oi) => {
            let cls = "qa-option";
            if (d.checked) {
              if (oi === q.answerIndex) cls += " correct";
              else if (oi === d.pick) cls += " wrong";
            } else if (oi === d.pick) cls += " selected-multi";
            return `<button class="${cls}" data-ao="${oi}">${formatInlineText(opt)}</button>`;
          }).join("")}
          <div style="margin-top:10px;display:flex;gap:8px;align-items:center;">
            <button class="btn btn-primary" id="ex-sub" ${d.pick === null ? "disabled" : ""}>Check Answer</button>
            ${d.checked ? `<span style="font-weight:700;color:${d.pick === q.answerIndex ? "var(--success)" : "var(--danger)"};">${d.pick === q.answerIndex ? `Full marks! ${q.marks}/${q.marks}` : `0/${q.marks} — Review explanation below`}</span>` : ""}
          </div>
          ${d.checked ? `<div class="intuition-box" style="margin-top:10px;"><strong>Examiner Note:</strong> ${formatRichText(q.explanation)}</div>` : ""}`;
        work.querySelectorAll("[data-ao]").forEach(b => b.onclick = () => { if (!d.checked) { d.pick = +b.dataset.ao; draw(); } });
        work.querySelector("#ex-sub").onclick = () => {
          d.checked = true;
          const got = d.pick === q.answerIndex ? q.marks : 0;
          onSaveScore(q.id, got, q.marks);
          draw();
        };
      } else if (q.type === "auto_multi") {
        work.innerHTML = `
          <div class="muted-sm" style="margin-bottom:8px;">Select exactly <strong>${q.correctIndices.length}</strong> options, then click Check:</div>
          ${q.options.map((opt, oi) => {
            let cls = "qa-option";
            const chosen = d.multi.has(oi), isRight = q.correctIndices.includes(oi);
            if (d.checked) {
              if (isRight) cls += " correct";
              else if (chosen) cls += " wrong";
            } else if (chosen) cls += " selected-multi";
            return `<button class="${cls}" data-am="${oi}">${chosen ? "&#9745; " : "&#9744; "}${formatInlineText(opt)}</button>`;
          }).join("")}
          <div style="margin-top:10px;display:flex;gap:8px;align-items:center;">
            <button class="btn btn-primary" id="ex-msub" ${d.multi.size === 0 ? "disabled" : ""}>Check Selections</button>
            <button class="btn btn-secondary" id="ex-mrst">Clear</button>
          </div>
          ${d.checked ? `<div class="intuition-box" style="margin-top:10px;"><strong>Examiner Note:</strong> ${formatRichText(q.explanation)}</div>` : ""}`;
        work.querySelectorAll("[data-am]").forEach(b => b.onclick = () => {
          if (d.checked) return;
          const oi = +b.dataset.am;
          if (d.multi.has(oi)) d.multi.delete(oi); else d.multi.add(oi);
          draw();
        });
        work.querySelector("#ex-mrst").onclick = () => { d.multi.clear(); d.checked = false; draw(); };
        work.querySelector("#ex-msub").onclick = () => {
          d.checked = true;
          let got = 0;
          d.multi.forEach(i => { if (q.correctIndices.includes(i)) got++; else got = Math.max(0, got - 1); });
          got = Math.min(q.marks, Math.max(0, got));
          onSaveScore(q.id, got, q.marks);
          draw();
        };
      } else if (q.type === "auto_number") {
        const parsed = parseFloat(d.numVal);
        const ok = d.checked && !isNaN(parsed) && Math.abs(parsed - q.expected) <= (q.tolerance || 0.02);
        work.innerHTML = `
          <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:10px;">
            <input type="text" class="exam-input" id="ex-num" placeholder="Enter numeric answer..." value="${esc(d.numVal)}" />
            <button class="btn btn-primary" id="ex-nsub">Auto-Mark</button>
          </div>
          ${d.checked ? `
            <div style="padding:11px 13px;border-radius:9px;background:${ok ? "var(--success-soft)" : "var(--danger-soft)"};border:1px solid ${ok ? "#86efac" : "#fca5a5"};font-size:13.5px;">
              <strong>${ok ? `&#9989; Correct! ${q.marks}/${q.marks} marks` : `&#10060; Expected ${q.expected}`}</strong>
              <div style="margin-top:4px;"><strong>Worked Solution:</strong> ${formatRichText(q.working)}</div>
            </div>` : ""}`;
        const inp = work.querySelector("#ex-num");
        inp.oninput = e => { d.numVal = e.target.value; };
        work.querySelector("#ex-nsub").onclick = () => {
          d.checked = true;
          const v = parseFloat(d.numVal);
          const got = (!isNaN(v) && Math.abs(v - q.expected) <= (q.tolerance || 0.02)) ? q.marks : 0;
          onSaveScore(q.id, got, q.marks);
          draw();
        };
      } else {
        // Guided Self-Marking (Q2 / Q3)
        work.innerHTML = `
          <label style="display:block;font-size:12px;font-weight:700;color:var(--text-light);text-transform:uppercase;margin-bottom:5px;">Your Exam Response Draft</label>
          <textarea class="exam-textarea" id="ex-txt" placeholder="Draft your full IB exam response here before opening the markscheme...">${esc(d.text)}</textarea>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <button class="btn btn-secondary" id="ex-hint">${d.showRubric ? "Hide" : "Reveal"} Markscheme &amp; Self-Mark</button>
            <button class="btn btn-secondary" id="ex-mod">${d.showModel ? "Hide" : "Show"} Model Answer</button>
            <span class="muted-sm" style="margin-left:auto;">Tip: ${formatRichText(q.hint || "Match your points directly to the rubric!")}</span>
          </div>
          ${d.showRubric ? `
            <div class="rubric-box">
              <div style="font-weight:800;font-size:13.5px;margin-bottom:6px;">Tick each markscheme criterion your draft genuinely achieved:</div>
              ${q.rubric.map((r, ri) => `
                <label class="rubric-item">
                  <input type="checkbox" data-rk="${ri}" ${d.ticks.has(ri) ? "checked" : ""}/>
                  <span>${formatInlineText(r)}</span>
                </label>`).join("")}
              <div style="margin-top:10px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                <strong>Self-Assessed Score: ${Math.min(q.marks, Math.round((d.ticks.size / q.rubric.length) * q.marks))} / ${q.marks}</strong>
                <button class="btn btn-sm btn-primary" id="ex-save-self">Save Score &amp; Claim XP</button>
              </div>
            </div>` : ""}
          ${d.showModel ? `
            <div class="intuition-box" style="margin-top:12px;">
              <strong>&#127775; High-Scoring Model Answer:</strong><div style="margin-top:6px;">${formatRichText(q.modelAnswer)}</div>
            </div>` : ""}`;
        work.querySelector("#ex-txt").oninput = e => { d.text = e.target.value; };
        work.querySelector("#ex-hint").onclick = () => { d.showRubric = !d.showRubric; draw(); };
        work.querySelector("#ex-mod").onclick = () => { d.showModel = !d.showModel; draw(); };
        work.querySelectorAll("[data-rk]").forEach(cb => cb.onchange = () => {
          const ri = +cb.dataset.rk;
          if (cb.checked) d.ticks.add(ri); else d.ticks.delete(ri);
          draw();
        });
        const saveBtn = work.querySelector("#ex-save-self");
        if (saveBtn) saveBtn.onclick = () => {
          const earned = Math.min(q.marks, Math.round((d.ticks.size / q.rubric.length) * q.marks));
          onSaveScore(q.id, earned, q.marks);
          window.SHRIMPY_APP && window.SHRIMPY_APP.toast(`Saved ${earned}/${q.marks} marks!`);
          draw();
        };
      }
    }
    draw();
  };
})();
