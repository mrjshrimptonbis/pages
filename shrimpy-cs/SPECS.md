# Shrimpy CS — Project Specs & Version History

This file lives inside the `shrimpy-cs/` project folder so every future milestone starts with full context directly from the zip archive.

## Current Release: v4.1 (Multi-Unit Plug-In Engine + Python/Java Explainer Switcher)
- **Zero-Engine-Edit Multi-Unit Auto-Detection (`engine/app.js`, `engine/pages.js`, `index.html`, `games/games-a4.js`):**
  - Core engine now dynamically discovers every loaded unit in `window.IBCS_UNITS` and every loaded arcade pack in `window.IBCS_GAMES` (respecting `content/syllabus-map.js` order).
  - Dropping `<script>` tags into the clearly marked **Unit Drop-In Plug-In Zone** in `index.html` automatically activates the unit across the Sidebar, Course Overview CTAs, Roadmap cards, global mastery calculation (`globalMasteryPct()`), Progress Modal (with multi-unit section dividers and per-unit arcade high-score grids), and Printable Student Report—preserving `shrimpy_cs_v2_state`.
  - Added `scoreKey`, `shortName`, and `maxScore` metadata to `games/games-a4.js` so arcade high scores render dynamically for any unit.
  - Added a clean `.sim-placeholder` fallback card when a topic's simulation file hasn't been plugged in yet, plus cleanup-hook capture for stateful canvas/interval simulations.
- **Python | Java Explainer Code Switcher (`engine/app.js`, `css/styles.css`, `engine/editor.js`):**
  - Any topic can optionally include `explainer.codeCompare` as `{ title, python, java, note }` (or an array of code-comparison objects).
  - Renders an interactive **Python | Java** toggle (defaulting to Python) with one-click Copy inside the right-hand Explainer panel, while keeping all Interactive Labs, Practice widgets, Python Labs, Games Arcades, and IB Exam Questions 100% Python.
  - Topics without `codeCompare` (such as Unit A4) render unchanged.
- **Unit-Aware Teacher Content Editor (`engine/editor.js`, `index.html`):**
  - Dynamically updates the export button label and toast notifications to `content/<unit>.js` for whichever live unit is currently open.
  - Automatically exposes editable Python/Java `codeCompare` fields when present on the active topic.

## Previous Releases
- **v4 (`shrimpy-cs-v4.zip`) — Interactive Unit A4 Games Arcade Overhaul:**
  - Replaced quiz-only arcade variants with three distinct interactive mechanics in `games/games-a4.js`:
    1. **Paradigm Dash (60s Blitz — Upgraded):** Smooth visual countdown bar, escalating streak combo multipliers (up to 3.0x), and `1`–`4` keyboard hotkeys.
    2. **Boundary Slicer — Draw the Classifier! (/500):** Click-and-drag HTML5 Canvas decision boundary drawing across 5 escalating levels (including unseen test stars `★` and a Non-Linear Ring Boss with **Kernel Trick / Radial Ring** mode).
    3. **Threshold Triage Console (/500):** Animated Confidence Spectrum canvas with draggable Decision Threshold bar, live TP/FP/TN/FN error halos, real-time 2×2 Confusion Matrix & Precision/Recall/F1/Cost gauges, and 5 real-world AI safety missions.

- **v3 (`shrimpy-cs-v3.zip`):**
  - **Collapsible Sidebar Subtopics (`engine/app.js`, `css/styles.css`):** Two-level collapsible navigation with chevron indicators (`▸`/`▾`), topic count pills, search auto-expand, and active-topic auto-expand.
  - **Clean Command Terms Dojo Flashcards (`engine/pages.js`, `engine/widgets.js`, `css/styles.css`):** Prompt-only front (`<Term> (AO<n>)`), official IB definition-only back, and `Enter` / `Space` keyboard flip support.
  - **Built-In Project Memory (`SPECS.md`).**

- **v2 (`shrimpy-cs-v2.zip`):** Full Shrimpy CS rebrand, Course Overview & Assessment Weightings, 21-term IB Command Terms Dojo, complete Unit A4 (17 official 2027 topics, 17 simulations, 51 audited IB exam questions), Unit A4 Games Arcade (3 mini-games), Teacher Content Editor & Projector Mode.

## Architecture & Plug-In Conventions
- **Zero-server static bundle:** Runs directly from `index.html` via `file://` or any static host (GitHub Pages, Netlify, LMS).
- **Adding a new unit (e.g., `B3`, `B2`, `B4`, `A1`, `A2`, `A3`):**
  1. Create `content/<unit>.js` registering `window.IBCS_UNITS["<UNIT>"]` with `topics[]` (`subtopicGroup`, `level`, `tabs`, `explainer` with optional `codeCompare: { title, python, java, note }`, `experiments`, `practice`, `pythonLab`, `examQuestions`).
  2. Create `sims/sims-<unit>.js` registering interactive simulations on `window.IBCS_SIMS` (optionally returning a cleanup function).
  3. Create `games/games-<unit>.js` registering 2–3 mini-games on `window.IBCS_GAMES["<UNIT>"]` with `scoreKey`, `shortName`, and optional `maxScore`.
  4. Add the `<script>` tag(s) inside the **Unit Drop-In Plug-In Zone** in `index.html`.
  5. *(Optional)* Update `"status": "live"` in `content/syllabus-map.js` for documentation parity (the engine also auto-detects any loaded unit automatically).
- **Exam question quality rule:** Maximum 1 official IB Command Term per prompt part; 3 questions per topic (mix of auto-marked and guided self-marking).
- **Recommended multi-turn unit build workflow:**
  1. Plan & subtopic/sim skeleton
  2. Content file in batches of 4–6 topics
  3. Simulations in batches of 4–5 interactive labs
  4. Games Arcade + `index.html` plug-in + syntax check + milestone zip

## v4.7 Release Notes
- **Inline Markdown Rendering Engine (`engine/widgets.js`, `engine/app.js`):** Exposed `SHRIMPY_WIDGETS.formatInlineText` and `SHRIMPY_WIDGETS.formatRichText`, wired `fmt()` in `engine/app.js`, and routed Explainer (`intuition`, `keyPoints`, `examTip`, `vocab.def`, `codeCompare.note`), Lab Experiments, all Practice widgets (Flashcards, Cloze, Sequencer, Sort-It, Mythbuster, Matcher, Quick Q&A), Python Lab challenges, and Exam Suite MCQ/rubric text through inline markdown formatting so `` `code` `` and `**bold**` render cleanly everywhere.
- **Zero-Leak Exam Hints & Placeholders (`engine/widgets.js`, `content/b1.js`, `content/b3.js`, `content/a4.js`):** Removed the `${q.expected}` numeric answer leak from `auto_number` input placeholders and scrubbed answer-leaking hints (`B1.1.4-Q3`, `B3.1.5-Q3`, `B3.2.1-Q3`, `B3.2.4-Q2`, `A4.3.3-Q2`, `A4.3.5-Q2`) so hints guide reasoning without giving away exact answers.
- **Flashcard Overhaul & Visual Flowchart Symbols (`engine/widgets.js`, `content/a4.js`, `content/b1.js`, `content/b3.js`):** Streamlined flashcards across all 31 topics in Units A4, B1, and B3 into crisp **Keyword → 1-sentence Definition** or **Concept → Pros & Cons** pairs, and added inline SVG flowchart symbol illustrations (`FLOWCHART_SHAPES`) to `B1.1.4` flashcards.
- **Collision-Free Top-Down Flowchart Lab (`sims/sims-b1.js`):** Rebuilt `B1.1.4` with top-down SVG layouts (**Pass Count Loop** `660×584` with central spine, right branch column, and dedicated left loop-back gutter tracing `[45, 72, 60]`; **Discount Branch** `620×510` with Start/End terminators, Connector B, and interactive `total = 75` vs. `total = 40` input toggle) synced to a **Live Trace Table**.
