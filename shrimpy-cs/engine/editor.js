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
    drawer.classList.remove("hidden");
    backdrop.classList.remove("hidden");

    const q2 = (topic.examQuestions && topic.examQuestions[1]) || null;

    body.innerHTML = `
      <div class="editor-field">
        <label>Editing Topic</label>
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
      if (topic.pythonLab && document.getElementById("ed-py")) {
        topic.pythonLab.code = document.getElementById("ed-py").value;
      }
      if (q2 && document.getElementById("ed-q2p")) {
        q2.prompt = document.getElementById("ed-q2p").value.trim();
        q2.modelAnswer = document.getElementById("ed-q2m").value.trim();
      }
      onApplied();
      window.SHRIMPY_APP && window.SHRIMPY_APP.toast("Live preview updated! Click Export to save content/a4.js.");
    };

    document.getElementById("btn-editor-export").onclick = () => {
      const code = `// Shrimpy CS — Exported Unit ${unit.unitId} Content File\nwindow.IBCS_UNITS['${unit.unitId}'] = ${JSON.stringify(unit, null, 2)};\n`;
      const blob = new Blob([code], { type: "application/javascript" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = `${unit.unitId.toLowerCase()}.js`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      window.SHRIMPY_APP && window.SHRIMPY_APP.toast(`Exported ${unit.unitId.toLowerCase()}.js — replace content/${unit.unitId.toLowerCase()}.js!`);
    };
  };
})();
