# Claude Code Cheat Sheet

Static, multi-page reference site for Claude Code shortcuts, slash commands, CLI commands/flags, hooks, and config. No build step, no framework, no dependencies. See `README.md` for the human-facing overview; this file is for working in the codebase.

## Structure

- `index.html` plus 23 other `*.html` files, one per topic (`vim.html`, `cli-flags.html`, `hooks.html`, etc). Every page shares the same sidebar nav and Prev/Next footer links.
- `assets/style.css` : all styling, shared by every page. Dark, terminal-inspired theme (`--bg`, `--amber`, `--green` etc as CSS vars).
- `assets/app.js` : injects the collapsible sidebar toggle and the search box into the nav on every page (via JS, not hardcoded HTML). Also wires up the `/` shortcut to focus search.
- `assets/search-index.js` : generated flat array (`var SEARCH_INDEX = [...]`) of every command/flag/shortcut across all pages, used by `app.js` for site-wide search. Loaded as a plain script (not fetched) so search works even opened via `file://`, no CORS issue.
- `claude_code_commands.htm` : the original single-page source this whole site was split from. Treat as historical source material, not something to edit going forward.
- `commands-manifest.json` : flat list of every known command/flag/entry with the page/section it lives on. Used by the refresh automation to detect what is genuinely new.
- `refresh-prompt.md`, `refresh.ps1`, `refresh-log.txt` : the automated daily refresh (see below).
- `.gitignore` : only ignores `refresh-log.txt`.

## Conventions

- Every page's nav sidebar is identical HTML except which link has `class="active"`. If you change the nav (add/remove/reorder a page), update it in **every** `*.html` file, not just one. Prefer a small script over 24 manual edits when doing this.
- `assets/search-index.js` and `commands-manifest.json` are generated data, not hand-authored. If site content changes meaningfully, regenerate them by re-extracting every `.cmdrow`, `.flagrow`, table row, and `.card` across all pages rather than hand-editing the JSON/JS.
- New entries added by the refresh automation use `<span class="badge-new">NEW</span>` right after the label. That class is already defined in `style.css`; don't redefine it.
- The nav injects at runtime via `app.js`, not by editing HTML. Don't add a second, hardcoded search box or collapse button to the markup, it will duplicate the one `app.js` creates.
- Keep `.nav` a normal in-flow block. It intentionally does not use `position:sticky` or its own `overflow-y`, it scrolls with the page as one unit. Don't reintroduce sticky/height:100vh behavior, that was removed on purpose to avoid a second scrollbar.
- Only ADD to existing pages when updating content; don't rewrite or restructure a whole file for a small addition.

## Running locally

```
python -m http.server 8073
```

then open `http://localhost:8073/index.html`. Double-clicking the HTML files directly also works since nothing is fetched over the network at runtime.

## Automated refresh

A Windows Scheduled Task (`ClaudeCheatsheetRefresh`) runs `refresh.ps1` daily. It invokes `claude -p` (non-interactively, with `--dangerously-skip-permissions` since nobody is present to approve edits) against the instructions in `refresh-prompt.md`, which tell it to check the official docs, diff against `commands-manifest.json`, and add only verifiable new items, never invented ones. Every run appends one line to `refresh-log.txt` (gitignored, local only).

Check the task:
```
schtasks /Query /TN "ClaudeCheatsheetRefresh" /V /FO LIST
```

Run it manually:
```
powershell -File refresh.ps1
```

When reviewing what a refresh run changed, check `git diff` before pushing. It should only ever add new `.cmdrow`/`.flagrow`/`.card` entries with a `NEW` badge, append to the "Recently added" section in `index.html`, and append to `commands-manifest.json`. Anything beyond that (deleted content, rewritten descriptions, CSS changes) means something went wrong.

## Git

Repo is pushed to `https://github.com/tmorgan003/claude_code_cheatsheet` on branch `main`. Commit refresh-automation output separately from manual/feature changes so the history stays readable.
