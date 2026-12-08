# Shrimpy CS — IBDP Computer Science Learning Studio

Zero-server, zero-sign-in interactive learning studio for IBDP Computer Science.

## Quick Start
1. Unzip this folder anywhere on your computer or school LMS / GitHub Pages / Netlify static host.
2. Double-click `index.html` to launch immediately in any modern browser (`file://` works out of the box—no local server required!).

## What's Included
- **Course Overview & Assessment Weightings:** SL/HL paper breakdowns, IA 5-criterion rubric, recommended hours, and interactive roadmap for Themes A & B.
- **IB Command Terms Dojo:** All 21 official IBDP Computer Science command terms (`AO1`–`AO3`) with Shrimpy Examiner Decoders, Flip Flashcards, Match-Up Arena, and Scenario Quiz.
- **Complete Unit A4 — Machine Learning (17 Official 2027 Topics):**
  - 17 tailored interactive simulations & visual labs (`sims/sims-a4.js`)
  - Rich practice variety per topic: Flip Flashcards, Cloze / Step Sequencer, Sort-It Categorizer / Mythbuster, Term Matcher, and Quick Concept Checks
  - Pure-Python Labs (enabled cleanly only on coding-appropriate topics; `N/A` elsewhere)
  - 51 strictly audited IB Exam Questions (3 per topic: Auto-Marked + Guided Self-Marking; maximum 1 official IB Command Term per prompt)
- **Unit A4 Games Arcade (`games/games-a4.js`):** 3 playable revision mini-games (*Paradigm Dash*, *Confusion Matrix Rescue*, *A4 Boss Battle: Mythbuster Gauntlet*) with local high scores & Shrimpy XP!
- **Teacher Content Editor & Projector Mode:** Edit topic text, toggle tabs, customize exam questions live, and export updated `content/a4.js` directly from the browser.

## Expanding to Future Units (or Cloning for MYP Digital Design)
- Add new units cleanly by dropping `content/<unit>.js`, `sims/sims-<unit>.js`, and `games/games-<unit>.js` and adding `<script>` tags in `index.html`.
- Re-skin the brand palette in seconds using the `:root` theme variables at the top of `css/styles.css`.
