// Shrimpy CS — Unit B3 Games Arcade (OOP Reflex Blitz, Interactive UML Canvas Lab, Heap & Bug Detective)
(function () {
  const G = (window.IBCS_GAMES = window.IBCS_GAMES || {});

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  G["B3"] = {
    title: "Unit B3 OOP Games Arcade",
    subtitle: "Three completely different hands-on OOP games: 60-second architecture blitz, interactive HTML5 canvas UML wiring, and live Heap & code bug diagnostics!",
    games: [
      // ==================== GAME 1: OOP ARCHITECTURE BLITZ (60s REFLEX) ====================
      {
        id: "oop-blitz",
        scoreKey: "b3_oop_blitz",
        shortName: "OOP Blitz",
        name: "OOP Architecture Blitz (60s)",
        badge: "Speed Blitz",
        desc: "Route real-world software scenarios into Inheritance (IS-A), Composition (◆ Owned), Aggregation (◇ Shared), or Design Pattern before time runs out! Keys 1–4 supported.",
        mount: function (container, api) {
          const deck = [
            { text: "ElectricCar extends Vehicle and reuses drive() while adding battery_kwh", ans: "Inheritance", note: "IS-A specialization via superclass/subclass." },
            { text: "SmartHome creates its Room objects inside __init__; demolishing the home destroys all rooms", ans: "Composition", note: "Owned parts cannot outlive the whole (◆──)." },
            { text: "A Flight holds Passenger objects passed in from outside; cancelling the flight lets passengers rebook", ans: "Aggregation", note: "Independent parts survive container deletion (◇──)." },
            { text: "ConfigManager guarantees only ONE shared instance exists across every module in the app", ans: "Design Pattern", note: "Singleton pattern (single global access point)." },
            { text: "CheckingAccount inherits deposit() and balance tracking from BankAccount", ans: "Inheritance", note: "CheckingAccount IS-A BankAccount." },
            { text: "An Order exclusively creates its OrderLineItem rows; deleting the Order removes every line item", ans: "Composition", note: "Tight lifecycle coupling (◆──)." },
            { text: "A Playlist references Song objects; deleting the Playlist leaves every Song intact in the library", ans: "Aggregation", note: "Shared reference, independent lifecycle (◇──)." },
            { text: "WeatherStation automatically notifies LobbyDisplay, StormAlarm, and CSVLogger whenever temp changes", ans: "Design Pattern", note: "Observer pattern (one-to-many pub/sub)." },
            { text: "AlertFactory.create('sms') returns the right subclass without client code calling constructors directly", ans: "Design Pattern", note: "Factory pattern (centralized decoupled creation)." },
            { text: "Surgeon extends Doctor, adding operating_theatre privileges to inherited medical methods", ans: "Inheritance", note: "Multi-level IS-A hierarchy." },
            { text: "A Human body owns a Heart object that cannot exist independently outside the body", ans: "Composition", note: "Exclusive lifecycle ownership (◆──)." },
            { text: "A FootballTeam holds Player objects who can transfer to another club if the team disbands", ans: "Aggregation", note: "Players exist independently of Team (◇──)." },
            { text: "TempSensor and DepthSensor inherit from <<abstract>> ReefSensor and implement read_value()", ans: "Inheritance", note: "Subclassing an abstract base class contract." },
            { text: "A ChessBoard instantiates its 64 Square objects internally; discarding the board discards the squares", ans: "Composition", note: "Squares belong exclusively to that ChessBoard (◆──)." },
            { text: "A UniversityDepartment lists Professor objects who still exist if the department closes", ans: "Aggregation", note: "Weak HAS-A container relationship (◇──)." },
            { text: "DatabaseConnectionPool returns the exact same pool instance (id(a) == id(b)) on every call", ans: "Design Pattern", note: "Singleton pattern." },
            { text: "StockTicker pushes live price ticks to every subscribed MobileApp widget automatically", ans: "Design Pattern", note: "Observer pattern." },
            { text: "PaymentFactory.build(method) hides Stripe, PayPal, and ApplePay instantiation details from Checkout", ans: "Design Pattern", note: "Factory pattern." },
            { text: "A PDFDocument owns its Page objects; deleting the document garbage-collects all its pages", ans: "Composition", note: "Strong whole-part ownership (◆──)." },
            { text: "A SchoolBus carries Student objects who step off safely when the bus finishes its route", ans: "Aggregation", note: "Students outlive the bus object (◇──)." }
          ];
          const choices = [
            { id: "Inheritance", label: "Inheritance (IS-A)" },
            { id: "Composition", label: "Composition (◆ Owned)" },
            { id: "Aggregation", label: "Aggregation (◇ Shared)" },
            { id: "Design Pattern", label: "Design Pattern" }
          ];
          const TOTAL_MS = 60000;
          let timer = null, endAt = 0, timeLeftMs = TOTAL_MS;
          let score = 0, streak = 0, maxStreak = 0, correctCount = 0;
          let running = false, cur = null, fb = "", fbGood = true, lastIdx = -1;

          function nextCard() {
            let i = Math.floor(Math.random() * deck.length);
            if (i === lastIdx) i = (i + 1) % deck.length;
            lastIdx = i;
            cur = deck[i];
          }

          function stopGame() {
            running = false;
            if (timer) { clearInterval(timer); timer = null; }
            const best = api.recordScore("b3_oop_blitz", score, Math.min(45, Math.floor(score / 4)));
            render(true, best);
          }

          function handlePick(choiceId) {
            if (!running || !cur) return;
            if (choiceId === cur.ans) {
              streak++;
              correctCount++;
              if (streak > maxStreak) maxStreak = streak;
              const mult = 1 + Math.min(2, Math.floor((streak - 1) / 3) * 0.5);
              const pts = Math.round(10 * mult);
              score += pts;
              fb = `+${pts} pts! ${streak >= 4 ? `(${mult.toFixed(1)}x Combo!) ` : ""}${cur.note}`;
              fbGood = true;
            } else {
              streak = 0;
              fb = `Missed — that was ${cur.ans}. (${cur.note})`;
              fbGood = false;
            }
            nextCard();
            render(false);
          }

          function onKeyDown(e) {
            if (!running) return;
            if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
            const n = parseInt(e.key, 10);
            if (n >= 1 && n <= 4) {
              e.preventDefault();
              handlePick(choices[n - 1].id);
            }
          }
          window.addEventListener("keydown", onKeyDown);

          function updateClockDom() {
            const secs = Math.max(0, Math.ceil(timeLeftMs / 1000));
            const pct = Math.max(0, Math.min(100, (timeLeftMs / TOTAL_MS) * 100));
            const el = container.querySelector("#b3-pd-time");
            const bar = container.querySelector("#b3-pd-bar");
            if (el) el.textContent = secs + "s";
            if (bar) {
              bar.style.width = pct.toFixed(1) + "%";
              bar.style.background = pct < 22 ? "var(--danger)" : pct < 45 ? "var(--amber)" : "linear-gradient(90deg, var(--brand-start), var(--accent))";
            }
          }

          function startGame() {
            score = 0; streak = 0; maxStreak = 0; correctCount = 0;
            timeLeftMs = TOTAL_MS; endAt = Date.now() + TOTAL_MS;
            running = true; fb = "";
            nextCard();
            if (timer) clearInterval(timer);
            timer = setInterval(() => {
              timeLeftMs = endAt - Date.now();
              if (timeLeftMs <= 0) {
                timeLeftMs = 0;
                updateClockDom();
                stopGame();
              } else {
                updateClockDom();
              }
            }, 100);
            render(false);
          }

          function render(over, best) {
            const hi = api.getHighScore("b3_oop_blitz");
            if (!running && !over) {
              container.innerHTML = `
                <div class="arcade-card">
                  <div style="font-size:38px;margin-bottom:6px;">&#129424;</div>
                  <h3 style="justify-content:center;margin-bottom:6px;">OOP Architecture Blitz — 60-Second Sprint</h3>
                  <p class="muted-sm" style="margin-bottom:14px;">High Score: <strong>${hi}</strong> pts &middot; Build streaks for up to <strong>3.0x</strong> combo multipliers &middot; Press keys <strong>1–4</strong> for speed!</p>
                  <button class="btn btn-primary" id="b3-pd-go">Start 60s Blitz</button>
                </div>`;
              container.querySelector("#b3-pd-go").onclick = startGame;
              return;
            }
            if (over) {
              container.innerHTML = `
                <div class="arcade-card">
                  <div style="font-size:40px;">&#127942;</div>
                  <h3 style="justify-content:center;">Time's Up! Score: ${score} pts</h3>
                  <p class="muted-sm" style="margin-bottom:12px;">${correctCount} correct &middot; Best Streak: <strong>${maxStreak}x</strong> &middot; Personal Best: <strong>${best}</strong> pts</p>
                  <button class="btn btn-primary" id="b3-pd-again">Play Again</button>
                </div>`;
              container.querySelector("#b3-pd-again").onclick = startGame;
              return;
            }
            const pct = Math.max(0, Math.min(100, (timeLeftMs / TOTAL_MS) * 100));
            const secs = Math.max(0, Math.ceil(timeLeftMs / 1000));
            const mult = 1 + Math.min(2, Math.floor(Math.max(0, streak - 1) / 3) * 0.5);
            container.innerHTML = `
              <div class="arcade-hud">
                <div class="arcade-stat">Time: <span id="b3-pd-time">${secs}s</span></div>
                <div class="arcade-stat">Score: ${score}</div>
                <div class="arcade-stat">Streak: ${streak}x (${mult.toFixed(1)}x) &#128293;</div>
                <div class="arcade-stat">Best: ${hi}</div>
              </div>
              <div class="arcade-timer-track">
                <div class="arcade-timer-fill" id="b3-pd-bar" style="width:${pct.toFixed(1)}%;"></div>
              </div>
              <div class="arcade-card">
                <div style="font-size:11px;font-weight:800;text-transform:uppercase;color:var(--text-light);margin-bottom:8px;">Classify the OOP Design (or press keys 1–4)</div>
                <div style="font-size:17px;font-weight:700;margin-bottom:14px;min-height:52px;display:flex;align-items:center;justify-content:center;">${esc(cur.text)}</div>
                ${fb ? `<div style="font-size:13px;font-weight:700;margin-bottom:12px;color:${fbGood ? "var(--success)" : "var(--danger)"};">${esc(fb)}</div>` : `<div style="height:20px;margin-bottom:12px;"></div>`}
                <div class="arcade-btn-grid">
                  ${choices.map((c, idx) => `<button class="arcade-choice" data-c="${esc(c.id)}"><span class="arcade-hotkey">${idx + 1}</span> ${esc(c.label)}</button>`).join("")}
                </div>
              </div>`;
            container.querySelectorAll("[data-c]").forEach(b => b.onclick = () => handlePick(b.dataset.c));
          }

          render(false);
          return () => {
            if (timer) clearInterval(timer);
            window.removeEventListener("keydown", onKeyDown);
          };
        }
      },

      // ==================== GAME 2: UML CANVAS ARCHITECT (INTERACTIVE HTML5 CANVAS) ====================
      {
        id: "uml-architect",
        scoreKey: "b3_uml_architect",
        shortName: "UML Canvas Lab",
        name: "UML Canvas Architect (5 Levels)",
        badge: "Canvas Lab",
        desc: "Wire live UML class diagrams directly on an interactive HTML5 canvas! Pick a UML connector tool, click the SOURCE class then the TARGET class, and watch arrow directions and diamond ends closely.",
        mount: function (container, api) {
          const TOOLS = [
            { id: "inherit", label: "Inheritance (Child ──▷ Parent)", short: "──▷", color: "#ea580c", hint: "Click CHILD first, then PARENT (arrow points TO superclass)." },
            { id: "abstract", label: "Implements ABC (Child ┈┈▷ ABC)", short: "┈┈▷", color: "#7c3aed", hint: "Click concrete SUBCLASS first, then <<abstract>> class." },
            { id: "comp", label: "Composition (Whole ◆── Part)", short: "◆──", color: "#dc2626", hint: "Click WHOLE first, then owned PART (filled diamond sits on WHOLE)." },
            { id: "agg", label: "Aggregation (Whole ◇── Part)", short: "◇──", color: "#0d9488", hint: "Click WHOLE first, then independent PART (hollow diamond sits on WHOLE)." }
          ];

          const LEVELS = [
            {
              title: "Level 1: Reef Vehicle Hierarchy",
              brief: "ElectricCar and Submarine both inherit from Vehicle. Connect each subclass to its superclass using the correct UML arrow direction!",
              hint: "In UML, the hollow inheritance triangle points FROM the subclass TO the parent (Vehicle).",
              nodes: [
                { id: "Vehicle", x: 260, y: 26, w: 170, h: 74, title: "Vehicle", attrs: ["- _reg_no: str", "- _speed: int"], methods: ["+ drive(km)"] },
                { id: "ElectricCar", x: 65, y: 215, w: 175, h: 74, title: "ElectricCar", attrs: ["- _battery_kwh: int"], methods: ["+ charge()"] },
                { id: "Submarine", x: 445, y: 215, w: 175, h: 74, title: "Submarine", attrs: ["- _max_depth: int"], methods: ["+ dive(m)"] }
              ],
              required: [
                { from: "ElectricCar", to: "Vehicle", type: "inherit" },
                { from: "Submarine", to: "Vehicle", type: "inherit" }
              ]
            },
            {
              title: "Level 2: Airport Whole-Part Lifecycle",
              brief: "An Aircraft owns its Engines (scrapping the plane destroys its engines). A Flight boards existing Passengers and a Pilot (cancelling a flight does NOT destroy them!).",
              hint: "Filled diamond (◆──) goes on Aircraft -> Engine. Hollow diamond (◇──) goes on Flight -> Passenger and Flight -> Pilot.",
              nodes: [
                { id: "Aircraft", x: 55, y: 40, w: 160, h: 68, title: "Aircraft", attrs: ["- _tail_id: str"], methods: ["+ inspect()"] },
                { id: "Engine", x: 55, y: 220, w: 160, h: 68, title: "Engine", attrs: ["- _thrust_kn: int"], methods: ["+ ignite()"] },
                { id: "Flight", x: 350, y: 40, w: 165, h: 68, title: "Flight", attrs: ["- _code: str"], methods: ["+ board(p)"] },
                { id: "Passenger", x: 260, y: 220, w: 160, h: 68, title: "Passenger", attrs: ["- _name: str"], methods: ["+ check_in()"] },
                { id: "Pilot", x: 470, y: 220, w: 160, h: 68, title: "Pilot", attrs: ["- _license: str"], methods: ["+ fly()"] }
              ],
              required: [
                { from: "Aircraft", to: "Engine", type: "comp" },
                { from: "Flight", to: "Passenger", type: "agg" },
                { from: "Flight", to: "Pilot", type: "agg" }
              ]
            },
            {
              title: "Level 3: Abstract Reef Sensor Network",
              brief: "TempSensor and DepthSensor implement the <<abstract>> ReefSensor contract. MonitoringHub holds a polymorphic list of ReefSensor references (sensors survive if a hub restarts).",
              hint: "Use Implements ABC (┈┈▷) from concrete sensors -> ReefSensor, and Aggregation (◇──) from MonitoringHub -> ReefSensor.",
              nodes: [
                { id: "MonitoringHub", x: 40, y: 120, w: 170, h: 72, title: "MonitoringHub", attrs: ["- _sensors: list"], methods: ["+ poll_all()"] },
                { id: "ReefSensor", x: 270, y: 28, w: 175, h: 76, title: "<<abstract>> ReefSensor", isAbs: true, attrs: ["- _sensor_id: str"], methods: ["+ read_value()*"] },
                { id: "TempSensor", x: 255, y: 220, w: 170, h: 68, title: "TempSensor", attrs: ["- _celsius: float"], methods: ["+ read_value()"] },
                { id: "DepthSensor", x: 470, y: 220, w: 170, h: 68, title: "DepthSensor", attrs: ["- _meters: float"], methods: ["+ read_value()"] }
              ],
              required: [
                { from: "TempSensor", to: "ReefSensor", type: "abstract" },
                { from: "DepthSensor", to: "ReefSensor", type: "abstract" },
                { from: "MonitoringHub", to: "ReefSensor", type: "agg" }
              ]
            },
            {
              title: "Level 4: SmartHome & User Access",
              brief: "SmartHome exclusively owns its Rooms (◆──). Each Room holds transferable SmartBulbs (◇──). AdminUser extends User (──▷), and SmartHome references its Users (◇──).",
              hint: "SmartHome ◆── Room; Room ◇── SmartBulb; SmartHome ◇── User; AdminUser ──▷ User.",
              nodes: [
                { id: "SmartHome", x: 50, y: 35, w: 165, h: 68, title: "SmartHome", attrs: ["- _address: str"], methods: ["+ lock_all()"] },
                { id: "Room", x: 50, y: 218, w: 165, h: 68, title: "Room", attrs: ["- _area_m2: int"], methods: ["+ lights_off()"] },
                { id: "SmartBulb", x: 270, y: 218, w: 165, h: 68, title: "SmartBulb", attrs: ["- _lumens: int"], methods: ["+ toggle()"] },
                { id: "User", x: 455, y: 35, w: 165, h: 68, title: "User", attrs: ["- _email: str"], methods: ["+ login()"] },
                { id: "AdminUser", x: 475, y: 218, w: 165, h: 68, title: "AdminUser", attrs: ["- _key: str"], methods: ["+ reset_all()"] }
              ],
              required: [
                { from: "SmartHome", to: "Room", type: "comp" },
                { from: "Room", to: "SmartBulb", type: "agg" },
                { from: "SmartHome", to: "User", type: "agg" },
                { from: "AdminUser", to: "User", type: "inherit" }
              ]
            },
            {
              title: "Level 5: Hospital Architecture Boss",
              brief: "Doctor implements <<abstract>> Staff (┈┈▷); Surgeon extends Doctor (──▷). Hospital exclusively owns its Wards (◆──). Each Ward holds Patients (◇──), and Doctors also track their assigned Patients (◇──).",
              hint: "5 wires total: Doctor ┈┈▷ Staff, Surgeon ──▷ Doctor, Hospital ◆── Ward, Ward ◇── Patient, Doctor ◇── Patient.",
              nodes: [
                { id: "Staff", x: 42, y: 24, w: 165, h: 68, title: "<<abstract>> Staff", isAbs: true, attrs: ["- _staff_id: str"], methods: ["+ calc_pay()*"] },
                { id: "Doctor", x: 42, y: 146, w: 165, h: 64, title: "Doctor", attrs: ["- _specialty: str"], methods: ["+ calc_pay()"] },
                { id: "Surgeon", x: 42, y: 256, w: 165, h: 60, title: "Surgeon", attrs: ["- _theatre: str"], methods: ["+ operate()"] },
                { id: "Hospital", x: 465, y: 24, w: 165, h: 68, title: "Hospital", attrs: ["- _name: str"], methods: ["+ open_ward()"] },
                { id: "Ward", x: 465, y: 146, w: 165, h: 64, title: "Ward", attrs: ["- _beds: int"], methods: ["+ admit(p)"] },
                { id: "Patient", x: 265, y: 248, w: 165, h: 66, title: "Patient", attrs: ["- _record_id: str"], methods: ["+ status()"] }
              ],
              required: [
                { from: "Doctor", to: "Staff", type: "abstract" },
                { from: "Surgeon", to: "Doctor", type: "inherit" },
                { from: "Hospital", to: "Ward", type: "comp" },
                { from: "Ward", to: "Patient", type: "agg" },
                { from: "Doctor", to: "Patient", type: "agg" }
              ]
            }
          ];

          let lvlIdx = 0;
          let activeTool = "inherit";
          let wires = []; // { from, to, type }
          let selectedFrom = null;
          let hoverPos = null;
          let showHint = false;
          let feedback = null; // { ok, lines: [] }
          let levelScores = LEVELS.map(() => null);
          let attempts = 0;

          function totalScore() {
            return levelScores.reduce((s, v) => s + (v || 0), 0);
          }

          function nodeCenter(n) {
            return { x: n.x + n.w / 2, y: n.y + n.h / 2 };
          }

          // Clip ray from center of box A toward point P onto box A's perimeter
          function boxEdgePoint(box, targetX, targetY) {
            const cx = box.x + box.w / 2;
            const cy = box.y + box.h / 2;
            const dx = targetX - cx;
            const dy = targetY - cy;
            if (Math.abs(dx) < 0.001 && Math.abs(dy) < 0.001) return { x: cx, y: cy };
            const hw = box.w / 2 + 2;
            const hh = box.h / 2 + 2;
            const tx = Math.abs(dx) > 0.001 ? hw / Math.abs(dx) : 1e9;
            const ty = Math.abs(dy) > 0.001 ? hh / Math.abs(dy) : 1e9;
            const t = Math.min(tx, ty);
            return { x: cx + dx * t, y: cy + dy * t };
          }

          function drawConnector(ctx, p1, p2, type, isGhost) {
            const tool = TOOLS.find(t => t.id === type) || TOOLS[0];
            const angle = Math.atan2(p2.y - p1.y, p2.x - p1.x);
            const len = Math.hypot(p2.x - p1.x, p2.y - p1.y);
            if (len < 6) return;

            ctx.save();
            ctx.strokeStyle = tool.color;
            ctx.fillStyle = tool.color;
            ctx.lineWidth = isGhost ? 2 : 2.6;
            if (isGhost) ctx.globalAlpha = 0.65;

            let startX = p1.x, startY = p1.y, endX = p2.x, endY = p2.y;
            if (type === "inherit" || type === "abstract") {
              endX = p2.x - Math.cos(angle) * 14;
              endY = p2.y - Math.sin(angle) * 14;
            } else {
              startX = p1.x + Math.cos(angle) * 18;
              startY = p1.y + Math.sin(angle) * 18;
            }

            ctx.beginPath();
            if (type === "abstract") ctx.setLineDash([7, 5]);
            ctx.moveTo(startX, startY);
            ctx.lineTo(endX, endY);
            ctx.stroke();
            ctx.setLineDash([]);

            // Draw UML symbol
            if (type === "inherit" || type === "abstract") {
              // Hollow triangle at p2 pointing toward target
              const size = 14;
              const a1 = angle + Math.PI * 0.82;
              const a2 = angle - Math.PI * 0.82;
              ctx.beginPath();
              ctx.moveTo(p2.x, p2.y);
              ctx.lineTo(p2.x + Math.cos(a1) * size, p2.y + Math.sin(a1) * size);
              ctx.lineTo(p2.x + Math.cos(a2) * size, p2.y + Math.sin(a2) * size);
              ctx.closePath();
              ctx.fillStyle = "#ffffff";
              ctx.fill();
              ctx.stroke();
            } else {
              // Diamond at p1 (WHOLE end)
              const dLen = 9;
              const dWid = 6;
              const mx = p1.x + Math.cos(angle) * dLen;
              const my = p1.y + Math.sin(angle) * dLen;
              const px = -Math.sin(angle) * dWid;
              const py = Math.cos(angle) * dWid;
              const tipX = p1.x + Math.cos(angle) * (dLen * 2);
              const tipY = p1.y + Math.sin(angle) * (dLen * 2);
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(mx + px, my + py);
              ctx.lineTo(tipX, tipY);
              ctx.lineTo(mx - px, my - py);
              ctx.closePath();
              ctx.fillStyle = type === "comp" ? tool.color : "#ffffff";
              ctx.fill();
              ctx.stroke();
            }

            // Small midpoint pill label
            if (!isGhost) {
              const lx = (p1.x + p2.x) / 2;
              const ly = (p1.y + p2.y) / 2;
              ctx.font = "bold 10.5px ui-monospace, SFMono-Regular, Menlo, monospace";
              const tag = tool.short;
              const tw = ctx.measureText(tag).width + 10;
              ctx.fillStyle = "#ffffff";
              ctx.strokeStyle = tool.color;
              ctx.lineWidth = 1.4;
              ctx.beginPath();
              ctx.roundRect(lx - tw / 2, ly - 9, tw, 18, 6);
              ctx.fill();
              ctx.stroke();
              ctx.fillStyle = tool.color;
              ctx.textAlign = "center";
              ctx.textBaseline = "middle";
              ctx.fillText(tag, lx, ly + 0.5);
            }
            ctx.restore();
          }

          function drawCanvas() {
            const canvas = container.querySelector("#b3-uml-canvas");
            if (!canvas) return;
            const ctx = canvas.getContext("2d");
            const W = canvas.width, H = canvas.height;
            const lv = LEVELS[lvlIdx];

            // Background blueprint grid
            ctx.clearRect(0, 0, W, H);
            ctx.fillStyle = "#f8fafc";
            ctx.fillRect(0, 0, W, H);
            ctx.strokeStyle = "#e2e8f0";
            ctx.lineWidth = 1;
            for (let x = 20; x < W; x += 24) {
              ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
            }
            for (let y = 20; y < H; y += 24) {
              ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
            }

            // Draw placed wires
            wires.forEach(w => {
              const a = lv.nodes.find(n => n.id === w.from);
              const b = lv.nodes.find(n => n.id === w.to);
              if (!a || !b) return;
              const cb = nodeCenter(b), ca = nodeCenter(a);
              const p1 = boxEdgePoint(a, cb.x, cb.y);
              const p2 = boxEdgePoint(b, ca.x, ca.y);
              drawConnector(ctx, p1, p2, w.type, false);
            });

            // Draw live rubber-band wire while connecting
            if (selectedFrom && hoverPos) {
              const a = lv.nodes.find(n => n.id === selectedFrom);
              if (a) {
                const p1 = boxEdgePoint(a, hoverPos.x, hoverPos.y);
                drawConnector(ctx, p1, hoverPos, activeTool, true);
              }
            }

            // Draw UML class boxes
            lv.nodes.forEach(n => {
              const isSel = selectedFrom === n.id;
              ctx.save();
              // Soft drop shadow
              ctx.shadowColor = "rgba(15, 23, 42, 0.10)";
              ctx.shadowBlur = 8;
              ctx.shadowOffsetY = 3;
              ctx.fillStyle = "#ffffff";
              ctx.strokeStyle = isSel ? "#ea580c" : (n.isAbs ? "#7c3aed" : "#1e293b");
              ctx.lineWidth = isSel ? 3 : 2;
              ctx.beginPath();
              ctx.roundRect(n.x, n.y, n.w, n.h, 8);
              ctx.fill();
              ctx.shadowColor = "transparent";
              ctx.stroke();

              // Header band
              ctx.fillStyle = isSel ? "#ea580c" : (n.isAbs ? "#5b21b6" : "#0f172a");
              ctx.beginPath();
              ctx.roundRect(n.x, n.y, n.w, 24, [7, 7, 0, 0]);
              ctx.fill();

              ctx.fillStyle = "#ffffff";
              ctx.font = (n.isAbs ? "italic " : "") + "bold 11.5px ui-monospace, SFMono-Regular, Menlo, monospace";
              ctx.textAlign = "center";
              ctx.textBaseline = "middle";
              ctx.fillText(n.title, n.x + n.w / 2, n.y + 12.5);

              // Attributes & methods
              ctx.fillStyle = "#334155";
              ctx.font = "10.5px ui-monospace, SFMono-Regular, Menlo, monospace";
              ctx.textAlign = "left";
              let yy = n.y + 36;
              n.attrs.forEach(a => { ctx.fillText(a, n.x + 8, yy); yy += 13; });
              ctx.strokeStyle = "#cbd5e1";
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(n.x + 4, yy - 6);
              ctx.lineTo(n.x + n.w - 4, yy - 6);
              ctx.stroke();
              ctx.fillStyle = "#0d9488";
              n.methods.forEach(m => { ctx.fillText(m, n.x + 8, yy + 3); yy += 13; });
              ctx.restore();
            });
          }

          function canvasCoords(e, canvas) {
            const rect = canvas.getBoundingClientRect();
            return {
              x: (e.clientX - rect.left) * (canvas.width / rect.width),
              y: (e.clientY - rect.top) * (canvas.height / rect.height)
            };
          }

          function hitNode(pt) {
            const lv = LEVELS[lvlIdx];
            return lv.nodes.find(n => pt.x >= n.x && pt.x <= n.x + n.w && pt.y >= n.y && pt.y <= n.y + n.h) || null;
          }

          function validateLevel() {
            attempts++;
            const lv = LEVELS[lvlIdx];
            const missing = [];
            const diag = [];

            lv.required.forEach(req => {
              const exact = wires.find(w => w.from === req.from && w.to === req.to && w.type === req.type);
              if (exact) return;
              const reversed = wires.find(w => w.from === req.to && w.to === req.from && w.type === req.type);
              const wrongType = wires.find(w => (w.from === req.from && w.to === req.to) || (w.from === req.to && w.to === req.from));
              if (reversed) {
                diag.push(`Reversed direction between ${req.from} & ${req.to}: remember ${req.type === "inherit" || req.type === "abstract" ? "arrow points FROM child TO parent" : "diamond sits on the WHOLE (" + req.from + ")"}!`);
              } else if (wrongType) {
                diag.push(`Wrong connector type between ${req.from} & ${req.to} — re-read lifecycle ownership / abstract contract rules.`);
              } else {
                missing.push(`${req.from} -> ${req.to}`);
              }
            });

            const extras = wires.filter(w => !lv.required.some(r => r.from === w.from && r.to === w.to && r.type === w.type));

            if (!missing.length && !diag.length && !extras.length) {
              const pts = Math.max(60, 100 - (attempts - 1) * 15);
              if (levelScores[lvlIdx] === null || pts > levelScores[lvlIdx]) {
                levelScores[lvlIdx] = pts;
              }
              const tot = totalScore();
              api.recordScore("b3_uml_architect", tot, Math.min(50, Math.round(tot / 10)));
              feedback = {
                ok: true,
                lines: [`Architecture Verified! +${pts} pts (Level ${lvlIdx + 1} mastered). ${lvlIdx < LEVELS.length - 1 ? "Advance to the next blueprint!" : "All 5 UML Blueprints Mastered!"}`]
              };
            } else {
              const lines = [...diag];
              if (missing.length) lines.push(`Missing ${missing.length} required connection(s).`);
              if (extras.length && !diag.length) lines.push(`Found ${extras.length} extra/incorrect wire(s) — click "Undo Wire" or "Clear" to fix.`);
              feedback = { ok: false, lines };
            }
            render();
          }

          function selectLevel(i) {
            lvlIdx = i;
            wires = [];
            selectedFrom = null;
            hoverPos = null;
            showHint = false;
            feedback = null;
            attempts = 0;
            render();
          }

          function render() {
            const lv = LEVELS[lvlIdx];
            const hi = api.getHighScore("b3_uml_architect");
            const curTool = TOOLS.find(t => t.id === activeTool);

            container.innerHTML = `
              <div class="arcade-hud">
                <div class="arcade-stat">Level: ${lvlIdx + 1} / ${LEVELS.length}</div>
                <div class="arcade-stat">Wires Placed: ${wires.length} / ${lv.required.length}</div>
                <div class="arcade-stat">Session Score: ${totalScore()} / 500</div>
                <div class="arcade-stat">Best: ${hi}</div>
              </div>

              <div class="arcade-level-pills">
                ${LEVELS.map((_, i) => `
                  <button class="pill-tab ${i === lvlIdx ? "active" : ""}" data-lv="${i}">
                    L${i + 1} ${levelScores[i] !== null ? `&#9989; (${levelScores[i]})` : ""}
                  </button>`).join("")}
              </div>

              <div class="arcade-goal-banner">
                <strong>${esc(lv.title)}:</strong> ${esc(lv.brief)}
              </div>

              <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
                ${TOOLS.map(t => `
                  <button class="btn ${activeTool === t.id ? "btn-primary" : "btn-secondary"} btn-sm" data-tool="${t.id}" style="${activeTool === t.id ? `background:${t.color};border-color:${t.color};` : ""}">
                    ${esc(t.label)}
                  </button>`).join("")}
              </div>

              <div style="font-size:12px;color:var(--text-light);margin-bottom:8px;">
                <strong>Active Tool:</strong> ${esc(curTool.hint)} ${selectedFrom ? `<span style="color:var(--coral-dark);font-weight:800;">Selected SOURCE: ${esc(selectedFrom)} — now click TARGET class!</span>` : "Click a SOURCE class box on the canvas to start a wire."}
              </div>

              <div class="arcade-canvas-wrap" style="margin-bottom:10px;">
                <canvas id="b3-uml-canvas" class="arcade-canvas" width="680" height="330" style="width:100%;max-width:680px;height:auto;cursor:crosshair;border:1.5px solid var(--border);border-radius:10px;"></canvas>
              </div>

              <div class="sim-controls" style="margin-bottom:10px;">
                <button class="btn btn-primary btn-sm" id="b3-uml-check">&#9989; Validate Architecture</button>
                <button class="btn btn-secondary btn-sm" id="b3-uml-undo" ${!wires.length ? "disabled" : ""}>Undo Wire</button>
                <button class="btn btn-secondary btn-sm" id="b3-uml-clear" ${!wires.length ? "disabled" : ""}>Clear All</button>
                <button class="btn btn-secondary btn-sm" id="b3-uml-hint">${showHint ? "Hide Hint" : "Show Examiner Hint"}</button>
                ${feedback && feedback.ok && lvlIdx < LEVELS.length - 1 ? `<button class="btn btn-accent btn-sm" id="b3-uml-next" style="margin-left:auto;">Next Level &#9654;</button>` : ""}
              </div>

              ${showHint ? `<div class="arcade-insight-box" style="margin-bottom:8px;"><strong>&#128161; Examiner Hint:</strong> ${esc(lv.hint)}</div>` : ""}

              ${feedback ? `
                <div style="padding:10px 13px;border-radius:9px;border:1.5px solid ${feedback.ok ? "var(--success)" : "var(--danger)"};background:${feedback.ok ? "var(--success-soft)" : "var(--danger-soft)"};color:${feedback.ok ? "#166534" : "var(--danger)"};font-size:13px;">
                  ${feedback.lines.map(l => `<div>${feedback.ok ? "&#9989; " : "&#9888; "}${esc(l)}</div>`).join("")}
                </div>` : ""}`;

            drawCanvas();

            const canvas = container.querySelector("#b3-uml-canvas");
            canvas.onmousemove = e => {
              if (!selectedFrom) return;
              hoverPos = canvasCoords(e, canvas);
              drawCanvas();
            };
            canvas.onclick = e => {
              const pt = canvasCoords(e, canvas);
              const hit = hitNode(pt);
              if (!hit) {
                selectedFrom = null;
                hoverPos = null;
                render();
                return;
              }
              if (!selectedFrom) {
                selectedFrom = hit.id;
                render();
              } else if (selectedFrom === hit.id) {
                selectedFrom = null;
                hoverPos = null;
                render();
              } else {
                // Replace any existing wire between the same ordered pair, or add new
                wires = wires.filter(w => !(w.from === selectedFrom && w.to === hit.id));
                wires.push({ from: selectedFrom, to: hit.id, type: activeTool });
                selectedFrom = null;
                hoverPos = null;
                feedback = null;
                render();
              }
            };

            container.querySelectorAll("[data-lv]").forEach(b => b.onclick = () => selectLevel(+b.dataset.lv));
            container.querySelectorAll("[data-tool]").forEach(b => b.onclick = () => { activeTool = b.dataset.tool; render(); });
            container.querySelector("#b3-uml-check").onclick = validateLevel;
            container.querySelector("#b3-uml-undo").onclick = () => { wires.pop(); feedback = null; render(); };
            container.querySelector("#b3-uml-clear").onclick = () => { wires = []; selectedFrom = null; feedback = null; render(); };
            container.querySelector("#b3-uml-hint").onclick = () => { showHint = !showHint; render(); };
            const nxtBtn = container.querySelector("#b3-uml-next");
            if (nxtBtn) nxtBtn.onclick = () => selectLevel(lvlIdx + 1);
          }

          render();
          return null;
        }
      },

      // ==================== GAME 3: HEAP & CODE BUG DETECTIVE (5 MISSIONS) ====================
      {
        id: "heap-detective",
        scoreKey: "b3_heap_detective",
        shortName: "Heap Detective",
        name: "Bug Squasher & Heap Detective",
        badge: "Interactive Debug",
        desc: "Diagnose 5 classic IB Paper 2 OOP production bugs! Inspect the live Stack/Heap Memory Viewer, click the exact buggy line in the code, and deploy the surgical patch to pass the unit tests.",
        mount: function (container, api) {
          const MISSIONS = [
            {
              title: "Mission 1: The Vanishing Bonus (B3.1.3 Static Shadowing)",
              brief: "HR tried to raise the shared company bonus threshold from $50,000 to $65,000 for ALL staff — yet s2 still qualifies for a bonus at $58,000!",
              code: [
                "class SalesPerson:",
                "    bonus_threshold = 50000",
                "    def __init__(self, name, sales):",
                "        self._name = name",
                "        self._sales = sales",
                "s1 = SalesPerson('Maya', 52000)",
                "s2 = SalesPerson('Leo', 58000)",
                "s1.bonus_threshold = 65000   # HR update"
              ],
              bugLine: 7, // 0-indexed (line 8)
              brokenMem: [
                { box: "Class Memory (SalesPerson)", rows: ["bonus_threshold = 50000 (UNCHANGED!)"], warn: true },
                { box: "Instance s1 @ 0x10A", rows: ["_sales = 52000", "bonus_threshold = 65000 (SHADOW!)"], warn: true },
                { box: "Instance s2 @ 0x10B", rows: ["_sales = 58000", "reads class threshold -> 50000"], warn: false }
              ],
              fixedMem: [
                { box: "Class Memory (SalesPerson)", rows: ["bonus_threshold = 65000 (UPDATED!)"], ok: true },
                { box: "Instance s1 @ 0x10A", rows: ["_sales = 52000 -> Bonus: False"], ok: true },
                { box: "Instance s2 @ 0x10B", rows: ["_sales = 58000 -> Bonus: False"], ok: true }
              ],
              testsBroken: [
                { name: "s1 qualifies (>= 65k) == False", pass: true },
                { name: "s2 qualifies (>= 65k) == False", pass: false },
                { name: "SalesPerson.bonus_threshold == 65000", pass: false }
              ],
              patches: [
                { id: "a", code: "SalesPerson.bonus_threshold = 65000", correct: true, why: "Mutating via the class name updates the single shared static slot for every instance!" },
                { id: "b", code: "s2.bonus_threshold = 65000", correct: false, why: "That just shadows s2 as well; any newly created s3 would still read 50000!" },
                { id: "c", code: "self.bonus_threshold = 65000", correct: false, why: "`self` is not defined at module scope and would still create an instance attribute." }
              ]
            },
            {
              title: "Mission 2: The Phantom Ticket Overwrite (B3.1.4 Aliasing)",
              brief: "The airline app tries to clone Maya's ticket to test an upgrade to seat '1A', but mutating the draft silently overwrote Maya's confirmed seat too!",
              code: [
                "class Ticket:",
                "    def __init__(self, holder, seat):",
                "        self.holder = holder",
                "        self.seat = seat",
                "orig = Ticket('Maya', '14C')",
                "draft = orig",
                "draft.seat = '1A'",
                "assert orig.seat == '14C'"
              ],
              bugLine: 5,
              brokenMem: [
                { box: "Stack Frame", rows: ["orig  -> 0x4A10", "draft -> 0x4A10  (ALIAS!)"], warn: true },
                { box: "Heap @ 0x4A10", rows: ["holder = 'Maya'", "seat = '1A' (BOTH MUTATED!)"], warn: true }
              ],
              fixedMem: [
                { box: "Stack Frame", rows: ["orig  -> 0x4A10", "draft -> 0x4B88  (NEW OBJECT)"], ok: true },
                { box: "Heap @ 0x4A10 / 0x4B88", rows: ["0x4A10: seat = '14C' (SAFE)", "0x4B88: seat = '1A' (DRAFT)"], ok: true }
              ],
              testsBroken: [
                { name: "draft.seat == '1A'", pass: true },
                { name: "orig.seat == '14C'", pass: false },
                { name: "orig is not draft", pass: false }
              ],
              patches: [
                { id: "a", code: "draft = Ticket(orig.holder, orig.seat)", correct: true, why: "Calling the constructor allocates a distinct Heap object (0x4B88) so mutating draft never touches orig." },
                { id: "b", code: "orig = draft", correct: false, why: "Assigning in the other direction fails (draft isn't defined yet) and still aliases." },
                { id: "c", code: "draft == orig", correct: false, why: "`==` compares equality without creating or binding a variable." }
              ]
            },
            {
              title: "Mission 3: The Negative Withdrawal Exploit (B3.1.5 Encapsulation)",
              brief: "A customer discovered that calling `acc.withdraw(-500)` INCREASES their bank balance by $500! Plug the validation breach.",
              code: [
                "class BankAccount:",
                "    def __init__(self, bal):",
                "        self._balance = bal",
                "    def withdraw(self, amt):",
                "        if amt <= self._balance:",
                "            self._balance -= amt",
                "            return True",
                "        return False"
              ],
              bugLine: 4,
              brokenMem: [
                { box: "Call Trace: acc.withdraw(-500)", rows: ["Check: -500 <= 200 -> True!", "Math: 200 - (-500) = 700!!"], warn: true },
                { box: "BankAccount._balance", rows: ["$700.00 (FREE MONEY EXPLOIT!)"], warn: true }
              ],
              fixedMem: [
                { box: "Call Trace: acc.withdraw(-500)", rows: ["Check: 0 < -500 <= 200 -> False!", "Rejected cleanly -> returns False"], ok: true },
                { box: "BankAccount._balance", rows: ["$200.00 (INVARIANT PROTECTED)"], ok: true }
              ],
              testsBroken: [
                { name: "withdraw(50) reduces balance to 150", pass: true },
                { name: "withdraw(999) returns False", pass: true },
                { name: "withdraw(-500) rejected (returns False)", pass: false }
              ],
              patches: [
                { id: "a", code: "        if 0 < amt <= self._balance:", correct: true, why: "Enforcing `amt > 0` blocks negative/zero withdrawals while still preventing overdrafts." },
                { id: "b", code: "        if amt != 0:", correct: false, why: "Still allows both negative amounts AND overdrafts larger than balance!" },
                { id: "c", code: "        if self._balance > 0:", correct: false, why: "Doesn't validate `amt` at all — negative amounts and huge overdrafts would still pass." }
              ]
            },
            {
              title: "Mission 4: The Uninitialized Superclass (B3.2.1 Inheritance)",
              brief: "Creating `ElectricCar('EV-99', 82)` crashes with `AttributeError: 'ElectricCar' object has no attribute '_reg_no'` when calling inherited `drive()`!",
              code: [
                "class Vehicle:",
                "    def __init__(self, reg_no):",
                "        self._reg_no = reg_no",
                "class ElectricCar(Vehicle):",
                "    def __init__(self, reg_no, kwh):",
                "        self._battery_kwh = kwh",
                "    def label(self):",
                "        return f'{self._reg_no} ({self._battery_kwh}kWh)'"
              ],
              bugLine: 5,
              brokenMem: [
                { box: "ElectricCar @ 0x7C2", rows: ["_battery_kwh = 82", "_reg_no = <MISSING!>"], warn: true },
                { box: "Runtime Console", rows: ["AttributeError: no attr '_reg_no'"], warn: true }
              ],
              fixedMem: [
                { box: "ElectricCar @ 0x7C2", rows: ["_reg_no = 'EV-99' (via super())", "_battery_kwh = 82"], ok: true },
                { box: "Runtime Console", rows: ["ev.label() -> 'EV-99 (82kWh)'"], ok: true }
              ],
              testsBroken: [
                { name: "ev._battery_kwh == 82", pass: true },
                { name: "ev._reg_no == 'EV-99'", pass: false },
                { name: "ev.label() == 'EV-99 (82kWh)'", pass: false }
              ],
              patches: [
                { id: "a", code: "        super().__init__(reg_no)\n        self._battery_kwh = kwh", correct: true, why: "Calling `super().__init__(reg_no)` delegates parent state setup cleanly without duplicating Vehicle's logic." },
                { id: "b", code: "        Vehicle(reg_no)\n        self._battery_kwh = kwh", correct: false, why: "That constructs and throws away a separate temporary Vehicle object instead of initializing `self`." },
                { id: "c", code: "        self._battery_kwh = reg_no", correct: false, why: "Overwrites battery capacity with the registration string and still leaves `_reg_no` missing." }
              ]
            },
            {
              title: "Mission 5: Broken Abstract Contract (B3.2.3 ABC & Polymorphism)",
              brief: "Adding `DepthSensor(ReefSensor)` to the polymorphic reef monitor crashes at startup with `TypeError: Can't instantiate abstract class DepthSensor`!",
              code: [
                "class ReefSensor(ABC):",
                "    @abstractmethod",
                "    def read_value(self) -> str:",
                "        pass",
                "class DepthSensor(ReefSensor):",
                "    def __init__(self, m): self._m = m",
                "    def get_depth(self) -> str:",
                "        return f'{self._m} m'"
              ],
              bugLine: 6,
              brokenMem: [
                { box: "ABC Contract Check", rows: ["Required: read_value(self)", "Found on DepthSensor: get_depth(self)"], warn: true },
                { box: "Runtime Console", rows: ["TypeError: Can't instantiate abstract class DepthSensor"], warn: true }
              ],
              fixedMem: [
                { box: "ABC Contract Check", rows: ["Required: read_value(self) -> MET!", "Polymorphic loop: s.read_value() OK"], ok: true },
                { box: "Runtime Console", rows: ["DepthSensor(14.5).read_value() -> '14.5 m'"], ok: true }
              ],
              testsBroken: [
                { name: "isinstance(d, ReefSensor) == True", pass: false },
                { name: "DepthSensor(14.5) instantiates cleanly", pass: false },
                { name: "d.read_value() == '14.5 m'", pass: false }
              ],
              patches: [
                { id: "a", code: "    def read_value(self) -> str:", correct: true, why: "Matching the exact `@abstractmethod` name fulfills the ABC contract and enables polymorphic `s.read_value()` dispatch!" },
                { id: "b", code: "    @staticmethod\n    def get_depth(m) -> str:", correct: false, why: "Making `get_depth` static still leaves `read_value` unimplemented." },
                { id: "c", code: "    def __str__(self) -> str:", correct: false, why: "`__str__` does not satisfy the abstract `read_value` contract." }
              ]
            }
          ];

          let mIdx = 0;
          let pickedLine = null;
          let pickedPatch = null;
          let solved = MISSIONS.map(() => false);
          let missionScores = MISSIONS.map(() => null);
          let wrongTries = 0;
          let fb = null;

          function totalScore() {
            return missionScores.reduce((s, v) => s + (v || 0), 0);
          }

          function selectMission(i) {
            mIdx = i;
            pickedLine = null;
            pickedPatch = null;
            wrongTries = 0;
            fb = null;
            render();
          }

          function deployPatch() {
            const m = MISSIONS[mIdx];
            if (pickedLine === null || pickedPatch === null) {
              fb = { ok: false, msg: "Step 1: Click the buggy line in the code. Step 2: Select a patch below before deploying!" };
              render();
              return;
            }
            const patchObj = m.patches.find(p => p.id === pickedPatch);
            if (pickedLine !== m.bugLine) {
              wrongTries++;
              fb = { ok: false, msg: `Not line ${pickedLine + 1}! Inspect the Memory & Test Panel to find the exact line causing the fault.` };
              render();
              return;
            }
            if (!patchObj.correct) {
              wrongTries++;
              fb = { ok: false, msg: `Right line (Line ${m.bugLine + 1}), wrong patch: ${patchObj.why}` };
              render();
              return;
            }
            solved[mIdx] = true;
            const pts = Math.max(50, 100 - wrongTries * 20);
            if (missionScores[mIdx] === null || pts > missionScores[mIdx]) {
              missionScores[mIdx] = pts;
            }
            const tot = totalScore();
            api.recordScore("b3_heap_detective", tot, Math.min(50, Math.round(tot / 10)));
            fb = { ok: true, msg: `ALL TESTS PASSED! +${pts} pts — ${patchObj.why}` };
            render();
          }

          function render() {
            const m = MISSIONS[mIdx];
            const isSolved = solved[mIdx];
            const memPanels = isSolved ? m.fixedMem : m.brokenMem;
            const hi = api.getHighScore("b3_heap_detective");

            container.innerHTML = `
              <div class="arcade-hud">
                <div class="arcade-stat">Mission: ${mIdx + 1} / ${MISSIONS.length}</div>
                <div class="arcade-stat">Bugs Squashed: ${solved.filter(Boolean).length} / ${MISSIONS.length}</div>
                <div class="arcade-stat">Score: ${totalScore()} / 500</div>
                <div class="arcade-stat">Best: ${hi}</div>
              </div>

              <div class="arcade-level-pills">
                ${MISSIONS.map((_, i) => `
                  <button class="pill-tab ${i === mIdx ? "active" : ""}" data-mi="${i}">
                    M${i + 1} ${solved[i] ? `&#9989; (${missionScores[i]})` : ""}
                  </button>`).join("")}
              </div>

              <div class="arcade-goal-banner">
                <strong>${esc(m.title)}:</strong> ${esc(m.brief)}
              </div>

              <div class="arcade-console-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px;margin-bottom:12px;">
                <div class="card" style="background:#0f172a;color:#e2e8f0;padding:12px;font-family:var(--mono);font-size:12px;">
                  <div style="font-size:11px;font-weight:800;color:#94a3b8;text-transform:uppercase;margin-bottom:8px;">
                    Step 1: Click the Buggy Line ${pickedLine !== null ? `(Selected: Line ${pickedLine + 1})` : ""}
                  </div>
                  ${m.code.map((ln, idx) => {
                    const isBugFixed = isSolved && idx === m.bugLine;
                    const isSel = pickedLine === idx;
                    const bg = isBugFixed ? "rgba(34,197,94,0.22)" : (isSel ? "rgba(234,88,12,0.35)" : "transparent");
                    const bdr = isBugFixed ? "#22c55e" : (isSel ? "#fb923c" : "transparent");
                    const shown = isBugFixed ? m.patches.find(p => p.correct).code.split("\n")[0] : ln;
                    return `
                      <div data-ln="${idx}" style="display:flex;gap:8px;padding:4px 6px;border-radius:5px;cursor:pointer;background:${bg};border-left:3px solid ${bdr};white-space:pre;">
                        <span style="color:#64748b;user-select:none;min-width:18px;text-align:right;">${idx + 1}</span>
                        <span>${esc(shown)}</span>
                      </div>`;
                  }).join("")}
                </div>

                <div style="display:flex;flex-direction:column;gap:8px;">
                  <div class="card" style="background:#fff;padding:11px;">
                    <div style="font-size:11px;font-weight:800;color:var(--text-light);text-transform:uppercase;margin-bottom:6px;">
                      Live Memory &amp; Execution Inspector (${isSolved ? "PATCHED" : "FAULTY"})
                    </div>
                    ${memPanels.map(p => `
                      <div style="padding:7px 9px;border-radius:7px;margin-bottom:6px;font-family:var(--mono);font-size:11.5px;background:${p.ok ? "var(--success-soft)" : (p.warn ? "var(--danger-soft)" : "var(--surface-alt)")};border:1px solid ${p.ok ? "var(--success)" : (p.warn ? "var(--danger)" : "var(--border)")};">
                        <div style="font-weight:800;margin-bottom:2px;">${esc(p.box)}</div>
                        ${p.rows.map(r => `<div>${esc(r)}</div>`).join("")}
                      </div>`).join("")}
                  </div>

                  <div class="card" style="background:#fff;padding:11px;">
                    <div style="font-size:11px;font-weight:800;color:var(--text-light);text-transform:uppercase;margin-bottom:6px;">Unit Test Suite</div>
                    ${m.testsBroken.map(t => {
                      const ok = isSolved ? true : t.pass;
                      return `<div style="font-family:var(--mono);font-size:11.5px;padding:3px 0;color:${ok ? "#166534" : "var(--danger)"};font-weight:${ok ? "600" : "800"};">
                        ${ok ? "&#9989; PASS:" : "&#10060; FAIL:"} ${esc(t.name)}
                      </div>`;
                    }).join("")}
                  </div>
                </div>
              </div>

              <div class="card" style="background:var(--surface-alt);padding:12px;margin-bottom:10px;">
                <div style="font-size:11.5px;font-weight:800;color:var(--text-light);text-transform:uppercase;margin-bottom:8px;">Step 2: Choose the Surgical Patch</div>
                <div style="display:flex;flex-direction:column;gap:6px;margin-bottom:10px;">
                  ${m.patches.map(p => `
                    <button class="arcade-choice" data-pat="${p.id}" style="text-align:left;font-family:var(--mono);font-size:12px;white-space:pre-wrap;${pickedPatch === p.id ? "border-color:var(--coral);background:var(--coral-soft);" : ""}">
                      <strong>[${p.id.toUpperCase()}]</strong> ${esc(p.code)}
                    </button>`).join("")}
                </div>
                <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
                  <button class="btn btn-primary btn-sm" id="b3-hd-deploy" ${isSolved ? "disabled" : ""}>&#128295; Deploy Patch &amp; Run Tests</button>
                  ${isSolved && mIdx < MISSIONS.length - 1 ? `<button class="btn btn-accent btn-sm" id="b3-hd-next">Next Mission &#9654;</button>` : ""}
                  ${solved.every(Boolean) ? `<button class="btn btn-secondary btn-sm" id="b3-hd-replay">Replay All Missions</button>` : ""}
                </div>
              </div>

              ${fb ? `
                <div style="padding:10px 13px;border-radius:9px;border:1.5px solid ${fb.ok ? "var(--success)" : "var(--danger)"};background:${fb.ok ? "var(--success-soft)" : "var(--danger-soft)"};color:${fb.ok ? "#166534" : "var(--danger)"};font-size:13px;">
                  <strong>${fb.ok ? "&#9989; " : "&#9888; "}</strong>${esc(fb.msg)}
                </div>` : ""}`;

            container.querySelectorAll("[data-mi]").forEach(b => b.onclick = () => selectMission(+b.dataset.mi));
            if (!isSolved) {
              container.querySelectorAll("[data-ln]").forEach(el => el.onclick = () => { pickedLine = +el.dataset.ln; render(); });
              container.querySelectorAll("[data-pat]").forEach(b => b.onclick = () => { pickedPatch = b.dataset.pat; render(); });
            }
            const depBtn = container.querySelector("#b3-hd-deploy");
            if (depBtn) depBtn.onclick = deployPatch;
            const nxtBtn = container.querySelector("#b3-hd-next");
            if (nxtBtn) nxtBtn.onclick = () => selectMission(mIdx + 1);
            const repBtn = container.querySelector("#b3-hd-replay");
            if (repBtn) repBtn.onclick = () => {
              solved = MISSIONS.map(() => false);
              missionScores = MISSIONS.map(() => null);
              selectMission(0);
            };
          }

          render();
          return null;
        }
      }
    ]
  };
})();
