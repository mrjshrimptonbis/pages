// Shrimpy CS — Teacher Content Editor Drawer & Export Engine
(function () {
  const E = (window.SHRIMPY_EDITOR = {});

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  E.open = function (unit, topic, onApplied) {
    const drawer = document.getElementById("editor-drawer");
    const backdrop = document.getElementById("editor-backdrop");
    const body = document.getElementById("editor-body");
    const exportBtn = document.getElementById("btn-editor-export");
    drawer.classList.remove("hidden");
    backdrop.classList.remove("hidden");

    const fileSlug = `${unit.unitId.toLowerCase()}.js`;
    if (exportBtn) exportBtn.innerHTML = `&#11015; Export content/${esc(fileSlug)}`;

    const q2 = (topic.examQuestions && topic.examQuestions[1]) || null;
    const rawCompare = topic.explainer && topic.explainer.codeCompare;
    const compareList = rawCompare ? (Array.isArray(rawCompare) ? rawCompare : [rawCompare]) : [];

    const codeCompareFields = compareList.map((cc, i) => {
      const suffix = compareList.length > 1 ? ` #${i + 1}` : "";
      return `
        <div class="editor-field">
          <label>Explainer Code Compare Title${suffix}</label>
          <input type="text" id="ed-cc-title-${i}" value="${esc(cc.title || "")}" />
        </div>
        <div class="editor-field">
          <label>Explainer Code — Python${suffix}</label>
          <textarea id="ed-cc-py-${i}" class="code-edit">${esc(cc.python || "")}</textarea>
        </div>
        <div class="editor-field">
          <label>Explainer Code — Java${suffix}</label>
          <textarea id="ed-cc-java-${i}" class="code-edit">${esc(cc.java || "")}</textarea>
        </div>
        <div class="editor-field">
          <label>Explainer Code Note${suffix}</label>
          <textarea id="ed-cc-note-${i}" rows="2">${esc(cc.note || "")}</textarea>
        </div>`;
    }).join("");

    body.innerHTML = `
      <div class="editor-field">
        <label>Editing Topic (Unit ${esc(unit.code || unit.unitId)} · content/${esc(fileSlug)})</label>
        <div style="font-weight:800;font-size:15px;color:var(--primary);">${esc(topic.id)} — ${esc(topic.title)}</div>
      </div>
      <div class="editor-toggle-row">
        <label><input type="checkbox" id="ed-t-sim" ${topic.tabs.simulation ? "checked" : ""}/> Lab / Sim Tab</label>
        <label><input type="checkbox" id="ed-t-prac" ${topic.tabs.practice ? "checked" : ""}/> Practice Tab</label>
        <label><input type="checkbox" id="ed-t-py" ${topic.tabs.pythonLab ? "checked" : ""}/> Python Lab Tab</label>
        <label><input type="checkbox" id="ed-t-ex" ${topic.tabs.examPractice ? "checked" : ""}/> IB Exam Suite</label>
      </div>
      <div class="editor-field">
        <label>Topic Title</label>
        <input type="text" id="ed-title" value="${esc(topic.title)}" />
      </div>
      <div class="editor-field">
        <label>Official Learning Statement</label>
        <textarea id="ed-stmt" rows="2">${esc(topic.statement)}</textarea>
      </div>
      <div class="editor-field">
        <label>Plain-English Intuition (Right Panel)</label>
        <textarea id="ed-int" rows="3">${esc(topic.explainer.intuition)}</textarea>
      </div>
      <div class="editor-field">
        <label>Examiner Trap / Tip (Right Panel)</label>
        <textarea id="ed-tip" rows="2">${esc(topic.explainer.examTip)}</textarea>
      </div>
      ${codeCompareFields}
      ${topic.pythonLab ? `
        <div class="editor-field">
          <label>Python Lab Code</label>
          <textarea id="ed-py" class="code-edit">${esc(topic.pythonLab.code)}</textarea>
        </div>` : ""}
      ${q2 ? `
        <div class="editor-field">
          <label>Exam Q2 Prompt (Keep max 1 **Command Term**)</label>
          <textarea id="ed-q2p" rows="3">${esc(q2.prompt)}</textarea>
        </div>
        <div class="editor-field">
          <label>Exam Q2 Model Answer</label>
          <textarea id="ed-q2m" rows="3">${esc(q2.modelAnswer || "")}</textarea>
        </div>` : ""}`;

    function close() {
      drawer.classList.add("hidden");
      backdrop.classList.add("hidden");
    }
    document.getElementById("btn-close-editor").onclick = close;
    backdrop.onclick = close;
    document.getElementById("btn-editor-reset").onclick = () => E.open(unit, topic, onApplied);

    document.getElementById("btn-editor-apply").onclick = () => {
      topic.tabs.simulation = document.getElementById("ed-t-sim").checked;
      topic.tabs.practice = document.getElementById("ed-t-prac").checked;
      topic.tabs.pythonLab = document.getElementById("ed-t-py").checked;
      topic.tabs.examPractice = document.getElementById("ed-t-ex").checked;
      topic.title = document.getElementById("ed-title").value.trim() || topic.title;
      topic.statement = document.getElementById("ed-stmt").value.trim() || topic.statement;
      topic.explainer.intuition = document.getElementById("ed-int").value.trim();
      topic.explainer.examTip = document.getElementById("ed-tip").value.trim();
      compareList.forEach((cc, i) => {
        const tEl = document.getElementById(`ed-cc-title-${i}`);
        const pEl = document.getElementById(`ed-cc-py-${i}`);
        const jEl = document.getElementById(`ed-cc-java-${i}`);
        const nEl = document.getElementById(`ed-cc-note-${i}`);
        if (tEl) cc.title = tEl.value.trim();
        if (pEl) cc.python = pEl.value;
        if (jEl) cc.java = jEl.value;
        if (nEl) cc.note = nEl.value.trim();
      });
      if (topic.pythonLab && document.getElementById("ed-py")) {
        topic.pythonLab.code = document.getElementById("ed-py").value;
      }
      if (q2 && document.getElementById("ed-q2p")) {
        q2.prompt = document.getElementById("ed-q2p").value.trim();
        q2.modelAnswer = document.getElementById("ed-q2m").value.trim();
      }
      onApplied();
      window.SHRIMPY_APP && window.SHRIMPY_APP.toast(`Live preview updated! Click Export to save content/${fileSlug}.`);
    };

    document.getElementById("btn-editor-export").onclick = () => {
      const code = `// Shrimpy CS — Exported Unit ${unit.unitId} Content File\nwindow.IBCS_UNITS['${unit.unitId}'] = ${JSON.stringify(unit, null, 2)};\n`;
      const blob = new Blob([code], { type: "application/javascript" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = fileSlug;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      window.SHRIMPY_APP && window.SHRIMPY_APP.toast(`Exported ${fileSlug} — replace content/${fileSlug}!`);
    };
  };
})();
