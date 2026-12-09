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
    // Collision-free top-down SVG flowcharts with dedicated loop-back gutter,
    // Start/End terminators, circular Connector, interactive branch input toggle,
    // and synchronized Live Trace Table.
    const flowcharts = {
      passCount: {
        label: "Pass Count Loop",
        summary: "Counts how many scores in [45, 72, 60] are at least 50.",
        svgWidth: 660,
        svgHeight: 584,
        columns: ["Step", "i", "score", "score >= 50?", "count", "output"],
        nodes: [
          { id: "start", kind: "term", x: 185, y: 16,  w: 150, h: 40, lines: ["Start"] },
          { id: "init",  kind: "proc", x: 150, y: 80,  w: 220, h: 48, lines: ["scores = [45, 72, 60]", "count = 0, i = 0"] },
          { id: "loop",  kind: "dec",  x: 165, y: 158, w: 190, h: 74, lines: ["i < 3 ?"] },
          { id: "check", kind: "dec",  x: 165, y: 264, w: 190, h: 74, lines: ["scores[i] >= 50 ?"] },
          { id: "incC",  kind: "proc", x: 430, y: 277, w: 180, h: 48, lines: ["count = count + 1"] },
          { id: "connA", kind: "conn", x: 242, y: 374, w: 36,  h: 36, lines: ["A"] },
          { id: "incI",  kind: "proc", x: 175, y: 440, w: 170, h: 44, lines: ["i = i + 1"] },
          { id: "out",   kind: "io",   x: 428, y: 171, w: 184, h: 48, lines: ["Output count"] },
          { id: "end",   kind: "term", x: 445, y: 256, w: 150, h: 40, lines: ["End"] }
        ],
        edges: [
          { id: "e-st-in",  pts: [[260,56],[260,80]] },
          { id: "e-in-lp",  pts: [[260,128],[260,158]] },
          { id: "e-lp-ck",  pts: [[260,232],[260,264]], label: "True",  lx: 282, ly: 251 },
          { id: "e-lp-out", pts: [[355,195],[428,195]], label: "False", lx: 391, ly: 186 },
          { id: "e-out-en", pts: [[520,219],[520,256]] },
          { id: "e-ck-ic",  pts: [[355,301],[430,301]], label: "True",  lx: 392, ly: 292 },
          { id: "e-ck-ca",  pts: [[260,338],[260,374]], label: "False", lx: 284, ly: 358 },
          { id: "e-ic-ca",  pts: [[520,325],[520,392],[278,392]] },
          { id: "e-ca-ii",  pts: [[260,410],[260,440]] },
          { id: "e-ii-lp",  pts: [[260,484],[260,524],[82,524],[82,195],[165,195]], label: "Loop back", lx: 118, ly: 540 }
        ],
        steps: [
          { node: "start", edge: null,      note: "Program begins at the Start terminator.", row: ["1", "—", "—", "—", "—", "—"] },
          { node: "init",  edge: "e-st-in", note: "Initialize scores = [45, 72, 60], count = 0, and index i = 0.", row: ["2", "0", "—", "—", "0", "—"] },
          { node: "loop",  edge: "e-in-lp", note: "Check loop condition: is i < 3 (0 < 3)? True — enter iteration 1.", row: ["3", "0", "45", "—", "0", "—"] },
          { node: "check", edge: "e-lp-ck", note: "Check branch: is scores[0] >= 50 (45 >= 50)? False — follow False path to Connector A.", row: ["4", "0", "45", "False", "0", "—"] },
          { node: "connA", edge: "e-ck-ca", note: "Connector A merges the True and False paths before updating i.", row: ["5", "0", "45", "False", "0", "—"] },
          { node: "incI",  edge: "e-ca-ii", note: "Increment index: i becomes 1. Follow left gutter loop-back arrow to condition.", row: ["6", "1", "45", "—", "0", "—"] },
          { node: "loop",  edge: "e-ii-lp", note: "Check loop condition: is i < 3 (1 < 3)? True — enter iteration 2.", row: ["7", "1", "72", "—", "0", "—"] },
          { node: "check", edge: "e-lp-ck", note: "Check branch: is scores[1] >= 50 (72 >= 50)? True — branch right to increment count.", row: ["8", "1", "72", "True", "0", "—"] },
          { node: "incC",  edge: "e-ck-ic", note: "Increment count: count becomes 1.", row: ["9", "1", "72", "True", "1", "—"] },
          { node: "connA", edge: "e-ic-ca", note: "Rejoin central spine via Connector A.", row: ["10", "1", "72", "True", "1", "—"] },
          { node: "incI",  edge: "e-ca-ii", note: "Increment index: i becomes 2. Loop back via left gutter.", row: ["11", "2", "72", "—", "1", "—"] },
          { node: "loop",  edge: "e-ii-lp", note: "Check loop condition: is i < 3 (2 < 3)? True — enter iteration 3.", row: ["12", "2", "60", "—", "1", "—"] },
          { node: "check", edge: "e-lp-ck", note: "Check branch: is scores[2] >= 50 (60 >= 50)? True — branch right to increment count.", row: ["13", "2", "60", "True", "1", "—"] },
          { node: "incC",  edge: "e-ck-ic", note: "Increment count: count becomes 2.", row: ["14", "2", "60", "True", "2", "—"] },
          { node: "connA", edge: "e-ic-ca", note: "Rejoin central spine via Connector A.", row: ["15", "2", "60", "True", "2", "—"] },
          { node: "incI",  edge: "e-ca-ii", note: "Increment index: i becomes 3. Loop back to test termination.", row: ["16", "3", "60", "—", "2", "—"] },
          { node: "loop",  edge: "e-ii-lp", note: "Check loop condition: is i < 3 (3 < 3)? False — exit loop to Output.", row: ["17", "3", "—", "—", "2", "—"] },
          { node: "out",   edge: "e-lp-out",note: "Parallelogram I/O outputs final value: count = 2.", row: ["18", "3", "—", "—", "2", "2"] },
          { node: "end",   edge: "e-out-en",note: "Execution finishes at the End terminator.", row: ["19", "3", "—", "—", "2", "2"] }
        ]
      },
      discount: {
        label: "Discount Branch",
        summary: "Applies a 10% discount when total >= 50, otherwise keeps total unchanged.",
        svgWidth: 620,
        svgHeight: 510,
        hasInputToggle: true,
        columns: ["Step", "total", "total >= 50?", "final", "output"],
        nodes: [
          { id: "start", kind: "term", x: 235, y: 16,  w: 150, h: 40, lines: ["Start"] },
          { id: "inp",   kind: "io",   x: 215, y: 78,  w: 190, h: 46, lines: ["Input total"] },
          { id: "dec",   kind: "dec",  x: 215, y: 150, w: 190, h: 74, lines: ["total >= 50 ?"] },
          { id: "yes",   kind: "proc", x: 65,  y: 256, w: 190, h: 48, lines: ["final = total * 0.9"] },
          { id: "no",    kind: "proc", x: 365, y: 256, w: 190, h: 48, lines: ["final = total"] },
          { id: "connB", kind: "conn", x: 292, y: 334, w: 36,  h: 36, lines: ["B"] },
          { id: "out",   kind: "io",   x: 215, y: 394, w: 190, h: 46, lines: ["Output final"] },
          { id: "end",   kind: "term", x: 235, y: 458, w: 150, h: 40, lines: ["End"] }
        ],
        edges: [
          { id: "e-st-in",  pts: [[310,56],[310,78]] },
          { id: "e-in-dc",  pts: [[310,124],[310,150]] },
          { id: "e-dc-yes", pts: [[215,187],[160,187],[160,256]], label: "True",  lx: 140, ly: 178 },
          { id: "e-dc-no",  pts: [[405,187],[460,187],[460,256]], label: "False", lx: 478, ly: 178 },
          { id: "e-yes-cb", pts: [[160,304],[160,352],[292,352]] },
          { id: "e-no-cb",  pts: [[460,304],[460,352],[328,352]] },
          { id: "e-cb-out", pts: [[310,370],[310,394]] },
          { id: "e-out-en", pts: [[310,440],[310,458]] }
        ],
        runs: {
          high: {
            label: "total = 75 (True branch)",
            steps: [
              { node: "start", edge: null,      note: "Start execution of the Discount Branch algorithm.", row: ["1", "—", "—", "—", "—"] },
              { node: "inp",   edge: "e-st-in", note: "Read user input: total = 75.", row: ["2", "75", "—", "—", "—"] },
              { node: "dec",   edge: "e-in-dc", note: "Evaluate condition: is 75 >= 50? True — take the left True branch.", row: ["3", "75", "True", "—", "—"] },
              { node: "yes",   edge: "e-dc-yes",note: "Apply 10% discount: final = 75 * 0.9 = 67.5.", row: ["4", "75", "True", "67.5", "—"] },
              { node: "connB", edge: "e-yes-cb",note: "Connector B merges both mutually exclusive branches into one exit flow.", row: ["5", "75", "True", "67.5", "—"] },
              { node: "out",   edge: "e-cb-out",note: "Output final price: 67.5.", row: ["6", "75", "True", "67.5", "67.5"] },
              { node: "end",   edge: "e-out-en",note: "Program reaches the End terminator.", row: ["7", "75", "True", "67.5", "67.5"] }
            ]
          },
          low: {
            label: "total = 40 (False branch)",
            steps: [
              { node: "start", edge: null,      note: "Start execution of the Discount Branch algorithm.", row: ["1", "—", "—", "—", "—"] },
              { node: "inp",   edge: "e-st-in", note: "Read user input: total = 40.", row: ["2", "40", "—", "—", "—"] },
              { node: "dec",   edge: "e-in-dc", note: "Evaluate condition: is 40 >= 50? False — take the right False branch.", row: ["3", "40", "False", "—", "—"] },
              { node: "no",    edge: "e-dc-no", note: "No discount applied: final = 40.", row: ["4", "40", "False", "40", "—"] },
              { node: "connB", edge: "e-no-cb", note: "Connector B merges both branches back onto the central spine.", row: ["5", "40", "False", "40", "—"] },
              { node: "out",   edge: "e-cb-out",note: "Output final price: 40.", row: ["6", "40", "False", "40", "40"] },
              { node: "end",   edge: "e-out-en",note: "Program reaches the End terminator.", row: ["7", "40", "False", "40", "40"] }
            ]
          }
        }
      }
    };

    let activeKey = "passCount";
    let branchInput = "high";
    let stepIdx = 0;

    function getSteps(fc) {
      return fc.hasInputToggle ? fc.runs[branchInput].steps : fc.steps;
    }

    function drawNode(n, isActive, isVisited) {
      const fill = isActive ? "#fff7ed" : isVisited ? "#f0fdfa" : "#ffffff";
      const stroke = isActive ? "#ea580c" : isVisited ? "#0d9488" : "#64748b";
      const sw = isActive ? 3 : 2;
      const cx = n.x + n.w / 2;
      const cy = n.y + n.h / 2;
      let shape = "";
      if (n.kind === "term") {
        shape = `<rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="${n.h / 2}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
      } else if (n.kind === "proc") {
        shape = `<rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="5" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
      } else if (n.kind === "dec") {
        const pts = `${cx},${n.y} ${n.x + n.w},${cy} ${cx},${n.y + n.h} ${n.x},${cy}`;
        shape = `<polygon points="${pts}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
      } else if (n.kind === "io") {
        const sk = 14;
        const pts = `${n.x + sk},${n.y} ${n.x + n.w},${n.y} ${n.x + n.w - sk},${n.y + n.h} ${n.x},${n.y + n.h}`;
        shape = `<polygon points="${pts}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
      } else if (n.kind === "conn") {
        shape = `<circle cx="${cx}" cy="${cy}" r="${n.w / 2}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
      }
      const lineH = 15;
      const startY = cy - ((n.lines.length - 1) * lineH) / 2 + 4;
      const texts = n.lines.map((line, idx) =>
        `<text x="${cx}" y="${startY + idx * lineH}" text-anchor="middle" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="${n.kind === "conn" ? 13 : 12}" font-weight="${isActive || n.kind === "term" || n.kind === "conn" ? 700 : 600}" fill="${isActive ? "#9a3412" : "#0f172a"}">${line}</text>`
      ).join("");
      return `<g>${shape}${texts}</g>`;
    }

    function drawEdge(e, isActive) {
      const d = e.pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p[0]} ${p[1]}`).join(" ");
      const stroke = isActive ? "#ea580c" : "#64748b";
      const sw = isActive ? 2.8 : 1.8;
      const marker = isActive ? "url(#fc-arr-act)" : "url(#fc-arr)";
      let lbl = "";
      if (e.label) {
        const bg = e.label === "True" ? "#dcfce7" : e.label === "False" ? "#fee2e2" : "#e0f2fe";
        const tc = e.label === "True" ? "#166534" : e.label === "False" ? "#991b1b" : "#0369a1";
        const rw = e.label.length * 7 + 12;
        lbl = `<rect x="${e.lx - rw / 2}" y="${e.ly - 11}" width="${rw}" height="18" rx="4" fill="${bg}" stroke="${tc}" stroke-opacity="0.25"/>
               <text x="${e.lx}" y="${e.ly + 2}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="${tc}">${e.label}</text>`;
      }
      return `<g><path d="${d}" fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" marker-end="${marker}"/>${lbl}</g>`;
    }

    function render() {
      const fc = flowcharts[activeKey];
      const steps = getSteps(fc);
      const cur = steps[stepIdx];
      const visitedNodes = new Set(steps.slice(0, stepIdx).map(s => s.node));

      const svg = `
        <svg viewBox="0 0 ${fc.svgWidth} ${fc.svgHeight}" style="width:100%;max-width:${fc.svgWidth}px;height:auto;display:block;margin:0 auto;background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;">
          <defs>
            <marker id="fc-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M0 1 L10 5 L0 9 z" fill="#64748b"/>
            </marker>
            <marker id="fc-arr-act" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M0 1 L10 5 L0 9 z" fill="#ea580c"/>
            </marker>
          </defs>
          ${fc.edges.map(e => drawEdge(e, cur.edge === e.id)).join("")}
          ${fc.nodes.map(n => drawNode(n, cur.node === n.id, visitedNodes.has(n.id))).join("")}
        </svg>`;

      const traceRows = steps.slice(0, stepIdx + 1).map((s, i) => `
        <tr style="${i === stepIdx ? "background:#fff7ed;font-weight:700;color:#9a3412;" : ""}">
          ${s.row.map(c => `<td style="padding:6px 10px;border-bottom:1px solid #e2e8f0;text-align:center;font-family:ui-monospace,monospace;font-size:12.5px;">${c}</td>`).join("")}
        </tr>`).join("");

      mount.innerHTML = `
        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;margin-bottom:12px;">
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            ${Object.entries(flowcharts).map(([k, f]) => `
              <button class="btn ${k === activeKey ? "btn-primary" : "btn-outline"}" data-fc="${k}">${f.label}</button>
            `).join("")}
          </div>
          ${fc.hasInputToggle ? `
            <div style="display:flex;gap:6px;align-items:center;">
              <span style="font-size:12.5px;font-weight:600;color:#475569;">Test Input:</span>
              <button class="btn ${branchInput === "high" ? "btn-teal" : "btn-outline"}" style="padding:5px 10px;font-size:12.5px;" data-bi="high">total = 75</button>
              <button class="btn ${branchInput === "low" ? "btn-teal" : "btn-outline"}" style="padding:5px 10px;font-size:12.5px;" data-bi="low">total = 40</button>
            </div>` : ""}
        </div>

        <p style="font-size:13.5px;color:#475569;margin:0 0 12px;">${fc.summary}</p>

        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:12px;">
          <button class="btn btn-outline" id="fc-prev" ${stepIdx === 0 ? "disabled" : ""}>&larr; Prev Step</button>
          <button class="btn btn-primary" id="fc-next" ${stepIdx === steps.length - 1 ? "disabled" : ""}>Next Step &rarr;</button>
          <button class="btn btn-outline" id="fc-rst">Reset</button>
          <span class="badge badge-coral">Step ${stepIdx + 1} / ${steps.length}</span>
        </div>

        <div style="padding:10px 14px;border-radius:10px;background:#fff7ed;border:1px solid #fed7aa;color:#9a3412;font-size:13.5px;margin-bottom:14px;">
          <strong>Active Step:</strong> ${cur.note}
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(310px,1fr));gap:16px;align-items:start;">
          <div>${svg}</div>
          <div style="background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">
            <div style="background:#0f172a;color:#f8fafc;padding:9px 14px;font-size:13px;font-weight:700;">Live Trace Table</div>
            <div style="overflow-x:auto;max-height:460px;overflow-y:auto;">
              <table style="width:100%;border-collapse:collapse;">
                <thead>
                  <tr style="background:#f1f5f9;">
                    ${fc.columns.map(col => `<th style="padding:7px 10px;border-bottom:2px solid #cbd5e1;font-size:12px;text-align:center;color:#334155;">${col}</th>`).join("")}
                  </tr>
                </thead>
                <tbody>${traceRows}</tbody>
              </table>
            </div>
          </div>
        </div>
      `;

      mount.querySelectorAll("[data-fc]").forEach(btn => {
        btn.onclick = () => { activeKey = btn.dataset.fc; stepIdx = 0; render(); };
      });
      mount.querySelectorAll("[data-bi]").forEach(btn => {
        btn.onclick = () => { branchInput = btn.dataset.bi; stepIdx = 0; render(); };
      });
      mount.querySelector("#fc-prev").onclick = () => { if (stepIdx > 0) { stepIdx--; render(); } };
      mount.querySelector("#fc-next").onclick = () => { if (stepIdx < steps.length - 1) { stepIdx++; render(); } };
      mount.querySelector("#fc-rst").onclick = () => { stepIdx = 0; render(); };
    }

    render();
    return () => { mount.innerHTML = ""; };
  };
})();
