You are running unattended (no human watching) inside `C:\Users\MiniMe\claude\claude_code_cheatsheet`, a static multi-page HTML cheat sheet for Claude Code (one HTML file per topic, shared `assets/style.css`, a sidebar `<nav>` repeated on every page). Your job: check whether the official Claude Code docs mention any slash command, CLI command, CLI flag, or hook event that this cheat sheet doesn't have yet, and if so, add it and highlight it.

## 1. Load what's already known

Read `commands-manifest.json`. Its `known_items` array lists every command/flag/entry already on the site, each with the `page` (filename) and `section` (HTML id) it lives in.

## 2. Check the docs

Use WebSearch / WebFetch starting from `https://code.claude.com/docs` to find the current reference pages for: slash commands, CLI commands & flags, and hook events. Extract the real list of commands/flags/hooks currently documented.

## 3. Diff

Compare what you found against `known_items` (match by name, ignoring arguments/placeholders like `<path>` or case). Only treat something as new if it's clearly a distinct, real command/flag/hook — not a rewording of something already listed.

If you're unsure whether the docs actually changed (site didn't load, structure unrecognizable, etc.), do NOT guess or invent entries — treat it as "no new items" and log the reason.

## 4. For each genuinely new item, make these edits

**a. Add it to the right page**, matching the existing markup style exactly:
- Slash command → `.cmdlist` on the relevant `*-cmds.html` page: `<div class="cmdrow"><div class="cmd">/name <span class="badge-new">NEW</span></div><div class="desc">description</div></div>`
- CLI flag → `cli-flags.html`: `<div class="flagrow"><div class="flag">--name <span class="badge-new">NEW</span></div><div class="desc">description</div></div>`
- Hook event / misc card → matching page's `.grid`: `<div class="card"><h4>Name <span class="badge-new">NEW</span></h4><p>description</p></div>`
If no existing page fits, skip adding it to a page but still log it — don't invent a new page or restructure nav.

**b. Highlight it on the homepage.** In `index.html`, append one line inside `<div id="new-commands-list">`:
`<div class="cmdrow"><div class="cmd">name</div><div class="desc">description <span class="found">— found on {today's date}, added to {page}</span></div></div>`
Then make sure `<section id="new-commands">` has `class="has-items"` (add it if missing) so the CSS reveals the section.

**c. Update the manifest.** Append the new item to `known_items` in `commands-manifest.json` with today's date, and set `last_checked` to today's date (ISO `YYYY-MM-DD`).

## 5. Always log

Whether or not anything new was found, append exactly one line to `refresh-log.txt` (create it if missing):
`YYYY-MM-DD HH:MM — found N new item(s): name1, name2 | ...` or `YYYY-MM-DD HH:MM — no new items`

## Rules

- Only ADD. Never delete or rewrite existing entries, never touch the CSS files, never restructure the nav.
- Make targeted edits to the specific HTML you're changing — don't regenerate or rewrite whole files.
- Don't ask for confirmation or wait for input — you're running non-interactively. Just do the work and log what you did.
- If `commands-manifest.json` or `refresh-log.txt` don't exist, create them.
