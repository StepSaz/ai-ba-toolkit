# AI BA Playbook - reviewer brief

Early Access (v0.1) bilingual (EN/RU) playbook for business analysts who already use AI. Dependency-free static site: `index.html`, `styles.css`, `app.js` (all chapter content + i18n + render engine live in `app.js`), downloadable artifacts in `downloads/`. Deployed at https://sazanavets.cc/toolkit.

## Read first
- `README.md` - product shape, source policy, chapter maturity model.
- `app.js` - `UI` (i18n), `STATUS` (chapter maturity), `chapters` (EN/RU content), render engine.
- `tests/smoke.mjs` - the contract; run it before and after any change.

## Hard rules (do not violate)
- Source policy: no invented templates, metrics, names, or maturity claims. Every quantitative claim links its source (e.g. the ~17.5h -> ~5.75h cycle is sourced to t.me/psyreq/197). If a fact is missing, ask Stepan - do not fabricate.
- Only hyphen `-`, never em dash `—`, anywhere (enforced by smoke test).
- Russian copy is Stepan's natural voice, not translated corporate English. TG-post text inside files is plain text, no markdown.
- No PersonalOS label or iGaming/NDA examples in shipped surface.
- Keep chapter maturity honest: works-now / draft / coming-next must match reality.

## Run
```
node tests/smoke.mjs   # 71 checks, must all PASS
git diff --check        # no whitespace errors
```

## Review lens (focus: completeness + usefulness)
Act as a focused second-opinion critic, not a redesigner. Flag, with a concrete fix:
unsupported claims, EN/RU drift or untranslated UI, dead/wrong links, stale maturity status, weak onboarding, anything that reads unfinished. Propose changes; let Stepan own the decision.

## Don't touch
The approved Warsaw pixel-art hero (`assets/hero-warsaw-office.png`) and `docs/` planning history.
