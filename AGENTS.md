# AI BA/PO Playbook - reviewer brief

Early Access (v0.3) bilingual (EN/RU) playbook for business analysts and product owners who already use AI. Dependency-free static site: `index.html`, `styles.css`, `app.js` (all chapter content + i18n + render engine live in `app.js`), downloadable artifacts in `downloads/`, and a minimal Case 1 Skills Pack in `skills/`. Deployed at https://sazanavets.cc/toolkit/.

## Read first
- `README.md` - product shape, source policy, chapter availability, current-state link.
- `docs/current-state.md` - current public naming, URL, cover promise, availability labels, and launch checks.
- `app.js` - `UI` (i18n), `STATUS` (chapter availability), `chapters` (EN/RU content), render engine.
- `tests/smoke.mjs` - the contract; run it before and after any change.

## Git and deploy
- GitHub source of truth: `https://github.com/StepSaz/ai-ba-toolkit` (private).
- Production branch: `main`.
- Netlify project: `ai-ba-toolkit-stepan`, connected to GitHub CI/CD from `main`.
- Build command: no build command; publish directory: repo root (`.`).
- Canonical launch URL: `https://sazanavets.cc/toolkit/`.
- Manual `netlify deploy --prod --dir .` is for emergency/local preview recovery only. Normal production changes should be committed and pushed to `main`.

## Hard rules (do not violate)
- Source policy: no invented templates, metrics, names, or readiness claims. Every quantitative claim links its source (e.g. the ~17.5h -> ~5.75h cycle is sourced to t.me/psyreq/197). If a fact is missing, ask Stepan - do not fabricate.
- Only hyphen `-`, never em dash or en dash characters, anywhere (enforced by smoke test).
- Russian copy is Stepan's natural voice, not translated corporate English. TG-post text inside files is plain text, no markdown.
- No PersonalOS label or iGaming/NDA examples in shipped surface.
- Keep chapter availability honest: all current chapters are usable except Agentic BA, which is marked `to be delivered`.

## Run
```
node tests/smoke.mjs   # must all PASS
git diff --check        # no whitespace errors
```

## Review lens (focus: completeness + usefulness)
Act as a focused second-opinion critic, not a redesigner. Flag, with a concrete fix:
unsupported claims, EN/RU drift or untranslated UI, dead/wrong links, stale availability labels, weak onboarding, anything that reads unfinished. Propose changes; let Stepan own the decision.

## Don't touch
The approved Warsaw pixel-art hero (`assets/hero-warsaw-office.png`) and `docs/` planning history.

Planning files under `docs/superpowers/` are history, not the current source of truth. Use `docs/current-state.md` for the live launch state.
