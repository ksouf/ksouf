# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repository is

`ksouf/ksouf` — a GitHub **profile README** repo. Because the repo name matches the username, `README.md` renders at the top of https://github.com/ksouf. It is the only thing this repo does: there is no application code, no tests, no linter, and no CI. The only tooling is the banner generator in `tools/banner/`.

The content is marketing/positioning copy for Khaled Souf: co-founder & CPTO at Togethrust first, selective fractional CTO who gets AI from pilot to production second. Treat it as a landing page whose only deploy step is `git push` to `origin/master` — GitHub re-renders it immediately, and there is no local preview that is faithful to GitHub's renderer.

## Files

- `README.md` — the rendered profile.
- `assets/banner.svg` — generated hero banner, text baked to outlines.
- `assets/banner.png` — **what `README.md` actually references.** Rendered from the SVG.
- `tools/banner/` — the generator (`build.js`) and its font converter (`fonts.py`).

## Banner: the two-file coupling

`README.md` embeds `./assets/banner.png`, not the SVG, because GitHub sanitizes SVGs referenced from markdown and will not render this one. So **editing `banner.svg` alone changes nothing on the profile** — the PNG must be re-exported to `assets/banner.png` at exactly **1280×320** (the SVG's viewBox, and the committed PNG's dimensions; the image is used at `width="100%"`, so it is a 1× export).

`assets/banner@2x.png` (2560×640) is the retina export. It is **not referenced** by the README — regenerate it alongside the 1× PNG so the two never drift.

**Do not hand-edit `banner.svg`.** All of its text is baked to `<path>` outlines, so there are no editable strings in it. It is generated output; the generator is the source of truth. No SVG→PNG converter is installed on this machine (no `rsvg-convert`, `inkscape`, `magick`, `resvg`, `cairosvg`), and macOS `qlmanage` emits a padded 1280×1280 square, not the 1280×320 frame. Rebuild instead:

- The generator is `tools/banner/build.js`. Edit the text or layout there, then run from `tools/banner/`:

  ```sh
  npm ci
  python3 -m venv .venv && .venv/bin/pip install fonttools brotli
  .venv/bin/python fonts.py   # reads the sibling ksouf.github.io checkout, or pass its fonts folder
  node build.js               # writes the SVG, both PNGs, and proof320.png
  ```

  Fonts are Newsreader 400, Hanken Grotesk 400 and IBM Plex Mono 500. They are converted locally and gitignored; only the outlines ship.
- Two traps the script already handles:
  - **opentype.js emits a literal `NaN` into path data for some accumulated float pen positions** (`287.91200000000003` breaks, `287.912` is fine). It corrupts one control point, so a single glyph renders as a crescent while everything around it looks perfect. Round the pen position, and assert the finished SVG contains no `NaN` before writing it.
  - opentype.js cannot shape Inter's `ccmp` lookup (type 6 / format 2) and throws. Lay glyphs out manually via `charToGlyph` + `getKerningValue` instead of `getPath(string)`.
- Always re-inspect `proof320.png` before accepting a change. At 1280×320 a mobile viewport is a ~4× downscale: the name (112px) and advisor line (38px) survive it, the 26px mono labels are marginal, and anything below ~24px is decorative only.

The design is "Ledger", shared with ksouf.com (tokens in section 6 of the `ksouf-brand` skill in the `ksouf.github.io` repo). Paper `#F5F3EE` with a `#D8D3C8` border, ink `#14171A`, vermilion `#B3361F` for one short rule, green `#0E5A48` for the Togethrust label. No dark background, gradients or shadows. The border defines the edge on a white page; on `#0d1117` the banner reads as a light block. Verify any color change against both.

## README conventions

- **Plain markdown, no HTML, no badges.** The README was rebuilt to drop the shields.io badge rows, the stats/trophy widgets, and the unverifiable Arctic Code Vault badge. Don't reintroduce any of them without being asked — a prior commit already removed stats cards once.
- No emoji, no visitor counters, no sign-off filler. First person, and short: keep it under ~120 lines.
- Structure is Banner → intro → What I'm doing now → Advisory → Origin → Background → Speaking → Selected work → Links. Togethrust always comes before the advisory practice.
- Positioning, offers and voice follow the `ksouf-brand` skill in the `ksouf.github.io` repo. His Togethrust title is "Co-founder & CPTO", never CTO; "fractional CTO" is the advisory category. Lead with AI from pilot to production, never "AI expert", AI researcher, ML engineer, "technology leader" or "software leader". Regulation is context, never the headline. "Fintech" describes Togethrust, never the client filter. No em dashes, prices or urgency. State the capacity: at most two client engagements at a time.
- The booking link is `https://cal.com/khaled-souf-wthqet/discovery-call`.
- **Every external link must be verified live before it ships.** The old README shipped a dead LinkedIn URL (`/in/khaledsouf`, 404) for months. The working profile is `/in/khaled-souf-cto`; note that `curl` gets `999` from LinkedIn (bot block, means it exists) — only `404` means dead.

## Content accuracy

This is a public professional profile; every claim needs a source. The sources are the owner's LinkedIn export and CV (kept outside the repo, in `~/Downloads`), ksouf.com, and togethrust.com. Never invent, round, or embellish a figure, client, date, or credential — leave `<!-- TODO: confirm -->` and ask instead.

Two specific traps:

- **Regulatory wording.** Togethrust is registered with ORIAS as an *Intermédiaire en Financement Participatif* (n°24006639) under Banque de France supervision. The owner's LinkedIn summary calls this "ACPR-authorized" — it is not the same thing, and the README deliberately uses the ORIAS phrasing. Don't "correct" it back. "ACPR-supervised" is fine; "ACPR-authorized" is not.
- **Metrics and clients.** The cleared metrics are 40% faster delivery and −35% cloud cost (both one engagement, a Zurich crypto bank), Togethrust's 10-day platform rebuild and 24% to 96% activation, "nearly 20 years" in prose ("19+ years" in the banner), "5 countries", "50+ projects", and "100+ developers mentored". Never present a single engagement's figure as an average. The −20% ops tickets and −30% tech debt figures (Dubai mobility company) were **retracted on 2026-12-22**: do not reinstate them. That engagement is described as leading four teams as interim head of engineering. The owner chose *not* to name bank/enterprise clients (BNP Paribas, Société Générale, Crédit Agricole, Lightspeed, Décathlon, EDF, invygo), so engagements are described by sector and geography. Exception: **Bureau Veritas (with Industrial Logic)** may be named, confirmed by the owner on 2026-12-22. State only the work done; no outcome or role title is on record. "CHF 180K/year" and "2 weeks → 3 days" appear only on the website and were deliberately excluded.

- **Bureau Veritas is on hold (2026-12-22).** Khaled asked to hide it everywhere until the assignment
  is finished. The "Selected engagements" bullet was removed; restore it from commit `bf885e1` only when
  he says the assignment is done.
