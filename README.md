# Oppdrag AI Maturity

[![Launch assessment](https://img.shields.io/badge/Launch-AI_Maturity-C16A3E?style=for-the-badge)](https://foroppdrag.github.io/oppdrag-ai-maturity/)

**Free, open-source, literature-informed AI maturity self-assessment by [Oppdrag.tech](https://oppdrag.tech/).**

Assess 32 questions across strategy, data, infrastructure, skills, business processes, governance, security and operations. Get a transparent score, radar profile, critical-gap warnings, priority actions and JSON export. French and English. No account, no API, no external runtime dependencies. Answers remain in browser memory until reset or page reload; export only when requested.

## Quick start

```sh
python -m http.server 8000
```
Open http://localhost:8000. Run `node --test tests/*.test.mjs` (Node 22 recommended).

## Methodology
See [SCIENCE.md](SCIENCE.md) for formulas, six references, assumptions and validation roadmap. The questionnaire is original and not empirically validated; scores are indicative, not a certification or compliance audit. The final global score requires 32 known answers.

## Structure
`index.html` — interface; `src/questions.mjs` — bilingual questionnaire; `src/calculator.mjs` — deterministic scoring; `src/ui.mjs` — interaction; `src/style.css` — brand palette; `tests/` — unit tests.

## Français
Auto-évaluez votre maturité IA gratuitement, identifiez les lacunes et préparez une feuille de route. Aucun compte requis. Les résultats ne constituent pas un audit certifié.

## Deployment
Enable GitHub Pages from `main`, `/ (root)`. The launch link becomes active after deployment.

## Contributing / License
Issues and pull requests welcome. Apache-2.0 for code and documentation; Oppdrag.tech name and branding do not grant trademark rights.
