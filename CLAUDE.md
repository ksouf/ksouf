# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repository is

`ksouf/ksouf` — a GitHub **profile README** repo. Because the repo name matches the username, `README.md` renders at the top of https://github.com/ksouf. It is the only thing this repo does: there is no application code, no package manager, no build, no tests, no linter, and no CI.

The content is marketing/positioning copy for Khaled Souf's Fractional CTO consulting practice (fintech). Treat it as a landing page whose only deploy step is `git push` to `origin/master` — GitHub re-renders it immediately, and there is no local preview that is faithful to GitHub's renderer.

## Files

- `README.md` — the rendered profile.
- `assets/banner.svg` — hand-authored source of the hero banner.
- `assets/banner.png` — **what `README.md` actually references.** Rendered from the SVG.

## Banner: the two-file coupling

`README.md` embeds `./assets/banner.png`, not the SVG, because GitHub sanitizes SVGs referenced from markdown and will not render this one. So **editing `banner.svg` alone changes nothing on the profile** — the PNG must be re-exported to `assets/banner.png` at exactly **1280×320** (the SVG's viewBox, and the committed PNG's dimensions; the image is used at `width="100%"`, so it is a 1× export).

`assets/banner@2x.png` (2560×640) is the retina export. It is **not referenced** by the README — regenerate it alongside the 1× PNG so the two never drift.

**Do not hand-edit `banner.svg`.** All of its text is baked to `<path>` outlines, so there are no editable strings in it. It is generated output; the generator is the source of truth. No SVG→PNG converter is installed on this machine (no `rsvg-convert`, `inkscape`, `magick`, `resvg`, `cairosvg`), and macOS `qlmanage` emits a padded 1280×1280 square, not the 1280×320 frame. Rebuild instead:

- The generator is `build.js`, kept in the session scratchpad, not in this repo. It uses `opentype.js` to convert text to outlines and `@resvg/resvg-js` to rasterize 1280, 2560, and a 320px legibility proof. Fonts (Space Grotesk Bold, Inter Regular/Medium) are downloaded to the scratchpad; only the resulting outlines ship.
- If the script is gone, rewrite it rather than editing the SVG by hand. Two traps cost real time the first time:
  - **opentype.js emits a literal `NaN` into path data for some accumulated float pen positions** (`287.91200000000003` breaks, `287.912` is fine). It corrupts one control point, so a single glyph renders as a crescent while everything around it looks perfect. Round the pen position, and assert the finished SVG contains no `NaN` before writing it.
  - opentype.js cannot shape Inter's `ccmp` lookup (type 6 / format 2) and throws. Lay glyphs out manually via `charToGlyph` + `getKerningValue` instead of `getPath(string)`.
- Always re-inspect the 320px render before accepting a change. At 1280×320 a mobile viewport is a ~4× downscale: the name (100px) and role line (36px) survive it, the 32px positioning line is marginal, and anything below ~24px is decorative only.

Background is `#12161D` with a `#242A35` border — deliberately *not* GitHub's `#0d1117`, so the banner reads as a defined block on dark chrome instead of dissolving into it. Verify any color change against both `#ffffff` and `#0d1117`.

## README conventions

- **Plain markdown, no HTML, no badges.** The README was rebuilt to drop the shields.io badge rows, the stats/trophy widgets, and the unverifiable Arctic Code Vault badge. Don't reintroduce any of them without being asked — a prior commit already removed stats cards once.
- No emoji, no visitor counters, no sign-off filler. First person, and short: keep it under ~120 lines.
- Structure is Banner → intro → What I'm doing now → Fractional CTO practice → Engineering → Community & speaking → Selected work → Contact.
- **Every external link must be verified live before it ships.** The old README shipped a dead LinkedIn URL (`/in/khaledsouf`, 404) for months. The working profile is `/in/khaled-souf-cto`; note that `curl` gets `999` from LinkedIn (bot block, means it exists) — only `404` means dead.

## Content accuracy

This is a public professional profile; every claim needs a source. The sources are the owner's LinkedIn export and CV (kept outside the repo, in `~/Downloads`), ksouf.com, and togethrust.com. Never invent, round, or embellish a figure, client, date, or credential — leave `<!-- TODO: confirm -->` and ask instead.

Two specific traps:

- **Regulatory wording.** Togethrust is registered with ORIAS as an *Intermédiaire en Financement Participatif* (n°24006639) under Banque de France supervision. The owner's LinkedIn summary calls this "ACPR-authorized" — it is not the same thing, and the README deliberately uses the ORIAS phrasing. Don't "correct" it back.
- **Metrics and clients.** The four cleared metrics are −40% delivery cycle time, −35% cloud cost, −30% tech debt, −20% ops tickets, plus "100+ developers mentored". The owner chose *not* to name bank/enterprise clients (BNP Paribas, Société Générale, Crédit Agricole, Lightspeed, Décathlon, EDF, invygo), so engagements are described by sector and geography. "CHF 180K/year" and "2 weeks → 3 days" appear only on the website and were deliberately excluded.
