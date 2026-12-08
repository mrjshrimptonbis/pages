# Shrimpy CS — Project Specs & Version History

This file lives inside the `shrimpy-cs/` project folder so every future milestone starts with full context directly from the zip archive.

## Current Release: v4 (Interactive Unit A4 Games Arcade Overhaul)
- **Varied, Hands-On Unit A4 Games Arcade (`games/games-a4.js`, `css/styles.css`, `engine/app.js`):**
  - Replaced quiz-only arcade variants with three distinct interactive mechanics:
    1. **Paradigm Dash (60s Blitz — Upgraded):** Smooth visual countdown bar, escalating streak combo multipliers (up to 3.0x), and `1`–`4` keyboard hotkeys.
    2. **Boundary Slicer — Draw the Classifier! (New Canvas Game, /500):** Click-and-drag HTML5 Canvas decision boundary drawing across 5 escalating levels (Linear Split, Diagonal Drift, Outlier Trap with unseen test stars `★`, Tight Margin Canyon, and Non-Linear Ring Boss with an unlocked **Kernel Trick / Radial Ring** mode).
    3. **Threshold Triage Console (New Interactive Tuning Game, /500):** Animated Confidence Spectrum canvas with a draggable glowing Decision Threshold bar, live pulsing TP/FP/TN/FN error halos, real-time 2×2 Confusion Matrix & Precision/Recall/F1/Cost gauges, and animated radar sweep deployment across 5 real-world AI safety missions (including the Accuracy Paradox and Cost-Sensitive Emergency Braking).
  - Updated Progress Modal Arcade High Scores (`engine/app.js`) for `a4_paradigm_dash`, `a4_boundary_slicer`, and `a4_threshold_triage`, preserving `shrimpy_cs_v2_state`.

## Previous Releases
- **v3 (`shrimpy-cs-v3.zip`):**
- **Collapsible Sidebar Subtopics (`engine/app.js`, `css/styles.css`):**
  - Two-level collapsible navigation: Unit headers (e.g., `A4 · Machine Learning`) toggle their subtopic groups (`A4.1`, `A4.2`, `A4.3`, `A4.4`), plus the unit's Games Arcade button.
  - Subtopic groups start collapsed by default (`openSubtopics: {}`) with chevron indicators (`▸`/`▾`) and topic count pills.
  - Typing in the sidebar search bar auto-expands matching subtopic groups; navigating to any topic (via click, Prev/Next, Course Overview, or Teacher Mode) auto-expands its parent unit and subtopic group.
  - LocalStorage key remains `shrimpy_cs_v2_state` so student XP, mastery progress, and exam scores are preserved across updates.
- **Clean Command Terms Dojo Flashcards (`engine/pages.js`, `engine/widgets.js`, `css/styles.css`):**
  - Front shows only `<Term> (AO<n>)` under `PROMPT / TERM (X OF 21)`.
  - Back shows only the official IB definition under `ANSWER / CONCEPT (X OF 21)` (Examiner Tips and CS examples remain cleanly organized in the Reference Guide tab).
  - Typography hierarchy distinguishes bold prompt terms from readable flipped definitions (`max-width: 46ch`), with `Enter` / `Space` keyboard flip support.
- **Built-In Project Memory (`SPECS.md`):**
  - Tracks architecture conventions, completed releases, and upcoming unit build workflow.

- **v2 (`shrimpy-cs-v2.zip`):** Full Shrimpy CS rebrand, Course Overview & Assessment Weightings, 21-term IB Command Terms Dojo, complete Unit A4 (17 official 2027 topics, 17 simulations, 51 audited IB exam questions), Unit A4 Games Arcade (3 mini-games), Teacher Content Editor & Projector Mode.

## Architecture & Plug-In Conventions
- **Zero-server static bundle:** Runs directly from `index.html` via `file://` or any static host (GitHub Pages, Netlify, LMS).
- **Adding a new unit (e.g., `A1`, `A2`, `A3`, `B1`, `B2`, `B3`, `B4`):**
  1. Create `content/<unit>.js` registering `window.IBCS_UNITS["<UNIT>"]` with `topics[]` (`subtopicGroup`, `level`, `tabs`, `explainer`, `experiments`, `practice`, `pythonLab`, `examQuestions`).
  2. Create `sims/sims-<unit>.js` registering interactive simulations on `window.IBCS_SIMS`.
  3. Create `games/games-<unit>.js` registering 2–3 mini-games on `window.IBCS_GAMES["<UNIT>"]`.
  4. Add the three `<script>` tags in `index.html`.
  5. Flip the unit's `"status"` from `"blueprint"` to `"live"` (and `"hasGames": true`) in `content/syllabus-map.js`.
- **Exam question quality rule:** Maximum 1 official IB Command Term per prompt part; 3 questions per topic (mix of auto-marked and guided self-marking).
- **Recommended multi-turn unit build workflow:**
  1. Plan & subtopic/sim skeleton
  2. Content file in batches of 4–6 topics
  3. Simulations in batches of 4–5 interactive labs
  4. Games Arcade + `index.html` / `syllabus-map.js` wire-up + syntax check + milestone zip
