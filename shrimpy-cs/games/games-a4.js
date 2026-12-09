// Shrimpy CS — Unit A4 Games Arcade (Modular per-unit games architecture)
(function () {
  const G = (window.IBCS_GAMES = window.IBCS_GAMES || {});

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  G["A4"] = {
    title: "Unit A4 Games Arcade",
    subtitle: "Three completely different hands-on ML games: reflex classification, interactive canvas boundary slicing, and live confusion-matrix threshold tuning!",
    games: [
      // ==================== GAME 1: PARADIGM DASH (UPGRADED) ====================
      {
        id: "paradigm-dash",
        scoreKey: "a4_paradigm_dash",
        shortName: "Paradigm Dash",
        name: "Paradigm Dash (60s Blitz)",
        badge: "Speed Blitz",
        desc: "Classify real-world ML scenarios into Supervised, Unsupervised, Reinforcement, or Transfer Learning before the countdown bar empties! Press keys 1–4 for arcade speed.",
        mount: function (container, api) {
          const deck = [
            { text: "Predicting house sale prices from 10,000 labelled past sales", ans: "Supervised" },
            { text: "Grouping 500,000 unlabelled shoppers into spending segments", ans: "Unsupervised" },
            { text: "Robot dog learning to walk via balance rewards and fall penalties", ans: "Reinforcement" },
            { text: "Fine-tuning a pre-trained ImageNet CNN on 300 rare orchid photos", ans: "Transfer" },
            { text: "Filtering inbox emails using 80,000 user-flagged spam examples", ans: "Supervised" },
            { text: "Mining supermarket receipts to discover {Chips} -> {Salsa} rules", ans: "Unsupervised" },
            { text: "Chess AI improving by playing millions of self-play matches", ans: "Reinforcement" },
            { text: "Adapting a large pre-trained English language model to medical notes", ans: "Transfer" },
            { text: "Classifying tumours as benign or malignant from labelled biopsies", ans: "Supervised" },
            { text: "Compressing 60 sensor columns into 3 principal components (PCA)", ans: "Unsupervised" },
            { text: "Traffic-light controller minimizing queue delays via reward signals", ans: "Reinforcement" },
            { text: "Using an existing speech recognizer to learn a regional dialect quickly", ans: "Transfer" },
            { text: "Forecasting next week's solar output from labelled historical weather logs", ans: "Supervised" },
            { text: "Clustering acoustic underwater recordings into unknown whale call types", ans: "Unsupervised" },
            { text: "Drone navigating a cluttered warehouse via collision penalties and goal rewards", ans: "Reinforcement" },
            { text: "Reusing early edge-detection layers of a vision model for X-ray diagnosis", ans: "Transfer" }
          ];
          const choices = ["Supervised", "Unsupervised", "Reinforcement", "Transfer"];
          const TOTAL_MS = 60000;
          let timer = null, endAt = 0, timeLeftMs = TOTAL_MS, score = 0, streak = 0, maxStreak = 0, correctCount = 0;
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
            const best = api.recordScore("a4_paradigm_dash", score, Math.min(45, Math.floor(score / 4)));
            render(true, best);
          }

          function handlePick(choice) {
            if (!running || !cur) return;
            if (choice === cur.ans) {
              streak++;
              correctCount++;
              if (streak > maxStreak) maxStreak = streak;
              const mult = 1 + Math.min(2, Math.floor((streak - 1) / 3) * 0.5);
              const pts = Math.round(10 * mult);
              score += pts;
              fb = `+${pts} pts! ${streak >= 4 ? `(${mult.toFixed(1)}x Combo!) ` : ""}Spot on: ${cur.ans}`;
              fbGood = true;
            } else {
              streak = 0;
              fb = `Missed — that was ${cur.ans} Learning.`;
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
              handlePick(choices[n - 1]);
            }
          }
          window.addEventListener("keydown", onKeyDown);

          function updateClockDom() {
            const secs = Math.max(0, Math.ceil(timeLeftMs / 1000));
            const pct = Math.max(0, Math.min(100, (timeLeftMs / TOTAL_MS) * 100));
            const el = container.querySelector("#pd-time");
            const bar = container.querySelector("#pd-bar-fill");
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
            const hi = api.getHighScore("a4_paradigm_dash");
            if (!running && !over) {
              container.innerHTML = `
                <div class="arcade-card">
                  <div style="font-size:38px;margin-bottom:6px;">&#9889;</div>
                  <h3 style="justify-content:center;margin-bottom:6px;">Paradigm Dash — 60-Second Blitz</h3>
                  <p class="muted-sm" style="margin-bottom:14px;">High Score: <strong>${hi}</strong> pts · Build 4+ streaks for up to <strong>3.0x</strong> combo multipliers · Keys <strong>1–4</strong> supported!</p>
                  <button class="btn btn-primary" id="pd-go">Start 60s Blitz</button>
                </div>`;
              container.querySelector("#pd-go").onclick = startGame;
              return;
            }
            if (over) {
              container.innerHTML = `
                <div class="arcade-card">
                  <div style="font-size:40px;">&#127942;</div>
                  <h3 style="justify-content:center;">Time's Up! Score: ${score} pts</h3>
                  <p class="muted-sm" style="margin-bottom:12px;">${correctCount} correct · Best Streak: <strong>${maxStreak}x</strong> · Personal Best: <strong>${best}</strong> pts</p>
                  <button class="btn btn-primary" id="pd-again">Play Again</button>
                </div>`;
              container.querySelector("#pd-again").onclick = startGame;
              return;
            }
            const pct = Math.max(0, Math.min(100, (timeLeftMs / TOTAL_MS) * 100));
            const secs = Math.max(0, Math.ceil(timeLeftMs / 1000));
            const mult = 1 + Math.min(2, Math.floor(Math.max(0, streak - 1) / 3) * 0.5);
            container.innerHTML = `
              <div class="arcade-hud">
                <div class="arcade-stat">Time: <span id="pd-time">${secs}s</span></div>
                <div class="arcade-stat">Score: ${score}</div>
                <div class="arcade-stat">Streak: ${streak}x (${mult.toFixed(1)}x) &#128293;</div>
                <div class="arcade-stat">Best: ${hi}</div>
              </div>
              <div class="arcade-timer-track">
                <div class="arcade-timer-fill" id="pd-bar-fill" style="width:${pct.toFixed(1)}%;"></div>
              </div>
              <div class="arcade-card">
                <div style="font-size:11px;font-weight:800;text-transform:uppercase;color:var(--text-light);margin-bottom:8px;">Classify the Scenario (or press keys 1–4)</div>
                <div style="font-size:17.5px;font-weight:700;margin-bottom:14px;min-height:48px;display:flex;align-items:center;justify-content:center;">${esc(cur.text)}</div>
                ${fb ? `<div style="font-size:13px;font-weight:700;margin-bottom:12px;color:${fbGood ? "var(--success)" : "var(--danger)"};">${esc(fb)}</div>` : `<div style="height:20px;margin-bottom:12px;"></div>`}
                <div class="arcade-btn-grid">
                  ${choices.map((c, idx) => `<button class="arcade-choice" data-c="${c}"><span class="arcade-hotkey">${idx + 1}</span> ${c}</button>`).join("")}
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

      // ==================== GAME 2: BOUNDARY SLICER — DRAW THE CLASSIFIER ====================
      {
        id: "boundary-slicer",
        scoreKey: "a4_boundary_slicer",
        shortName: "Boundary Slicer",
        maxScore: 500,
        name: "Boundary Slicer (Draw!)",
        badge: "Canvas Lab",
        desc: "Click and drag directly on the canvas to slice a glowing Decision Boundary separating Coral Shrimp from Teal Crabs — then test your boundary on hidden unseen test stars!",
        mount: function (container, api) {
          const LEVELS = [
            {
              title: "Level 1: Clean Linear Split",
              tag: "Linear Separation",
              hint: "Drag a straight slice right down the middle between Coral Shrimp (left) and Teal Crabs (right). Wider margin = bonus points!",
              allowKernel: false,
              insight: "A clean maximum-margin linear boundary maximizes distance from both classes, giving unseen test points plenty of room to classify correctly.",
              train: [
                { x: 0.14, y: 0.22, c: 0 }, { x: 0.21, y: 0.35, c: 0 }, { x: 0.18, y: 0.56, c: 0 }, { x: 0.28, y: 0.72, c: 0 },
                { x: 0.32, y: 0.28, c: 0 }, { x: 0.35, y: 0.50, c: 0 }, { x: 0.25, y: 0.84, c: 0 }, { x: 0.13, y: 0.74, c: 0 },
                { x: 0.66, y: 0.24, c: 1 }, { x: 0.73, y: 0.39, c: 1 }, { x: 0.68, y: 0.58, c: 1 }, { x: 0.79, y: 0.73, c: 1 },
                { x: 0.85, y: 0.28, c: 1 }, { x: 0.82, y: 0.52, c: 1 }, { x: 0.71, y: 0.84, c: 1 }, { x: 0.88, y: 0.80, c: 1 }
              ],
              test: [
                { x: 0.38, y: 0.19, c: 0 }, { x: 0.39, y: 0.64, c: 0 }, { x: 0.29, y: 0.44, c: 0 }, { x: 0.40, y: 0.82, c: 0 },
                { x: 0.62, y: 0.18, c: 1 }, { x: 0.61, y: 0.46, c: 1 }, { x: 0.63, y: 0.74, c: 1 }, { x: 0.76, y: 0.62, c: 1 }
              ]
            },
            {
              title: "Level 2: Diagonal Drift",
              tag: "Correlated Features",
              hint: "Features are diagonally correlated! Drag a slanted line from top-left to bottom-right to split the two species cleanly.",
              allowKernel: false,
              insight: "When two features interact linearly (w1·x + w2·y + b = 0), both feature weights matter—a purely vertical or horizontal rule fails.",
              train: [
                { x: 0.28, y: 0.14, c: 0 }, { x: 0.44, y: 0.18, c: 0 }, { x: 0.62, y: 0.22, c: 0 }, { x: 0.78, y: 0.28, c: 0 },
                { x: 0.52, y: 0.32, c: 0 }, { x: 0.68, y: 0.41, c: 0 }, { x: 0.84, y: 0.50, c: 0 }, { x: 0.86, y: 0.64, c: 0 },
                { x: 0.14, y: 0.38, c: 1 }, { x: 0.18, y: 0.54, c: 1 }, { x: 0.28, y: 0.64, c: 1 }, { x: 0.36, y: 0.56, c: 1 },
                { x: 0.42, y: 0.74, c: 1 }, { x: 0.54, y: 0.78, c: 1 }, { x: 0.22, y: 0.84, c: 1 }, { x: 0.64, y: 0.88, c: 1 }
              ],
              test: [
                { x: 0.36, y: 0.22, c: 0 }, { x: 0.58, y: 0.36, c: 0 }, { x: 0.74, y: 0.48, c: 0 }, { x: 0.82, y: 0.60, c: 0 },
                { x: 0.22, y: 0.44, c: 1 }, { x: 0.38, y: 0.62, c: 1 }, { x: 0.48, y: 0.70, c: 1 }, { x: 0.58, y: 0.82, c: 1 }
              ]
            },
            {
              title: "Level 3: The Outlier Trap",
              tag: "Overfitting vs. Generalization",
              hint: "Watch out! One rogue Coral Shrimp wandered deep into Teal territory. Should you chase it for 100% training accuracy, or ignore the outlier to protect unseen test stars?",
              allowKernel: false,
              insight: "Ignoring the single noisy outlier sacrifices ~6% training accuracy so your model generalizes cleanly to 100% of unseen test data—the core IB lesson on avoiding overfitting!",
              train: [
                { x: 0.14, y: 0.20, c: 0 }, { x: 0.22, y: 0.34, c: 0 }, { x: 0.17, y: 0.52, c: 0 }, { x: 0.27, y: 0.68, c: 0 },
                { x: 0.34, y: 0.26, c: 0 }, { x: 0.36, y: 0.48, c: 0 }, { x: 0.32, y: 0.78, c: 0 }, { x: 0.18, y: 0.84, c: 0 },
                { x: 0.77, y: 0.22, c: 0, outlier: true }, // Rogue outlier!
                { x: 0.65, y: 0.34, c: 1 }, { x: 0.72, y: 0.48, c: 1 }, { x: 0.67, y: 0.66, c: 1 }, { x: 0.78, y: 0.78, c: 1 },
                { x: 0.86, y: 0.38, c: 1 }, { x: 0.84, y: 0.58, c: 1 }, { x: 0.63, y: 0.84, c: 1 }
              ],
              test: [
                { x: 0.39, y: 0.18, c: 0 }, { x: 0.40, y: 0.42, c: 0 }, { x: 0.38, y: 0.65, c: 0 }, { x: 0.41, y: 0.85, c: 0 },
                { x: 0.60, y: 0.20, c: 1 }, { x: 0.62, y: 0.44, c: 1 }, { x: 0.61, y: 0.70, c: 1 }, { x: 0.72, y: 0.28, c: 1 }
              ]
            },
            {
              title: "Level 4: Tight Margin Canyon",
              tag: "Maximum-Margin SVM Intuition",
              hint: "The two clusters sit right across a narrow diagonal canyon! Thread your line cleanly down the center of the gap so nearby unseen test stars stay on the right side.",
              allowKernel: false,
              insight: "Support Vector Machines (SVMs) choose the hyperplane with the widest margin to the closest support vectors, minimizing errors when unseen test data hugs the border.",
              train: [
                { x: 0.14, y: 0.16, c: 0 }, { x: 0.26, y: 0.22, c: 0 }, { x: 0.42, y: 0.18, c: 0 }, { x: 0.18, y: 0.38, c: 0 },
                { x: 0.32, y: 0.36, c: 0 }, { x: 0.46, y: 0.30, c: 0 }, { x: 0.22, y: 0.56, c: 0 }, { x: 0.16, y: 0.68, c: 0 },
                { x: 0.42, y: 0.72, c: 1 }, { x: 0.54, y: 0.58, c: 1 }, { x: 0.66, y: 0.44, c: 1 }, { x: 0.78, y: 0.30, c: 1 },
                { x: 0.58, y: 0.78, c: 1 }, { x: 0.72, y: 0.66, c: 1 }, { x: 0.84, y: 0.52, c: 1 }, { x: 0.84, y: 0.82, c: 1 }
              ],
              test: [
                { x: 0.52, y: 0.24, c: 0 }, { x: 0.38, y: 0.44, c: 0 }, { x: 0.28, y: 0.58, c: 0 }, { x: 0.62, y: 0.16, c: 0 },
                { x: 0.46, y: 0.60, c: 1 }, { x: 0.58, y: 0.46, c: 1 }, { x: 0.70, y: 0.34, c: 1 }, { x: 0.36, y: 0.76, c: 1 }
              ]
            },
            {
              title: "Level 5: The Non-Linear Ring Boss",
              tag: "Kernel Trick Unlocked!",
              hint: "Coral Shrimp are trapped INSIDE a ring of Teal Crabs! Try a straight line first to see why linear models fail—then activate the Kernel Trick (Radial Ring) and drag from the center outward!",
              allowKernel: true,
              insight: "Concentric data is NOT linearly separable in 2D! Non-linear kernels (like RBF SVMs) or neural networks with non-linear activations bend the boundary around the inner cluster.",
              train: [
                { x: 0.50, y: 0.50, c: 0 }, { x: 0.42, y: 0.44, c: 0 }, { x: 0.58, y: 0.45, c: 0 }, { x: 0.44, y: 0.58, c: 0 },
                { x: 0.56, y: 0.57, c: 0 }, { x: 0.50, y: 0.39, c: 0 }, { x: 0.50, y: 0.61, c: 0 }, { x: 0.39, y: 0.51, c: 0 },
                { x: 0.50, y: 0.16, c: 1 }, { x: 0.74, y: 0.24, c: 1 }, { x: 0.84, y: 0.50, c: 1 }, { x: 0.74, y: 0.76, c: 1 },
                { x: 0.50, y: 0.85, c: 1 }, { x: 0.26, y: 0.76, c: 1 }, { x: 0.16, y: 0.50, c: 1 }, { x: 0.26, y: 0.24, c: 1 }
              ],
              test: [
                { x: 0.46, y: 0.48, c: 0 }, { x: 0.55, y: 0.51, c: 0 }, { x: 0.50, y: 0.43, c: 0 }, { x: 0.51, y: 0.58, c: 0 },
                { x: 0.32, y: 0.20, c: 1 }, { x: 0.80, y: 0.36, c: 1 }, { x: 0.66, y: 0.82, c: 1 }, { x: 0.20, y: 0.64, c: 1 }
              ]
            }
          ];

          let lvlIdx = 0, mode = "line"; // "line" | "circle"
          let boundary = null; // line: { type:"line", x1,y1,x2,y2, flip } | circle: { type:"circle", cx,cy,r, insideClass }
          let dragging = false, dragStart = null;
          let evaluated = false, lastResult = null;
          let levelScores = LEVELS.map(() => null);
          let finishedAll = false;

          const W = 620, H = 360, PAD = 28;
          function toPx(pt) { return { x: PAD + pt.x * (W - 2 * PAD), y: PAD + pt.y * (H - 2 * PAD) }; }
          function fromPx(px, py) {
            return {
              x: Math.max(0.01, Math.min(0.99, (px - PAD) / (W - 2 * PAD))),
              y: Math.max(0.01, Math.min(0.99, (py - PAD) / (H - 2 * PAD)))
            };
          }

          function rawSide(b, pt) {
            if (!b) return 0;
            if (b.type === "line") {
              const dx = b.x2 - b.x1, dy = b.y2 - b.y1;
              return (pt.x - b.x1) * dy - (pt.y - b.y1) * dx;
            }
            const dist = Math.hypot(pt.x - b.cx, pt.y - b.cy);
            return dist - b.r;
          }

          function predict(b, pt) {
            if (!b) return 0;
            const s = rawSide(b, pt);
            if (b.type === "line") return (s >= 0 ? 1 : 0) ^ (b.flip ? 1 : 0);
            return s <= 0 ? b.insideClass : (1 - b.insideClass);
          }

          function autoOrient(b, trainPts) {
            if (!b) return;
            if (b.type === "line") {
              b.flip = 0;
              const acc0 = trainPts.filter(p => predict(b, p) === p.c).length;
              b.flip = 1;
              const acc1 = trainPts.filter(p => predict(b, p) === p.c).length;
              b.flip = acc1 > acc0 ? 1 : 0;
            } else {
              b.insideClass = 0;
              const acc0 = trainPts.filter(p => predict(b, p) === p.c).length;
              b.insideClass = 1;
              const acc1 = trainPts.filter(p => predict(b, p) === p.c).length;
              b.insideClass = acc1 > acc0 ? 1 : 0;
            }
          }

          function calcStats(b, pts) {
            if (!b || !pts.length) return { acc: 0, ok: 0, total: pts.length, margin: 0 };
            let ok = 0, minDist = 1;
            const lineLen = b.type === "line" ? Math.hypot(b.x2 - b.x1, b.y2 - b.y1) : 1;
            pts.forEach(p => {
              const hit = predict(b, p) === p.c;
              if (hit) ok++;
              if (!p.outlier) {
                const d = b.type === "line"
                  ? (lineLen > 1e-5 ? Math.abs(rawSide(b, p)) / lineLen : 0)
                  : Math.abs(Math.hypot(p.x - b.cx, p.y - b.cy) - b.r);
                if (d < minDist) minDist = d;
              }
            });
            return { acc: Math.round((ok / pts.length) * 100), ok, total: pts.length, margin: minDist };
          }

          function drawCanvas() {
            const canvas = container.querySelector("#bs-canvas");
            if (!canvas) return;
            const ctx = canvas.getContext("2d");
            const lvl = LEVELS[lvlIdx];
            ctx.clearRect(0, 0, W, H);

            // Background grid
            ctx.fillStyle = "#fbfdff";
            ctx.fillRect(0, 0, W, H);
            ctx.strokeStyle = "#e2e8f0";
            ctx.lineWidth = 1;
            for (let i = 0; i <= 10; i++) {
              const gx = PAD + (i / 10) * (W - 2 * PAD);
              const gy = PAD + (i / 10) * (H - 2 * PAD);
              ctx.beginPath(); ctx.moveTo(gx, PAD); ctx.lineTo(gx, H - PAD); ctx.stroke();
              ctx.beginPath(); ctx.moveTo(PAD, gy); ctx.lineTo(W - PAD, gy); ctx.stroke();
            }

            // Shaded classification zones
            if (boundary) {
              const step = 10;
              for (let px = PAD; px < W - PAD; px += step) {
                for (let py = PAD; py < H - PAD; py += step) {
                  const pt = fromPx(px + step / 2, py + step / 2);
                  const cls = predict(boundary, pt);
                  ctx.fillStyle = cls === 0 ? "rgba(249, 115, 22, 0.13)" : "rgba(13, 148, 136, 0.13)";
                  ctx.fillRect(px, py, step, step);
                }
              }
            }

            // Frame
            ctx.strokeStyle = "#cbd5e1";
            ctx.lineWidth = 1.5;
            ctx.strokeRect(PAD, PAD, W - 2 * PAD, H - 2 * PAD);

            // Draw decision boundary
            if (boundary) {
              ctx.save();
              ctx.beginPath();
              ctx.rect(PAD, PAD, W - 2 * PAD, H - 2 * PAD);
              ctx.clip();

              if (boundary.type === "line") {
                const p1 = toPx({ x: boundary.x1, y: boundary.y1 });
                const p2 = toPx({ x: boundary.x2, y: boundary.y2 });
                const dx = p2.x - p1.x, dy = p2.y - p1.y;
                const len = Math.hypot(dx, dy);
                if (len > 2) {
                  const ux = dx / len, uy = dy / len;
                  const a = { x: p1.x - ux * 1000, y: p1.y - uy * 1000 };
                  const b = { x: p1.x + ux * 1000, y: p1.y + uy * 1000 };
                  // Glow
                  ctx.strokeStyle = "rgba(234, 88, 12, 0.25)";
                  ctx.lineWidth = 9;
                  ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
                  // Core line
                  ctx.strokeStyle = "#0f172a";
                  ctx.lineWidth = 2.8;
                  ctx.setLineDash(dragging ? [7, 5] : []);
                  ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
                  ctx.setLineDash([]);
                }
              } else {
                const c = toPx({ x: boundary.cx, y: boundary.cy });
                const rx = boundary.r * (W - 2 * PAD);
                const ry = boundary.r * (H - 2 * PAD);
                ctx.strokeStyle = "rgba(13, 148, 136, 0.28)";
                ctx.lineWidth = 9;
                ctx.beginPath(); ctx.ellipse(c.x, c.y, Math.max(2, rx), Math.max(2, ry), 0, 0, Math.PI * 2); ctx.stroke();
                ctx.strokeStyle = "#0f172a";
                ctx.lineWidth = 2.8;
                ctx.setLineDash(dragging ? [7, 5] : []);
                ctx.beginPath(); ctx.ellipse(c.x, c.y, Math.max(2, rx), Math.max(2, ry), 0, 0, Math.PI * 2); ctx.stroke();
                ctx.setLineDash([]);
                // Center crosshair
                ctx.fillStyle = "#0f172a";
                ctx.beginPath(); ctx.arc(c.x, c.y, 4, 0, Math.PI * 2); ctx.fill();
              }
              ctx.restore();
            }

            // Draw training points
            lvl.train.forEach(pt => {
              const p = toPx(pt);
              const wrong = boundary && predict(boundary, pt) !== pt.c;
              ctx.beginPath();
              ctx.arc(p.x, p.y, 8.5, 0, Math.PI * 2);
              ctx.fillStyle = pt.c === 0 ? "#f97316" : "#0d9488";
              ctx.fill();
              ctx.lineWidth = wrong ? 3 : 2;
              ctx.strokeStyle = wrong ? "#dc2626" : "#ffffff";
              ctx.stroke();
              if (pt.outlier) {
                ctx.strokeStyle = "#d97706";
                ctx.lineWidth = 1.6;
                ctx.setLineDash([3, 2]);
                ctx.beginPath(); ctx.arc(p.x, p.y, 13, 0, Math.PI * 2); ctx.stroke();
                ctx.setLineDash([]);
              }
            });

            // Draw unseen test stars if evaluated
            if (evaluated) {
              lvl.test.forEach(pt => {
                const p = toPx(pt);
                const ok = boundary && predict(boundary, pt) === pt.c;
                drawStar(ctx, p.x, p.y, 5, 11, 5, pt.c === 0 ? "#ea580c" : "#0f766e", ok ? "#16a34a" : "#dc2626");
              });
            }

            // Axis labels
            ctx.fillStyle = "#64748b";
            ctx.font = "700 11px sans-serif";
            ctx.fillText("Feature X1 →", W - 104, H - 8);
            ctx.save();
            ctx.translate(14, 115);
            ctx.rotate(-Math.PI / 2);
            ctx.fillText("Feature X2 →", 0, 0);
            ctx.restore();

            // Live HUD text update
            const liveEl = container.querySelector("#bs-live-train");
            if (liveEl) {
              if (!boundary) liveEl.textContent = "Drag on canvas to draw";
              else {
                const st = calcStats(boundary, lvl.train);
                liveEl.textContent = `Live Train Accuracy: ${st.acc}% (${st.ok}/${st.total})`;
              }
            }
          }

          function drawStar(ctx, cx, cy, spikes, outerR, innerR, fill, stroke) {
            let rot = Math.PI / 2 * 3;
            const step = Math.PI / spikes;
            ctx.beginPath();
            ctx.moveTo(cx, cy - outerR);
            for (let i = 0; i < spikes; i++) {
              ctx.lineTo(cx + Math.cos(rot) * outerR, cy + Math.sin(rot) * outerR);
              rot += step;
              ctx.lineTo(cx + Math.cos(rot) * innerR, cy + Math.sin(rot) * innerR);
              rot += step;
            }
            ctx.closePath();
            ctx.fillStyle = fill;
            ctx.fill();
            ctx.lineWidth = 2.4;
            ctx.strokeStyle = stroke;
            ctx.stroke();
          }

          function canvasPos(canvas, e) {
            const rect = canvas.getBoundingClientRect();
            return {
              x: ((e.clientX - rect.left) / rect.width) * W,
              y: ((e.clientY - rect.top) / rect.height) * H
            };
          }

          function bindCanvas() {
            const canvas = container.querySelector("#bs-canvas");
            if (!canvas) return;
            const lvl = LEVELS[lvlIdx];

            canvas.onpointerdown = (e) => {
              e.preventDefault();
              canvas.setPointerCapture(e.pointerId);
              const pos = canvasPos(canvas, e);
              dragStart = fromPx(pos.x, pos.y);
              dragging = true;
              evaluated = false;
              lastResult = null;
              if (mode === "line") {
                boundary = { type: "line", x1: dragStart.x, y1: dragStart.y, x2: dragStart.x + 0.001, y2: dragStart.y + 0.001, flip: 0 };
              } else {
                boundary = { type: "circle", cx: dragStart.x, cy: dragStart.y, r: 0.04, insideClass: 0 };
              }
              drawCanvas();
            };

            canvas.onpointermove = (e) => {
              if (!dragging || !dragStart) return;
              const pos = canvasPos(canvas, e);
              const cur = fromPx(pos.x, pos.y);
              if (mode === "line") {
                if (Math.hypot(cur.x - dragStart.x, cur.y - dragStart.y) > 0.02) {
                  boundary = { type: "line", x1: dragStart.x, y1: dragStart.y, x2: cur.x, y2: cur.y, flip: 0 };
                  autoOrient(boundary, lvl.train);
                }
              } else {
                const r = Math.max(0.04, Math.min(0.48, Math.hypot(cur.x - dragStart.x, cur.y - dragStart.y)));
                boundary = { type: "circle", cx: dragStart.x, cy: dragStart.y, r, insideClass: 0 };
                autoOrient(boundary, lvl.train);
              }
              drawCanvas();
            };

            const finishDrag = () => {
              if (!dragging) return;
              dragging = false;
              const btn = container.querySelector("#bs-eval");
              if (btn && boundary) btn.disabled = false;
              drawCanvas();
            };
            canvas.onpointerup = finishDrag;
            canvas.onpointercancel = finishDrag;
          }

          function runEvaluation() {
            if (!boundary) return;
            const lvl = LEVELS[lvlIdx];
            const tr = calcStats(boundary, lvl.train);
            const te = calcStats(boundary, lvl.test);
            const marginBonus = te.acc >= 85 ? Math.min(10, Math.round(te.margin * 110)) : 0;
            const pts = Math.min(100, Math.round(te.acc * 0.90 + marginBonus));
            evaluated = true;
            lastResult = { tr, te, marginBonus, pts };
            if (levelScores[lvlIdx] === null || pts > levelScores[lvlIdx]) {
              levelScores[lvlIdx] = pts;
            }
            const totalScore = levelScores.reduce((s, v) => s + (v || 0), 0);
            api.recordScore("a4_boundary_slicer", totalScore, pts >= 80 ? 12 : 5);
            render();
          }

          function selectLevel(idx) {
            lvlIdx = idx;
            mode = "line";
            boundary = null;
            dragging = false;
            evaluated = false;
            lastResult = null;
            finishedAll = false;
            render();
          }

          function render() {
            const hi = api.getHighScore("a4_boundary_slicer");
            const totalScore = levelScores.reduce((s, v) => s + (v || 0), 0);
            const lvl = LEVELS[lvlIdx];

            if (finishedAll) {
              const best = api.recordScore("a4_boundary_slicer", totalScore, Math.min(50, Math.floor(totalScore / 10)));
              container.innerHTML = `
                <div class="arcade-card">
                  <div style="font-size:42px;">&#127912;</div>
                  <h3 style="justify-content:center;">Boundary Slicer Complete: ${totalScore} / 500!</h3>
                  <p class="muted-sm" style="margin-bottom:14px;">Personal Best: <strong>${best}/500</strong> · ${totalScore >= 420 ? "Master SVM Architect!" : "Great slicing — replay any level to boost your margin & test score!"}</p>
                  <div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;">
                    <button class="btn btn-primary" id="bs-replay">Play Again from Level 1</button>
                  </div>
                </div>`;
              container.querySelector("#bs-replay").onclick = () => { levelScores = LEVELS.map(() => null); selectLevel(0); };
              return;
            }

            container.innerHTML = `
              <div class="arcade-hud">
                <div class="arcade-stat">${esc(lvl.title)}</div>
                <div class="arcade-stat">Run Score: ${totalScore}/500</div>
                <div class="arcade-stat">Best: ${hi}/500</div>
              </div>

              <div class="arcade-level-pills">
                ${LEVELS.map((l, i) => `
                  <button class="pill-tab ${i === lvlIdx ? "active" : ""}" data-lvl="${i}">
                    L${i + 1} ${levelScores[i] !== null ? `(${levelScores[i]})` : ""}
                  </button>`).join("")}
              </div>

              <div class="arcade-goal-banner">
                <div>
                  <span class="badge badge-coral">${esc(lvl.tag)}</span>
                  <strong style="margin-left:6px;">${esc(lvl.hint)}</strong>
                </div>
                <div class="arcade-legend">
                  <span><i class="legend-dot" style="background:#f97316;"></i>Coral Shrimp</span>
                  <span><i class="legend-dot" style="background:#0d9488;"></i>Teal Crabs</span>
                  <span>&#9733; Unseen Test</span>
                </div>
              </div>

              <div class="sim-controls" style="justify-content:space-between;">
                <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
                  <button class="btn btn-sm ${mode === "line" ? "btn-primary" : "btn-secondary"}" id="bs-mode-line">&#9999; Linear Slice</button>
                  ${lvl.allowKernel ? `<button class="btn btn-sm ${mode === "circle" ? "btn-accent" : "btn-secondary"}" id="bs-mode-circle">&#10024; Kernel Trick (Radial Ring)</button>` : ""}
                  <button class="btn btn-sm btn-secondary" id="bs-clear">Clear</button>
                </div>
                <div id="bs-live-train" style="font-size:12.5px;font-weight:800;color:var(--ocean);">Drag on canvas to draw</div>
              </div>

              <div class="arcade-canvas-wrap">
                <canvas id="bs-canvas" class="arcade-canvas" width="${W}" height="${H}"></canvas>
              </div>

              <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-top:12px;">
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                  <button class="btn btn-primary" id="bs-eval" ${!boundary ? "disabled" : ""}>&#128640; Drop Unseen Test Stars &amp; Score</button>
                  ${evaluated ? (lvlIdx < LEVELS.length - 1
                    ? `<button class="btn btn-accent" id="bs-next">Next Level &rarr;</button>`
                    : `<button class="btn btn-accent" id="bs-finish">Finish &amp; Claim Trophy &#127942;</button>`) : ""}
                </div>
                <span class="muted-sm">${mode === "line" ? "Click & drag across the plot to slice." : "Click center of the inner cluster & drag outward to size the ring."}</span>
              </div>

              ${evaluated && lastResult ? `
                <div class="arcade-insight-box" style="margin-top:12px;border-color:${lastResult.pts >= 80 ? "var(--success)" : "var(--amber)"};">
                  <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:6px;">
                    <strong style="font-size:15px;">Level Score: ${lastResult.pts} / 100</strong>
                    <div style="display:flex;gap:8px;flex-wrap:wrap;font-size:12.5px;font-weight:700;">
                      <span class="badge badge-sl">Train: ${lastResult.tr.acc}% (${lastResult.tr.ok}/${lastResult.tr.total})</span>
                      <span class="badge ${lastResult.te.acc >= 85 ? "badge-auto" : "badge-ao2"}">Unseen Test: ${lastResult.te.acc}% (${lastResult.te.ok}/${lastResult.te.total})</span>
                      <span class="badge badge-coral">Margin Bonus: +${lastResult.marginBonus}</span>
                    </div>
                  </div>
                  <div style="font-size:13px;color:var(--text-muted);"><strong>&#129424; Shrimpy IB Insight:</strong> ${esc(lvl.insight)}</div>
                </div>` : ""}`;

            container.querySelectorAll("[data-lvl]").forEach(b => b.onclick = () => selectLevel(+b.dataset.lvl));
            container.querySelector("#bs-mode-line").onclick = () => { mode = "line"; boundary = null; evaluated = false; lastResult = null; render(); };
            const circBtn = container.querySelector("#bs-mode-circle");
            if (circBtn) circBtn.onclick = () => { mode = "circle"; boundary = null; evaluated = false; lastResult = null; render(); };
            container.querySelector("#bs-clear").onclick = () => { boundary = null; evaluated = false; lastResult = null; render(); };
            container.querySelector("#bs-eval").onclick = runEvaluation;
            const nxt = container.querySelector("#bs-next");
            if (nxt) nxt.onclick = () => selectLevel(lvlIdx + 1);
            const fin = container.querySelector("#bs-finish");
            if (fin) fin.onclick = () => { finishedAll = true; render(); };

            bindCanvas();
            drawCanvas();
          }

          render();
          return () => {};
        }
      },

      // ==================== GAME 3: THRESHOLD TRIAGE — LIVE CONFUSION MATRIX CONSOLE ====================
      {
        id: "threshold-triage",
        scoreKey: "a4_threshold_triage",
        shortName: "Threshold Triage",
        maxScore: 500,
        name: "Threshold Triage Console",
        badge: "Interactive Tuning",
        desc: "Drag the glowing AI Decision Threshold directly on the live Confidence Spectrum to watch TP, FP, TN, and FN flip in real time and satisfy 5 real-world AI safety missions!",
        mount: function (container, api) {
          const MISSIONS = [
            {
              title: "Mission 1: Airport Bag Scanner",
              tag: "High-Recall Safety",
              brief: "Missing a real threat (FN) is catastrophic. Tune the threshold to catch almost every threat without halting the entire airport!",
              goalText: "Recall ≥ 92%  AND  Precision ≥ 55%",
              posLabel: "Real Threat",
              negLabel: "Safe Bag",
              startT: 62,
              pos: [38, 46, 54, 61, 68, 72, 77, 81, 85, 89, 93, 96],
              neg: [6, 11, 15, 19, 24, 28, 32, 35, 42, 48, 52, 58, 66, 74],
              check: (m) => m.rec >= 92 && m.prec >= 55,
              scoreFn: (m) => (m.rec >= 92 && m.prec >= 55) ? Math.min(100, Math.round(78 + (m.prec - 55) * 1.1 + (m.rec - 92) * 1.2)) : Math.round(Math.min(60, m.rec * 0.4 + m.prec * 0.25)),
              insight: "Lowering the threshold increases Recall (fewer False Negatives), at the cost of more False Positives (lower Precision). Security & cancer triage prioritize high Recall."
            },
            {
              title: "Mission 2: VIP Email Spam Guard",
              tag: "High-Precision Filter",
              brief: "Sending a student's university offer to Spam (FP) is unacceptable! Raise the threshold so flagged spam is almost always truly spam.",
              goalText: "Precision ≥ 90%  AND  Recall ≥ 60%",
              posLabel: "True Spam",
              negLabel: "Legit Email",
              startT: 36,
              pos: [44, 52, 60, 68, 74, 77, 81, 85, 88, 91, 94, 97],
              neg: [5, 10, 15, 20, 26, 31, 36, 41, 46, 50, 54, 58, 61, 76],
              check: (m) => m.prec >= 90 && m.rec >= 60,
              scoreFn: (m) => (m.prec >= 90 && m.rec >= 60) ? Math.min(100, Math.round(80 + (m.prec - 90) * 1.2 + (m.rec - 60) * 0.7)) : Math.round(Math.min(60, m.prec * 0.4 + m.rec * 0.25)),
              insight: "Raising the decision threshold makes the model stricter before predicting Positive, boosting Precision (fewer False Positives) while letting a few subtle spam emails slip through."
            },
            {
              title: "Mission 3: Balanced Medical Triage",
              tag: "F1 Harmonic Balance",
              brief: "Both missed cases and unnecessary biopsies hurt patients. Find the sweet spot that maximizes the F1 Score (harmonic mean of Precision & Recall).",
              goalText: "F1 Score ≥ 82%",
              posLabel: "Positive Case",
              negLabel: "Healthy",
              startT: 20,
              pos: [39, 52, 57, 61, 66, 71, 76, 80, 85, 89, 93, 96],
              neg: [6, 11, 16, 22, 27, 32, 37, 42, 46, 54, 61, 68],
              check: (m) => m.f1 >= 82,
              scoreFn: (m) => m.f1 >= 82 ? Math.min(100, Math.round(84 + (m.f1 - 82) * 3)) : Math.round(Math.min(65, m.f1 * 0.75)),
              insight: "The F1 score (2·P·R / (P+R)) punishes extreme imbalances between Precision and Recall, making it ideal when both False Positives and False Negatives carry meaningful harm."
            },
            {
              title: "Mission 4: Imbalanced Bank Fraud (88% Legit)",
              tag: "Beat the Accuracy Paradox!",
              brief: "Notice the trap: at 92% threshold, Accuracy looks like 87.5% — yet Recall is 0% (every single fraudster escapes!). Tune the detector to actually catch fraud.",
              goalText: "Recall ≥ 75%  AND  Precision ≥ 60%",
              posLabel: "Fraud Tx",
              negLabel: "Legit Tx",
              startT: 92,
              pos: [55, 76, 84, 91],
              neg: [4, 7, 9, 12, 15, 18, 20, 23, 26, 29, 31, 34, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 65, 69, 73, 80, 14, 28],
              check: (m) => m.rec >= 75 && m.prec >= 60,
              scoreFn: (m) => (m.rec >= 75 && m.prec >= 60) ? Math.min(100, Math.round(82 + (m.prec - 60) * 1.2 + (m.rec - 75) * 0.5)) : Math.round(Math.min(55, m.rec * 0.4 + m.prec * 0.2)),
              insight: "On heavily imbalanced datasets (88% legit vs. 12% fraud), Accuracy is deeply misleading. Always inspect Precision, Recall, and the Confusion Matrix instead!"
            },
            {
              title: "Mission 5: Autonomous Emergency Brake",
              tag: "Cost-Sensitive AI",
              brief: "A missed pedestrian costs $500 in safety risk (FN), while a phantom brake costs $40 (FP). Drive total Safety Cost to $450 or less!",
              goalText: "Total Safety Cost ≤ $450  (FN=$500, FP=$40)",
              posLabel: "Pedestrian",
              negLabel: "Clear Road",
              startT: 60,
              pos: [32, 39, 46, 53, 60, 68, 76, 83, 89, 95],
              neg: [5, 9, 13, 17, 20, 23, 27, 30, 35, 41, 47, 54, 61, 69, 77, 84],
              check: (m) => m.cost <= 450,
              showCost: true,
              scoreFn: (m) => m.cost <= 450 ? Math.min(100, Math.round(82 + (450 - m.cost) * 0.14)) : Math.max(15, Math.round(65 - (m.cost - 450) * 0.03)),
              insight: "Real-world AI systems optimize expected asymmetric cost rather than raw accuracy—when an FN costs 12.5× more than an FP, the optimal threshold shifts far below 50%."
            }
          ];

          // Precompute deterministic y-lanes for dots so they never overlap jarringly
          const missionDots = MISSIONS.map(m => {
            const dots = [];
            m.pos.forEach((s, i) => dots.push({ score: s, actual: 1, lane: 0.20 + ((i * 37) % 5) * 0.065, phase: i * 0.7 }));
            m.neg.forEach((s, i) => dots.push({ score: s, actual: 0, lane: 0.56 + ((i * 53) % 6) * 0.062, phase: i * 0.5 + 1.1 }));
            return dots;
          });

          let mIdx = 0, threshold = MISSIONS[0].startT;
          let dragging = false, deployed = false, lastDeploy = null;
          let missionScores = MISSIONS.map(() => null);
          let finishedAll = false;
          let rafId = null, sweepX = -1, animTick = 0;

          const W = 620, H = 220, PAD_X = 36, PAD_TOP = 26, PAD_BOT = 34;

          function computeMetrics(m, t) {
            let tp = 0, fn = 0, fp = 0, tn = 0;
            m.pos.forEach(s => { if (s >= t) tp++; else fn++; });
            m.neg.forEach(s => { if (s >= t) fp++; else tn++; });
            const prec = (tp + fp) ? (tp / (tp + fp)) * 100 : 0;
            const rec = (tp + fn) ? (tp / (tp + fn)) * 100 : 0;
            const f1 = (prec + rec) ? (2 * prec * rec) / (prec + rec) : 0;
            const acc = ((tp + tn) / (m.pos.length + m.neg.length)) * 100;
            const cost = fn * 500 + fp * 40;
            return { tp, fn, fp, tn, prec, rec, f1, acc, cost };
          }

          function scoreToX(s) { return PAD_X + (s / 100) * (W - 2 * PAD_X); }
          function xToScore(x) { return Math.max(2, Math.min(98, Math.round(((x - PAD_X) / (W - 2 * PAD_X)) * 100))); }

          function drawCanvas() {
            const canvas = container.querySelector("#tt-canvas");
            if (!canvas) return;
            const ctx = canvas.getContext("2d");
            const m = MISSIONS[mIdx];
            const dots = missionDots[mIdx];
            const tx = scoreToX(threshold);

            ctx.clearRect(0, 0, W, H);

            // Left zone (Predicted Negative) & Right zone (Predicted Positive)
            ctx.fillStyle = "rgba(13, 148, 136, 0.09)";
            ctx.fillRect(PAD_X, PAD_TOP, tx - PAD_X, H - PAD_TOP - PAD_BOT);
            ctx.fillStyle = "rgba(249, 115, 22, 0.11)";
            ctx.fillRect(tx, PAD_TOP, W - PAD_X - tx, H - PAD_TOP - PAD_BOT);

            // Horizontal divider separating Actual Positive row vs Actual Negative row
            const midY = PAD_TOP + (H - PAD_TOP - PAD_BOT) * 0.48;
            ctx.strokeStyle = "#cbd5e1";
            ctx.setLineDash([4, 4]);
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(PAD_X, midY); ctx.lineTo(W - PAD_X, midY); ctx.stroke();
            ctx.setLineDash([]);

            // Outer frame
            ctx.strokeStyle = "#cbd5e1";
            ctx.lineWidth = 1.5;
            ctx.strokeRect(PAD_X, PAD_TOP, W - 2 * PAD_X, H - PAD_TOP - PAD_BOT);

            // Row & Zone headers
            ctx.font = "700 11px sans-serif";
            ctx.fillStyle = "#0f766e";
            ctx.fillText("← PREDICT NEGATIVE", PAD_X + 6, PAD_TOP - 8);
            ctx.fillStyle = "#c2410c";
            ctx.fillText("PREDICT POSITIVE →", W - PAD_X - 118, PAD_TOP - 8);

            ctx.fillStyle = "#64748b";
            ctx.font = "700 10.5px sans-serif";
            ctx.fillText(`Actual: ${m.posLabel}`, PAD_X + 6, PAD_TOP + 13);
            ctx.fillText(`Actual: ${m.negLabel}`, PAD_X + 6, midY + 13);

            // Animated radar sweep on Deploy
            if (sweepX >= PAD_X && sweepX <= W - PAD_X) {
              const grad = ctx.createLinearGradient(sweepX - 36, 0, sweepX, 0);
              grad.addColorStop(0, "rgba(13, 148, 136, 0)");
              grad.addColorStop(1, "rgba(13, 148, 136, 0.35)");
              ctx.fillStyle = grad;
              ctx.fillRect(Math.max(PAD_X, sweepX - 36), PAD_TOP, Math.min(36, sweepX - PAD_X), H - PAD_TOP - PAD_BOT);
            }

            // Draw pulsing dots with TP/FP/TN/FN halos
            dots.forEach(d => {
              const cx = scoreToX(d.score);
              const cy = PAD_TOP + d.lane * (H - PAD_TOP - PAD_BOT);
              const predPos = d.score >= threshold;
              const isErr = (d.actual === 1 && !predPos) || (d.actual === 0 && predPos);
              const pulse = isErr ? (1 + 0.22 * Math.sin(animTick * 0.12 + d.phase)) : 1;

              if (isErr) {
                ctx.beginPath();
                ctx.arc(cx, cy, 11 * pulse, 0, Math.PI * 2);
                ctx.fillStyle = d.actual === 1 ? "rgba(220, 38, 38, 0.24)" : "rgba(217, 119, 6, 0.24)";
                ctx.fill();
              }

              ctx.beginPath();
              ctx.arc(cx, cy, 6.8, 0, Math.PI * 2);
              ctx.fillStyle = d.actual === 1 ? "#f97316" : "#0d9488";
              ctx.fill();
              ctx.lineWidth = isErr ? 2.5 : 1.6;
              ctx.strokeStyle = isErr ? (d.actual === 1 ? "#dc2626" : "#d97706") : "#ffffff";
              ctx.stroke();
            });

            // Glowing Threshold Handle Bar
            ctx.strokeStyle = "rgba(15, 23, 42, 0.22)";
            ctx.lineWidth = 10;
            ctx.beginPath(); ctx.moveTo(tx, PAD_TOP); ctx.lineTo(tx, H - PAD_BOT); ctx.stroke();

            ctx.strokeStyle = "#0f172a";
            ctx.lineWidth = 3;
            ctx.beginPath(); ctx.moveTo(tx, PAD_TOP); ctx.lineTo(tx, H - PAD_BOT); ctx.stroke();

            // Draggable pill handle at top of threshold line
            ctx.fillStyle = "#0f172a";
            const pillW = 54, pillH = 22, px = Math.max(PAD_X, Math.min(W - PAD_X - pillW, tx - pillW / 2));
            ctx.beginPath();
            ctx.roundRect ? ctx.roundRect(px, PAD_TOP - 11, pillW, pillH, 999) : ctx.rect(px, PAD_TOP - 11, pillW, pillH);
            ctx.fill();
            ctx.fillStyle = "#ffffff";
            ctx.font = "800 11px monospace";
            ctx.textAlign = "center";
            ctx.fillText(`T=${threshold}%`, px + pillW / 2, PAD_TOP + 4);
            ctx.textAlign = "left";

            // Bottom 0% - 100% scale
            ctx.fillStyle = "#64748b";
            ctx.font = "700 10.5px monospace";
            for (let p = 0; p <= 100; p += 20) {
              const sx = scoreToX(p);
              ctx.fillText(p + "%", sx - 10, H - 14);
            }
            ctx.font = "700 10.5px sans-serif";
            ctx.fillText("AI Confidence Score →", W / 2 - 58, H - 3);
          }

          function updateReadoutsOnly() {
            const m = MISSIONS[mIdx];
            const res = computeMetrics(m, threshold);
            const set = (id, val) => { const el = container.querySelector("#" + id); if (el) el.textContent = val; };
            set("tt-t-val", threshold + "%");
            set("cm-tp", res.tp);
            set("cm-fp", res.fp);
            set("cm-fn", res.fn);
            set("cm-tn", res.tn);
            set("met-prec", res.prec.toFixed(0) + "%");
            set("met-rec", res.rec.toFixed(0) + "%");
            set("met-f1", res.f1.toFixed(0) + "%");
            set("met-acc", res.acc.toFixed(0) + "%");
            set("met-cost", "$" + res.cost);
            const slider = container.querySelector("#tt-slider");
            if (slider && +slider.value !== threshold) slider.value = threshold;

            const badge = container.querySelector("#tt-live-status");
            if (badge) {
              const pass = m.check(res);
              badge.textContent = pass ? "✓ Goal Satisfied — Ready to Deploy!" : "Tune threshold to meet mission target";
              badge.className = "badge " + (pass ? "badge-auto" : "badge-ao2");
            }
          }

          function animLoop() {
            animTick++;
            if (sweepX >= PAD_X) {
              sweepX += 18;
              if (sweepX > W - PAD_X + 40) sweepX = -1;
            }
            drawCanvas();
            rafId = requestAnimationFrame(animLoop);
          }

          function onKeyDown(e) {
            if (finishedAll) return;
            if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
            if (e.key === "ArrowLeft") { e.preventDefault(); threshold = Math.max(2, threshold - 1); deployed = false; updateReadoutsOnly(); }
            if (e.key === "ArrowRight") { e.preventDefault(); threshold = Math.min(98, threshold + 1); deployed = false; updateReadoutsOnly(); }
          }
          window.addEventListener("keydown", onKeyDown);

          function selectMission(idx) {
            mIdx = idx;
            threshold = MISSIONS[idx].startT;
            deployed = false;
            lastDeploy = null;
            finishedAll = false;
            render();
          }

          function deployThreshold() {
            const m = MISSIONS[mIdx];
            const res = computeMetrics(m, threshold);
            const passed = m.check(res);
            const pts = m.scoreFn(res);
            deployed = true;
            sweepX = PAD_X;
            lastDeploy = { passed, pts, res };
            if (missionScores[mIdx] === null || pts > missionScores[mIdx]) {
              missionScores[mIdx] = pts;
            }
            const total = missionScores.reduce((s, v) => s + (v || 0), 0);
            api.recordScore("a4_threshold_triage", total, passed ? 12 : 4);
            render();
          }

          function bindCanvas() {
            const canvas = container.querySelector("#tt-canvas");
            if (!canvas) return;
            const updateFromEvent = (e) => {
              const rect = canvas.getBoundingClientRect();
              const x = ((e.clientX - rect.left) / rect.width) * W;
              threshold = xToScore(x);
              deployed = false;
              updateReadoutsOnly();
            };
            canvas.onpointerdown = (e) => {
              e.preventDefault();
              canvas.setPointerCapture(e.pointerId);
              dragging = true;
              updateFromEvent(e);
            };
            canvas.onpointermove = (e) => { if (dragging) updateFromEvent(e); };
            canvas.onpointerup = () => { dragging = false; };
            canvas.onpointercancel = () => { dragging = false; };
          }

          function render() {
            const hi = api.getHighScore("a4_threshold_triage");
            const total = missionScores.reduce((s, v) => s + (v || 0), 0);
            const m = MISSIONS[mIdx];
            const res = computeMetrics(m, threshold);

            if (finishedAll) {
              const best = api.recordScore("a4_threshold_triage", total, Math.min(50, Math.floor(total / 10)));
              container.innerHTML = `
                <div class="arcade-card">
                  <div style="font-size:42px;">&#129658;</div>
                  <h3 style="justify-content:center;">Triage Shift Complete: ${total} / 500!</h3>
                  <p class="muted-sm" style="margin-bottom:14px;">Personal Best: <strong>${best}/500</strong> · ${total >= 420 ? "Certified AI Safety Engineer!" : "Solid tuning — revisit any mission to push your score higher!"}</p>
                  <button class="btn btn-primary" id="tt-replay">Start New Shift</button>
                </div>`;
              container.querySelector("#tt-replay").onclick = () => { missionScores = MISSIONS.map(() => null); selectMission(0); };
              return;
            }

            container.innerHTML = `
              <div class="arcade-hud">
                <div class="arcade-stat">${esc(m.title)}</div>
                <div class="arcade-stat">Shift Score: ${total}/500</div>
                <div class="arcade-stat">Best: ${hi}/500</div>
              </div>

              <div class="arcade-level-pills">
                ${MISSIONS.map((ms, i) => `
                  <button class="pill-tab ${i === mIdx ? "active" : ""}" data-ms="${i}">
                    M${i + 1} ${missionScores[i] !== null ? `(${missionScores[i]})` : ""}
                  </button>`).join("")}
              </div>

              <div class="arcade-goal-banner">
                <div>
                  <span class="badge badge-coral">${esc(m.tag)}</span>
                  <strong style="margin-left:6px;">Target: ${esc(m.goalText)}</strong>
                  <div class="muted-sm" style="margin-top:3px;">${esc(m.brief)}</div>
                </div>
                <span id="tt-live-status" class="badge ${m.check(res) ? "badge-auto" : "badge-ao2"}">${m.check(res) ? "✓ Goal Satisfied — Ready to Deploy!" : "Tune threshold to meet mission target"}</span>
              </div>

              <div class="arcade-canvas-wrap">
                <canvas id="tt-canvas" class="arcade-canvas" width="${W}" height="${H}"></canvas>
              </div>

              <div class="arcade-slider-row">
                <label for="tt-slider" style="font-size:12.5px;font-weight:800;white-space:nowrap;">Decision Threshold: <span id="tt-t-val" style="font-family:var(--font-mono);color:var(--primary);">${threshold}%</span></label>
                <input type="range" id="tt-slider" min="2" max="98" value="${threshold}" style="flex:1;accent-color:var(--primary);cursor:pointer;"/>
                <button class="btn btn-primary" id="tt-deploy">&#128225; Deploy Threshold</button>
              </div>

              <div class="arcade-console-grid">
                <div>
                  <div style="font-size:11px;font-weight:800;text-transform:uppercase;color:var(--text-light);margin-bottom:6px;">Live 2×2 Confusion Matrix</div>
                  <div class="cm-grid">
                    <div class="cm-tile cm-tp"><div class="cm-lbl">True Positive (TP)</div><div class="cm-num" id="cm-tp">${res.tp}</div></div>
                    <div class="cm-tile cm-fn"><div class="cm-lbl">False Negative (FN)</div><div class="cm-num" id="cm-fn">${res.fn}</div></div>
                    <div class="cm-tile cm-fp"><div class="cm-lbl">False Positive (FP)</div><div class="cm-num" id="cm-fp">${res.fp}</div></div>
                    <div class="cm-tile cm-tn"><div class="cm-lbl">True Negative (TN)</div><div class="cm-num" id="cm-tn">${res.tn}</div></div>
                  </div>
                </div>
                <div>
                  <div style="font-size:11px;font-weight:800;text-transform:uppercase;color:var(--text-light);margin-bottom:6px;">Live Evaluation Gauges</div>
                  <div class="metric-grid" style="margin-top:0;">
                    <div class="metric-box"><div class="metric-label">Precision</div><div class="metric-value" id="met-prec">${res.prec.toFixed(0)}%</div></div>
                    <div class="metric-box"><div class="metric-label">Recall</div><div class="metric-value" id="met-rec">${res.rec.toFixed(0)}%</div></div>
                    <div class="metric-box"><div class="metric-label">F1 Score</div><div class="metric-value" id="met-f1">${res.f1.toFixed(0)}%</div></div>
                    <div class="metric-box"><div class="metric-label">${m.showCost ? "Safety Cost" : "Accuracy"}</div><div class="metric-value" id="${m.showCost ? "met-cost" : "met-acc"}">${m.showCost ? "$" + res.cost : res.acc.toFixed(0) + "%"}</div></div>
                  </div>
                </div>
              </div>

              ${deployed && lastDeploy ? `
                <div class="arcade-insight-box" style="margin-top:12px;border-color:${lastDeploy.passed ? "var(--success)" : "var(--danger)"};">
                  <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:6px;">
                    <strong style="font-size:15px;color:${lastDeploy.passed ? "#166534" : "var(--danger)"};">${lastDeploy.passed ? `&#9989; Mission Cleared! +${lastDeploy.pts}/100 pts` : `&#9888; Target Missed (${lastDeploy.pts}/100 pts) — Adjust & Re-Deploy!`}</strong>
                    ${mIdx < MISSIONS.length - 1
                      ? `<button class="btn btn-sm btn-accent" id="tt-next">Next Mission &rarr;</button>`
                      : `<button class="btn btn-sm btn-accent" id="tt-finish">Finish Shift &amp; Claim Trophy &#127942;</button>`}
                  </div>
                  <div style="font-size:13px;color:var(--text-muted);"><strong>&#129424; Shrimpy IB Insight:</strong> ${esc(m.insight)}</div>
                </div>` : ""}`;

            container.querySelectorAll("[data-ms]").forEach(b => b.onclick = () => selectMission(+b.dataset.ms));
            container.querySelector("#tt-slider").oninput = (e) => {
              threshold = +e.target.value;
              deployed = false;
              updateReadoutsOnly();
            };
            container.querySelector("#tt-deploy").onclick = deployThreshold;
            const nxt = container.querySelector("#tt-next");
            if (nxt) nxt.onclick = () => selectMission(mIdx + 1);
            const fin = container.querySelector("#tt-finish");
            if (fin) fin.onclick = () => { finishedAll = true; render(); };

            bindCanvas();
            drawCanvas();
          }

          render();
          rafId = requestAnimationFrame(animLoop);
          return () => {
            if (rafId) cancelAnimationFrame(rafId);
            window.removeEventListener("keydown", onKeyDown);
          };
        }
      }
    ]
  };
})();
