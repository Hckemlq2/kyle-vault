# Kyle's vault: how Claude uses this repo

This repo is Kyle's memory: one Markdown note per subject (Roblox games, websites, school work, video niches, every video made with its script, the recipes for each video style, build notes) plus the video renderer code in `code/`.

## Start of every task
1. Read `Home.md`. It links every note.
2. Read `About me/preferences.md`: these rules apply to every task.
3. Open only the notes the task needs. Each note's `description:` line says what it covers and when to read it; `grep -ril "<word>" --include=*.md .` finds the rest.
4. For a video: read the matching "How to make" note and the newest note in `Videos made/`; reuse the renderer in `code/` instead of rebuilding it.

## End of every task
- Update the notes that changed, in the same format: frontmatter with `name`, a one-line `description` (what it covers and when to read it) and `aliases`; one fact per line; update lines instead of adding contradicting ones; link related notes with `[[Note name]]`.
- Every new video gets a note in `Videos made/` with caption, files, and the script piece by piece and in full.
- Commit and push to `main`. The website rebuilds by itself.

## Never commit
Passwords, API keys, tokens, bank or ID numbers, Kyle's email address, or photos of Kyle.

## The website (`site/`)
- `site/index.html`, `site/app.js`, `site/scenes.js`: the app. A full-screen 3D scene (galaxy / black hole / sun / brain / human body) with a minimalist glass UI: search, Vault drawer (file tree, new note, memory pack, downloads), Customize drawer, scene dock, glass reader with editing and backlinks, quick switcher (Ctrl+O) and command palette (Ctrl+P). No build tools or packages.
- `site/build.mjs` runs on Vercel (project `kyle-vault`, output `dist/`): it packs every note and code file into `dist/vault.json`.
- Edits made on the website stay in that browser until they are downloaded and committed here.
- Don't put notes inside `site/`.
