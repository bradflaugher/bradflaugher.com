# Repository guide for AI agents

Source for **bradflaugher.com**. Plain static HTML on Cloudflare Pages —
no framework, no bundler, no build step, zero external dependencies. Edit
files in place; every push to `main` deploys (with `scripts/fingerprint_assets.py`
stamping local asset hashes at deploy time).

Things worth knowing before changing anything:

- **`index.html`** is a maximalist comic-book gallery of Brad's projects
  (browser arcade games, divid3, bf-12c, GitHub, and ClubLocker). Other
  pages get `noindex` in `_headers`.
- **Look & behavior:** shared in `site.css` (comic-book newsprint, Ben-Day
  halftones, local Hack + Departure Mono under `fonts/`) and self-contained
  vanilla JS in `arcade.js` (`script-src 'self'` in `_headers`). Check it
  on a phone.
- **`og.png`** is rendered from the comic-book design; if the page changes
  meaningfully, re-render it so link previews match.
- **Workflow:** open a PR to `main` and squash-merge it once green and
  Codex passes. `main` is the only long-lived branch. Do not keep a `dev`
  branch or a `CHANGELOG.md`.

Don't add build tooling, and don't grow this file or the README — they're
intentionally minimal so they don't rot.
