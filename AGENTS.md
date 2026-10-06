# AI BA/PO Playbook - project instructions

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
- A request to implement or fix the Playbook includes committing and pushing the validated change to `main`, which triggers production deployment. No separate release confirmation is needed unless Stepan asks for local-only work or a preview. Verify the live user flow after deployment.
- For a requested preview deployment, use `netlify deploy --dir .` (without `--prod`).
- Manual `netlify deploy --prod --dir .` publishes to production and is reserved for emergency recovery. A preview request does not authorize it.

## Hard rules (do not violate)
- Source policy: no invented templates, metrics, names, or readiness claims. Every quantitative claim links its source (e.g. the ~17.5h -> ~5.75h cycle is sourced to t.me/psyreq/197). If a fact is missing, ask Stepan - do not fabricate.
- Only hyphen `-`, never em dash or en dash characters, anywhere (enforced by smoke test).
- Russian copy is Stepan's natural voice, not translated corporate English. TG-post text inside files is plain text, no markdown.
- No PersonalOS label or iGaming/NDA examples in shipped surface.
- Keep chapter availability honest: all current chapters are usable except Agentic BA, which is marked `to be delivered` in EN and `в работе` in RU.

## Run
```
node tests/smoke.mjs   # must all PASS
git diff --check        # no whitespace errors
```

## Review lens (focus: completeness + usefulness)
For review requests, act as a focused second-opinion critic. Flag, with a concrete fix:
unsupported claims, EN/RU drift or untranslated UI, dead/wrong links, stale availability labels, weak onboarding, anything that reads unfinished. Propose changes for Stepan to decide.

For implementation requests, make the requested changes and run the checks above. Keep the approved design and task scope; a separate approval of an already requested fix is not required.

## Don't touch
The approved Warsaw pixel-art hero (`assets/hero-warsaw-office.png`) and `docs/` planning history.

Planning files under `docs/superpowers/` are history, not the current source of truth. Use `docs/current-state.md` for the live launch state.
