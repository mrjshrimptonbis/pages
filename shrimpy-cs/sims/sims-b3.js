// Shrimpy CS — Unit B3 Interactive Simulations (All 10 Official OOP Topics: 5 SL + 5 HL)
(function () {
  const S = (window.IBCS_SIMS = window.IBCS_SIMS || {});

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ==================== B3.1.1: Procedural Parallel Lists vs. OOP Objects & Scale Evaluator ====================
  S["B3.1.1"] = function (container) {
    const initCreatures = () => [
      { id: "C1", name: "Shrimpy", species: "Cleaner Shrimp", health: 75 },
      { id: "C2", name: "Coral", species: "Clownfish", health: 60 },
      { id: "C3", name: "Pip", species: "Seahorse", health: 88 }
    ];

    let mode = "procedural"; // "procedural" | "oop"
    let names = ["Shrimpy", "Coral", "Pip"];
    let species = ["Cleaner Shrimp", "Clownfish", "Seahorse"];
    let healths = [75, 60, 88];
    let objects = initCreatures();
    let desynced = false;
    let log = "Try deleting 'Coral' from names[] only in Procedural mode, then switch to OOP mode.";
    let scale = 60; // 0 = 25-line sensor script, 100 = 120-person banking app

    function resetTank() {
      names = ["Shrimpy", "Coral", "Pip"];
      species = ["Cleaner Shrimp", "Clownfish", "Seahorse"];
      healths = [75, 60, 88];
      objects = initCreatures();
      desynced = false;
      log = "Aquarium reset cleanly to 3 synchronized creatures.";
    }

    function scaleEval(val) {
      if (val < 30) {
        return {
          label: "25-Line Sensor Script (Embedded / Linear)",
          overhead: "High (Unnecessary Boilerplate)",
          maint: "Low Benefit",
          rec: "Procedural Wins",
          color: "#d97706",
          why: "Tiny linear scripts with scarce RAM don't benefit from class hierarchies or object heap overhead."
        };
      }
      if (val < 70) {
        return {
          label: "Mid-Size School Inventory App (5 Devs)",
          overhead: "Moderate (Acceptable)",
          maint: "Strong Modularity",
          rec: "OOP Recommended",
          color: "#0d9488",
          why: "Entities (Items, Users, Loans) map cleanly to encapsulated classes with low risk of parallel-list bugs."
        };
      }
      return {
        label: "120-Person Banking / Airline Platform",
        overhead: "Negligible vs. System Value",
        maint: "Essential (Parallel Teams)",
        rec: "OOP Strongly Favoured",
        color: "#15803d",
        why: "Encapsulation, UML contracts, and modular classes let dozens of teams ship safely in parallel."
      };
    }

    function render() {
      const ev = scaleEval(scale);
      const maxLen = Math.max(names.length, species.length, healths.length);
      let bodyHtml = "";

      if (mode === "procedural") {
        const rows = [];
        for (let i = 0; i < maxLen; i++) {
          const n = names[i] !== undefined ? names[i] : "<MISSING>";
          const sp = species[i] !== undefined ? species[i] : "<MISSING>";
          const hp = healths[i] !== undefined ? healths[i] + "%" : "<MISSING>";
          const bad = desynced && (i >= 1);
          rows.push(`
            <tr style="background:${bad ? "var(--danger-soft)" : "#fff"};">
              <td style="padding:7px 10px;border-bottom:1px solid var(--border);font-family:var(--mono);font-weight:700;">[${i}]</td>
              <td style="padding:7px 10px;border-bottom:1px solid var(--border);${n === "<MISSING>" ? "color:var(--danger);font-weight:700;" : ""}">${esc(n)}</td>
              <td style="padding:7px 10px;border-bottom:1px solid var(--border);${bad ? "color:var(--danger);font-weight:700;" : ""}">${esc(sp)}</td>
              <td style="padding:7px 10px;border-bottom:1px solid var(--border);${bad ? "color:var(--danger);font-weight:700;" : ""}">${esc(hp)}</td>
            </tr>`);
        }
        bodyHtml = `
          <div class="sim-controls" style="margin-bottom:10px;">
            <button class="btn btn-danger-ghost btn-sm" id="b311-del-name">names.pop(1) Only (Bug!)</button>
            <button class="btn btn-secondary btn-sm" id="b311-feed-proc">healths[0] += 15</button>
            <button class="btn btn-secondary btn-sm" id="b311-reset">Reset Tank</button>
          </div>
          <div style="overflow-x:auto;">
            <table style="width:100%;border-collapse:collapse;font-size:13px;border:1px solid var(--border);border-radius:8px;overflow:hidden;">
              <thead>
                <tr style="background:var(--surface-alt);text-align:left;">
                  <th style="padding:7px 10px;">Index</th>
                  <th style="padding:7px 10px;">names[]</th>
                  <th style="padding:7px 10px;">species[]</th>
                  <th style="padding:7px 10px;">healths[]</th>
                </tr>
              </thead>
              <tbody>${rows.join("")}</tbody>
            </table>
          </div>
          ${desynced ? `<div style="margin-top:10px;padding:9px 12px;border-radius:8px;background:var(--danger-soft);border:1.5px solid var(--danger);color:var(--danger);font-size:13px;">
            <strong>&#9888; Parallel-List Desynchronization!</strong> Removing <code>Coral</code> from <code>names[]</code> shifted <code>Pip</code> down to index <code>[1]</code>, silently giving Pip Coral's species (<em>Clownfish</em>) and health (<em>60%</em>)!
          </div>` : ""}`;
      } else {
        bodyHtml = `
          <div class="sim-controls" style="margin-bottom:10px;">
            <button class="btn btn-primary btn-sm" id="b311-feed-oop">shrimpy.feed(15)</button>
            <button class="btn btn-secondary btn-sm" id="b311-rem-coral">tank.remove(Coral)</button>
            <button class="btn btn-secondary btn-sm" id="b311-reset">Reset Tank</button>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:10px;">
            ${objects.map((o, idx) => `
              <div class="card" style="padding:12px;background:#fff;border:1.5px solid var(--teal);">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                  <span style="font-family:var(--mono);font-size:11.5px;font-weight:700;color:var(--teal);">ReefCreature #${idx}</span>
                  <span class="badge badge-sl" style="font-size:10.5px;">Object</span>
                </div>
                <div style="font-weight:800;font-size:15px;">${esc(o.name)}</div>
                <div style="font-size:12.5px;color:var(--text-light);margin-bottom:6px;">species: <strong>${esc(o.species)}</strong></div>
                <div style="font-size:12px;margin-bottom:4px;">health: <strong>${o.health}%</strong></div>
                <div style="height:7px;background:var(--surface-alt);border-radius:99px;overflow:hidden;">
                  <div style="width:${o.health}%;height:100%;background:var(--teal);"></div>
                </div>
              </div>`).join("")}
          </div>`;
      }

      container.innerHTML = `
        <div class="pill-tabs" style="margin-bottom:10px;">
          <button class="pill-tab ${mode === "procedural" ? "active" : ""}" data-m="procedural">1. Procedural (Parallel Lists)</button>
          <button class="pill-tab ${mode === "oop" ? "active" : ""}" data-m="oop">2. OOP (Encapsulated Objects)</button>
        </div>
        <div class="card" style="background:#fff;margin-bottom:12px;">
          ${bodyHtml}
          <div style="margin-top:10px;font-size:12.5px;color:var(--text-light);font-family:var(--mono);">Log: ${esc(log)}</div>
        </div>
        <div class="card" style="background:var(--surface-alt);">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
            <strong style="font-size:13.5px;">Project Scale Trade-Off Evaluator</strong>
            <span style="font-weight:800;font-size:12.5px;color:${ev.color};">${esc(ev.rec)}</span>
          </div>
          <input type="range" id="b311-scale" min="0" max="100" value="${scale}" style="width:100%;margin-bottom:8px;" />
          <div style="display:flex;justify-content:space-between;font-size:11.5px;color:var(--text-light);margin-bottom:10px;">
            <span>25-line Sensor Script</span>
            <span>School Inventory App</span>
            <span>120-Person Banking App</span>
          </div>
          <div class="metric-grid">
            <div class="metric-box"><div class="metric-label">Scenario</div><div class="metric-value" style="font-size:13px;">${esc(ev.label)}</div></div>
            <div class="metric-box"><div class="metric-label">OOP Overhead</div><div class="metric-value" style="font-size:13px;">${esc(ev.overhead)}</div></div>
            <div class="metric-box"><div class="metric-label">Maintainability</div><div class="metric-value" style="font-size:13px;color:${ev.color};">${esc(ev.maint)}</div></div>
          </div>
          <div style="margin-top:8px;font-size:12.5px;color:var(--text);">${esc(ev.why)}</div>
        </div>`;

      container.querySelectorAll("[data-m]").forEach(b => b.onclick = () => { mode = b.dataset.m; render(); });
      const delBtn = container.querySelector("#b311-del-name");
      if (delBtn) delBtn.onclick = () => {
        if (names.length > 1) {
          const removed = names.splice(1, 1)[0];
          desynced = true;
          log = `names.pop(1) removed '${removed}' ONLY — species[] and healths[] were untouched!`;
        } else {
          log = "Reset the tank to test desynchronization again.";
        }
        render();
      };
      const feedProc = container.querySelector("#b311-feed-proc");
      if (feedProc) feedProc.onclick = () => {
        if (healths.length > 0) {
          healths[0] = Math.min(100, healths[0] + 15);
          log = `healths[0] increased to ${healths[0]}%.`;
        }
        render();
      };
      const feedOop = container.querySelector("#b311-feed-oop");
      if (feedOop) feedOop.onclick = () => {
        const sh = objects.find(o => o.name === "Shrimpy");
        if (sh) {
          sh.health = Math.min(100, sh.health + 15);
          log = `shrimpy.feed(15) -> Shrimpy health is now ${sh.health}%.`;
        }
        render();
      };
      const remCoral = container.querySelector("#b311-rem-coral");
      if (remCoral) remCoral.onclick = () => {
        const before = objects.length;
        objects = objects.filter(o => o.name !== "Coral");
        log = objects.length < before
          ? "Removed Coral object cleanly — Pip still owns Seahorse + 88% health!"
          : "Coral is already removed. Click Reset Tank to restore.";
        render();
      };
      const rstBtn = container.querySelector("#b311-reset");
      if (rstBtn) rstBtn.onclick = () => { resetTank(); render(); };
      container.querySelector("#b311-scale").oninput = e => { scale = +e.target.value; render(); };
    }
    render();
  };

  // ==================== B3.1.2: Interactive UML Class Diagram & Python Code Builder ====================
  S["B3.1.2"] = function (container) {
    const presets = {
      bank: {
        name: "BankAccount",
        attrs: [
          { vis: "-", name: "_balance", type: "float", isStatic: false },
          { vis: "-", name: "_pin", type: "str", isStatic: false },
          { vis: "+", name: "interest_rate", type: "float", isStatic: true }
        ],
        methods: [
          { vis: "+", name: "deposit", params: "amt: float", ret: "bool", isStatic: false },
          { vis: "+", name: "get_balance", params: "", ret: "float", isStatic: false }
        ]
      },
      cinema: {
        name: "CinemaTicket",
        attrs: [
          { vis: "-", name: "_movie_title", type: "str", isStatic: false },
          { vis: "-", name: "_seat_code", type: "str", isStatic: false },
          { vis: "-", name: "_is_redeemed", type: "bool", isStatic: false },
          { vis: "+", name: "base_price", type: "float", isStatic: true }
        ],
        methods: [
          { vis: "+", name: "redeem", params: "", ret: "bool", isStatic: false },
          { vis: "+", name: "get_seat", params: "", ret: "str", isStatic: false },
          { vis: "+", name: "calc_tax", params: "price: float", ret: "float", isStatic: true }
        ]
      }
    };

    let clsName = presets.bank.name;
    let attrs = presets.bank.attrs.map(a => ({ ...a }));
    let methods = presets.bank.methods.map(m => ({ ...m }));

    function genPython() {
      const staticAttrs = attrs.filter(a => a.isStatic);
      const instAttrs = attrs.filter(a => !a.isStatic);
      const lines = [`class ${clsName}:`];
      staticAttrs.forEach(a => {
        const defVal = a.type === "str" ? '""' : (a.type === "bool" ? "False" : (a.type === "int" ? "0" : "0.0"));
        lines.push(`    ${a.name}: ${a.type} = ${defVal}   # Static (underlined in UML)`);
      });
      if (staticAttrs.length) lines.push("");
      const initParams = instAttrs.map(a => `${a.name.replace(/^_+/, "")}: ${a.type}`).join(", ");
      lines.push(`    def __init__(self${initParams ? ", " + initParams : ""}):`);
      if (!instAttrs.length) {
        lines.push("        pass");
      } else {
        instAttrs.forEach(a => {
          const clean = a.name.replace(/^_+/, "");
          const pyName = a.vis === "-" && !a.name.startsWith("_") ? "_" + a.name : (a.vis === "+" ? clean : a.name);
          lines.push(`        self.${pyName} = ${clean}`);
        });
      }
      methods.forEach(m => {
        lines.push("");
        if (m.isStatic) {
          lines.push("    @staticmethod");
          lines.push(`    def ${m.name}(${m.params}) -> ${m.ret}:`);
        } else {
          lines.push(`    def ${m.name}(self${m.params ? ", " + m.params : ""}) -> ${m.ret}:`);
        }
        lines.push("        # TODO: implement behaviour");
        lines.push("        pass");
      });
      return lines.join("\n");
    }

    function render() {
      const visNext = { "-": "+", "+": "#", "#": "-" };
      container.innerHTML = `
        <div class="sim-controls" style="margin-bottom:10px;">
          <button class="btn btn-secondary btn-sm" id="b312-preset-bank">Preset: BankAccount</button>
          <button class="btn btn-secondary btn-sm" id="b312-preset-cinema">Preset: CinemaTicket</button>
          <div style="display:flex;align-items:center;gap:6px;margin-left:auto;">
            <label style="font-size:12px;font-weight:700;">Class:</label>
            <input id="b312-cls" class="search-input" style="width:140px;padding:5px 8px;" value="${esc(clsName)}" />
          </div>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:12px;">
          <div>
            <div style="font-size:11.5px;font-weight:800;color:var(--text-light);text-transform:uppercase;margin-bottom:6px;">Live 3-Compartment UML Class Box</div>
            <div style="border:2px solid var(--navy);border-radius:8px;overflow:hidden;background:#fff;font-family:var(--mono);font-size:12.5px;">
              <div style="background:var(--navy);color:#fff;padding:8px 12px;font-weight:800;text-align:center;font-size:14px;">${esc(clsName)}</div>
              <div style="padding:8px 12px;border-bottom:1.5px solid var(--navy);min-height:48px;">
                ${attrs.length ? attrs.map((a, i) => `
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;padding:3px 0;">
                    <span style="${a.isStatic ? "text-decoration:underline;font-weight:700;" : ""}">
                      <strong style="color:${a.vis === "-" ? "var(--danger)" : a.vis === "#" ? "#d97706" : "var(--success)"};">${esc(a.vis)}</strong>
                      ${esc(a.name)}: <span style="color:var(--teal);">${esc(a.type)}</span>
                    </span>
                    <span style="display:flex;gap:4px;">
                      <button class="btn btn-secondary btn-sm" style="padding:1px 6px;font-size:11px;" data-avis="${i}" title="Cycle visibility (- / + / #)">${esc(a.vis)}</button>
                      <button class="btn btn-secondary btn-sm" style="padding:1px 6px;font-size:11px;${a.isStatic ? "background:var(--coral-soft);border-color:var(--coral);" : ""}" data-astat="${i}" title="Toggle Static (underlined)">S</button>
                      <button class="btn btn-danger-ghost btn-sm" style="padding:1px 6px;font-size:11px;" data-adel="${i}">&times;</button>
                    </span>
                  </div>`).join("") : `<div style="color:var(--text-light);font-style:italic;">No attributes</div>`}
              </div>
              <div style="padding:8px 12px;min-height:48px;">
                ${methods.length ? methods.map((m, i) => `
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;padding:3px 0;">
                    <span style="${m.isStatic ? "text-decoration:underline;font-weight:700;" : ""}">
                      <strong style="color:${m.vis === "-" ? "var(--danger)" : m.vis === "#" ? "#d97706" : "var(--success)"};">${esc(m.vis)}</strong>
                      ${esc(m.name)}(${esc(m.params)}): <span style="color:var(--teal);">${esc(m.ret)}</span>
                    </span>
                    <span style="display:flex;gap:4px;">
                      <button class="btn btn-secondary btn-sm" style="padding:1px 6px;font-size:11px;" data-mvis="${i}">${esc(m.vis)}</button>
                      <button class="btn btn-secondary btn-sm" style="padding:1px 6px;font-size:11px;${m.isStatic ? "background:var(--coral-soft);border-color:var(--coral);" : ""}" data-mstat="${i}" title="Toggle @staticmethod">S</button>
                      <button class="btn btn-danger-ghost btn-sm" style="padding:1px 6px;font-size:11px;" data-mdel="${i}">&times;</button>
                    </span>
                  </div>`).join("") : `<div style="color:var(--text-light);font-style:italic;">No methods</div>`}
              </div>
            </div>

            <div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap;">
              <input id="b312-new-a" class="search-input" style="flex:1;min-width:110px;padding:5px 8px;font-size:12px;" placeholder="attr e.g. _owner" />
              <select id="b312-new-at" class="search-input" style="width:auto;padding:5px 6px;font-size:12px;">
                <option>str</option><option>int</option><option>float</option><option>bool</option>
              </select>
              <button class="btn btn-primary btn-sm" id="b312-add-a">+ Attr</button>
            </div>
            <div style="display:flex;gap:6px;margin-top:6px;flex-wrap:wrap;">
              <input id="b312-new-m" class="search-input" style="flex:1;min-width:110px;padding:5px 8px;font-size:12px;" placeholder="method e.g. withdraw" />
              <select id="b312-new-mr" class="search-input" style="width:auto;padding:5px 6px;font-size:12px;">
                <option>bool</option><option>None</option><option>str</option><option>float</option><option>int</option>
              </select>
              <button class="btn btn-primary btn-sm" id="b312-add-m">+ Method</button>
            </div>
          </div>

          <div>
            <div style="font-size:11.5px;font-weight:800;color:var(--text-light);text-transform:uppercase;margin-bottom:6px;">Generated Python Class Skeleton</div>
            <pre class="code-pre" style="margin:0;min-height:220px;font-size:12px;">${esc(genPython())}</pre>
            <div style="margin-top:6px;font-size:11.5px;color:var(--text-light);">
              Legend: <code>-</code> Private &middot; <code>+</code> Public &middot; <code>#</code> Protected &middot; <u>Underlined (S)</u> = Static / Class-level
            </div>
          </div>
        </div>`;

      container.querySelector("#b312-preset-bank").onclick = () => {
        clsName = presets.bank.name;
        attrs = presets.bank.attrs.map(a => ({ ...a }));
        methods = presets.bank.methods.map(m => ({ ...m }));
        render();
      };
      container.querySelector("#b312-preset-cinema").onclick = () => {
        clsName = presets.cinema.name;
        attrs = presets.cinema.attrs.map(a => ({ ...a }));
        methods = presets.cinema.methods.map(m => ({ ...m }));
        render();
      };
      container.querySelector("#b312-cls").onchange = e => {
        clsName = e.target.value.trim().replace(/\s+/g, "") || "MyClass";
        render();
      };
      container.querySelectorAll("[data-avis]").forEach(b => b.onclick = () => { attrs[+b.dataset.avis].vis = visNext[attrs[+b.dataset.avis].vis]; render(); });
      container.querySelectorAll("[data-astat]").forEach(b => b.onclick = () => { attrs[+b.dataset.astat].isStatic = !attrs[+b.dataset.astat].isStatic; render(); });
      container.querySelectorAll("[data-adel]").forEach(b => b.onclick = () => { attrs.splice(+b.dataset.adel, 1); render(); });
      container.querySelectorAll("[data-mvis]").forEach(b => b.onclick = () => { methods[+b.dataset.mvis].vis = visNext[methods[+b.dataset.mvis].vis]; render(); });
      container.querySelectorAll("[data-mstat]").forEach(b => b.onclick = () => { methods[+b.dataset.mstat].isStatic = !methods[+b.dataset.mstat].isStatic; render(); });
      container.querySelectorAll("[data-mdel]").forEach(b => b.onclick = () => { methods.splice(+b.dataset.mdel, 1); render(); });

      container.querySelector("#b312-add-a").onclick = () => {
        const val = container.querySelector("#b312-new-a").value.trim().replace(/\s+/g, "_");
        if (!val) return;
        attrs.push({ vis: "-", name: val.startsWith("_") ? val : "_" + val, type: container.querySelector("#b312-new-at").value, isStatic: false });
        render();
      };
      container.querySelector("#b312-add-m").onclick = () => {
        const val = container.querySelector("#b312-new-m").value.trim().replace(/\s+/g, "_");
        if (!val) return;
        methods.push({ vis: "+", name: val, params: "", ret: container.querySelector("#b312-new-mr").value, isStatic: false });
        render();
      };
    }
    render();
  };

  // ==================== B3.1.3: Static (Class) vs. Non-Static (Instance) Memory Visualizer ====================
  S["B3.1.3"] = function (container) {
    let bonusThreshold = 50000;
    let nextNum = 101;
    let staff = [
      { varName: "s1", id: "SP101", sales: 48000, shadowedThreshold: null },
      { varName: "s2", id: "SP102", sales: 62000, shadowedThreshold: null }
    ];
    let log = "Class variable `bonus_threshold` lives in ONE shared memory slot.";

    function render() {
      container.innerHTML = `
        <div class="sim-controls" style="margin-bottom:10px;">
          <button class="btn btn-primary btn-sm" id="b313-spawn">+ Spawn SalesPerson</button>
          <button class="btn btn-secondary btn-sm" id="b313-drop">Set SalesPerson.bonus_threshold = 45000</button>
          <button class="btn btn-secondary btn-sm" id="b313-raise">Set SalesPerson.bonus_threshold = 65000</button>
          <button class="btn btn-danger-ghost btn-sm" id="b313-shadow">Trigger Shadow Trap (s1.bonus_threshold = 99999)</button>
          <button class="btn btn-secondary btn-sm" id="b313-reset">Reset</button>
        </div>

        <div class="card" style="background:var(--coral-soft);border:2px solid var(--coral);margin-bottom:12px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:6px;">
            <strong style="font-size:14px;color:var(--coral-dark);">&#127970; Shared Class Memory (Static — 1 Copy Total)</strong>
            <span style="font-family:var(--mono);font-size:12px;background:#fff;padding:2px 8px;border-radius:99px;border:1px solid var(--coral);">class SalesPerson</span>
          </div>
          <div class="metric-grid">
            <div class="metric-box" style="background:#fff;">
              <div class="metric-label">SalesPerson.bonus_threshold</div>
              <div class="metric-value" style="color:var(--coral-dark);">$${bonusThreshold.toLocaleString()}</div>
            </div>
            <div class="metric-box" style="background:#fff;">
              <div class="metric-label">SalesPerson.total_staff</div>
              <div class="metric-value" style="color:var(--teal);">${staff.length}</div>
            </div>
            <div class="metric-box" style="background:#fff;">
              <div class="metric-label">@staticmethod</div>
              <div class="metric-value" style="font-size:12.5px;font-family:var(--mono);">is_valid_id(id)</div>
            </div>
          </div>
        </div>

        <div style="font-size:11.5px;font-weight:800;color:var(--text-light);text-transform:uppercase;margin-bottom:6px;">Individual Instance Memory (Non-Static — Separate Per Object)</div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin-bottom:10px;">
          ${staff.map((st, idx) => {
            const effThresh = st.shadowedThreshold !== null ? st.shadowedThreshold : bonusThreshold;
            const ok = st.sales >= effThresh;
            return `
              <div class="card" style="padding:12px;background:#fff;border:1.5px solid ${st.shadowedThreshold !== null ? "var(--danger)" : "var(--border)"};">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                  <strong style="font-family:var(--mono);">${esc(st.varName)}</strong>
                  <span style="font-size:11px;font-weight:700;padding:2px 7px;border-radius:99px;background:${ok ? "var(--success-soft)" : "var(--surface-alt)"};color:${ok ? "#166534" : "var(--text-light)"};">
                    ${ok ? "Bonus: YES" : "Bonus: NO"}
                  </span>
                </div>
                <div style="font-family:var(--mono);font-size:12.5px;">_id = "${esc(st.id)}"</div>
                <div style="font-family:var(--mono);font-size:12.5px;margin-bottom:6px;">_sales = $${st.sales.toLocaleString()}</div>
                ${st.shadowedThreshold !== null
                  ? `<div style="font-size:11.5px;padding:5px 7px;border-radius:6px;background:var(--danger-soft);color:var(--danger);font-family:var(--mono);">
                      &#9888; SHADOWED! self.bonus_threshold = $${st.shadowedThreshold.toLocaleString()} (ignores class value!)
                    </div>`
                  : `<div style="font-size:11.5px;color:var(--text-light);font-family:var(--mono);">reads class threshold: $${bonusThreshold.toLocaleString()}</div>`}
                <div style="margin-top:8px;">
                  <button class="btn btn-secondary btn-sm" data-add-sale="${idx}">+ $5,000 Sales</button>
                </div>
              </div>`;
          }).join("")}
        </div>
        <div style="padding:9px 12px;border-radius:8px;background:var(--surface-alt);font-size:12.5px;font-family:var(--mono);">${esc(log)}</div>`;

      container.querySelector("#b313-spawn").onclick = () => {
        if (staff.length >= 5) { log = "Max 5 demo instances reached — click Reset to clear."; render(); return; }
        nextNum++;
        const sVal = [42000, 54000, 71000, 49000][staff.length % 4];
        staff.push({ varName: "s" + (staff.length + 1), id: "SP" + nextNum, sales: sVal, shadowedThreshold: null });
        log = `Instantiated s${staff.length} (SP${nextNum}). SalesPerson.total_staff incremented to ${staff.length}.`;
        render();
      };
      container.querySelector("#b313-drop").onclick = () => {
        bonusThreshold = 45000;
        log = "Updated SalesPerson.bonus_threshold = 45000 — every non-shadowed instance immediately sees $45,000!";
        render();
      };
      container.querySelector("#b313-raise").onclick = () => {
        bonusThreshold = 65000;
        log = "Updated SalesPerson.bonus_threshold = 65000 — all instances re-evaluated against $65,000.";
        render();
      };
      container.querySelector("#b313-shadow").onclick = () => {
        if (staff[0]) {
          staff[0].shadowedThreshold = 99999;
          log = "TRAP! `s1.bonus_threshold = 99999` created a NEW instance attribute on s1 only; SalesPerson.bonus_threshold stayed $" + bonusThreshold.toLocaleString() + "!";
        }
        render();
      };
      container.querySelector("#b313-reset").onclick = () => {
        bonusThreshold = 50000;
        nextNum = 102;
        staff = [
          { varName: "s1", id: "SP101", sales: 48000, shadowedThreshold: null },
          { varName: "s2", id: "SP102", sales: 62000, shadowedThreshold: null }
        ];
        log = "Reset Class Memory and 2 clean SalesPerson instances.";
        render();
      };
      container.querySelectorAll("[data-add-sale]").forEach(b => b.onclick = () => {
        const st = staff[+b.dataset.addSale];
        st.sales += 5000;
        log = `${st.varName}._sales is now $${st.sales.toLocaleString()} (other instances unchanged).`;
        render();
      });
    }
    render();
  };

  // ==================== B3.1.4: Stack & Heap Instantiation Stepper + Reference Aliasing ====================
  S["B3.1.4"] = function (container) {
    const steps = [
      {
        code: "# Program Start",
        desc: "Stack and Heap are empty. Click 'Next Step' to instantiate `p1 = Passenger('Maya', 'm@reef.io', 240)`.",
        stack: [],
        heap: []
      },
      {
        code: "1. Allocate Heap memory for Passenger -> 0x4A10",
        desc: "Python allocates a fresh empty Passenger object on the Heap at memory address 0x4A10.",
        stack: [{ name: "self (temp)", target: "0x4A10", note: "passed to __init__" }],
        heap: [{ addr: "0x4A10", cls: "Passenger", fields: { _name: "<uninitialized>", _email: "<uninitialized>", _price: "<uninitialized>" }, hi: true }]
      },
      {
        code: "2. Run Passenger.__init__(self, 'Maya', 'm@reef.io', 240)",
        desc: "Constructor assigns parameters into `self`'s attributes inside 0x4A10.",
        stack: [{ name: "self (temp)", target: "0x4A10", note: "populating fields" }],
        heap: [{ addr: "0x4A10", cls: "Passenger", fields: { _name: "'Maya'", _email: "'m@reef.io'", _price: 240 }, hi: true }]
      },
      {
        code: "3. Bind Stack variable p1 -> 0x4A10",
        desc: "`p1` now stores the reference (pointer) to Heap object 0x4A10.",
        stack: [{ name: "p1", target: "0x4A10", note: "reference" }],
        heap: [{ addr: "0x4A10", cls: "Passenger", fields: { _name: "'Maya'", _email: "'m@reef.io'", _price: 240 }, hi: false }]
      },
      {
        code: "4. p2 = Passenger('Leo', 'l@reef.io', 180)",
        desc: "Second instantiation allocates a completely separate Heap object at 0x4B88.",
        stack: [
          { name: "p1", target: "0x4A10", note: "reference" },
          { name: "p2", target: "0x4B88", note: "distinct object" }
        ],
        heap: [
          { addr: "0x4A10", cls: "Passenger", fields: { _name: "'Maya'", _email: "'m@reef.io'", _price: 240 }, hi: false },
          { addr: "0x4B88", cls: "Passenger", fields: { _name: "'Leo'", _email: "'l@reef.io'", _price: 180 }, hi: true }
        ]
      },
      {
        code: "5. p3 = p1   # Reference Aliasing!",
        desc: "`p3 = p1` copies ONLY the memory address (0x4A10), NOT the object. `p1 is p3` is True!",
        stack: [
          { name: "p1", target: "0x4A10", note: "alias A", alias: true },
          { name: "p2", target: "0x4B88", note: "distinct object" },
          { name: "p3", target: "0x4A10", note: "alias B (same addr!)", alias: true }
        ],
        heap: [
          { addr: "0x4A10", cls: "Passenger", fields: { _name: "'Maya'", _email: "'m@reef.io'", _price: 240 }, hi: true },
          { addr: "0x4B88", cls: "Passenger", fields: { _name: "'Leo'", _email: "'l@reef.io'", _price: 180 }, hi: false }
        ]
      },
      {
        code: "6. p3._price = 310   # Mutates shared object 0x4A10!",
        desc: "Mutating via `p3` alters object 0x4A10 directly — so `p1._price` is ALSO 310! (`p2` is untouched.)",
        stack: [
          { name: "p1", target: "0x4A10", note: "reads _price == 310!", alias: true },
          { name: "p2", target: "0x4B88", note: "reads _price == 180" },
          { name: "p3", target: "0x4A10", note: "wrote _price = 310", alias: true }
        ],
        heap: [
          { addr: "0x4A10", cls: "Passenger", fields: { _name: "'Maya'", _email: "'m@reef.io'", _price: "310 (UPDATED!)" }, hi: true },
          { addr: "0x4B88", cls: "Passenger", fields: { _name: "'Leo'", _email: "'l@reef.io'", _price: 180 }, hi: false }
        ]
      }
    ];

    let step = 0;

    function render() {
      const s = steps[step];
      container.innerHTML = `
        <div class="sim-controls" style="margin-bottom:10px;">
          <button class="btn btn-secondary btn-sm" id="b314-prev" ${step === 0 ? "disabled" : ""}>&#9664; Prev</button>
          <button class="btn btn-primary btn-sm" id="b314-next" ${step === steps.length - 1 ? "disabled" : ""}>Next Step &#9654;</button>
          <button class="btn btn-secondary btn-sm" id="b314-rst">Reset</button>
          <span style="margin-left:auto;font-family:var(--mono);font-size:12px;font-weight:700;">Step ${step} / ${steps.length - 1}</span>
        </div>

        <div class="card" style="background:var(--navy);color:#fff;padding:10px 14px;margin-bottom:12px;font-family:var(--mono);font-size:13px;">
          ${esc(s.code)}
        </div>

        <div style="display:grid;grid-template-columns:minmax(180px,1fr) minmax(240px,1.5fr);gap:12px;margin-bottom:10px;">
          <div class="card" style="background:#fff;padding:12px;">
            <div style="font-size:11.5px;font-weight:800;color:var(--text-light);text-transform:uppercase;margin-bottom:8px;">Stack Frame (Variable References)</div>
            ${s.stack.length ? s.stack.map(v => `
              <div style="display:flex;justify-content:space-between;align-items:center;padding:7px 9px;margin-bottom:6px;border-radius:7px;background:${v.alias ? "var(--amber-soft)" : "var(--surface-alt)"};border:1px solid ${v.alias ? "#d97706" : "var(--border)"};font-family:var(--mono);font-size:12px;">
                <strong>${esc(v.name)}</strong>
                <span>&rarr; <strong style="color:var(--coral-dark);">${esc(v.target)}</strong></span>
              </div>`).join("") : `<div style="font-size:12.5px;color:var(--text-light);font-style:italic;">(empty)</div>`}
          </div>

          <div class="card" style="background:#fff;padding:12px;">
            <div style="font-size:11.5px;font-weight:800;color:var(--text-light);text-transform:uppercase;margin-bottom:8px;">Heap Memory (Allocated Objects)</div>
            ${s.heap.length ? s.heap.map(h => `
              <div style="padding:9px 11px;margin-bottom:8px;border-radius:8px;background:${h.hi ? "var(--coral-soft)" : "var(--surface-alt)"};border:1.5px solid ${h.hi ? "var(--coral)" : "var(--border)"};font-family:var(--mono);font-size:12px;">
                <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
                  <strong>${esc(h.cls)}</strong>
                  <span style="color:var(--coral-dark);font-weight:800;">@${esc(h.addr)}</span>
                </div>
                ${Object.entries(h.fields).map(([k, v]) => `<div>${esc(k)}: <strong>${esc(v)}</strong></div>`).join("")}
              </div>`).join("") : `<div style="font-size:12.5px;color:var(--text-light);font-style:italic;">(no objects allocated yet)</div>`}
          </div>
        </div>

        <div style="padding:10px 12px;border-radius:8px;background:var(--teal-soft);border-left:4px solid var(--teal);font-size:13px;">
          ${esc(s.desc)}
        </div>`;

      container.querySelector("#b314-prev").onclick = () => { if (step > 0) { step--; render(); } };
      container.querySelector("#b314-next").onclick = () => { if (step < steps.length - 1) { step++; render(); } };
      container.querySelector("#b314-rst").onclick = () => { step = 0; render(); };
    }
    render();
  };

  // ==================== B3.1.5: Encapsulation Firewall & Internal Refactor Sandbox ====================
  S["B3.1.5"] = function (container) {
    let protectedMode = true;
    let storeCents = false;
    let balanceCents = 20000; // $200.00
    let logs = ["Account initialized with $200.00. Try a direct attack or validated method call."];

    function pushLog(msg, ok) {
      logs.unshift({ msg, ok });
      if (logs.length > 5) logs.pop();
    }

    function render() {
      const dollars = (balanceCents / 100).toFixed(2);
      const internalDisplay = storeCents
        ? `self._balance_cents = ${balanceCents}   # Refactored int cents!`
        : `self._balance = ${dollars}   # Float dollars`;
      const corrupted = balanceCents < 0;

      container.innerHTML = `
        <div class="sim-controls" style="margin-bottom:10px;">
          <button class="btn ${protectedMode ? "btn-primary" : "btn-secondary"} btn-sm" id="b315-priv">Encapsulated Private (-)</button>
          <button class="btn ${!protectedMode ? "btn-primary" : "btn-secondary"} btn-sm" id="b315-pub">Unprotected Public (+)</button>
          <button class="btn btn-secondary btn-sm" id="b315-ref" style="margin-left:auto;">
            Refactor Internal Storage: ${storeCents ? "Cents (int)" : "Dollars (float)"}
          </button>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px;margin-bottom:10px;">
          <div class="card" style="background:#fff;padding:12px;">
            <div style="font-size:11.5px;font-weight:800;color:var(--text-light);text-transform:uppercase;margin-bottom:8px;">External Driver Code Requests</div>
            <div style="display:flex;flex-direction:column;gap:6px;">
              <button class="btn btn-danger-ghost btn-sm" id="b315-atk" style="text-align:left;font-family:var(--mono);">Direct Attack: acc._balance = -500</button>
              <button class="btn btn-secondary btn-sm" id="b315-dep-ok" style="text-align:left;font-family:var(--mono);">Valid Gate: acc.deposit(150)</button>
              <button class="btn btn-secondary btn-sm" id="b315-dep-bad" style="text-align:left;font-family:var(--mono);">Invalid Gate: acc.deposit(-40)</button>
              <button class="btn btn-secondary btn-sm" id="b315-wd-bad" style="text-align:left;font-family:var(--mono);">Overdraft Gate: acc.withdraw(9999)</button>
              <button class="btn btn-secondary btn-sm" id="b315-read" style="text-align:left;font-family:var(--mono);">Getter: print(acc.balance)</button>
            </div>
          </div>

          <div class="card" style="background:${corrupted ? "var(--danger-soft)" : "var(--surface-alt)"};border:2px solid ${corrupted ? "var(--danger)" : (protectedMode ? "var(--teal)" : "#d97706")};padding:12px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <strong style="font-size:13.5px;">BankAccount Vault</strong>
              <span class="badge ${protectedMode ? "badge-sl" : "badge-hl"}">${protectedMode ? "FIREWALL ON" : "PUBLIC EXPOSED"}</span>
            </div>
            <div style="font-size:26px;font-weight:800;color:${corrupted ? "var(--danger)" : "var(--navy)"};margin-bottom:6px;">$${dollars}</div>
            <div style="font-family:var(--mono);font-size:11.5px;background:#fff;padding:6px 8px;border-radius:6px;border:1px solid var(--border);margin-bottom:8px;">
              ${esc(internalDisplay)}
            </div>
            <div style="font-size:12px;color:var(--text-light);">
              External interface <code>acc.balance</code> always returns <strong>$${dollars}</strong> — even after internal refactoring!
            </div>
            ${corrupted ? `<button class="btn btn-primary btn-sm" id="b315-fix" style="margin-top:8px;">Repair Corrupted Balance ($200)</button>` : ""}
          </div>
        </div>

        <div class="card" style="background:#fff;padding:10px 12px;">
          <div style="font-size:11.5px;font-weight:800;color:var(--text-light);text-transform:uppercase;margin-bottom:6px;">Validation Firewall Log</div>
          ${logs.map(item => {
            const txt = typeof item === "string" ? item : item.msg;
            const col = typeof item === "string" ? "var(--text-light)" : (item.ok ? "#166534" : "var(--danger)");
            return `<div style="font-family:var(--mono);font-size:12px;color:${col};padding:3px 0;border-bottom:1px dashed var(--border);">${esc(txt)}</div>`;
          }).join("")}
        </div>`;

      container.querySelector("#b315-priv").onclick = () => { protectedMode = true; if (balanceCents < 0) balanceCents = 20000; pushLog("Switched to Encapsulated Private mode — direct overwrites blocked.", true); render(); };
      container.querySelector("#b315-pub").onclick = () => { protectedMode = false; pushLog("Warning: Public mode exposes raw attribute to external overwrites!", false); render(); };
      container.querySelector("#b315-ref").onclick = () => {
        storeCents = !storeCents;
        pushLog(`Refactored internal field to ${storeCents ? "_balance_cents (int)" : "_balance (float)"} — caller code acc.balance kept working!`, true);
        render();
      };
      container.querySelector("#b315-atk").onclick = () => {
        if (protectedMode) {
          pushLog("BLOCKED! Direct write `acc._balance = -500` violates private encapsulation. Use deposit()/withdraw().", false);
        } else {
          balanceCents = -50000;
          pushLog("BREACH! Unprotected public attribute overwritten directly to -$500.00 — invariant corrupted!", false);
        }
        render();
      };
      container.querySelector("#b315-dep-ok").onclick = () => {
        balanceCents += 15000;
        pushLog("ALLOWED: deposit(150) passed `amount > 0` check -> balance now $" + (balanceCents / 100).toFixed(2), true);
        render();
      };
      container.querySelector("#b315-dep-bad").onclick = () => {
        pushLog("REJECTED: deposit(-40) failed `amount > 0` validation rule — balance unchanged.", false);
        render();
      };
      container.querySelector("#b315-wd-bad").onclick = () => {
        pushLog("REJECTED: withdraw(9999) exceeds current balance ($" + (balanceCents / 100).toFixed(2) + ") — overdraft prevented!", false);
        render();
      };
      container.querySelector("#b315-read").onclick = () => {
        pushLog("GETTER: acc.balance returned $" + (balanceCents / 100).toFixed(2) + (storeCents ? " (converted seamlessly from _balance_cents)" : ""), true);
        render();
      };
      const fixBtn = container.querySelector("#b315-fix");
      if (fixBtn) fixBtn.onclick = () => { balanceCents = 20000; pushLog("Balance restored to $200.00.", true); render(); };
    }
    render();
  };

  // ==================== B3.2.1: Inheritance super() Tracer & 4x4 Access Modifier Matrix ====================
  S["B3.2.1"] = function (container) {
    const scopes = [
      { id: "same_class", label: "Parent Class (Vehicle)" },
      { id: "same_pkg", label: "Child Subclass (Same Package)" },
      { id: "other_pkg", label: "Child Subclass (Other Package)" },
      { id: "external", label: "Unrelated External Caller" }
    ];
    const mods = [
      { mod: "public (+)", field: "describe()", same_class: true, same_pkg: true, other_pkg: true, external: true, fix: "Accessible everywhere." },
      { mod: "protected (#)", field: "_reg_no", same_class: true, same_pkg: true, other_pkg: true, external: false, fix: "Blocked for unrelated external code; visible to all subclasses." },
      { mod: "default (package)", field: "fleet_tag", same_class: true, same_pkg: true, other_pkg: false, external: false, fix: "Visible only inside the same package/module namespace." },
      { mod: "private (-)", field: "__vin_secret", same_class: true, same_pkg: false, other_pkg: false, external: false, fix: "Hidden even from subclasses! Fix: call inherited `get_vin()`." }
    ];

    const superSteps = [
      "Ready: Click 'Step super().__init__()' to instantiate `ElectricCar('EV-404', 210, 82)`.",
      "1. Enter `ElectricCar.__init__(self, 'EV-404', 210, 82)`.",
      "2. Delegate to parent: `super().__init__('EV-404', 210)` sets `self._reg_no='EV-404'`, `self._max_speed=210`, `self._mileage=0`.",
      "3. Return to `ElectricCar.__init__`: attach subclass-only attribute `self._battery_kwh = 82`.",
      "4. Complete! `ev` can now invoke inherited `ev.drive(140)` AND specialized `ev.charge_status()`."
    ];

    let activeScope = "other_pkg";
    let stepIdx = 0;

    function render() {
      container.innerHTML = `
        <div style="font-size:11.5px;font-weight:800;color:var(--text-light);text-transform:uppercase;margin-bottom:6px;">1. Access Modifier Visibility Matrix (Select Caller Scope)</div>
        <div class="pill-tabs" style="margin-bottom:10px;">
          ${scopes.map(sc => `<button class="pill-tab ${activeScope === sc.id ? "active" : ""}" data-sc="${sc.id}">${esc(sc.label)}</button>`).join("")}
        </div>
        <div style="overflow-x:auto;margin-bottom:14px;">
          <table style="width:100%;border-collapse:collapse;font-size:12.5px;background:#fff;border:1px solid var(--border);">
            <thead>
              <tr style="background:var(--surface-alt);text-align:left;">
                <th style="padding:7px 10px;">Modifier</th>
                <th style="padding:7px 10px;">Vehicle Member</th>
                <th style="padding:7px 10px;">Access From Selected Scope</th>
                <th style="padding:7px 10px;">Rule / Recommended Fix</th>
              </tr>
            </thead>
            <tbody>
              ${mods.map(m => {
                const ok = m[activeScope];
                return `
                  <tr>
                    <td style="padding:7px 10px;border-top:1px solid var(--border);font-family:var(--mono);font-weight:700;">${esc(m.mod)}</td>
                    <td style="padding:7px 10px;border-top:1px solid var(--border);font-family:var(--mono);">${esc(m.field)}</td>
                    <td style="padding:7px 10px;border-top:1px solid var(--border);font-weight:800;color:${ok ? "#166534" : "var(--danger)"};background:${ok ? "var(--success-soft)" : "var(--danger-soft)"};">
                      ${ok ? "&#9989; ALLOWED" : "&#10060; BLOCKED"}
                    </td>
                    <td style="padding:7px 10px;border-top:1px solid var(--border);font-size:12px;">${esc(m.fix)}</td>
                  </tr>`;
              }).join("")}
            </tbody>
          </table>
        </div>

        <div class="card" style="background:var(--surface-alt);padding:12px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
            <strong style="font-size:13.5px;">2. Trace <code>super().__init__()</code> Execution Chain</strong>
            <div>
              <button class="btn btn-primary btn-sm" id="b321-step">Step super().__init__() (${stepIdx}/${superSteps.length - 1})</button>
              <button class="btn btn-secondary btn-sm" id="b321-rst">Reset</button>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:8px;">
            <div style="background:#fff;padding:9px;border-radius:8px;border:2px solid ${stepIdx === 2 ? "var(--coral)" : "var(--border)"};font-family:var(--mono);font-size:12px;">
              <div style="font-weight:800;margin-bottom:4px;">Superclass: Vehicle</div>
              <div>_reg_no: <strong>${stepIdx >= 2 ? "'EV-404'" : "—"}</strong></div>
              <div>_max_speed: <strong>${stepIdx >= 2 ? "210" : "—"}</strong></div>
              <div>_mileage: <strong>${stepIdx >= 2 ? "0" : "—"}</strong></div>
            </div>
            <div style="background:#fff;padding:9px;border-radius:8px;border:2px solid ${stepIdx >= 3 ? "var(--teal)" : "var(--border)"};font-family:var(--mono);font-size:12px;">
              <div style="font-weight:800;margin-bottom:4px;">Subclass: ElectricCar(Vehicle)</div>
              <div>Inherited: <strong>${stepIdx >= 2 ? "drive(), summary()" : "pending"}</strong></div>
              <div>_battery_kwh: <strong>${stepIdx >= 3 ? "82" : "—"}</strong></div>
              <div>charge_status(): <strong>${stepIdx >= 4 ? "Ready" : "pending"}</strong></div>
            </div>
          </div>
          <div style="padding:8px 10px;border-radius:7px;background:#fff;border-left:4px solid var(--coral);font-size:12.5px;">${esc(superSteps[stepIdx])}</div>
        </div>`;

      container.querySelectorAll("[data-sc]").forEach(b => b.onclick = () => { activeScope = b.dataset.sc; render(); });
      container.querySelector("#b321-step").onclick = () => { stepIdx = (stepIdx + 1) % superSteps.length; render(); };
      container.querySelector("#b321-rst").onclick = () => { stepIdx = 0; render(); };
    }
    render();
  };

  // ==================== B3.2.2: Polymorphic Dispatch Queue & Static vs. Dynamic Comparator ====================
  S["B3.2.2"] = function (container) {
    let tab = "dynamic";
    let queue = [
      { cls: "EmailNotification", target: "maya@reef.edu", out: "[EMAIL] To <maya@reef.edu> :: Backup OK" },
      { cls: "SMSNotification", target: "+49-555-0192", out: "[SMS +49-555-0192] Backup OK" },
      { cls: "PushNotification", target: "shrimpy_app", out: "[PUSH @shrimpy_app] (chime=soft) Backup OK" }
    ];
    let cursor = -1;
    let slackAdded = false;
    let overloadCall = "discount(100)";

    const overloadMap = {
      "discount(100)": { sig: "discount(double p)", py: "discount(100) -> pct=0.10, coupon=0", res: "$90.00" },
      "discount(100, 0.25)": { sig: "discount(double p, double pct)", py: "discount(100, 0.25) -> coupon=0", res: "$75.00" },
      "discount(100, 0.25, 10)": { sig: "discount(double p, double pct, double coupon)", py: "discount(100, 0.25, 10)", res: "$65.00" }
    };

    function render() {
      let body = "";
      if (tab === "dynamic") {
        body = `
          <div class="sim-controls" style="margin-bottom:10px;">
            <button class="btn btn-primary btn-sm" id="b322-step">Step Loop: ch.send(msg)</button>
            <button class="btn btn-secondary btn-sm" id="b322-slack" ${slackAdded ? "disabled" : ""}>+ Plug in SlackNotification</button>
            <button class="btn btn-secondary btn-sm" id="b322-rst">Reset Queue</button>
          </div>
          <pre class="code-pre" style="margin:0 0 10px 0;font-size:12px;"># Caller Loop (NEVER needs editing even when new subclasses are added!)
for ch in channels:
    print(ch.send("Backup OK"))</pre>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:8px;margin-bottom:10px;">
            ${queue.map((item, i) => {
              const active = i === cursor;
              const done = i < cursor;
              return `
                <div class="card" style="padding:10px;background:${active ? "var(--coral-soft)" : (done ? "var(--success-soft)" : "#fff")};border:1.5px solid ${active ? "var(--coral)" : (done ? "var(--success)" : "var(--border)")};">
                  <div style="font-family:var(--mono);font-size:12px;font-weight:800;">[${i}] ${esc(item.cls)}</div>
                  <div style="font-size:11.5px;color:var(--text-light);margin-bottom:4px;">target: ${esc(item.target)}</div>
                  <div style="font-size:11.5px;font-family:var(--mono);color:${active ? "var(--coral-dark)" : "var(--navy)"};">
                    ${active ? "&#9889; Runtime vtable -> " + esc(item.cls) + ".send()" : (done ? "&#9989; Dispatched" : "Waiting in list")}
                  </div>
                </div>`;
            }).join("")}
          </div>
          <div class="card" style="background:var(--navy);color:#e2e8f0;font-family:var(--mono);font-size:12px;padding:10px 12px;">
            <div style="color:#94a3b8;font-size:11px;margin-bottom:4px;">RUNTIME DISPATCH OUTPUT</div>
            ${cursor < 0
              ? "Click 'Step Loop' to trace dynamic dispatch..."
              : queue.slice(0, cursor + 1).map(q => `<div>${esc(q.out)}</div>`).join("")}
          </div>`;
      } else {
        const info = overloadMap[overloadCall];
        body = `
          <div style="font-size:13px;margin-bottom:8px;">Pick a call signature to inspect how <strong>Static Polymorphism (Method Overloading)</strong> binds early at compile time (Java) or via default arguments (Python):</div>
          <div class="pill-tabs" style="margin-bottom:10px;">
            ${Object.keys(overloadMap).map(k => `<button class="pill-tab ${overloadCall === k ? "active" : ""}" data-ov="${esc(k)}">${esc(k)}</button>`).join("")}
          </div>
          <div class="metric-grid">
            <div class="metric-box"><div class="metric-label">Java Compile-Time Match</div><div class="metric-value" style="font-size:12px;font-family:var(--mono);">${esc(info.sig)}</div></div>
            <div class="metric-box"><div class="metric-label">Python Default Args</div><div class="metric-value" style="font-size:12px;font-family:var(--mono);">${esc(info.py)}</div></div>
            <div class="metric-box"><div class="metric-label">Computed Result</div><div class="metric-value" style="color:var(--teal);">${esc(info.res)}</div></div>
          </div>
          <div style="margin-top:10px;padding:9px 12px;border-radius:8px;background:var(--teal-soft);font-size:12.5px;">
            <strong>Key Contrast:</strong> Static overloading resolves the exact target <em>before execution</em> (fast, zero vtable lookup). Dynamic overriding resolves the target <em>at runtime</em> based on each object's true subclass (maximizes extensibility).
          </div>`;
      }

      container.innerHTML = `
        <div class="pill-tabs" style="margin-bottom:10px;">
          <button class="pill-tab ${tab === "dynamic" ? "active" : ""}" data-t="dynamic">Dynamic (Overriding Queue)</button>
          <button class="pill-tab ${tab === "static" ? "active" : ""}" data-t="static">Static vs. Dynamic (Overloading)</button>
        </div>
        ${body}`;

      container.querySelectorAll("[data-t]").forEach(b => b.onclick = () => { tab = b.dataset.t; render(); });
      const stepBtn = container.querySelector("#b322-step");
      if (stepBtn) stepBtn.onclick = () => { cursor = (cursor + 1) >= queue.length ? 0 : cursor + 1; render(); };
      const slackBtn = container.querySelector("#b322-slack");
      if (slackBtn) slackBtn.onclick = () => {
        if (!slackAdded) {
          queue.push({ cls: "SlackNotification", target: "#ops-reef", out: "[SLACK #ops-reef] :white_check_mark: Backup OK" });
          slackAdded = true;
          render();
        }
      };
      const rstBtn = container.querySelector("#b322-rst");
      if (rstBtn) rstBtn.onclick = () => {
        queue = queue.slice(0, 3);
        slackAdded = false;
        cursor = -1;
        render();
      };
      container.querySelectorAll("[data-ov]").forEach(b => b.onclick = () => { overloadCall = b.dataset.ov; render(); });
    }
    render();
  };

  // ==================== B3.2.3: Abstract Contract Enforcer (ReefSensor ABC) ====================
  S["B3.2.3"] = function (container) {
    let tempImpl = true;
    let depthImpl = true;
    let feedback = { ok: true, msg: "Toggle a subclass's `read_value()` implementation or try instantiating `ReefSensor()` directly." };

    function render() {
      container.innerHTML = `
        <div class="card" style="background:var(--navy);color:#fff;padding:12px 14px;margin-bottom:12px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <div>
              <div style="font-family:var(--mono);font-style:italic;font-size:14.5px;font-weight:800;">&lt;&lt;abstract&gt;&gt; ReefSensor(ABC)</div>
              <div style="font-family:var(--mono);font-size:12px;color:#cbd5e1;margin-top:3px;">
                @abstractmethod read_value(self) &nbsp;|&nbsp; concrete: log_reading(self)
              </div>
            </div>
            <button class="btn btn-danger-ghost btn-sm" style="background:#fff;" id="b323-direct">Instantiate ReefSensor("S-00")</button>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px;margin-bottom:10px;">
          <div class="card" style="background:#fff;padding:12px;border:1.5px solid ${tempImpl ? "var(--success)" : "var(--danger)"};">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <strong style="font-family:var(--mono);">TempSensor(ReefSensor)</strong>
              <span class="badge ${tempImpl ? "badge-sl" : "badge-hl"}">${tempImpl ? "CONTRACT MET" : "INCOMPLETE"}</span>
            </div>
            <label style="display:flex;align-items:center;gap:6px;font-size:12.5px;margin-bottom:8px;cursor:pointer;">
              <input type="checkbox" id="b323-t-chk" ${tempImpl ? "checked" : ""} /> Implements <code>def read_value(self)</code>
            </label>
            <button class="btn btn-primary btn-sm" id="b323-t-run">Instantiate &amp; log_reading()</button>
          </div>

          <div class="card" style="background:#fff;padding:12px;border:1.5px solid ${depthImpl ? "var(--success)" : "var(--danger)"};">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <strong style="font-family:var(--mono);">DepthSensor(ReefSensor)</strong>
              <span class="badge ${depthImpl ? "badge-sl" : "badge-hl"}">${depthImpl ? "CONTRACT MET" : "INCOMPLETE"}</span>
            </div>
            <label style="display:flex;align-items:center;gap:6px;font-size:12.5px;margin-bottom:8px;cursor:pointer;">
              <input type="checkbox" id="b323-d-chk" ${depthImpl ? "checked" : ""} /> Implements <code>def read_value(self)</code>
            </label>
            <button class="btn btn-primary btn-sm" id="b323-d-run">Instantiate &amp; log_reading()</button>
          </div>
        </div>

        <div style="margin-bottom:10px;">
          <button class="btn btn-secondary btn-sm" id="b323-both">Run Template Method on All Valid Sensors</button>
        </div>

        <div style="padding:11px 13px;border-radius:9px;border:1.5px solid ${feedback.ok ? "var(--success)" : "var(--danger)"};background:${feedback.ok ? "var(--success-soft)" : "var(--danger-soft)"};font-family:var(--mono);font-size:12.5px;color:${feedback.ok ? "#166534" : "var(--danger)"};">
          ${esc(feedback.msg)}
        </div>`;

      container.querySelector("#b323-direct").onclick = () => {
        feedback = { ok: false, msg: "TypeError: Can't instantiate abstract class ReefSensor with abstract method read_value" };
        render();
      };
      container.querySelector("#b323-t-chk").onchange = e => { tempImpl = e.target.checked; render(); };
      container.querySelector("#b323-d-chk").onchange = e => { depthImpl = e.target.checked; render(); };
      container.querySelector("#b323-t-run").onclick = () => {
        feedback = tempImpl
          ? { ok: true, msg: "OK -> TempSensor('T-12', 26.4).log_reading() => 'Sensor T-12 -> 26.4 °C'" }
          : { ok: false, msg: "TypeError: Can't instantiate abstract class TempSensor with abstract method read_value" };
        render();
      };
      container.querySelector("#b323-d-run").onclick = () => {
        feedback = depthImpl
          ? { ok: true, msg: "OK -> DepthSensor('D-07', 14.8).log_reading() => 'Sensor D-07 -> 14.8 m depth'" }
          : { ok: false, msg: "TypeError: Can't instantiate abstract class DepthSensor with abstract method read_value" };
        render();
      };
      container.querySelector("#b323-both").onclick = () => {
        if (tempImpl && depthImpl) {
          feedback = { ok: true, msg: "Batch OK -> ['Sensor T-12 -> 26.4 °C', 'Sensor D-07 -> 14.8 m depth']" };
        } else {
          const missing = [!tempImpl ? "TempSensor" : "", !depthImpl ? "DepthSensor" : ""].filter(Boolean).join(" & ");
          feedback = { ok: false, msg: `Contract Violation: ${missing} missing @abstractmethod read_value() — instantiation blocked!` };
        }
        render();
      };
    }
    render();
  };

  // ==================== B3.2.4: Aggregation (◇──) vs. Composition (◆──) Lifecycle Lab ====================
  S["B3.2.4"] = function (container) {
    let mode = "aggregation";
    let flightAlive = true;
    let rebooked = false;
    let homeAlive = true;

    function render() {
      const isAgg = mode === "aggregation";
      const uml = isAgg
        ? "Flight  ◇────────  Passenger   (Hollow diamond on WHOLE: independent parts)"
        : "SmartHome  ◆────────  Room     (Filled diamond on WHOLE: owned parts)";

      let stageHtml = "";
      if (isAgg) {
        stageHtml = `
          <div class="sim-controls" style="margin-bottom:10px;">
            <button class="btn btn-danger-ghost btn-sm" id="b324-del-f" ${!flightAlive ? "disabled" : ""}>del flight_IB2027 (Cancel Flight)</button>
            <button class="btn btn-primary btn-sm" id="b324-rebook" ${flightAlive || rebooked ? "disabled" : ""}>Rebook Passengers onto Flight LH402</button>
            <button class="btn btn-secondary btn-sm" id="b324-rst">Reset</button>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1.3fr;gap:12px;">
            <div class="card" style="padding:12px;background:${flightAlive ? "#fff" : (rebooked ? "var(--teal-soft)" : "var(--danger-soft)")};border:2px dashed ${flightAlive ? "var(--teal)" : (rebooked ? "var(--teal)" : "var(--danger)")};">
              <div style="font-weight:800;font-size:14px;margin-bottom:4px;">Whole (Container)</div>
              <div style="font-family:var(--mono);font-size:12.5px;">
                ${flightAlive ? "Flight('IB-2027') — ACTIVE" : (rebooked ? "Flight('LH-402') — REBOOKED" : "Flight('IB-2027') — DELETED")}
              </div>
              <div style="font-size:11.5px;color:var(--text-light);margin-top:6px;">Holds references passed from outside.</div>
            </div>
            <div class="card" style="padding:12px;background:var(--success-soft);border:1.5px solid var(--success);">
              <div style="font-weight:800;font-size:14px;color:#166534;margin-bottom:4px;">Parts (Heap Objects — ALIVE!)</div>
              <div style="font-family:var(--mono);font-size:12px;">p1 = Passenger("Conejo Jorge") &#9989;</div>
              <div style="font-family:var(--mono);font-size:12px;">p2 = Passenger("Maya Lin") &#9989;</div>
              <div style="font-size:11.5px;color:#166534;margin-top:6px;">
                ${flightAlive ? "Boarded on IB-2027." : (rebooked ? "Reassigned cleanly to LH-402!" : "Survived flight cancellation on the Heap!")}
              </div>
            </div>
          </div>`;
      } else {
        stageHtml = `
          <div class="sim-controls" style="margin-bottom:10px;">
            <button class="btn btn-danger-ghost btn-sm" id="b324-del-h" ${!homeAlive ? "disabled" : ""}>del home (Demolish SmartHome)</button>
            <button class="btn btn-secondary btn-sm" id="b324-rst">Rebuild SmartHome</button>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1.3fr;gap:12px;">
            <div class="card" style="padding:12px;background:${homeAlive ? "#fff" : "var(--danger-soft)"};border:2px solid ${homeAlive ? "var(--coral)" : "var(--danger)"};">
              <div style="font-weight:800;font-size:14px;margin-bottom:4px;">Whole (Exclusive Owner)</div>
              <div style="font-family:var(--mono);font-size:12.5px;">
                ${homeAlive ? "SmartHome('42 Coral Lane') — ACTIVE" : "SmartHome — DEMOLISHED"}
              </div>
              <div style="font-size:11.5px;color:var(--text-light);margin-top:6px;">Instantiates Room objects inside <code>__init__</code>.</div>
            </div>
            <div class="card" style="padding:12px;background:${homeAlive ? "#fff" : "var(--danger-soft)"};border:1.5px solid ${homeAlive ? "var(--border)" : "var(--danger)"};">
              <div style="font-weight:800;font-size:14px;color:${homeAlive ? "var(--navy)" : "var(--danger)"};margin-bottom:4px;">Owned Parts (${homeAlive ? "ALIVE" : "GARBAGE-COLLECTED"})</div>
              <div style="font-family:var(--mono);font-size:12px;${!homeAlive ? "text-decoration:line-through;color:var(--danger);" : ""}">Room("Living Room", 28m²)</div>
              <div style="font-family:var(--mono);font-size:12px;${!homeAlive ? "text-decoration:line-through;color:var(--danger);" : ""}">Room("Lab Studio", 16m²)</div>
              <div style="font-size:11.5px;color:${homeAlive ? "var(--text-light)" : "var(--danger)"};margin-top:6px;">
                ${homeAlive ? "No external variable holds references to these rooms." : "Destroyed together with SmartHome (tight lifecycle coupling)!"}
              </div>
            </div>
          </div>`;
      }

      container.innerHTML = `
        <div class="pill-tabs" style="margin-bottom:10px;">
          <button class="pill-tab ${isAgg ? "active" : ""}" data-m="aggregation">Aggregation (Flight ◇── Passenger)</button>
          <button class="pill-tab ${!isAgg ? "active" : ""}" data-m="composition">Composition (SmartHome ◆── Room)</button>
        </div>
        <div style="padding:8px 12px;border-radius:8px;background:var(--navy);color:#fff;font-family:var(--mono);font-size:12.5px;margin-bottom:10px;text-align:center;">
          ${esc(uml)}
        </div>
        ${stageHtml}`;

      container.querySelectorAll("[data-m]").forEach(b => b.onclick = () => { mode = b.dataset.m; render(); });
      const delF = container.querySelector("#b324-del-f");
      if (delF) delF.onclick = () => { flightAlive = false; rebooked = false; render(); };
      const reb = container.querySelector("#b324-rebook");
      if (reb) reb.onclick = () => { rebooked = true; render(); };
      const delH = container.querySelector("#b324-del-h");
      if (delH) delH.onclick = () => { homeAlive = false; render(); };
      const rst = container.querySelector("#b324-rst");
      if (rst) rst.onclick = () => { flightAlive = true; rebooked = false; homeAlive = true; render(); };
    }
    render();
  };

  // ==================== B3.2.5: Design Patterns Sandbox (Singleton, Factory, Observer) ====================
  S["B3.2.5"] = function (container) {
    let pattern = "singleton";
    // Singleton state
    let callers = ["EditorModule"];
    let darkMode = false;
    // Factory state
    let created = [];
    // Observer state
    let temp = 26;
    let subs = [
      { id: "lobby", name: "Lobby Display", active: true, last: "26°C" },
      { id: "alarm", name: "Storm Alarm (>=35°C)", active: true, last: "Standby (26°C)" },
      { id: "logger", name: "CSV DataLogger", active: true, last: "Logged 26°C" }
    ];

    function broadcastTemp(val) {
      temp = val;
      subs.forEach(s => {
        if (!s.active) return;
        if (s.id === "lobby") s.last = `Display refreshed -> ${val}°C`;
        else if (s.id === "alarm") s.last = val >= 35 ? `HEAT ALERT! ${val}°C!` : `Standby (${val}°C)`;
        else s.last = `Appended ${val}°C to log`;
      });
    }

    function render() {
      let body = "";
      if (pattern === "singleton") {
        body = `
          <div class="sim-controls" style="margin-bottom:10px;">
            <button class="btn btn-primary btn-sm" id="b325-req">Request ConfigManager() (Caller #${callers.length + 1})</button>
            <button class="btn btn-secondary btn-sm" id="b325-theme">Toggle dark_mode = ${!darkMode}</button>
            <button class="btn btn-secondary btn-sm" id="b325-srst">Reset</button>
          </div>
          <div class="card" style="background:${darkMode ? "#0f172a" : "#fff"};color:${darkMode ? "#f8fafc" : "var(--navy)"};border:2px solid var(--coral);margin-bottom:10px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <strong style="font-family:var(--mono);">Single Heap Instance @ 0x7F01</strong>
              <span class="badge badge-coral">Singleton</span>
            </div>
            <div style="font-family:var(--mono);font-size:12.5px;margin-top:6px;">
              StationConfig._instance.dark_mode = <strong>${darkMode}</strong>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px;">
            ${callers.map((c, i) => `
              <div class="card" style="padding:9px;background:var(--surface-alt);font-family:var(--mono);font-size:12px;">
                <div><strong>${esc(c)}</strong></div>
                <div style="color:var(--coral-dark);">ref &rarr; 0x7F01</div>
                <div style="font-size:11px;color:var(--text-light);">sees dark_mode=${darkMode} ${i > 0 ? "(cfg is cfg_1 == True)" : ""}</div>
              </div>`).join("")}
          </div>`;
      } else if (pattern === "factory") {
        body = `
          <div class="sim-controls" style="margin-bottom:10px;">
            <button class="btn btn-primary btn-sm" data-fk="email">AlertFactory.create("email")</button>
            <button class="btn btn-primary btn-sm" data-fk="sms">AlertFactory.create("sms")</button>
            <button class="btn btn-primary btn-sm" data-fk="push">AlertFactory.create("push")</button>
            <button class="btn btn-secondary btn-sm" id="b325-fclr">Clear</button>
          </div>
          <div class="card" style="background:#fff;padding:12px;margin-bottom:8px;">
            <div style="font-size:12px;font-weight:700;color:var(--text-light);margin-bottom:6px;">Decoupled Objects Returned by Central Factory:</div>
            ${created.length ? created.map((c, idx) => `
              <div style="font-family:var(--mono);font-size:12px;padding:6px 8px;margin-bottom:4px;border-radius:6px;background:var(--teal-soft);border-left:3px solid var(--teal);">
                #${idx + 1}: input="${esc(c.k)}" &rarr; returned <strong>${esc(c.cls)}</strong> (${esc(c.detail)})
              </div>`).join("") : `<div style="font-size:12.5px;color:var(--text-light);font-style:italic;">Click any factory button above to instantiate subclasses without hard-coding constructors in client code.</div>`}
          </div>`;
      } else {
        body = `
          <div class="card" style="background:var(--surface-alt);padding:12px;margin-bottom:10px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <strong>Subject: WeatherStation.set_temperature(${temp}°C)</strong>
              <span style="font-family:var(--mono);font-weight:800;color:${temp >= 35 ? "var(--danger)" : "var(--teal)"};">${temp}°C</span>
            </div>
            <input type="range" id="b325-temp" min="10" max="42" value="${temp}" style="width:100%;" />
            <div style="font-size:11.5px;color:var(--text-light);margin-top:4px;">Drag above 35°C to trigger the subscribed Storm Alarm automatically!</div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px;">
            ${subs.map((s, idx) => `
              <div class="card" style="padding:11px;background:${s.active ? (s.id === "alarm" && temp >= 35 ? "var(--danger-soft)" : "#fff") : "var(--surface-alt)"};border:1.5px solid ${s.active ? (s.id === "alarm" && temp >= 35 ? "var(--danger)" : "var(--teal)") : "var(--border)"};opacity:${s.active ? 1 : 0.65};">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                  <strong style="font-size:13px;">${esc(s.name)}</strong>
                  <button class="btn btn-secondary btn-sm" style="padding:2px 7px;font-size:11px;" data-sub="${idx}">${s.active ? "Unsubscribe" : "Subscribe"}</button>
                </div>
                <div style="font-family:var(--mono);font-size:12px;color:${s.active ? "var(--navy)" : "var(--text-light)"};">
                  ${s.active ? esc(s.last) : "Detached — stale: " + esc(s.last)}
                </div>
              </div>`).join("")}
          </div>`;
      }

      container.innerHTML = `
        <div class="pill-tabs" style="margin-bottom:10px;">
          <button class="pill-tab ${pattern === "singleton" ? "active" : ""}" data-p="singleton">1. Singleton</button>
          <button class="pill-tab ${pattern === "factory" ? "active" : ""}" data-p="factory">2. Factory</button>
          <button class="pill-tab ${pattern === "observer" ? "active" : ""}" data-p="observer">3. Observer</button>
        </div>
        ${body}`;

      container.querySelectorAll("[data-p]").forEach(b => b.onclick = () => { pattern = b.dataset.p; render(); });
      const req = container.querySelector("#b325-req");
      if (req) req.onclick = () => {
        const names = ["EditorModule", "TerminalModule", "DebuggerModule", "ExportModule", "TestRunner"];
        if (callers.length < names.length) callers.push(names[callers.length]);
        render();
      };
      const thm = container.querySelector("#b325-theme");
      if (thm) thm.onclick = () => { darkMode = !darkMode; render(); };
      const srst = container.querySelector("#b325-srst");
      if (srst) srst.onclick = () => { callers = ["EditorModule"]; darkMode = false; render(); };

      container.querySelectorAll("[data-fk]").forEach(b => b.onclick = () => {
        const k = b.dataset.fk;
        const map = {
          email: { k, cls: "EmailNotification", detail: "SMTP socket configured internally" },
          sms: { k, cls: "SMSNotification", detail: "Carrier gateway injected internally" },
          push: { k, cls: "PushNotification", detail: "Mobile token bound internally" }
        };
        created.push(map[k]);
        if (created.length > 6) created.shift();
        render();
      });
      const fclr = container.querySelector("#b325-fclr");
      if (fclr) fclr.onclick = () => { created = []; render(); };

      const tSlider = container.querySelector("#b325-temp");
      if (tSlider) tSlider.oninput = e => { broadcastTemp(+e.target.value); render(); };
      container.querySelectorAll("[data-sub]").forEach(b => b.onclick = () => {
        const s = subs[+b.dataset.sub];
        s.active = !s.active;
        render();
      });
    }
    render();
  };
})();
