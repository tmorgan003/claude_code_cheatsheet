# Claude Code Cheat Sheet

A multi-page reference site for Claude Code: keyboard shortcuts, slash commands, CLI commands, CLI flags, hooks, environment variables, and workflow tricks. Built from a single-page HTML cheat sheet and split into one page per topic, with a shared sidebar, a site-wide search box, and an automated daily check for new commands.

## What this is

The original source material is `claude_code_commands.htm`, a single long HTML page covering every shortcut and command in Claude Code. This project splits that page into 24 linked pages (one per topic section), while keeping the exact same dark, terminal-inspired visual style. It also adds:

- A collapsible sidebar that scrolls with the page instead of pinning itself
- A search box that searches every command, flag, and shortcut across all 24 pages at once
- A daily automated check against the official docs that adds anything new it finds, highlighted with a "NEW" badge

Nothing here needs a server, a build step, or a framework. Every page is plain HTML with one shared stylesheet and one shared script file.

## Pages

Each topic lives in its own HTML file, linked from the sidebar nav that appears on every page:

| File | Topic |
|---|---|
| `index.html` | Hero section, quickstart commands, and the "Recently added" highlight box |
| `modes.html` | Permission modes |
| `general.html` | General keyboard controls |
| `editing.html` | Text editing shortcuts |
| `quick-triggers.html` | Quick trigger characters (`/`, `!`, `@`, etc.) |
| `multiline.html` | Multiline input methods |
| `vim.html` | Vim mode motions and text objects |
| `setup-cmds.html` | Project setup slash commands |
| `work-cmds.html` | Slash commands used during a task |
| `parallel-cmds.html` | Parallel work commands |
| `ship-cmds.html` | Commands used before shipping a change |
| `session-cmds.html` | Commands used between sessions |
| `utility-cmds.html` | Utility and account commands |
| `misc-cmds.html` | Smaller, less common commands |
| `cli-commands.html` | Commands run from the regular shell |
| `cli-flags.html` | CLI flags |
| `recipes.html` | Prompt recipes |
| `config-map.html` | Where configuration files live |
| `perm-syntax.html` | Permission rule syntax and key settings |
| `env-vars.html` | Environment variables |
| `hooks.html` | Hook events |
| `mcp.html` | MCP server setup |
| `troubleshoot.html` | Quick fixes for common problems |
| `tricks.html` | Power user tricks |

Every page has Previous and Next links at the bottom so you can page through the whole reference in order, matching the sidebar's top to bottom ordering.

## Running it locally

Since everything is static, any local web server works. From this folder:

```
python -m http.server 8073
```

Then open `http://localhost:8073/index.html` in a browser. Opening the HTML files directly by double clicking also works, since the search index is loaded as a plain script file rather than fetched, so there is no local file access restriction to work around.

## Search

Typing in the search box under the logo searches a generated index of every command, flag, keyboard shortcut, and card on the site, not just the current page. Results show up in a dropdown as you type. Use the arrow keys to move between results, Enter to go to the highlighted one, and Escape to close it. Press `/` anywhere on the page to jump straight into the search box.

The index lives in `assets/search-index.js` and is generated from the original `claude_code_commands.htm` source. If the site's content changes significantly, that file can be regenerated the same way it was built the first time: by extracting every `cmdrow`, `flagrow`, table row, and card from the source file into a flat list of `{label, desc, page}` entries.

## Collapsible sidebar

The `«` button at the top of the sidebar collapses it down to a small floating `»` button in the corner, freeing up the full width for reading. The collapsed or expanded state is remembered in the browser's local storage, so it stays consistent as you move between pages.

## Automated refresh

Because Claude Code changes over time, this project includes a mechanism to check whether new commands, flags, or hooks have shown up in the official docs and, if so, add them to the site automatically.

### How it works

1. `commands-manifest.json` keeps a list of every command, flag, and entry currently on the site, along with which page each one lives on.
2. `refresh-prompt.md` is a self-contained set of instructions for an unattended Claude Code run. It tells Claude to check the official docs, compare what it finds against the manifest, and only add items that are genuinely new and verifiable, never guessed or invented.
3. `refresh.ps1` is a small PowerShell wrapper that runs `claude -p` against that prompt with `--dangerously-skip-permissions`, since the job runs unattended with nobody available to approve file edits. It logs every run to `refresh-log.txt`.
4. A Windows Task Scheduler task named `ClaudeCheatsheetRefresh` runs `refresh.ps1` once a day. Check its configuration with:

```
schtasks /Query /TN "ClaudeCheatsheetRefresh" /V /FO LIST
```

### What a refresh run actually does

When it finds something new, the run:

- Adds the item to the correct page, styled the same as its neighbors, with a `<span class="badge-new">NEW</span>` tag
- Adds a short entry to the "Recently added" section on `index.html`, revealing that section if it was previously empty and hidden
- Records the new item in `commands-manifest.json` with the date it was found
- Appends a one-line summary to `refresh-log.txt`

It never deletes or rewrites existing entries, and it never touches the CSS or restructures the navigation.

### Running it manually

To trigger a refresh outside of its daily schedule:

```
powershell -File refresh.ps1
```

This uses your Claude Code plan usage, since it is a real `claude -p` invocation. If you would rather not spend a daily session on it, you can disable the scheduled task with:

```
schtasks /Change /TN "ClaudeCheatsheetRefresh" /DISABLE
```

and re-enable it later with `/ENABLE` in place of `/DISABLE`.

## File structure

```
claude_code_cheatsheet/
  index.html                  Landing page (hero + quickstart + recently added)
  *.html                      One page per topic (23 more files)
  assets/
    style.css                 Shared styling for every page
    app.js                    Collapsible sidebar and search behavior
    search-index.js           Generated search index used by app.js
  claude_code_commands.htm    Original single-page source material
  commands-manifest.json      List of every known command/flag, used by the refresh job
  refresh-prompt.md           Instructions the refresh job runs against
  refresh.ps1                 Wrapper script the scheduled task runs
  refresh-log.txt             Local run history (not tracked in git)
  .gitignore
  README.md
```

## Notes

- This site was compiled from the official Claude Code documentation at code.claude.com/docs. Shortcut and command availability can vary by platform, terminal, plan, and Claude Code version.
- The automated refresh depends on the Claude Code CLI being installed and authenticated on the machine running the scheduled task.
