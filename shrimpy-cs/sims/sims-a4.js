// Shrimpy CS — Unit A4 Interactive Simulations (All 17 Official Topics)
(function () {
  const S = (window.IBCS_SIMS = window.IBCS_SIMS || {});

  function esc(str) {
    return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  // ==================== A4.1.1: ML Paradigm Router ====================
  S["A4.1.1"] = function (container) {
    const scenarios = [
      { title: "Medical X-Ray Pneumonia Detector", data: "50,000 labelled X-ray scans (Normal / Pneumonia)", goal: "Predict diagnosis for unseen patient scans", best: "Supervised Learning", why: "Explicit historical labels + discrete target category = Supervised Classification." },
      { title: "Streaming Music Taste Grouping", data: "2M unlabelled listener play-count profiles", goal: "Discover natural audience segments without predefined genres", best: "Unsupervised Learning", why: "No target labels exist—clustering finds natural hidden groupings." },
      { title: "Autonomous Warehouse Drone", data: "Live LiDAR states + rewards (+20 delivery, -50 crash, -0.5/sec)", goal: "Learn obstacle-avoidance flight policy via trial and error", best: "Reinforcement Learning", why: "Sequential actions in an environment guided by scalar rewards = RL." },
      { title: "Endangered Sea Turtle Photo ID", data: "Only 450 labelled turtle photos + pre-trained ImageNet CNN", goal: "High-accuracy classifier on a tiny specialized dataset", best: "Transfer Learning", why: "Reuses general edge/shape layers from a massive pre-trained vision model." },
      { title: "Solar Farm Output Forecast", data: "5 years of weather measurements + actual hourly kWh output", goal: "Predict continuous megawatt output for tomorrow", best: "Supervised Learning", why: "Labelled numeric targets -> Supervised Regression." },
      { title: "Supermarket Basket Insights", data: "1.5M unlabelled point-of-sale checkout receipts", goal: "Uncover frequently co-purchased product rules", best: "Unsupervised Learning", why: "Association rule mining discovers co-occurrence patterns without labels." }
    ];
    let idx = 0, guessed = null;
    const choices = ["Supervised Learning", "Unsupervised Learning", "Reinforcement Learning", "Transfer Learning"];

    function render() {
      const sc = scenarios[idx];
      container.innerHTML = `
        <div class="pill-tabs">
          ${scenarios.map((s, i) => `<button class="pill-tab ${i === idx ? "active" : ""}" data-i="${i}">${i + 1}. ${esc(s.title.split(" ").slice(0, 2).join(" "))}</button>`).join("")}
        </div>
        <div class="card" style="margin-bottom:10px;background:#fff;">
          <div style="font-weight:800;font-size:16px;margin-bottom:6px;">${esc(sc.title)}</div>
          <div style="font-size:13.5px;margin-bottom:4px;"><strong>Available Data:</strong> ${esc(sc.data)}</div>
          <div style="font-size:13.5px;margin-bottom:12px;"><strong>Objective:</strong> ${esc(sc.goal)}</div>
          <div style="font-size:12px;font-weight:700;color:var(--text-light);text-transform:uppercase;margin-bottom:8px;">Route this scenario to its best ML Paradigm:</div>
          <div class="arcade-btn-grid">
            ${choices.map(c => {
              let cls = "arcade-choice";
              if (guessed) {
                if (c === sc.best) cls += " correct";
                else if (c === guessed) cls += " wrong";
              }
              return `<button class="${cls}" style="${guessed && c === sc.best ? "background:var(--success-soft);border-color:var(--success);color:#166534;" : guessed && c === guessed ? "background:var(--danger-soft);border-color:var(--danger);color:var(--danger);" : ""}" data-pick="${esc(c)}">${esc(c)}</button>`;
            }).join("")}
          </div>
          ${guessed ? `<div style="margin-top:12px;padding:10px 12px;border-radius:8px;background:${guessed === sc.best ? "var(--success-soft)" : "var(--amber-soft)"};font-size:13.5px;">
            <strong>${guessed === sc.best ? "Spot on!" : "Best fit: " + esc(sc.best)}</strong> — ${esc(sc.why)}
          </div>` : ""}
        </div>`;
      container.querySelectorAll("[data-i]").forEach(b => b.onclick = () => { idx = +b.dataset.i; guessed = null; render(); });
      container.querySelectorAll("[data-pick]").forEach(b => b.onclick = () => { guessed = b.dataset.pick; render(); });
    }
    render();
  };

  // ==================== A4.1.2: ML Hardware & Deployment Configurator ====================
  S["A4.1.2"] = function (container) {
    const workloads = [
      { id: "brake", name: "Autonomous Emergency Braking (Inference)", reqLat: 15, needOffline: true, vramNeed: 2 },
      { id: "llm", name: "Training a 7B Parameter Vision/Text Model", reqLat: 9999, needOffline: false, vramNeed: 80 },
      { id: "watch", name: "Smartwatch Heart Arrhythmia Monitor", reqLat: 50, needOffline: true, vramNeed: 0.2 },
      { id: "batch", name: "Nightly Bank Fraud Batch Scoring (10M rows)", reqLat: 5000, needOffline: false, vramNeed: 16 }
    ];
    const hwList = [
      { id: "cpu", name: "Standard 8-Core CPU", lat: 110, vram: 16, power: "65W", offline: true, cost: "$0.10/hr", trainHrs: "420 hrs (Impractical)" },
      { id: "edge", name: "On-Device Edge NPU", lat: 8, vram: 4, power: "4W", offline: true, cost: "One-time chip", trainHrs: "N/A (Inference only)" },
      { id: "gpu", name: "Cloud Single GPU", lat: 140, vram: 24, power: "300W (Remote)", offline: false, cost: "$1.80/hr + Net", trainHrs: "18 hrs" },
      { id: "tpu", name: "Cloud Multi-GPU / TPU Pod", lat: 160, vram: 256, power: "2400W (Remote)", offline: false, cost: "$16/hr + Net", trainHrs: "1.4 hrs" }
    ];
    let wId = "brake", hId = "edge";

    function render() {
      const w = workloads.find(x => x.id === wId);
      const h = hwList.find(x => x.id === hId);
      const latOk = h.lat <= w.reqLat;
      const offOk = !w.needOffline || h.offline;
      const memOk = h.vram >= w.vramNeed;
      const verdict = latOk && offOk && memOk
        ? { ok: true, msg: "Optimal Match! Hardware meets latency, connectivity, and memory constraints." }
        : { ok: false, msg: "Constraint Warning: " + [!latOk ? `Latency (${h.lat}ms) exceeds max safe limit (${w.reqLat}ms). ` : "", !offOk ? "Needs offline reliability—cloud outages are unsafe! " : "", !memOk ? `Insufficient memory (${h.vram}GB < ${w.vramNeed}GB needed).` : ""].join("") };

      container.innerHTML = `
        <div class="sim-controls">
          <div class="control-group"><label>Workload:</label>
            <select id="hw-w" class="search-input" style="width:auto;">
              ${workloads.map(x => `<option value="${x.id}" ${x.id === wId ? "selected" : ""}>${esc(x.name)}</option>`).join("")}
            </select>
          </div>
          <div class="control-group"><label>Hardware:</label>
            <select id="hw-h" class="search-input" style="width:auto;">
              ${hwList.map(x => `<option value="${x.id}" ${x.id === hId ? "selected" : ""}>${esc(x.name)}</option>`).join("")}
            </select>
          </div>
        </div>
        <div class="metric-grid">
          <div class="metric-box"><div class="metric-label">Inference Latency</div><div class="metric-value" style="color:${latOk ? "var(--success)" : "var(--danger)"}">${h.lat} ms</div></div>
          <div class="metric-box"><div class="metric-label">Memory / VRAM</div><div class="metric-value" style="color:${memOk ? "var(--success)" : "var(--danger)"}">${h.vram} GB</div></div>
          <div class="metric-box"><div class="metric-label">Offline Capable</div><div class="metric-value" style="color:${offOk ? "var(--success)" : "var(--danger)"}">${h.offline ? "YES" : "NO"}</div></div>
          <div class="metric-box"><div class="metric-label">Power / Cost</div><div class="metric-value" style="font-size:14px;">${esc(h.power)} · ${esc(h.cost)}</div></div>
        </div>
        <div style="margin-top:12px;padding:12px 14px;border-radius:10px;border:1.5px solid ${verdict.ok ? "var(--success)" : "var(--danger)"};background:${verdict.ok ? "var(--success-soft)" : "var(--danger-soft)"};font-size:13.5px;">
          <strong>${verdict.ok ? "&#9989; " : "&#9888; "}</strong>${esc(verdict.msg)}
          ${wId === "llm" ? `<div style="margin-top:5px;font-size:12.5px;"><strong>Estimated Training Time:</strong> ${esc(h.trainHrs)}</div>` : ""}
        </div>`;
      container.querySelector("#hw-w").onchange = e => { wId = e.target.value; render(); };
      container.querySelector("#hw-h").onchange = e => { hId = e.target.value; render(); };
    }
    render();
  };

  // ==================== A4.2.1: Data Cleaning & Scaling Pipeline ====================
  S["A4.2.1"] = function (container) {
    const raw = [
      { id: "S01", age: 18, income: 22000, dup: false },
      { id: "S02", age: 25, income: 34000, dup: false },
      { id: "S03", age: null, income: 28000, dup: false },
      { id: "S04", age: 31, income: 42000, dup: false },
      { id: "S04 (DUP)", age: 31, income: 42000, dup: true },
      { id: "S05", age: 410, income: 38000, dup: false, outlier: true },
      { id: "S06", age: 29, income: 980000, dup: false, incOutlier: true }
    ];
    let dropDup = false, fixOut = false, impute = "none", scale = false;

    function render() {
      let rows = raw.map(r => ({ ...r }));
      if (dropDup) rows = rows.filter(r => !r.dup);
      if (fixOut) rows = rows.map(r => r.outlier ? { ...r, age: 41, fixedOut: true } : r);
      const validAges = rows.map(r => r.age).filter(x => x !== null).sort((a, b) => a - b);
      const meanAge = +(validAges.reduce((a, b) => a + b, 0) / validAges.length).toFixed(1);
      const mid = Math.floor(validAges.length / 2);
      const medAge = validAges.length % 2 ? validAges[mid] : +((validAges[mid - 1] + validAges[mid]) / 2).toFixed(1);

      rows = rows.map(r => {
        if (r.age === null && impute !== "none") {
          return { ...r, age: impute === "mean" ? meanAge : medAge, imputed: true };
        }
        return r;
      });
      const minA = Math.min(...rows.filter(r => r.age !== null).map(r => r.age));
      const maxA = Math.max(...rows.filter(r => r.age !== null).map(r => r.age));
      const minI = Math.min(...rows.map(r => r.income));
      const maxI = Math.max(...rows.map(r => r.income));

      let acc = 54;
      if (dropDup) acc += 8;
      if (fixOut) acc += 12;
      if (impute === "median") acc += 11;
      else if (impute === "mean") acc += (fixOut ? 9 : 3);
      if (scale) acc += 10;

      container.innerHTML = `
        <div class="sim-controls">
          <label class="control-group"><input type="checkbox" id="dc-dup" ${dropDup ? "checked" : ""}/> Drop Duplicates</label>
          <label class="control-group"><input type="checkbox" id="dc-out" ${fixOut ? "checked" : ""}/> Fix Impossible Outlier (410 -> 41)</label>
          <div class="control-group"><label>Missing Age:</label>
            <select id="dc-imp" class="search-input" style="width:auto;">
              <option value="none" ${impute === "none" ? "selected" : ""}>Leave NULL</option>
              <option value="mean" ${impute === "mean" ? "selected" : ""}>Mean (${meanAge})</option>
              <option value="median" ${impute === "median" ? "selected" : ""}>Median (${medAge})</option>
            </select>
          </div>
          <label class="control-group"><input type="checkbox" id="dc-scl" ${scale ? "checked" : ""}/> Min-Max Scale [0,1]</label>
        </div>
        <table class="data-table">
          <thead><tr><th>ID</th><th>Age</th><th>Annual Income ($)</th><th>Status</th></tr></thead>
          <tbody>
            ${rows.map(r => {
              const aDisp = r.age === null ? "NULL" : (scale ? ((r.age - minA) / (maxA - minA || 1)).toFixed(2) : r.age);
              const iDisp = scale ? ((r.income - minI) / (maxI - minI || 1)).toFixed(2) : "$" + r.income.toLocaleString();
              const aCls = r.age === null || (r.outlier && !fixOut) ? "cell-bad" : (r.imputed || r.fixedOut || scale ? "cell-fixed" : "");
              return `<tr>
                <td class="${r.dup ? "cell-bad" : ""}">${esc(r.id)}</td>
                <td class="${aCls}">${aDisp}</td>
                <td class="${scale ? "cell-fixed" : ""}">${iDisp}</td>
                <td>${r.dup ? "Duplicate!" : r.age === null ? "Missing!" : (r.outlier && !fixOut) ? "Impossible typo!" : "Clean"}</td>
              </tr>`;
            }).join("")}
          </tbody>
        </table>
        <div class="metric-grid">
          <div class="metric-box"><div class="metric-label">Mean vs Median Age</div><div class="metric-value" style="font-size:15px;">${meanAge} vs ${medAge}</div></div>
          <div class="metric-box"><div class="metric-label">Simulated KNN Acc</div><div class="metric-value" style="color:${acc >= 88 ? "var(--success)" : "var(--primary)"}">${acc}%</div></div>
          <div class="metric-box"><div class="metric-label">Feature Balance</div><div class="metric-value" style="font-size:14px;">${scale ? "Balanced [0..1]" : "Income Dominates!"}</div></div>
        </div>`;
      container.querySelector("#dc-dup").onchange = e => { dropDup = e.target.checked; render(); };
      container.querySelector("#dc-out").onchange = e => { fixOut = e.target.checked; render(); };
      container.querySelector("#dc-imp").onchange = e => { impute = e.target.value; render(); };
      container.querySelector("#dc-scl").onchange = e => { scale = e.target.checked; render(); };
    }
    render();
  };

  // ==================== A4.2.2: Feature Selection Inspector ====================
  S["A4.2.2"] = function (container) {
    const feats = [
      { id: "study", name: "Weekly_Study_Hours", corr: 0.86, kind: "Signal", on: true },
      { id: "attend", name: "Attendance_Rate", corr: 0.78, kind: "Signal", on: true },
      { id: "hw", name: "Homework_Completion", corr: 0.69, kind: "Signal", on: true },
      { id: "h_cm", name: "Height_cm", corr: 0.04, kind: "Irrelevant", on: true },
      { id: "h_in", name: "Height_inches (Duplicate!)", corr: 0.04, kind: "Redundant", on: true },
      { id: "sid", name: "Student_ID_Number", corr: -0.02, kind: "Noise", on: true },
      { id: "rand", name: "Random_Noise_Col", corr: 0.01, kind: "Noise", on: true }
    ];

    function render() {
      const active = feats.filter(f => f.on);
      const signals = active.filter(f => f.kind === "Signal").length;
      const noises = active.filter(f => f.kind !== "Signal").length;
      const collin = feats.find(f => f.id === "h_cm").on && feats.find(f => f.id === "h_in").on;
      const testAcc = Math.max(48, Math.min(95, 58 + signals * 12 - noises * 4 - (collin ? 3 : 0)));
      const trainAcc = Math.min(99, testAcc + noises * 4);
      const trainMs = 12 + active.length * 14;

      container.innerHTML = `
        <div style="font-size:13px;color:var(--text-muted);margin-bottom:10px;">Toggle columns ON/OFF to watch Test Accuracy, Overfitting Gap, and Training Time respond:</div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:8px;margin-bottom:12px;">
          ${feats.map((f, i) => `
            <label class="experiment-item ${f.on ? "checked" : ""}" style="justify-content:space-between;">
              <span><input type="checkbox" data-fi="${i}" ${f.on ? "checked" : ""}/> <strong>${esc(f.name)}</strong></span>
              <span class="badge ${f.kind === "Signal" ? "badge-auto" : "badge-hl"}">r=${f.corr}</span>
            </label>`).join("")}
        </div>
        ${collin ? `<div style="padding:9px 12px;border-radius:8px;background:var(--amber-soft);border:1px solid var(--amber-border);font-size:13px;margin-bottom:10px;"><strong>&#9888; Multicollinearity Alert:</strong> Both Height_cm and Height_inches are active—100% redundant duplicate information!</div>` : ""}
        <div class="metric-grid">
          <div class="metric-box"><div class="metric-label">Active Features</div><div class="metric-value">${active.length} / ${feats.length}</div></div>
          <div class="metric-box"><div class="metric-label">Train Accuracy</div><div class="metric-value">${trainAcc}%</div></div>
          <div class="metric-box"><div class="metric-label">Test Accuracy</div><div class="metric-value" style="color:${testAcc >= 90 ? "var(--success)" : "var(--primary)"}">${testAcc}%</div></div>
          <div class="metric-box"><div class="metric-label">Overfit Gap</div><div class="metric-value" style="color:${trainAcc - testAcc > 8 ? "var(--danger)" : "var(--success)"}">${trainAcc - testAcc}%</div></div>
          <div class="metric-box"><div class="metric-label">Train Time</div><div class="metric-value">${trainMs} ms</div></div>
        </div>`;
      container.querySelectorAll("[data-fi]").forEach(cb => cb.onchange = () => { feats[+cb.dataset.fi].on = cb.checked; render(); });
    }
    render();
  };

  // ==================== A4.2.3: PCA Projection Explorer ====================
  S["A4.2.3"] = function (container) {
    const pts = [
      [-110,-62],[-95,-58],[-82,-39],[-70,-46],[-55,-26],[-40,-30],[-25,-10],
      [-10,-16],[8,12],[22,6],[38,24],[52,18],[68,42],[85,36],[100,56],[115,65]
    ];
    let deg = 0;
    const totalVar = pts.reduce((s, p) => s + p[0] * p[0] + p[1] * p[1], 0) / pts.length;
    // Exact optimal PC1 angle
    let bestDeg = 0, bestV = 0;
    for (let d = 0; d < 180; d++) {
      const r = d * Math.PI / 180, ux = Math.cos(r), uy = Math.sin(r);
      const v = pts.reduce((s, p) => s + Math.pow(p[0] * ux + p[1] * uy, 2), 0) / pts.length;
      if (v > bestV) { bestV = v; bestDeg = d; }
    }

    container.innerHTML = `
      <div class="sim-controls">
        <div class="control-group"><label>Projection Angle: <strong id="pca-deg">0°</strong></label>
          <input type="range" id="pca-slider" min="0" max="179" value="0" style="width:190px;"/>
        </div>
        <button class="btn btn-sm btn-primary" id="pca-snap">Snap to Optimal PC1 (${bestDeg}°)</button>
      </div>
      <canvas class="sim-canvas" id="pca-cvs" width="560" height="290"></canvas>
      <div class="metric-grid">
        <div class="metric-box"><div class="metric-label">Explained Variance</div><div class="metric-value" id="pca-ret" style="color:var(--success)">—</div></div>
        <div class="metric-box"><div class="metric-label">Information Lost</div><div class="metric-value" id="pca-lost" style="color:var(--danger)">—</div></div>
      </div>`;
    const cvs = container.querySelector("#pca-cvs"), ctx = cvs.getContext("2d");

    function draw() {
      const rad = deg * Math.PI / 180, ux = Math.cos(rad), uy = Math.sin(rad);
      const cx = 280, cy = 145;
      ctx.clearRect(0, 0, cvs.width, cvs.height);
      // Axes
      ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(560, cy); ctx.moveTo(cx, 0); ctx.lineTo(cx, 290); ctx.stroke();
      // Candidate PC1 line
      ctx.strokeStyle = "#ea580c"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(cx - ux * 240, cy + uy * 240); ctx.lineTo(cx + ux * 240, cy - uy * 240); ctx.stroke();
      // Points + orthogonal projection drops
      let pv = 0;
      pts.forEach(([x, y]) => {
        const dot = x * ux + y * uy;
        pv += dot * dot;
        const px = dot * ux, py = dot * uy;
        ctx.strokeStyle = "#fca5a5"; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(cx + x, cy - y); ctx.lineTo(cx + px, cy - py); ctx.stroke();
        ctx.fillStyle = "#0f172a"; ctx.beginPath(); ctx.arc(cx + x, cy - y, 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#0d9488"; ctx.beginPath(); ctx.arc(cx + px, cy - py, 3.5, 0, Math.PI * 2); ctx.fill();
      });
      const ret = Math.min(100, (pv / pts.length / totalVar) * 100);
      container.querySelector("#pca-deg").textContent = deg + "°";
      container.querySelector("#pca-ret").textContent = ret.toFixed(1) + "%";
      container.querySelector("#pca-lost").textContent = (100 - ret).toFixed(1) + "%";
    }
    container.querySelector("#pca-slider").oninput = e => { deg = +e.target.value; draw(); };
    container.querySelector("#pca-snap").onclick = () => { deg = bestDeg; container.querySelector("#pca-slider").value = deg; draw(); };
    draw();
  };

  // ==================== A4.3.1: Linear Regression & Gradient Descent ====================
  S["A4.3.1"] = function (container) {
    let pts = [{ x: 1, y: 22 }, { x: 2, y: 31 }, { x: 3, y: 38 }, { x: 4, y: 49 }, { x: 5, y: 58 }, { x: 6, y: 69 }, { x: 7, y: 76 }, { x: 8, y: 86 }];
    let m = 4.0, b = 25.0;

    container.innerHTML = `
      <div class="sim-controls">
        <div class="control-group"><label>Slope m: <strong id="lr-m-v">4.0</strong></label><input type="range" id="lr-m" min="-2" max="15" step="0.2" value="4"/></div>
        <div class="control-group"><label>Intercept b: <strong id="lr-b-v">25.0</strong></label><input type="range" id="lr-b" min="-10" max="60" step="0.5" value="25"/></div>
        <button class="btn btn-sm btn-primary" id="lr-gd">Step Gradient Descent</button>
        <button class="btn btn-sm btn-accent" id="lr-fit">Auto-Fit</button>
        <button class="btn btn-sm btn-secondary" id="lr-rst">Reset Points</button>
      </div>
      <div style="font-size:12px;color:var(--text-light);margin-bottom:6px;">Tip: Click anywhere on the chart to drop a new point (or an outlier!) and watch MSE react.</div>
      <canvas class="sim-canvas" id="lr-cvs" width="560" height="280"></canvas>
      <div class="metric-grid">
        <div class="metric-box"><div class="metric-label">Equation</div><div class="metric-value" id="lr-eq" style="font-size:15px;">—</div></div>
        <div class="metric-box"><div class="metric-label">Mean Squared Error</div><div class="metric-value" id="lr-mse">—</div></div>
      </div>`;
    const cvs = container.querySelector("#lr-cvs"), ctx = cvs.getContext("2d");

    function calcMSE() {
      return pts.reduce((s, p) => s + Math.pow(p.y - (m * p.x + b), 2), 0) / pts.length;
    }
    function draw() {
      ctx.clearRect(0, 0, cvs.width, cvs.height);
      const pad = 38, W = cvs.width - pad * 2, H = cvs.height - pad * 2;
      const sx = x => pad + (x / 10) * W, sy = y => cvs.height - pad - (y / 110) * H;
      ctx.strokeStyle = "#cbd5e1"; ctx.beginPath(); ctx.moveTo(pad, pad); ctx.lineTo(pad, cvs.height - pad); ctx.lineTo(cvs.width - pad, cvs.height - pad); ctx.stroke();
      // Line
      ctx.strokeStyle = "#ea580c"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(sx(0), sy(b)); ctx.lineTo(sx(10), sy(m * 10 + b)); ctx.stroke();
      // Residuals & dots
      pts.forEach(p => {
        const yh = m * p.x + b;
        ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(sx(p.x), sy(p.y)); ctx.lineTo(sx(p.x), sy(yh)); ctx.stroke();
        ctx.fillStyle = "#0f172a"; ctx.beginPath(); ctx.arc(sx(p.x), sy(p.y), 5, 0, Math.PI * 2); ctx.fill();
      });
      container.querySelector("#lr-m").value = m; container.querySelector("#lr-b").value = b;
      container.querySelector("#lr-m-v").textContent = m.toFixed(1);
      container.querySelector("#lr-b-v").textContent = b.toFixed(1);
      container.querySelector("#lr-eq").textContent = `y = ${m.toFixed(2)}x + ${b.toFixed(2)}`;
      const mse = calcMSE();
      const mseEl = container.querySelector("#lr-mse");
      mseEl.textContent = mse.toFixed(2);
      mseEl.style.color = mse < 15 ? "var(--success)" : "var(--danger)";
    }
    function stepGD(iters) {
      const lr = 0.025, n = pts.length;
      for (let i = 0; i < iters; i++) {
        const dm = (-2 / n) * pts.reduce((s, p) => s + p.x * (p.y - (m * p.x + b)), 0);
        const db = (-2 / n) * pts.reduce((s, p) => s + (p.y - (m * p.x + b)), 0);
        m -= lr * dm; b -= lr * db;
      }
      draw();
    }
    container.querySelector("#lr-m").oninput = e => { m = +e.target.value; draw(); };
    container.querySelector("#lr-b").oninput = e => { b = +e.target.value; draw(); };
    container.querySelector("#lr-gd").onclick = () => stepGD(15);
    container.querySelector("#lr-fit").onclick = () => stepGD(600);
    container.querySelector("#lr-rst").onclick = () => { pts = [{ x: 1, y: 22 }, { x: 2, y: 31 }, { x: 3, y: 38 }, { x: 4, y: 49 }, { x: 5, y: 58 }, { x: 6, y: 69 }, { x: 7, y: 76 }, { x: 8, y: 86 }]; m = 4; b = 25; draw(); };
    cvs.onclick = e => {
      const r = cvs.getBoundingClientRect(), pad = 38;
      const cx = (e.clientX - r.left) * (cvs.width / r.width), cy = (e.clientY - r.top) * (cvs.height / r.height);
      const x = Math.max(0.5, Math.min(9.5, ((cx - pad) / (cvs.width - pad * 2)) * 10));
      const y = Math.max(5, Math.min(105, ((cvs.height - pad - cy) / (cvs.height - pad * 2)) * 110));
      pts.push({ x, y }); draw();
    };
    draw();
  };

  // ==================== A4.3.2: Multi-Classifier Lab (KNN / Logistic / Decision Tree) ====================
  S["A4.3.2"] = function (container) {
    const train = [
      { x: 1.5, y: 2.0, c: 0 }, { x: 2.2, y: 1.4, c: 0 }, { x: 2.8, y: 3.1, c: 0 }, { x: 1.8, y: 4.0, c: 0 }, { x: 3.4, y: 2.3, c: 0 }, { x: 4.1, y: 3.6, c: 0 }, { x: 2.5, y: 5.5, c: 0 },
      { x: 6.2, y: 6.8, c: 1 }, { x: 7.4, y: 5.5, c: 1 }, { x: 8.1, y: 7.6, c: 1 }, { x: 6.8, y: 8.2, c: 1 }, { x: 5.5, y: 7.0, c: 1 }, { x: 8.5, y: 4.4, c: 1 }, { x: 7.1, y: 3.9, c: 1 },
      { x: 4.6, y: 5.2, c: 1 } // boundary outlier!
    ];
    let mode = "knn", kVal = 3, thresh = 0.5, depth = 2, query = { x: 5.0, y: 4.8 };

    function render() {
      container.innerHTML = `
        <div class="pill-tabs">
          <button class="pill-tab ${mode === "knn" ? "active" : ""}" data-m="knn">1. KNN Classifier</button>
          <button class="pill-tab ${mode === "log" ? "active" : ""}" data-m="log">2. Logistic Sigmoid</button>
          <button class="pill-tab ${mode === "tree" ? "active" : ""}" data-m="tree">3. Decision Tree Splits</button>
        </div>
        <div class="sim-controls" id="clf-ctrl"></div>
        <canvas class="sim-canvas" id="clf-cvs" width="560" height="290"></canvas>
        <div class="metric-grid" id="clf-metrics"></div>`;

      const ctrl = container.querySelector("#clf-ctrl");
      if (mode === "knn") {
        ctrl.innerHTML = `<div class="control-group"><label>Neighbours K: <strong>${kVal}</strong></label><input type="range" id="c-k" min="1" max="11" step="2" value="${kVal}"/></div><span style="font-size:12.5px;color:var(--text-muted);">Click canvas to move the gold query star ★</span>`;
        ctrl.querySelector("#c-k").oninput = e => { kVal = +e.target.value; render(); };
      } else if (mode === "log") {
        ctrl.innerHTML = `<div class="control-group"><label>Decision Threshold: <strong>${thresh.toFixed(2)}</strong></label><input type="range" id="c-t" min="0.15" max="0.85" step="0.05" value="${thresh}"/></div><span style="font-size:12.5px;color:var(--text-muted);">Lower threshold catches more Class 1 (higher Recall)</span>`;
        ctrl.querySelector("#c-t").oninput = e => { thresh = +e.target.value; render(); };
      } else {
        ctrl.innerHTML = `<div class="control-group"><label>Max Tree Depth: <strong>${depth}</strong></label><input type="range" id="c-d" min="1" max="3" step="1" value="${depth}"/></div><span style="font-size:12.5px;color:var(--text-muted);">Watch axis-aligned splits carve rectangular regions</span>`;
        ctrl.querySelector("#c-d").oninput = e => { depth = +e.target.value; render(); };
      }

      const cvs = container.querySelector("#clf-cvs"), ctx = cvs.getContext("2d");
      const sx = x => 30 + (x / 10) * 500, sy = y => 265 - (y / 10) * 240;
      ctx.clearRect(0, 0, cvs.width, cvs.height);

      if (mode === "knn") {
        const dists = train.map(p => ({ p, d: Math.hypot(p.x - query.x, p.y - query.y) })).sort((a, b) => a.d - b.d);
        const top = dists.slice(0, kVal);
        const c1 = top.filter(t => t.p.c === 1).length, c0 = kVal - c1;
        const pred = c1 > c0 ? "Class 1 (Coral)" : "Class 0 (Teal)";
        // Circle radius
        const radPx = (top[top.length - 1].d / 10) * 500;
        ctx.fillStyle = "rgba(234,88,12,0.07)"; ctx.strokeStyle = "#ea580c"; ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.arc(sx(query.x), sy(query.y), radPx, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.setLineDash([]);
        top.forEach(t => {
          ctx.strokeStyle = "#94a3b8"; ctx.beginPath(); ctx.moveTo(sx(query.x), sy(query.y)); ctx.lineTo(sx(t.p.x), sy(t.p.y)); ctx.stroke();
        });
        container.querySelector("#clf-metrics").innerHTML = `
          <div class="metric-box"><div class="metric-label">Predicted Class</div><div class="metric-value" style="font-size:16px;color:${c1 > c0 ? "var(--primary)" : "var(--accent)"}">${pred}</div></div>
          <div class="metric-box"><div class="metric-label">Vote Split</div><div class="metric-value">${c1} vs ${c0}</div></div>`;
      } else if (mode === "log") {
        // Sigmoid curve of z = 1.2*(x - 5)
        ctx.strokeStyle = "#e2e8f0"; ctx.beginPath(); ctx.moveTo(30, 145); ctx.lineTo(530, 145); ctx.stroke();
        const ty = 265 - thresh * 240;
        ctx.strokeStyle = "#d97706"; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(30, ty); ctx.lineTo(530, ty); ctx.stroke(); ctx.setLineDash([]);
        ctx.strokeStyle = "#ea580c"; ctx.lineWidth = 3; ctx.beginPath();
        for (let x = 0; x <= 10; x += 0.1) {
          const p = 1 / (1 + Math.exp(-1.1 * (x - 5)));
          const px = sx(x), py = 265 - p * 240;
          if (x === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
        const xCut = 5 - Math.log(1 / thresh - 1) / 1.1;
        ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(sx(xCut), 20); ctx.lineTo(sx(xCut), 265); ctx.stroke();
        const qProb = 1 / (1 + Math.exp(-1.1 * (query.x - 5)));
        container.querySelector("#clf-metrics").innerHTML = `
          <div class="metric-box"><div class="metric-label">Boundary x*</div><div class="metric-value">${xCut.toFixed(2)}</div></div>
          <div class="metric-box"><div class="metric-label">Query P(Class 1)</div><div class="metric-value">${(qProb * 100).toFixed(1)}%</div></div>
          <div class="metric-box"><div class="metric-label">Decision</div><div class="metric-value" style="font-size:15px;">${qProb >= thresh ? "Class 1" : "Class 0"}</div></div>`;
      } else {
        // Decision tree rectangular splits
        ctx.fillStyle = "rgba(13,148,136,0.12)"; ctx.fillRect(30, 25, sx(4.9) - 30, 240);
        ctx.fillStyle = "rgba(234,88,12,0.12)"; ctx.fillRect(sx(4.9), 25, 530 - sx(4.9), 240);
        ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(sx(4.9), 25); ctx.lineTo(sx(4.9), 265); ctx.stroke();
        if (depth >= 2) {
          ctx.fillStyle = "rgba(234,88,12,0.18)"; ctx.fillRect(sx(4.2), 25, sx(4.9) - sx(4.2), sy(4.6) - 25);
          ctx.strokeStyle = "#7e22ce"; ctx.beginPath(); ctx.moveTo(sx(4.2), 25); ctx.lineTo(sx(4.2), sy(4.6)); ctx.lineTo(sx(4.9), sy(4.6)); ctx.stroke();
        }
        if (depth >= 3) {
          ctx.strokeStyle = "#dc2626"; ctx.strokeRect(sx(4.35), sy(5.6), sx(4.85) - sx(4.35), sy(4.8) - sy(5.6));
        }
        container.querySelector("#clf-metrics").innerHTML = `
          <div class="metric-box"><div class="metric-label">Tree Depth</div><div class="metric-value">${depth}</div></div>
          <div class="metric-box"><div class="metric-label">Fit Diagnosis</div><div class="metric-value" style="font-size:14px;color:${depth === 2 ? "var(--success)" : depth === 3 ? "var(--danger)" : "var(--amber)"}">${depth === 1 ? "Slightly Simple" : depth === 2 ? "Balanced Generalization" : "Memorizing Outlier (Overfit!)"}</div></div>`;
      }

      if (mode !== "log") {
        train.forEach(p => {
          ctx.fillStyle = p.c === 1 ? "#ea580c" : "#0d9488";
          ctx.beginPath(); ctx.arc(sx(p.x), sy(p.y), 6, 0, Math.PI * 2); ctx.fill();
        });
        ctx.fillStyle = "#f59e0b"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(sx(query.x), sy(query.y), 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }

      container.querySelectorAll("[data-m]").forEach(b => b.onclick = () => { mode = b.dataset.m; render(); });
      cvs.onclick = e => {
        const r = cvs.getBoundingClientRect();
        const cx = (e.clientX - r.left) * (cvs.width / r.width), cy = (e.clientY - r.top) * (cvs.height / r.height);
        query.x = Math.max(0.2, Math.min(9.8, ((cx - 30) / 500) * 10));
        query.y = Math.max(0.2, Math.min(9.8, ((265 - cy) / 240) * 10));
        render();
      };
    }
    render();
  };

  // ==================== A4.3.3: Confusion Matrix, Bias-Variance & K-Fold Lab ====================
  S["A4.3.3"] = function (container) {
    let tp = 18, fp = 4, fn = 2, tn = 76, complexity = 5, foldActive = 0;

    function render() {
      const tot = tp + fp + fn + tn || 1;
      const acc = (tp + tn) / tot, prec = tp / (tp + fp || 1), rec = tp / (tp + fn || 1);
      const f1 = (prec + rec) ? (2 * prec * rec) / (prec + rec) : 0;
      const trErr = Math.max(1, 34 - complexity * 3.4);
      const valErr = Math.round(11 + Math.pow(complexity - 5, 2) * 1.6);

      container.innerHTML = `
        <div class="sim-controls">
          <div class="control-group"><label>TP: <strong>${tp}</strong></label><input type="range" id="cm-tp" min="0" max="50" value="${tp}"/></div>
          <div class="control-group"><label>FP: <strong>${fp}</strong></label><input type="range" id="cm-fp" min="0" max="50" value="${fp}"/></div>
          <div class="control-group"><label>FN: <strong>${fn}</strong></label><input type="range" id="cm-fn" min="0" max="50" value="${fn}"/></div>
          <div class="control-group"><label>TN: <strong>${tn}</strong></label><input type="range" id="cm-tn" min="0" max="150" value="${tn}"/></div>
        </div>
        <div class="metric-grid" style="margin-bottom:14px;">
          <div class="metric-box"><div class="metric-label">Accuracy</div><div class="metric-value">${(acc * 100).toFixed(1)}%</div></div>
          <div class="metric-box"><div class="metric-label">Precision</div><div class="metric-value" style="color:var(--primary)">${(prec * 100).toFixed(1)}%</div></div>
          <div class="metric-box"><div class="metric-label">Recall</div><div class="metric-value" style="color:var(--accent)">${(rec * 100).toFixed(1)}%</div></div>
          <div class="metric-box"><div class="metric-label">F1-Score</div><div class="metric-value">${(f1 * 100).toFixed(1)}%</div></div>
        </div>
        <div class="sim-controls">
          <div class="control-group"><label>Hyperparameter Complexity (Tree Depth): <strong>${complexity}</strong></label><input type="range" id="cm-cx" min="1" max="10" value="${complexity}"/></div>
          <button class="btn btn-sm btn-secondary" id="cm-fold">Rotate 5-Fold Val (Fold ${foldActive + 1}/5)</button>
        </div>
        <div style="display:flex;gap:6px;margin-bottom:10px;">
          ${[0,1,2,3,4].map(i => `<div style="flex:1;padding:7px;text-align:center;border-radius:7px;font-size:12px;font-weight:700;background:${i === foldActive ? "var(--primary)" : "var(--surface-alt)"};color:${i === foldActive ? "#fff" : "var(--text-muted)"};">Fold ${i+1} ${i === foldActive ? "(VAL)" : "(Train)"}</div>`).join("")}
        </div>
        <div class="bar-row"><div class="bar-label">Training Error</div><div class="bar-track"><div class="bar-fill" style="width:${trErr * 2}%;background:var(--accent);"></div></div><div class="bar-val">${trErr.toFixed(0)}%</div></div>
        <div class="bar-row"><div class="bar-label">Validation Error</div><div class="bar-track"><div class="bar-fill" style="width:${valErr * 2}%;background:${complexity > 7 ? "var(--danger)" : "var(--primary)"};"></div></div><div class="bar-val">${valErr}%</div></div>
        <div style="font-size:12.5px;color:var(--text-muted);margin-top:4px;">Status: <strong>${complexity <= 3 ? "Underfitting (High Bias — model too simple)" : complexity <= 6 ? "Sweet Spot! Balanced Bias-Variance" : "Overfitting (High Variance — memorizing noise!)"}</strong></div>`;
      container.querySelector("#cm-tp").oninput = e => { tp = +e.target.value; render(); };
      container.querySelector("#cm-fp").oninput = e => { fp = +e.target.value; render(); };
      container.querySelector("#cm-fn").oninput = e => { fn = +e.target.value; render(); };
      container.querySelector("#cm-tn").oninput = e => { tn = +e.target.value; render(); };
      container.querySelector("#cm-cx").oninput = e => { complexity = +e.target.value; render(); };
      container.querySelector("#cm-fold").onclick = () => { foldActive = (foldActive + 1) % 5; render(); };
    }
    render();
  };

  // ==================== A4.3.4: K-Means Clustering & Elbow Lab ====================
  S["A4.3.4"] = function (container) {
    const pts = [
      {x:1.4,y:2.1},{x:1.9,y:1.6},{x:2.3,y:2.6},{x:1.1,y:2.9},{x:2.6,y:1.8},
      {x:4.8,y:7.6},{x:5.3,y:8.2},{x:4.4,y:8.5},{x:5.7,y:7.4},{x:5.0,y:6.9},
      {x:8.0,y:2.6},{x:8.6,y:3.2},{x:7.6,y:3.6},{x:8.9,y:2.1},{x:8.2,y:1.9}
    ];
    const colors = ["#ea580c", "#0d9488", "#7e22ce", "#2563eb"];
    let K = 3, centroids = [], assigns = pts.map(() => -1), view = "cluster", step = 0;

    function initCentroids() {
      centroids = Array.from({ length: K }, () => ({ x: 1 + Math.random() * 8, y: 1 + Math.random() * 8 }));
      assigns = pts.map(() => -1); step = 0;
    }
    initCentroids();

    function assignStep() {
      assigns = pts.map(p => {
        let bi = 0, bd = 1e9;
        centroids.forEach((c, i) => { const d = Math.hypot(p.x - c.x, p.y - c.y); if (d < bd) { bd = d; bi = i; } });
        return bi;
      });
    }
    function updateStep() {
      centroids.forEach((c, i) => {
        const mem = pts.filter((_, idx) => assigns[idx] === i);
        if (mem.length) {
          c.x = mem.reduce((s, p) => s + p.x, 0) / mem.length;
          c.y = mem.reduce((s, p) => s + p.y, 0) / mem.length;
        }
      });
      step++;
    }
    function calcWCSS() {
      if (assigns[0] === -1) return null;
      return pts.reduce((s, p, i) => { const c = centroids[assigns[i]]; return s + Math.pow(p.x - c.x, 2) + Math.pow(p.y - c.y, 2); }, 0);
    }

    function render() {
      container.innerHTML = `
        <div class="sim-controls">
          <div class="control-group"><label>K: <strong>${K}</strong></label><input type="range" id="km-k" min="2" max="4" value="${K}"/></div>
          <button class="btn btn-sm btn-primary" id="km-asg">1. Assign</button>
          <button class="btn btn-sm btn-accent" id="km-upd">2. Update Centroids</button>
          <button class="btn btn-sm btn-secondary" id="km-re">Re-Init Random</button>
          <button class="btn btn-sm btn-secondary" id="km-v">${view === "cluster" ? "Show Elbow Chart" : "Back to Clusters"}</button>
        </div>
        <canvas class="sim-canvas" id="km-cvs" width="560" height="280"></canvas>
        <div class="metric-grid">
          <div class="metric-box"><div class="metric-label">Iterations</div><div class="metric-value">${step}</div></div>
          <div class="metric-box"><div class="metric-label">WCSS (Inertia)</div><div class="metric-value">${calcWCSS() === null ? "Run Assign" : calcWCSS().toFixed(1)}</div></div>
        </div>`;
      const cvs = container.querySelector("#km-cvs"), ctx = cvs.getContext("2d");
      ctx.clearRect(0, 0, cvs.width, cvs.height);

      if (view === "cluster") {
        const sx = x => 30 + (x / 10) * 500, sy = y => 255 - (y / 10) * 230;
        pts.forEach((p, i) => {
          const ci = assigns[i];
          if (ci >= 0) {
            ctx.strokeStyle = "rgba(148,163,184,0.35)"; ctx.beginPath(); ctx.moveTo(sx(p.x), sy(p.y)); ctx.lineTo(sx(centroids[ci].x), sy(centroids[ci].y)); ctx.stroke();
          }
          ctx.fillStyle = ci >= 0 ? colors[ci] : "#475569";
          ctx.beginPath(); ctx.arc(sx(p.x), sy(p.y), 6, 0, Math.PI * 2); ctx.fill();
        });
        centroids.forEach((c, i) => {
          ctx.fillStyle = colors[i]; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 2.5;
          ctx.fillRect(sx(c.x) - 8, sy(c.y) - 8, 16, 16); ctx.strokeRect(sx(c.x) - 8, sy(c.y) - 8, 16, 16);
        });
      } else {
        const elbow = [{ k: 1, w: 225 }, { k: 2, w: 96 }, { k: 3, w: 12 }, { k: 4, w: 9 }, { k: 5, w: 7 }];
        ctx.strokeStyle = "#cbd5e1"; ctx.beginPath(); ctx.moveTo(60, 25); ctx.lineTo(60, 240); ctx.lineTo(520, 240); ctx.stroke();
        ctx.strokeStyle = "#ea580c"; ctx.lineWidth = 3; ctx.beginPath();
        elbow.forEach((e, i) => {
          const x = 90 + i * 95, y = 240 - (e.w / 240) * 200;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        });
        ctx.stroke();
        elbow.forEach((e, i) => {
          const x = 90 + i * 95, y = 240 - (e.w / 240) * 200;
          ctx.fillStyle = e.k === 3 ? "#16a34a" : "#0f172a";
          ctx.beginPath(); ctx.arc(x, y, e.k === 3 ? 8 : 5, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#0f172a"; ctx.font = "bold 12px sans-serif";
          ctx.fillText("K=" + e.k, x - 12, 260);
          if (e.k === 3) ctx.fillText("ELBOW (K=3)!", x - 28, y - 14);
        });
      }
      container.querySelector("#km-k").oninput = e => { K = +e.target.value; initCentroids(); render(); };
      container.querySelector("#km-asg").onclick = () => { assignStep(); render(); };
      container.querySelector("#km-upd").onclick = () => { if (assigns[0] === -1) assignStep(); updateStep(); render(); };
      container.querySelector("#km-re").onclick = () => { initCentroids(); render(); };
      container.querySelector("#km-v").onclick = () => { view = view === "cluster" ? "elbow" : "cluster"; render(); };
    }
    render();
  };

  // ==================== A4.3.5: Association Rule Market Basket Miner ====================
  S["A4.3.5"] = function (container) {
    const items = ["Bread", "Butter", "Milk", "Coffee", "Pastry"];
    const baskets = [
      ["Bread", "Butter", "Milk"], ["Bread", "Butter"], ["Coffee", "Pastry", "Milk"],
      ["Bread", "Butter", "Milk"], ["Coffee", "Pastry"], ["Milk", "Bread"],
      ["Coffee", "Pastry", "Milk"], ["Bread", "Butter", "Coffee"], ["Milk", "Bread"], ["Coffee", "Pastry"]
    ].map(arr => new Set(arr));
    let ant = "Coffee", cons = "Pastry", minSup = 0.2;

    function render() {
      const n = baskets.length;
      const cA = baskets.filter(b => b.has(ant)).length;
      const cB = baskets.filter(b => b.has(cons)).length;
      const cAB = baskets.filter(b => b.has(ant) && b.has(cons)).length;
      const sup = cAB / n, conf = cA ? cAB / cA : 0, lift = cB ? conf / (cB / n) : 0;

      container.innerHTML = `
        <div class="sim-controls">
          <div class="control-group"><label>Rule: IF</label>
            <select id="ar-a" class="search-input" style="width:auto;">${items.map(x => `<option ${x === ant ? "selected" : ""}>${x}</option>`).join("")}</select>
            <span>&rarr; THEN</span>
            <select id="ar-b" class="search-input" style="width:auto;">${items.map(x => `<option ${x === cons ? "selected" : ""}>${x}</option>`).join("")}</select>
          </div>
          <div class="control-group"><label>Min Support: <strong>${(minSup * 100).toFixed(0)}%</strong></label><input type="range" id="ar-ms" min="0.1" max="0.6" step="0.1" value="${minSup}"/></div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:6px;margin-bottom:12px;">
          ${baskets.map((b, bi) => `
            <div style="border:1px solid var(--border);border-radius:8px;padding:6px 8px;background:#fff;font-size:12px;">
              <strong>T${bi + 1}:</strong>
              ${items.map(it => `<button class="btn btn-sm" data-bi="${bi}" data-it="${it}" style="padding:2px 6px;margin:2px;font-size:11px;background:${b.has(it) ? "var(--primary-soft)" : "var(--surface-alt)"};color:${b.has(it) ? "var(--primary)" : "var(--text-light)"};border-color:${b.has(it) ? "var(--primary)" : "var(--border)"};">${it}</button>`).join("")}
            </div>`).join("")}
        </div>
        <div class="metric-grid">
          <div class="metric-box"><div class="metric-label">Support</div><div class="metric-value" style="color:${sup >= minSup ? "var(--success)" : "var(--danger)"}">${(sup * 100).toFixed(0)}%</div></div>
          <div class="metric-box"><div class="metric-label">Confidence</div><div class="metric-value">${(conf * 100).toFixed(0)}%</div></div>
          <div class="metric-box"><div class="metric-label">Lift</div><div class="metric-value" style="color:${lift > 1.05 ? "var(--success)" : lift < 0.95 ? "var(--danger)" : "var(--amber)"}">${lift.toFixed(2)}</div></div>
          <div class="metric-box"><div class="metric-label">Apriori Status</div><div class="metric-value" style="font-size:13.5px;">${ant === cons ? "Pick 2 diff items" : sup < minSup ? "Pruned (Low Sup)" : lift > 1.05 ? "Strong Link!" : "Coincidence / Neg"}</div></div>
        </div>`;
      container.querySelector("#ar-a").onchange = e => { ant = e.target.value; render(); };
      container.querySelector("#ar-b").onchange = e => { cons = e.target.value; render(); };
      container.querySelector("#ar-ms").oninput = e => { minSup = +e.target.value; render(); };
      container.querySelectorAll("[data-bi]").forEach(btn => btn.onclick = () => {
        const b = baskets[+btn.dataset.bi], it = btn.dataset.it;
        if (b.has(it)) b.delete(it); else b.add(it);
        render();
      });
    }
    render();
  };

  // ==================== A4.3.6: RL Gridworld Q-Learning ====================
  S["A4.3.6"] = function (container) {
    const N = 4, goal = 15, trap = 5, wall = 9;
    let Q = Array.from({ length: 16 }, () => [0, 0, 0, 0]); // U,R,D,L
    let eps = 0.3, gamma = 0.9, episodes = 0, agent = 0, lastR = 0;
    const dirs = [-4, 1, 4, -1], arrows = ["↑", "→", "↓", "←"];

    function stepEnv(s, a) {
      const r = Math.floor(s / 4), c = s % 4;
      let nr = r + (a === 0 ? -1 : a === 2 ? 1 : 0);
      let nc = c + (a === 1 ? 1 : a === 3 ? -1 : 0);
      if (nr < 0 || nr >= N || nc < 0 || nc >= N) return { ns: s, rew: -0.5 };
      const ns = nr * 4 + nc;
      if (ns === wall) return { ns: s, rew: -0.5 };
      if (ns === goal) return { ns, rew: 10 };
      if (ns === trap) return { ns, rew: -8 };
      return { ns, rew: -0.2 };
    }
    function pickAction(s) {
      if (Math.random() < eps) return Math.floor(Math.random() * 4);
      let best = 0;
      for (let i = 1; i < 4; i++) if (Q[s][i] > Q[s][best]) best = i;
      return best;
    }
    function runEpisodes(cnt) {
      for (let e = 0; e < cnt; e++) {
        let s = 0, steps = 0;
        while (s !== goal && s !== trap && steps < 40) {
          const a = pickAction(s);
          const { ns, rew } = stepEnv(s, a);
          Q[s][a] += 0.4 * (rew + gamma * Math.max(...Q[ns]) - Q[s][a]);
          s = ns; steps++;
        }
        episodes++;
      }
      agent = 0;
    }

    function render() {
      container.innerHTML = `
        <div class="sim-controls">
          <div class="control-group"><label>Epsilon (Explore): <strong>${eps.toFixed(1)}</strong></label><input type="range" id="rl-e" min="0" max="1" step="0.1" value="${eps}"/></div>
          <div class="control-group"><label>Gamma (Discount): <strong>${gamma.toFixed(1)}</strong></label><input type="range" id="rl-g" min="0.1" max="0.95" step="0.05" value="${gamma}"/></div>
          <button class="btn btn-sm btn-primary" id="rl-step">1 Step</button>
          <button class="btn btn-sm btn-accent" id="rl-tr">Train 50 Episodes</button>
          <button class="btn btn-sm btn-secondary" id="rl-rst">Reset Q-Table</button>
        </div>
        <div style="display:grid;grid-template-columns:repeat(4,72px);gap:6px;justify-content:center;margin:10px 0;">
          ${Array.from({ length: 16 }, (_, i) => {
            const bestV = Math.max(...Q[i]);
            const bestA = Q[i].indexOf(bestV);
            let bg = "#fff", lbl = bestV !== 0 ? `${arrows[bestA]} ${bestV.toFixed(1)}` : "·";
            if (i === goal) { bg = "#dcfce7"; lbl = "GOAL +10"; }
            else if (i === trap) { bg = "#fee2e2"; lbl = "TRAP -8"; }
            else if (i === wall) { bg = "#334155"; lbl = "WALL"; }
            else if (i === agent) { bg = "#ffedd5"; }
            return `<div style="height:64px;border:2px solid ${i === agent ? "var(--primary)" : "var(--border-strong)"};border-radius:9px;background:${bg};color:${i === wall ? "#fff" : "var(--text)"};display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:12px;font-weight:800;">
              ${i === agent ? '<div style="font-size:16px;">&#129424;</div>' : ""}
              <div>${lbl}</div>
            </div>`;
          }).join("")}
        </div>
        <div class="metric-grid">
          <div class="metric-box"><div class="metric-label">Episodes Trained</div><div class="metric-value">${episodes}</div></div>
          <div class="metric-box"><div class="metric-label">Last Step Reward</div><div class="metric-value">${lastR.toFixed(1)}</div></div>
        </div>`;
      container.querySelector("#rl-e").oninput = e => { eps = +e.target.value; render(); };
      container.querySelector("#rl-g").oninput = e => { gamma = +e.target.value; render(); };
      container.querySelector("#rl-step").onclick = () => {
        const a = pickAction(agent);
        const { ns, rew } = stepEnv(agent, a);
        Q[agent][a] += 0.4 * (rew + gamma * Math.max(...Q[ns]) - Q[agent][a]);
        lastR = rew; agent = (ns === goal || ns === trap) ? 0 : ns;
        if (ns === goal || ns === trap) episodes++;
        render();
      };
      container.querySelector("#rl-tr").onclick = () => { runEpisodes(50); render(); };
      container.querySelector("#rl-rst").onclick = () => { Q = Array.from({ length: 16 }, () => [0, 0, 0, 0]); episodes = 0; agent = 0; lastR = 0; render(); };
    }
    render();
  };

  // ==================== A4.3.7: Genetic Algorithm Evolver ====================
  S["A4.3.7"] = function (container) {
    const TARGET = "1011010110";
    let mutRate = 0.12, gen = 1, pop = [];
    function randCh() { return Array.from({ length: TARGET.length }, () => Math.random() < 0.5 ? "0" : "1").join(""); }
    function fit(c) { let s = 0; for (let i = 0; i < TARGET.length; i++) if (c[i] === TARGET[i]) s++; return s; }
    function reset() { gen = 1; pop = Array.from({ length: 8 }, randCh).sort((a, b) => fit(b) - fit(a)); }
    reset();

    function evolve(steps) {
      for (let t = 0; t < steps; t++) {
        pop.sort((a, b) => fit(b) - fit(a));
        const next = [pop[0], pop[1]]; // Elitism
        while (next.length < pop.length) {
          const p1 = pop[Math.floor(Math.random() * 4)], p2 = pop[Math.floor(Math.random() * 4)];
          const cut = 1 + Math.floor(Math.random() * (TARGET.length - 1));
          let child = (p1.slice(0, cut) + p2.slice(cut)).split("");
          child = child.map(bit => Math.random() < mutRate ? (bit === "0" ? "1" : "0") : bit);
          next.push(child.join(""));
        }
        pop = next.sort((a, b) => fit(b) - fit(a));
        gen++;
      }
    }

    function render() {
      const bestFit = fit(pop[0]);
      const uniq = new Set(pop).size;
      container.innerHTML = `
        <div class="sim-controls">
          <div class="control-group"><label>Mutation Rate: <strong>${(mutRate * 100).toFixed(0)}%</strong></label><input type="range" id="ga-m" min="0" max="0.5" step="0.02" value="${mutRate}"/></div>
          <button class="btn btn-sm btn-primary" id="ga-1">Step 1 Gen</button>
          <button class="btn btn-sm btn-accent" id="ga-10">Evolve 10 Gens</button>
          <button class="btn btn-sm btn-secondary" id="ga-rst">Reset</button>
        </div>
        <div style="font-family:var(--font-mono);font-size:13px;margin-bottom:8px;">Hidden Target Genome: <strong style="color:var(--primary);letter-spacing:2px;">${TARGET}</strong></div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:6px;">
          ${pop.map((ch, i) => `
            <div style="padding:7px 10px;border:1px solid ${i === 0 ? "var(--success)" : "var(--border)"};border-radius:8px;background:${i === 0 ? "var(--success-soft)" : "#fff"};display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:13px;">
              <span>${i < 2 ? "★ " : ""}${ch.split("").map((b, j) => `<span style="color:${b === TARGET[j] ? "#16a34a" : "#dc2626"};font-weight:700;">${b}</span>`).join("")}</span>
              <strong>${fit(ch)}/10</strong>
            </div>`).join("")}
        </div>
        <div class="metric-grid">
          <div class="metric-box"><div class="metric-label">Generation</div><div class="metric-value">${gen}</div></div>
          <div class="metric-box"><div class="metric-label">Best Fitness</div><div class="metric-value" style="color:${bestFit === 10 ? "var(--success)" : "var(--primary)"}">${bestFit} / 10</div></div>
          <div class="metric-box"><div class="metric-label">Unique Genomes</div><div class="metric-value">${uniq} / 8</div></div>
        </div>`;
      container.querySelector("#ga-m").oninput = e => { mutRate = +e.target.value; render(); };
      container.querySelector("#ga-1").onclick = () => { evolve(1); render(); };
      container.querySelector("#ga-10").onclick = () => { evolve(10); render(); };
      container.querySelector("#ga-rst").onclick = () => { reset(); render(); };
    }
    render();
  };

  // ==================== A4.3.8: Interactive ANN Neuron & Backprop Pulse ====================
  S["A4.3.8"] = function (container) {
    let x1 = 1, x2 = 0, w1 = 1.2, w2 = -0.8, bias = -0.2, act = "relu", target = 1, bpMsg = "";

    function render() {
      const z = x1 * w1 + x2 * w2 + bias;
      const out = act === "relu" ? Math.max(0, z) : 1 / (1 + Math.exp(-z));
      const loss = Math.pow(target - out, 2);

      container.innerHTML = `
        <div class="sim-controls">
          <button class="btn btn-sm ${x1 ? "btn-primary" : "btn-secondary"}" id="nn-x1">Input x1 = ${x1}</button>
          <button class="btn btn-sm ${x2 ? "btn-primary" : "btn-secondary"}" id="nn-x2">Input x2 = ${x2}</button>
          <div class="control-group"><label>w1: <strong>${w1.toFixed(1)}</strong></label><input type="range" id="nn-w1" min="-2" max="2" step="0.1" value="${w1}"/></div>
          <div class="control-group"><label>w2: <strong>${w2.toFixed(1)}</strong></label><input type="range" id="nn-w2" min="-2" max="2" step="0.1" value="${w2}"/></div>
          <div class="control-group"><label>bias: <strong>${bias.toFixed(1)}</strong></label><input type="range" id="nn-b" min="-2" max="2" step="0.1" value="${bias}"/></div>
          <select id="nn-act" class="search-input" style="width:auto;"><option value="relu" ${act === "relu" ? "selected" : ""}>ReLU</option><option value="sig" ${act === "sig" ? "selected" : ""}>Sigmoid</option></select>
          <button class="btn btn-sm btn-accent" id="nn-bp">Trigger Backprop Pulse (Target=${target})</button>
        </div>
        <canvas class="sim-canvas" id="nn-cvs" width="560" height="220"></canvas>
        ${bpMsg ? `<div style="margin-top:8px;padding:8px 12px;border-radius:8px;background:var(--accent-soft);font-size:13px;color:#134e4a;">${esc(bpMsg)}</div>` : ""}
        <div class="metric-grid">
          <div class="metric-box"><div class="metric-label">Weighted Sum z</div><div class="metric-value">${z.toFixed(2)}</div></div>
          <div class="metric-box"><div class="metric-label">Activation Output</div><div class="metric-value" style="color:var(--primary)">${out.toFixed(3)}</div></div>
          <div class="metric-box"><div class="metric-label">Squared Loss</div><div class="metric-value" style="color:${loss < 0.05 ? "var(--success)" : "var(--danger)"}">${loss.toFixed(3)}</div></div>
        </div>`;

      const cvs = container.querySelector("#nn-cvs"), ctx = cvs.getContext("2d");
      ctx.clearRect(0, 0, cvs.width, cvs.height);
      const drawEdge = (xA, yA, xB, yB, w, lbl) => {
        ctx.strokeStyle = w >= 0 ? "#0d9488" : "#dc2626";
        ctx.lineWidth = Math.max(1.5, Math.abs(w) * 4);
        ctx.beginPath(); ctx.moveTo(xA, yA); ctx.lineTo(xB, yB); ctx.stroke();
        ctx.fillStyle = "#334155"; ctx.font = "bold 12px monospace";
        ctx.fillText(lbl, (xA + xB) / 2 - 14, (yA + yB) / 2 - 6);
      };
      drawEdge(100, 65, 290, 110, w1, `w1=${w1.toFixed(1)}`);
      drawEdge(100, 155, 290, 110, w2, `w2=${w2.toFixed(1)}`);
      drawEdge(290, 110, 460, 110, out, act.toUpperCase());

      const drawNode = (x, y, r, fill, txt) => {
        ctx.fillStyle = fill; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#fff"; ctx.font = "bold 13px monospace"; ctx.textAlign = "center";
        ctx.fillText(txt, x, y + 5); ctx.textAlign = "left";
      };
      drawNode(100, 65, 26, x1 ? "#ea580c" : "#64748b", "x1=" + x1);
      drawNode(100, 155, 26, x2 ? "#ea580c" : "#64748b", "x2=" + x2);
      drawNode(290, 110, 34, "#0f172a", "z=" + z.toFixed(1));
      drawNode(460, 110, 30, out > 0.5 ? "#16a34a" : "#475569", out.toFixed(2));

      container.querySelector("#nn-x1").onclick = () => { x1 = x1 ? 0 : 1; bpMsg = ""; render(); };
      container.querySelector("#nn-x2").onclick = () => { x2 = x2 ? 0 : 1; bpMsg = ""; render(); };
      container.querySelector("#nn-w1").oninput = e => { w1 = +e.target.value; bpMsg = ""; render(); };
      container.querySelector("#nn-w2").oninput = e => { w2 = +e.target.value; bpMsg = ""; render(); };
      container.querySelector("#nn-b").oninput = e => { bias = +e.target.value; bpMsg = ""; render(); };
      container.querySelector("#nn-act").onchange = e => { act = e.target.value; bpMsg = ""; render(); };
      container.querySelector("#nn-bp").onclick = () => {
        const err = target - out;
        const lr = 0.25;
        w1 = Math.max(-2, Math.min(2, w1 + lr * err * x1));
        w2 = Math.max(-2, Math.min(2, w2 + lr * err * x2));
        bias = Math.max(-2, Math.min(2, bias + lr * err));
        bpMsg = `Backprop nudged active weights toward target ${target}! (Error was ${err.toFixed(2)})`;
        render();
      };
    }
    render();
  };

  // ==================== A4.3.9: CNN Convolution & Max-Pooling Lab ====================
  S["A4.3.9"] = function (container) {
    const kernels = {
      vert: { name: "Vertical Edge", k: [[1, 0, -1], [1, 0, -1], [1, 0, -1]] },
      horiz: { name: "Horizontal Edge", k: [[1, 1, 1], [0, 0, 0], [-1, -1, -1]] },
      sharpen: { name: "Center Detector", k: [[0, -1, 0], [-1, 5, -1], [0, -1, 0]] }
    };
    let grid = [
      [1,1,1,0,0,0],
      [1,1,1,0,0,0],
      [1,1,1,0,0,0],
      [1,1,1,0,0,0],
      [1,1,1,0,0,0],
      [1,1,1,0,0,0]
    ];
    let kId = "vert", selR = 1, selC = 1;

    function render() {
      const k = kernels[kId].k;
      const fmap = [];
      for (let r = 0; r < 4; r++) {
        const row = [];
        for (let c = 0; c < 4; c++) {
          let sum = 0;
          for (let kr = 0; kr < 3; kr++) for (let kc = 0; kc < 3; kc++) sum += grid[r + kr][c + kc] * k[kr][kc];
          row.push(Math.max(0, sum)); // ReLU!
        }
        fmap.push(row);
      }
      const pooled = [
        [Math.max(fmap[0][0], fmap[0][1], fmap[1][0], fmap[1][1]), Math.max(fmap[0][2], fmap[0][3], fmap[1][2], fmap[1][3])],
        [Math.max(fmap[2][0], fmap[2][1], fmap[3][0], fmap[3][1]), Math.max(fmap[2][2], fmap[2][3], fmap[3][2], fmap[3][3])]
      ];

      container.innerHTML = `
        <div class="sim-controls">
          <div class="control-group"><label>3x3 Kernel:</label>
            <select id="cnn-k" class="search-input" style="width:auto;">
              ${Object.entries(kernels).map(([id, obj]) => `<option value="${id}" ${id === kId ? "selected" : ""}>${esc(obj.name)}</option>`).join("")}
            </select>
          </div>
          <button class="btn btn-sm btn-secondary" id="cnn-p1">Vertical Edge Preset</button>
          <button class="btn btn-sm btn-secondary" id="cnn-p2">Cross Preset</button>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:18px;align-items:flex-start;justify-content:center;">
          <div>
            <div style="font-size:12px;font-weight:700;margin-bottom:5px;text-align:center;">Input 6x6 (Click pixels)</div>
            <div style="display:grid;grid-template-columns:repeat(6,32px);gap:3px;">
              ${grid.map((row, r) => row.map((v, c) => {
                const inWin = r >= selR && r < selR + 3 && c >= selC && c < selC + 3;
                return `<button class="grid-box-btn" data-pr="${r}" data-pc="${c}" style="width:32px;height:32px;background:${v ? "#0f172a" : "#f8fafc"};color:${v ? "#fff" : "#94a3b8"};border:${inWin ? "2.5px solid #ea580c" : "1px solid #cbd5e1"};">${v}</button>`;
              }).join("")).join("")}
            </div>
          </div>
          <div>
            <div style="font-size:12px;font-weight:700;margin-bottom:5px;text-align:center;">Feature Map 4x4 (ReLU)</div>
            <div style="display:grid;grid-template-columns:repeat(4,36px);gap:4px;">
              ${fmap.map((row, r) => row.map((v, c) => `
                <button class="grid-box-btn" data-fr="${r}" data-fc="${c}" style="width:36px;height:36px;background:${v > 0 ? "rgba(234,88,12," + Math.min(1, 0.2 + v * 0.25) + ")" : "#f1f5f9"};color:${v >= 3 ? "#fff" : "#0f172a"};border:${r === selR && c === selC ? "2.5px solid #0f172a" : "1px solid #cbd5e1"};">${v}</button>`).join("")).join("")}
            </div>
          </div>
          <div>
            <div style="font-size:12px;font-weight:700;margin-bottom:5px;text-align:center;">2x2 Max Pooled</div>
            <div style="display:grid;grid-template-columns:repeat(2,44px);gap:5px;">
              ${pooled.flat().map(v => `<div style="width:44px;height:44px;border-radius:7px;background:#f0fdfa;border:2px solid var(--accent);display:flex;align-items:center;justify-content:center;font-family:var(--font-mono);font-weight:800;">${v}</div>`).join("")}
            </div>
          </div>
        </div>
        <div style="margin-top:10px;text-align:center;font-size:12.5px;color:var(--text-muted);">Click any Feature Map cell to inspect its highlighted 3x3 receptive field on the 6x6 input!</div>`;
      container.querySelector("#cnn-k").onchange = e => { kId = e.target.value; render(); };
      container.querySelector("#cnn-p1").onclick = () => { grid = Array.from({ length: 6 }, () => [1,1,1,0,0,0]); render(); };
      container.querySelector("#cnn-p2").onclick = () => { grid = [[0,0,1,1,0,0],[0,0,1,1,0,0],[1,1,1,1,1,1],[1,1,1,1,1,1],[0,0,1,1,0,0],[0,0,1,1,0,0]]; render(); };
      container.querySelectorAll("[data-pr]").forEach(b => b.onclick = () => { const r = +b.dataset.pr, c = +b.dataset.pc; grid[r][c] = grid[r][c] ? 0 : 1; render(); });
      container.querySelectorAll("[data-fr]").forEach(b => b.onclick = () => { selR = +b.dataset.fr; selC = +b.dataset.fc; render(); });
    }
    render();
  };

  // ==================== A4.3.10: Model Selection & Comparison Matrix ====================
  S["A4.3.10"] = function (container) {
    const models = [
      { name: "Logistic / Linear Regression", acc: 7.4, interp: 9.6, speed: 9.8, small: 9.2 },
      { name: "Pruned Decision Tree", acc: 8.1, interp: 9.3, speed: 9.4, small: 8.5 },
      { name: "Random Forest (Ensemble)", acc: 9.1, interp: 5.8, speed: 7.2, small: 8.0 },
      { name: "K-Nearest Neighbours", acc: 7.8, interp: 7.2, speed: 4.5, small: 8.4 },
      { name: "Deep Neural Network / CNN", acc: 9.6, interp: 2.2, speed: 5.2, small: 3.5 }
    ];
    let wAcc = 5, wInt = 5, wSpd = 3, wSml = 3;

    function render() {
      const sumW = (wAcc + wInt + wSpd + wSml) || 1;
      const scored = models.map(m => ({
        ...m,
        score: ((m.acc * wAcc + m.interp * wInt + m.speed * wSpd + m.small * wSml) / sumW)
      })).sort((a, b) => b.score - a.score);

      container.innerHTML = `
        <div class="sim-controls">
          <div class="control-group"><label>Accuracy: <strong>${wAcc}</strong></label><input type="range" id="ms-a" min="1" max="10" value="${wAcc}"/></div>
          <div class="control-group"><label>Interpretability: <strong>${wInt}</strong></label><input type="range" id="ms-i" min="0" max="10" value="${wInt}"/></div>
          <div class="control-group"><label>Edge Speed: <strong>${wSpd}</strong></label><input type="range" id="ms-s" min="0" max="10" value="${wSpd}"/></div>
          <div class="control-group"><label>Small Data: <strong>${wSml}</strong></label><input type="range" id="ms-d" min="0" max="10" value="${wSml}"/></div>
        </div>
        <div style="margin-bottom:10px;display:flex;gap:6px;flex-wrap:wrap;">
          <button class="btn btn-sm btn-secondary" id="ms-p1">Preset: Regulated Hospital</button>
          <button class="btn btn-sm btn-secondary" id="ms-p2">Preset: Vision Research Lab</button>
          <button class="btn btn-sm btn-secondary" id="ms-p3">Preset: Tiny IoT Edge Chip</button>
        </div>
        ${scored.map((m, i) => `
          <div class="bar-row">
            <div class="bar-label" style="width:195px;">${i === 0 ? "&#127942; " : ""}${esc(m.name)}</div>
            <div class="bar-track"><div class="bar-fill" style="width:${m.score * 10}%;background:${i === 0 ? "var(--success)" : "var(--primary)"};"></div></div>
            <div class="bar-val">${m.score.toFixed(1)}/10</div>
          </div>`).join("")}`;
      container.querySelector("#ms-a").oninput = e => { wAcc = +e.target.value; render(); };
      container.querySelector("#ms-i").oninput = e => { wInt = +e.target.value; render(); };
      container.querySelector("#ms-s").oninput = e => { wSpd = +e.target.value; render(); };
      container.querySelector("#ms-d").oninput = e => { wSml = +e.target.value; render(); };
      container.querySelector("#ms-p1").onclick = () => { wAcc = 6; wInt = 10; wSpd = 4; wSml = 7; render(); };
      container.querySelector("#ms-p2").onclick = () => { wAcc = 10; wInt = 1; wSpd = 2; wSml = 1; render(); };
      container.querySelector("#ms-p3").onclick = () => { wAcc = 5; wInt = 4; wSpd = 10; wSml = 8; render(); };
    }
    render();
  };

  // ==================== A4.4.1: AI Hiring Fairness & Proxy Bias Auditor ====================
  S["A4.4.1"] = function (container) {
    let histSkew = true, useGender = true, useProxy = true, auditFix = false;

    function render() {
      let gA = 78, gB = 78;
      if (histSkew && !auditFix) {
        if (useGender) gB -= 32;
        else if (useProxy) gB -= 27; // Removing gender alone barely helps if proxy remains!
      }
      if (auditFix) { gA = 76; gB = 75; }
      const gap = Math.abs(gA - gB);

      container.innerHTML = `
        <div class="sim-controls">
          <label class="control-group"><input type="checkbox" id="et-h" ${histSkew ? "checked" : ""}/> Biased Historical Training Data</label>
          <label class="control-group"><input type="checkbox" id="et-g" ${useGender ? "checked" : ""}/> Include 'Gender' Column</label>
          <label class="control-group"><input type="checkbox" id="et-p" ${useProxy ? "checked" : ""}/> Include 'Postcode/Club' Proxy</label>
          <label class="control-group"><input type="checkbox" id="et-f" ${auditFix ? "checked" : ""}/> Balanced Re-sampling + Human Audit</label>
        </div>
        <div style="font-size:13px;color:var(--text-muted);margin-bottom:10px;">Both Group A and Group B applicants have <strong>identical qualifications</strong>. Observe selection rates:</div>
        <div class="bar-row"><div class="bar-label">Group A Shortlisted</div><div class="bar-track"><div class="bar-fill" style="width:${gA}%;background:var(--accent);"></div></div><div class="bar-val">${gA}%</div></div>
        <div class="bar-row"><div class="bar-label">Group B Shortlisted</div><div class="bar-track"><div class="bar-fill" style="width:${gB}%;background:${gap > 10 ? "var(--danger)" : "var(--success)"};"></div></div><div class="bar-val">${gB}%</div></div>
        <div style="margin-top:10px;padding:11px 13px;border-radius:9px;background:${gap > 10 ? "var(--danger-soft)" : "var(--success-soft)"};border:1px solid ${gap > 10 ? "#fca5a5" : "#86efac"};font-size:13.5px;">
          <strong>Disparity Gap: ${gap}%</strong> — ${gap > 10 ? (!useGender && useProxy ? "Proxy Leak! Even though you deleted 'Gender', Postcode/Club proxies reconstructed the historical bias!" : "Severe historical bias detected against equally qualified Group B applicants.") : "Fairness Parity Restored! Subgroup selection rates are equitable."}
        </div>`;
      container.querySelector("#et-h").onchange = e => { histSkew = e.target.checked; render(); };
      container.querySelector("#et-g").onchange = e => { useGender = e.target.checked; render(); };
      container.querySelector("#et-p").onchange = e => { useProxy = e.target.checked; render(); };
      container.querySelector("#et-f").onchange = e => { auditFix = e.target.checked; render(); };
    }
    render();
  };

  // ==================== A4.4.2: Emerging Tech Societal Impact Lab ====================
  S["A4.4.2"] = function (container) {
    const techs = [
      { id: "ai", name: "Pervasive Generative AI", base: { innov: 90, priv: 42, eq: 48, env: 35 }, risk: "Deepfakes, copyright disputes, job shifts, and heavy data-centre electricity/water consumption." },
      { id: "ar", name: "Public AR / VR Smart Glasses", base: { innov: 82, priv: 28, eq: 55, env: 64 }, risk: "Continuous non-consensual bystander filming and irreversible eye-gaze biometric harvesting." },
      { id: "qc", name: "Quantum Computing", base: { innov: 95, priv: 30, eq: 40, env: 52 }, risk: "'Harvest now, decrypt later' attacks breaking RSA encryption protecting medical and financial records." }
    ];
    let tId = "ai", edgePriv = false, openAccess = false, livingLaw = false;

    function render() {
      const t = techs.find(x => x.id === tId);
      const priv = Math.min(95, t.base.priv + (edgePriv ? 28 : 0) + (livingLaw ? 18 : 0));
      const eq = Math.min(95, t.base.eq + (openAccess ? 30 : 0) + (livingLaw ? 10 : 0));
      const env = Math.min(95, t.base.env + (edgePriv ? 14 : 0) + (livingLaw ? 12 : 0));

      container.innerHTML = `
        <div class="pill-tabs">
          ${techs.map(x => `<button class="pill-tab ${x.id === tId ? "active" : ""}" data-tid="${x.id}">${esc(x.name)}</button>`).join("")}
        </div>
        <div style="font-size:13px;padding:10px 12px;border-radius:8px;background:var(--amber-soft);border:1px solid var(--amber-border);margin-bottom:10px;">
          <strong>Primary Risk:</strong> ${esc(t.risk)}
        </div>
        <div class="sim-controls">
          <label class="control-group"><input type="checkbox" id="em-p" ${edgePriv ? "checked" : ""}/> Privacy-by-Design / Post-Quantum Crypto</label>
          <label class="control-group"><input type="checkbox" id="em-o" ${openAccess ? "checked" : ""}/> Public Digital Equity Funding</label>
          <label class="control-group"><input type="checkbox" id="em-l" ${livingLaw ? "checked" : ""}/> Continually Reassessed Ethical Guidelines</label>
        </div>
        <div class="bar-row"><div class="bar-label">Privacy &amp; Security</div><div class="bar-track"><div class="bar-fill" style="width:${priv}%;background:${priv >= 70 ? "var(--success)" : "var(--danger)"};"></div></div><div class="bar-val">${priv}%</div></div>
        <div class="bar-row"><div class="bar-label">Social Equity</div><div class="bar-track"><div class="bar-fill" style="width:${eq}%;background:${eq >= 70 ? "var(--success)" : "var(--amber)"};"></div></div><div class="bar-val">${eq}%</div></div>
        <div class="bar-row"><div class="bar-label">Sustainability</div><div class="bar-track"><div class="bar-fill" style="width:${env}%;background:${env >= 65 ? "var(--accent)" : "var(--danger)"};"></div></div><div class="bar-val">${env}%</div></div>`;
      container.querySelectorAll("[data-tid]").forEach(b => b.onclick = () => { tId = b.dataset.tid; render(); });
      container.querySelector("#em-p").onchange = e => { edgePriv = e.target.checked; render(); };
      container.querySelector("#em-o").onchange = e => { openAccess = e.target.checked; render(); };
      container.querySelector("#em-l").onchange = e => { livingLaw = e.target.checked; render(); };
    }
    render();
  };
})();
