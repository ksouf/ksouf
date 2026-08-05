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

No SVG→PNG converter is installed on this machine (no `rsvg-convert`, `inkscape`, `magick`, `resvg`, `cairosvg`). macOS `qlmanage` is present but is **not** usable here — it emits a padded 1280×1280 square thumbnail, not the 1280×320 frame. If you edit the SVG, either install a real converter or tell the user the PNG still needs regenerating; do not commit an SVG change while silently leaving a stale PNG.

`banner.svg` has **no auto-layout** — every element is absolutely positioned with hardcoded coordinates:
- The expertise pills are a `<rect>` (explicit `x`/`width`) plus a `text-anchor="middle"` `<text>` whose `x` must sit at the rect's center. Changing a pill's label means recomputing the rect width, the text `x`, and the `x` of every pill to its right.
- The "TRUSTED BY" client list is a fixed 30px vertical rhythm of `<circle>` + `<text>` pairs starting at y=100; adding a client means shifting the block or extending past y≈250.
- Fonts are system stacks (`system-ui, -apple-system, …`), so text metrics differ per renderer. Widths in the SVG were eyeballed against the reference render — re-check visually rather than trusting the numbers.

## README conventions

- Written as **HTML embedded in markdown**, constrained by GitHub's sanitizer: no `<style>`, no CSS, no scripts, no `class`/`id` styling. Centering is done with `<p align="center">`; anything fancier will be stripped.
- All badges are [shields.io](https://shields.io) URLs built inline (`style=flat-square` for the link rows, `style=for-the-badge` for the primary CTA). Keep the existing style per section rather than mixing.
- Section separators are `---`; the structure is intentionally flat (What I Do → Results → Speaking & Open Source → Currently → Let's Connect). Prior commits deliberately *removed* GitHub stats cards and *un-collapsed* the case studies — don't reintroduce `<details>` collapsing or stats widgets without being asked.

## Content accuracy

The metrics and client names (35% / CHF 180K/year, 2 weeks → 3 days, 20% ticket reduction, 30% tech debt reduction; BNP Paribas, Société Générale, Crédit Agricole, Lightspeed, invygo) are real client references on a public professional profile. Never invent, round, or embellish a number or a client name; if copy needs a new claim, ask for the figure instead of supplying a plausible one.
