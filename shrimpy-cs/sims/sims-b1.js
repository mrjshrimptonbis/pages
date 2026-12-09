// Shrimpy CS — Unit B1 Interactive Simulations (Computational Thinking)
(function () {
  const S = (window.IBCS_SIMS = window.IBCS_SIMS || {});

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  // ==================== B1.1.1: PROBLEM SPECIFICATION BUILDER ====================
  S["B1.1.1"] = function (mount) {
    const scenarios = {
      bike: {
        name: "Campus Bike-Share Check-In",
        problem: "Riders face slow manual check-outs and inconsistent bike availability counts across campus racks.",
        constraint: "Works on low-bandwidth mobile connections with < 2.5s scan-to-unlock response.",
        inputSpec: "Rider ID (string), Bike QR code (string), Station ID (string).",
        outputSpec: "Unlock pass/fail status, rental start timestamp, and updated station count.",
        evalCrit: "99%+ valid scans unlock in <= 2.5s; invalid/unavailable bike IDs rejected with clear message."
      },
      locker: {
        name: "Smart Parcel Locker System",
        problem: "Delivery couriers lose time waiting for recipients while lobby shelves become cluttered.",
        constraint: "Locker controller runs on embedded hardware with limited RAM and local log storage.",
        inputSpec: "Courier token, parcel weight (kg, > 0), max dimension (cm, > 0), recipient code.",
        outputSpec: "Assigned locker number or rejection reason, plus pickup PIN/notification.",
        evalCrit: "Rejects parcels > 20 kg or > 120 cm; opens matching locker in 100% of valid test cases."
      }
    };

    const parts = [
      { key: "problem", label: "Problem Statement" },
      { key: "constraint", label: "Constraints & Limitations" },
      { key: "inputSpec", label: "Input Specification" },
      { key: "outputSpec", label: "Output Specification" },
      { key: "evalCrit", label: "Evaluation Criteria" }
    ];

    let scKey = "bike";
    const enabled = new Set(["problem", "inputSpec"]);

    function render() {
      const sc = scenarios[scKey];
      const pct = Math.round((enabled.size / parts.length) * 100);
      const hasMeasurable = enabled.has("evalCrit");
      const hasBounds = enabled.has("inputSpec") && enabled.has("constraint");

      mount.innerHTML = `
        <div class="sim-stage">
          <div class="sim-controls">
            <div class="control-group">
              <span>Scenario:</span>
              <button class="btn btn-sm ${scKey === "bike" ? "btn-primary" : "btn-secondary"}" data-sc="bike">Bike-Share</button>
              <button class="btn btn-sm ${scKey === "locker" ? "btn-primary" : "btn-secondary"}" data-sc="locker">Parcel Locker</button>
            </div>
            <div class="control-group" style="margin-left:auto;">
              <button class="btn btn-sm btn-accent" id="b111-all">Include All Elements</button>
              <button class="btn btn-sm btn-secondary" id="b111-clr">Clear</button>
            </div>
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
            ${parts.map(p => {
              const on = enabled.has(p.key);
              return `<button class="btn btn-sm ${on ? "btn-primary" : "btn-secondary"}" data-pt="${p.key}">${on ? "&#10003; " : "+ "}${esc(p.label)}</button>`;
            }).join("")}
          </div>

          <div class="card" style="margin-bottom:12px;background:#ffffff;">
            <div style="font-size:12px;font-weight:800;text-transform:uppercase;color:var(--text-light);margin-bottom:8px;">Assembled Problem Specification — ${esc(sc.name)}</div>
            ${parts.filter(p => enabled.has(p.key)).map(p => `
              <div style="padding:8px 10px;border-left:3px solid var(--primary);background:var(--bg);border-radius:6px;margin-bottom:7px;font-size:13.5px;">
                <strong>${esc(p.label)}:</strong> ${esc(sc[p.key])}
              </div>
            `).join("") || `<p class="muted-sm" style="margin:0;">Select one or more specification components above to draft your specification.</p>`}
          </div>

          <div class="metric-grid">
            <div class="metric-box">
              <div class="metric-label">Spec Completeness</div>
              <div class="metric-value">${pct}%</div>
            </div>
            <div class="metric-box">
              <div class="metric-label">Edge-Case Guard</div>
              <div class="metric-value">${hasBounds ? "Ready" : "Gap"}</div>
            </div>
            <div class="metric-box">
              <div class="metric-label">Testable Criteria</div>
              <div class="metric-value">${hasMeasurable ? "Yes" : "Missing"}</div>
            </div>
          </div>
        </div>`;

      mount.querySelectorAll("[data-sc]").forEach(b => {
        b.onclick = () => { scKey = b.dataset.sc; render(); };
      });
      mount.querySelectorAll("[data-pt]").forEach(b => {
        b.onclick = () => {
          const k = b.dataset.pt;
          if (enabled.has(k)) enabled.delete(k); else enabled.add(k);
          render();
        };
      });
      mount.querySelector("#b111-all").onclick = () => {
        parts.forEach(p => enabled.add(p.key));
        render();
      };
      mount.querySelector("#b111-clr").onclick = () => {
        enabled.clear();
        render();
      };
    }

    render();
    return () => { mount.innerHTML = ""; };
  };

  // ==================== B1.1.2: 4 CORE CT CONCEPTS LENS LAB ====================
  S["B1.1.2"] = function (mount) {
    const scenarios = {
      cafeteria: {
        label: "Campus Cafeteria Queue",
        lenses: [
          {
            id: "decomp",
            badge: "Decomposition",
            title: "Splitting into Manageable Sub-Problems",
            summary: "Breaks a complex system into smaller parts that can be designed, coded, and tested independently.",
            example: "Split into: (1) track arrivals per minute, (2) estimate prep time by order type, (3) compute wait estimate, and (4) update display board."
          },
          {
            id: "pattern",
            badge: "Pattern Recognition",
            title: "Spotting Recurring Rules & Trends",
            summary: "Finds similarities or repeated structures across cases so one rule or model handles many instances.",
            example: "Queues surge between 12:15 and 13:10 on weekdays, and hot meal orders consistently take longer than grab-and-go drinks."
          },
          {
            id: "abstract",
            badge: "Abstraction",
            title: "Filtering Out Irrelevant Detail",
            summary: "Keeps essential variables/features while hiding fine-grained details that do not affect the current goal.",
            example: "To estimate wait time, track queue length and service rate; ignore floor tile colour, menu font, or napkin stock."
          },
          {
            id: "algo",
            badge: "Algorithmic Design",
            title: "Ordering Clear Step-by-Step Instructions",
            summary: "Arranges exact rules and decision branches so any valid input produces a repeatable output.",
            example: "Read people in line and open counters -> divide by service rate -> output estimated wait time in minutes."
          }
        ]
      },
      bus: {
        label: "Smart Bus Timetable",
        lenses: [
          {
            id: "decomp",
            badge: "Decomposition",
            title: "Splitting Route & Arrival Logic into Parts",
            summary: "Separates timetable lookup, live delay adjustment, and rider notification into distinct sub-tasks.",
            example: "Break into: (1) scheduled stop times, (2) live GPS delay offset, and (3) next-bus arrival calculation."
          },
          {
            id: "pattern",
            badge: "Pattern Recognition",
            title: "Spotting Recurring Delay & Route Patterns",
            summary: "Identifies repeating traffic delays or stop intervals across routes and days.",
            example: "The riverside corridor sees similar rush-hour delays every Tuesday–Thursday morning."
          },
          {
            id: "abstract",
            badge: "Abstraction",
            title: "Focusing on Stops, Times & Connections",
            summary: "Represents essential stops and travel intervals while hiding non-essential street details.",
            example: "Model stops, sequence order, and estimated minutes—omitting individual trees, lampposts, or driver uniforms."
          },
          {
            id: "algo",
            badge: "Algorithmic Design",
            title: "Step-by-Step Next-Arrival Calculation",
            summary: "Defines ordered steps to compute arrival times cleanly from current time and delay.",
            example: "Find next scheduled departure after current time -> add current delay minutes -> display updated ETA."
          }
        ]
      }
    };

    let scKey = "cafeteria";
    let activeId = "decomp";

    function render() {
      const sc = scenarios[scKey];
      const cur = sc.lenses.find(x => x.id === activeId) || sc.lenses[0];
      mount.innerHTML = `
        <div class="sim-stage">
          <div class="sim-controls">
            <div class="control-group">
              <span>Scenario:</span>
              <button class="btn btn-sm ${scKey === "cafeteria" ? "btn-primary" : "btn-secondary"}" data-ctsc="cafeteria">Cafeteria Queue</button>
              <button class="btn btn-sm ${scKey === "bus" ? "btn-primary" : "btn-secondary"}" data-ctsc="bus">Bus Timetable</button>
            </div>
          </div>

          <div class="sim-controls">
            <span style="font-size:13px;font-weight:700;">CT Lens:</span>
            ${sc.lenses.map(l => `
              <button class="btn btn-sm ${l.id === activeId ? "btn-primary" : "btn-secondary"}" data-lens="${l.id}">${esc(l.badge)}</button>
            `).join("")}
          </div>

          <div class="card" style="margin-bottom:0;background:#ffffff;">
            <h3>
              <span>${esc(cur.title)} — ${esc(sc.label)}</span>
              <span class="badge badge-coral">${esc(cur.badge)}</span>
            </h3>
            <p style="margin:0 0 10px;font-size:14px;">${esc(cur.summary)}</p>
            <div class="intuition-box">
              <strong>Example Application:</strong> ${esc(cur.example)}
            </div>
          </div>
        </div>`;

      mount.querySelectorAll("[data-ctsc]").forEach(b => {
        b.onclick = () => { scKey = b.dataset.ctsc; render(); };
      });
      mount.querySelectorAll("[data-lens]").forEach(b => {
        b.onclick = () => { activeId = b.dataset.lens; render(); };
      });
    }

    render();
    return () => { mount.innerHTML = ""; };
  };

  // ==================== B1.1.3: CROSS-DOMAIN CT CASE EXPLORER ====================
  S["B1.1.3"] = function (mount) {
    const domains = {
      security: {
        label: "Network Security",
        problem: "Detecting repeated failed sign-in bursts against campus accounts without manual log scanning.",
        noCodeRole: "Before writing firewall/auth scripts, analysts map normal vs. burst login patterns and define what counts as an anomaly.",
        ctSteps: [
          "Abstraction: Focus on timestamp, account/IP identifier, and login outcome rather than full HTTP headers.",
          "Pattern Recognition: Notice normal users make 1–2 attempts, whereas brute-force bursts repeat failures rapidly.",
          "Algorithmic Rule: Count failures per source within a short time window and flag once threshold is reached."
        ]
      },
      db: {
        label: "Database Design",
        problem: "Preventing duplicate or inconsistent student-course records in a school scheduling system.",
        noCodeRole: "Diagramming entities, attributes, and relationships clarifies structure before creating tables or writing queries.",
        ctSteps: [
          "Decomposition: Separate Student, Course, and Enrolment concerns into distinct logical parts.",
          "Abstraction: Store essential attributes (student ID, course code, term) rather than unrelated personal notes.",
          "Algorithmic Check: Define step-by-step rules to verify capacity and prevent duplicate enrolment."
        ]
      },
      data: {
        label: "Data Analysis & ML",
        problem: "Predicting weekly energy spikes in school buildings from historical meter readings.",
        noCodeRole: "Clarifying data quality, recurring weekly cycles, and target outputs prevents misusing a model on noisy data.",
        ctSteps: [
          "Pattern Recognition: Identify recurring weekday vs. weekend usage cycles across sensor series.",
          "Abstraction: Select relevant time and load features while dropping corrupted/missing sensor gaps.",
          "Evaluation Step: Compare predicted values against actual meter readings using clear error metrics."
        ]
      }
    };

    let dKey = "security";

    function render() {
      const d = domains[dKey];
      mount.innerHTML = `
        <div class="sim-stage">
          <div class="sim-controls">
            <span style="font-size:13px;font-weight:700;">CS Domain:</span>
            ${Object.keys(domains).map(k => `
              <button class="btn btn-sm ${k === dKey ? "btn-primary" : "btn-secondary"}" data-dom="${k}">${esc(domains[k].label)}</button>
            `).join("")}
          </div>

          <div class="card" style="margin-bottom:0;background:#ffffff;">
            <h3><span>${esc(d.label)} — CT Toolkit in Action</span> <span class="badge badge-sl">No-Code First</span></h3>
            <p style="margin:0 0 8px;font-size:13.5px;"><strong>Scenario:</strong> ${esc(d.problem)}</p>
            <p style="margin:0 0 12px;font-size:13.5px;color:var(--text-muted);"><strong>Why CT before/beyond code:</strong> ${esc(d.noCodeRole)}</p>
            <ul class="experiment-list">
              ${d.ctSteps.map(s => `<li class="experiment-item checked"><span>&#10003;</span><span>${esc(s)}</span></li>`).join("")}
            </ul>
          </div>
        </div>`;

      mount.querySelectorAll("[data-dom]").forEach(b => {
        b.onclick = () => { dKey = b.dataset.dom; render(); };
      });
    }

    render();
    return () => { mount.innerHTML = ""; };
  };

// ==================== B1.1.4: INTERACTIVE FLOWCHART STEPPER + VISUAL FLOWCHART ====================
  S["B1.1.4"] = function (mount) {
    // Each flowchart uses clean SVG geometry with explicit flowlines, True/False branch labels,
    // loop-back paths, and Connector nodes so logic flow is spacious and unmistakable.
    const flowcharts = {
      passCount: {
        label: "Pass Count Loop",
        summary: "Counts how many scores in [45, 72, 60, 38] are at least 50.",
        svgWidth: 740,
        svgHeight: 370,
        nodes: [
          { id: "start", kind: "term", x: 30,  y: 34,  w: 165, h: 48, label: "Start\npassed=0, i=0" },
          { id: "loopQ", kind: "dec",  x: 245, y: 24,  w: 150, h: 68, label: "i < 4?" },
          { id: "passQ", kind: "dec",  x: 455, y: 24,  w: 165, h: 68, label: "scores[i] >= 50?" },
          { id: "incP",  kind: "proc", x: 455, y: 148, w: 165, h: 52, label: "passed = passed + 1" },
          { id: "connA", kind: "conn", x: 320, y: 256, w: 54,  h: 40, label: "A" },
          { id: "incI",  kind: "proc", x: 110, y: 250, w: 150, h: 52, label: "i = i + 1" },
          { id: "out",   kind: "io",   x: 245, y: 148, w: 150, h: 52, label: "Output passed" },
          { id: "end",   kind: "term", x: 45,  y: 150, w: 120, h: 48, label: "End" }
        ],
        edges: [
          { from: [195, 58], to: [245, 58], lbl: "" },
          { from: [395, 58], to: [455, 58], lbl: "True" },
          { from: [320, 92], to: [320, 148], lbl: "False" },
          { from: [537, 92], to: [537, 148], lbl: "True" },
          { from: [620, 58], to: [665, 58], lbl: "False" },
          { segs: [[665, 58], [665, 276], [374, 276]], lbl: "" },
          { segs: [[537, 200], [537, 276], [374, 276]], lbl: "" },
          { from: [320, 276], to: [260, 276], lbl: "A" },
          { segs: [[185, 250], [185, 118], [320, 118], [320, 92]], lbl: "" },
          { from: [245, 174], to: [165, 174], lbl: "" }
        ],
        steps: [
          { nodeId: "start", sym: "Start / End", action: "Initialize passed = 0, i = 0, and scores = [45, 72, 60, 38].", vars: { passed: 0, i: 0 }, out: "(none yet)" },
          { nodeId: "loopQ", sym: "Decision", action: "Check loop condition i < 4: 0 < 4 is True -> follow True branch to score check.", vars: { passed: 0, i: 0 }, out: "(none yet)" },
          { nodeId: "passQ", sym: "Decision", action: "Check scores[0] >= 50: 45 >= 50 is False -> skip increment and route via False path.", vars: { passed: 0, i: 0 }, out: "(none yet)" },
          { nodeId: "connA", sym: "Connector", action: "Enter Connector A, then advance loop index i to 1 and loop back to i < 4.", vars: { passed: 0, i: 1 }, out: "(none yet)" },
          { nodeId: "passQ", sym: "Decision", action: "On i = 1, scores[1] is 72: 72 >= 50 is True -> take True branch down to Process.", vars: { passed: 0, i: 1 }, out: "(none yet)" },
          { nodeId: "incP",  sym: "Process", action: "Execute Process box: passed increases from 0 to 1, then joins via Connector A.", vars: { passed: 1, i: 1 }, out: "(none yet)" },
          { nodeId: "connA", sym: "Connector", action: "Remaining items: scores[2]=60 (>=50 -> passed=2); scores[3]=38 (<50); loop ends when i reaches 4.", vars: { passed: 2, i: 4 }, out: "(none yet)" },
          { nodeId: "out",   sym: "Input / Output", action: "i < 4 is now False -> Output passed (2) and reach End.", vars: { passed: 2, i: 4 }, out: "2" }
        ]
      },
      discount: {
        label: "Discount & Loyalty Branch",
        summary: "Applies a $15 discount if order >= $60, otherwise $5, then outputs final total.",
        svgWidth: 740,
        svgHeight: 280,
        nodes: [
          { id: "start", kind: "term", x: 28,  y: 44,  w: 155, h: 48, label: "Start\ntotal = 75" },
          { id: "cond",  kind: "dec",  x: 235, y: 32,  w: 165, h: 72, label: "total >= 60?" },
          { id: "high",  kind: "proc", x: 465, y: 22,  w: 220, h: 48, label: "total = total - 15" },
          { id: "low",   kind: "proc", x: 465, y: 118, w: 220, h: 48, label: "total = total - 5" },
          { id: "connB", kind: "conn", x: 548, y: 196, w: 54,  h: 40, label: "B" },
          { id: "out",   kind: "io",   x: 242, y: 192, w: 155, h: 48, label: "Output total" },
          { id: "end",   kind: "term", x: 45,  y: 192, w: 120, h: 48, label: "End" }
        ],
        edges: [
          { from: [183, 68], to: [235, 68], lbl: "" },
          { from: [400, 68], to: [465, 46], lbl: "True" },
          { segs: [[317, 104], [317, 142], [465, 142]], lbl: "False" },
          { segs: [[685, 46], [705, 46], [705, 216], [602, 216]], lbl: "" },
          { segs: [[575, 166], [575, 196]], lbl: "" },
          { from: [548, 216], to: [397, 216], lbl: "B" },
          { from: [242, 216], to: [165, 216], lbl: "" }
        ],
        steps: [
          { nodeId: "start", sym: "Start / End", action: "Start algorithm with initial order total = 75.", vars: { total: 75 }, out: "(none yet)" },
          { nodeId: "cond",  sym: "Decision", action: "Test decision total >= 60: 75 >= 60 is True -> follow True branch.", vars: { total: 75 }, out: "(none yet)" },
          { nodeId: "high",  sym: "Process", action: "Run high-order discount process: total = 75 - 15 = 60.", vars: { total: 60 }, out: "(none yet)" },
          { nodeId: "connB", sym: "Connector", action: "Route through Connector B to merge both discount paths cleanly.", vars: { total: 60 }, out: "(none yet)" },
          { id: "out",   sym: "Input / Output", action: "Output final total (60) via Input/Output symbol and reach End.", vars: { total: 60 }, out: "60" }
        ]
      }
    };

    function renderSvgNode(n, active) {
      const stroke = active ? "#ea580c" : "#475569";
      const fill = active ? "#fff7ed" : "#ffffff";
      const sw = active ? "2.8" : "1.8";
      const lines = n.label.split("\n");
      const textStartY = n.y + n.h / 2 - ((lines.length - 1) * 8);

      let shape = "";
      if (n.kind === "term") {
        shape = `<rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="${n.h / 2}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
      } else if (n.kind === "dec") {
        const cx = n.x + n.w / 2, cy = n.y + n.h / 2;
        const pts = `${cx},${n.y} ${n.x + n.w},${cy} ${cx},${n.y + n.h} ${n.x},${cy}`;
        shape = `<polygon points="${pts}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
      } else if (n.kind === "io") {
        const skew = 12;
        const pts = `${n.x + skew},${n.y} ${n.x + n.w},${n.y} ${n.x + n.w - skew},${n.y + n.h} ${n.x},${n.y + n.h}`;
        shape = `<polygon points="${pts}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
      } else if (n.kind === "conn") {
        const cx = n.x + n.w / 2, cy = n.y + n.h / 2, r = Math.min(n.w, n.h) / 2;
        shape = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
      } else {
        shape = `<rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
      }

      const tspans = lines.map((ln, i) =>
        `<tspan x="${n.x + n.w / 2}" dy="${i === 0 ? 0 : 16}">${esc(ln)}</tspan>`
      ).join("");

      return `
        <g>
          ${shape}
          <text x="${n.x + n.w / 2}" y="${textStartY}" text-anchor="middle" dominant-baseline="central"
                font-family="var(--font-sans, sans-serif)" font-size="12" font-weight="700" fill="#0f172a">
            ${tspans}
          </text>
        </g>`;
    }

    function renderSvgEdge(e) {
      const pts = e.segs ? e.segs : [e.from, e.to];
      const d = pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p[0]} ${p[1]}`).join(" ");
      const mid = pts[Math.floor(pts.length / 2)];
      const lx = pts.length === 2 ? (pts[0][0] + pts[1][0]) / 2 : mid[0] + 8;
      const ly = pts.length === 2 ? (pts[0][1] + pts[1][1]) / 2 - 6 : mid[1] - 6;
      const lbl = e.lbl
        ? `<text x="${lx}" y="${ly}" font-family="var(--font-sans, sans-serif)" font-size="11" font-weight="800" fill="#c2410c">${esc(e.lbl)}</text>`
        : "";
      return `<path d="${d}" fill="none" stroke="#64748b" stroke-width="1.8" marker-end="url(#fc-arrow)"/>${lbl}`;
    }

    let fKey = "passCount";
    let stepIdx = 0;

    function render() {
      const fc = flowcharts[fKey];
      const st = fc.steps[stepIdx];

      const svgMarkup = `
        <svg viewBox="0 0 ${fc.svgWidth} ${fc.svgHeight}" style="width:100%;max-width:740px;height:auto;display:block;margin:0 auto;">
          <defs>
            <marker id="fc-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
            </marker>
          </defs>
          ${fc.edges.map(renderSvgEdge).join("")}
          ${fc.nodes.map(n => renderSvgNode(n, n.id === st.nodeId)).join("")}
        </svg>`;

      mount.innerHTML = `
        <div class="sim-stage">
          <div class="sim-controls">
            <div class="control-group">
              <span>Flowchart:</span>
              <button class="btn btn-sm ${fKey === "passCount" ? "btn-primary" : "btn-secondary"}" data-fc="passCount">Pass Count Loop</button>
              <button class="btn btn-sm ${fKey === "discount" ? "btn-primary" : "btn-secondary"}" data-fc="discount">Discount Branch</button>
            </div>
            <div class="control-group" style="margin-left:auto;">
              <button class="btn btn-sm btn-secondary" id="fc-prev" ${stepIdx === 0 ? "disabled" : ""}>&larr; Back</button>
              <button class="btn btn-sm btn-primary" id="fc-next" ${stepIdx >= fc.steps.length - 1 ? "disabled" : ""}>Step &rarr;</button>
              <button class="btn btn-sm btn-secondary" id="fc-rst">Reset</button>
            </div>
          </div>

          <div class="card" style="margin-bottom:12px;background:#f8fafc;padding:12px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
              <span style="font-size:12px;font-weight:800;text-transform:uppercase;color:var(--text-light);">${esc(fc.label)}</span>
              <span class="muted-sm">${esc(fc.summary)}</span>
            </div>
            ${svgMarkup}
          </div>

          <div class="card" style="margin-bottom:12px;background:#ffffff;">
            <h3>
              <span>Step ${stepIdx + 1} of ${fc.steps.length}</span>
              <span class="badge badge-coral">Active Symbol: ${esc(st.sym)}</span>
            </h3>
            <p style="margin:0;font-size:14px;">${esc(st.action)}</p>
          </div>

          <div class="metric-grid">
            ${Object.keys(st.vars).map(k => `
              <div class="metric-box">
                <div class="metric-label">Var: ${esc(k)}</div>
                <div class="metric-value">${esc(st.vars[k])}</div>
              </div>
            `).join("")}
            <div class="metric-box">
              <div class="metric-label">Output</div>
              <div class="metric-value">${esc(st.out)}</div>
            </div>
          </div>
        </div>`;

      mount.querySelectorAll("[data-fc]").forEach(b => {
        b.onclick = () => { fKey = b.dataset.fc; stepIdx = 0; render(); };
      });
      mount.querySelector("#fc-prev").onclick = () => { if (stepIdx > 0) { stepIdx--; render(); } };
      mount.querySelector("#fc-next").onclick = () => { if (stepIdx < fc.steps.length - 1) { stepIdx++; render(); } };
      mount.querySelector("#fc-rst").onclick = () => { stepIdx = 0; render(); };
    }

    render();
    return () => { mount.innerHTML = ""; };
  };
})();
