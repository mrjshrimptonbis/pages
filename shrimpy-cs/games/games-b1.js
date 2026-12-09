// Shrimpy CS — Unit B1 Games Arcade (CT Blitz & Flowchart Trace Challenge)
(function () {
  const G = (window.IBCS_GAMES = window.IBCS_GAMES || {});

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  G["B1"] = {
    title: "Unit B1 Computational Thinking Arcade",
    subtitle: "Quick practice mini-games for problem specifications, computational thinking concepts, and flowchart tracing.",
    games: [
      {
        id: "ct-blitz",
        scoreKey: "b1_ct_blitz",
        shortName: "CT Blitz",
        name: "CT Concept & Spec Blitz (45s)",
        badge: "Speed Blitz",
        desc: "Classify scenarios into Decomposition, Pattern Recognition, Abstraction, or Problem Spec before time runs out! Keys 1–4 supported.",
        mount: function (container, api) {
          const deck = [
            { text: "Splitting an online booking app into seat selection, payment, and receipt modules", ans: "Decomposition", note: "Breaks a complex system into smaller manageable sub-problems." },
            { text: "Spotting that login failures spike in bursts every few minutes on certain accounts", ans: "Pattern Recognition", note: "Identifies recurring trends or anomalies in data/events." },
            { text: "Showing metro stops and line connections while hiding street-level building details", ans: "Abstraction", note: "Focuses on essential features while hiding unnecessary detail." },
            { text: "Defining valid input ranges (1 to 14 nights) and measurable response-time success criteria", ans: "Problem Spec", note: "Captures input specifications, constraints, and evaluation criteria." },
            { text: "Dividing a weather station project into sensor reading, storage, and alert sub-tasks", ans: "Decomposition", note: "Decomposing into sub-problems." },
            { text: "Noticing students frequently mistype dates in DD/MM/YYYY vs. MM/DD/YYYY order", ans: "Pattern Recognition", note: "Spotting a recurring input pattern/error." },
            { text: "Modelling a bank account using balance and ID while omitting UI button colours", ans: "Abstraction", note: "Abstracting relevant state from irrelevant details." },
            { text: "Stating that parcel weight must be > 0 and <= 20 kg before accepting a locker request", ans: "Problem Spec", note: "Specifying input bounds and constraints." }
          ];
          const choices = [
            { id: "Decomposition", label: "Decomposition" },
            { id: "Pattern Recognition", label: "Pattern Recognition" },
            { id: "Abstraction", label: "Abstraction" },
            { id: "Problem Spec", label: "Problem Spec" }
          ];
          const TOTAL_MS = 45000;
          let timer = null, endAt = 0, timeLeftMs = TOTAL_MS;
          let score = 0, streak = 0, running = false, cur = null, fb = "", fbGood = true, lastIdx = -1;

          function pickCard() {
            let idx = Math.floor(Math.random() * deck.length);
            if (deck.length > 1 && idx === lastIdx) idx = (idx + 1) % deck.length;
            lastIdx = idx;
            cur = deck[idx];
          }

          function stopGame(finished) {
            running = false;
            if (timer) { clearInterval(timer); timer = null; }
            if (finished) {
              const xpEarned = Math.min(45, Math.max(10, Math.round(score / 8)));
              api.recordScore("b1_ct_blitz", score, xpEarned);
            }
            draw();
          }

          function startGame() {
            score = 0; streak = 0; fb = ""; timeLeftMs = TOTAL_MS;
            endAt = Date.now() + TOTAL_MS;
            running = true;
            pickCard();
            if (timer) clearInterval(timer);
            timer = setInterval(() => {
              timeLeftMs = Math.max(0, endAt - Date.now());
              if (timeLeftMs <= 0) stopGame(true);
              else draw();
            }, 100);
            draw();
          }

          function answer(choiceId) {
            if (!running || !cur) return;
            if (choiceId === cur.ans) {
              streak++;
              const pts = 20 + Math.min(20, (streak - 1) * 5);
              score += pts;
              fbGood = true;
              fb = `+${pts} pts — ${cur.note}`;
            } else {
              streak = 0;
              fbGood = false;
              fb = `Expected ${cur.ans}: ${cur.note}`;
            }
            pickCard();
            draw();
          }

          function onKey(e) {
            if (!running) return;
            const n = parseInt(e.key, 10);
            if (n >= 1 && n <= choices.length) {
              e.preventDefault();
              answer(choices[n - 1].id);
            }
          }

          function draw() {
            const best = api.getHighScore("b1_ct_blitz");
            const secs = (timeLeftMs / 1000).toFixed(1);
            const pct = Math.max(0, Math.min(100, (timeLeftMs / TOTAL_MS) * 100));

            container.innerHTML = `
              <div class="arcade-hud">
                <div class="arcade-stat">&#9201; ${secs}s</div>
                <div class="arcade-stat">Score: ${score}</div>
                <div class="arcade-stat">Streak: ${streak}</div>
                <div class="arcade-stat">Best: ${best}</div>
              </div>
              <div class="arcade-timer-track"><div class="arcade-timer-fill" style="width:${pct}%"></div></div>
              ${running && cur ? `
                <div class="arcade-card">
                  <div style="font-size:16px;font-weight:700;margin-bottom:14px;">${esc(cur.text)}</div>
                  <div class="arcade-btn-grid">
                    ${choices.map((c, i) => `
                      <button class="arcade-choice" data-pick="${esc(c.id)}">
                        <span class="arcade-hotkey">${i + 1}</span>${esc(c.label)}
                      </button>`).join("")}
                  </div>
                </div>` : `
                <div class="arcade-card">
                  <div style="font-size:17px;font-weight:800;margin-bottom:6px;">${score > 0 ? `Round Complete — Final Score: ${score}` : "Ready for CT Concept & Spec Blitz?"}</div>
                  <p class="muted-sm" style="margin:0 0 12px;">Route each prompt quickly and build a streak for bonus points.</p>
                  <button class="btn btn-primary" id="b1-start">${score > 0 ? "Play Again" : "Start 45s Blitz"}</button>
                </div>`}
              ${fb ? `<div class="arcade-insight-box" style="border-left-color:${fbGood ? "var(--success)" : "var(--danger)"};font-size:13px;font-weight:700;">${esc(fb)}</div>` : ""}`;

            const stBtn = container.querySelector("#b1-start");
            if (stBtn) stBtn.onclick = startGame;
            container.querySelectorAll("[data-pick]").forEach(b => {
              b.onclick = () => answer(b.dataset.pick);
            });
          }

          window.addEventListener("keydown", onKey);
          draw();
          return () => {
            if (timer) clearInterval(timer);
            window.removeEventListener("keydown", onKey);
          };
        }
      },
      {
        id: "flowchart-trace-challenge",
        scoreKey: "b1_fc_trace",
        shortName: "Flowchart Trace",
        name: "Flowchart Trace Challenge",
        badge: "Tracing",
        desc: "Trace small loop and decision snippets to predict the exact final variable or output value.",
        mount: function (container, api) {
          const rounds = [
            {
              q: "x = 2; for i in [1, 2, 3]: x = x + i -> final x?",
              opts: ["8", "6", "5", "9"],
              ans: "8",
              why: "2 + 1 = 3; 3 + 2 = 5; 5 + 3 = 8."
            },
            {
              q: "c = 0; for n in [10, 3, 8, 1]: if n >= 5: c += 1 -> final c?",
              opts: ["2", "3", "4", "1"],
              ans: "2",
              why: "Only 10 and 8 satisfy n >= 5, so c becomes 2."
            },
            {
              q: "total = 12; for n in [4, 9, 2]: if n > 5: total -= 3 else: total += 2 -> final total?",
              opts: ["13", "11", "15", "9"],
              ans: "13",
              why: "n=4 -> 14; n=9 -> 11; n=2 -> 13."
            }
          ];
          let idx = 0, score = 0, fb = "";

          function draw() {
            const best = api.getHighScore("b1_fc_trace");
            const done = idx >= rounds.length;
            container.innerHTML = `
              <div class="arcade-hud">
                <div class="arcade-stat">Round: ${Math.min(idx + 1, rounds.length)}/${rounds.length}</div>
                <div class="arcade-stat">Score: ${score}</div>
                <div class="arcade-stat">Best: ${best}</div>
              </div>
              ${!done ? `
                <div class="arcade-card">
                  <div style="font-family:var(--font-mono);font-size:14.5px;font-weight:700;margin-bottom:14px;">${esc(rounds[idx].q)}</div>
                  <div class="arcade-btn-grid">
                    ${rounds[idx].opts.map(o => `<button class="arcade-choice" data-val="${esc(o)}">${esc(o)}</button>`).join("")}
                  </div>
                </div>` : `
                <div class="arcade-card">
                  <div style="font-size:17px;font-weight:800;margin-bottom:6px;">Tracing Complete — Score: ${score}</div>
                  <button class="btn btn-primary" id="b1-fc-rst">Play Again</button>
                </div>`}
              ${fb ? `<div class="arcade-insight-box" style="font-size:13px;font-weight:700;">${esc(fb)}</div>` : ""}`;

            container.querySelectorAll("[data-val]").forEach(b => {
              b.onclick = () => {
                const pick = b.dataset.val;
                if (pick === rounds[idx].ans) {
                  score += 50;
                  fb = `Correct! ${rounds[idx].why}`;
                } else {
                  fb = `Not quite — ${rounds[idx].why}`;
                }
                idx++;
                if (idx >= rounds.length) {
                  api.recordScore("b1_fc_trace", score, Math.min(35, Math.max(10, Math.round(score / 4))));
                }
                draw();
              };
            });
            const rst = container.querySelector("#b1-fc-rst");
            if (rst) rst.onclick = () => { idx = 0; score = 0; fb = ""; draw(); };
          }

          draw();
          return () => {};
        }
      }
    ]
  };
})();
