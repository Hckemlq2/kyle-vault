# kyle-vault

Kyle's own Obsidian vault: every note Claude keeps about him and his projects (Roblox games, websites, school work, video niches), every video made with its script, the recipes for each video style, and the renderer code.

Keep this repo **private**.

## Open it in Obsidian

1. On GitHub: green **Code** button → **Download ZIP**, then unzip it (or clone it).
2. In Obsidian: **Open folder as vault** → pick the `kyle-vault` folder.
3. Start at **Home**.

## Use it with Claude (to save usage)

Start a new chat for each new job and say:

> Use my vault: GitHub repo Hckemlq2/kyle-vault. Read Home.md first, then only the notes you need.

In a chat that can attach GitHub repos, Claude clones it, reads Home.md and the one or two notes it needs, and reuses the code in `code/` instead of rebuilding it. In a normal chat without GitHub, attach the notes you need (for example `About me/preferences.md` and the "how to make" note).

When something new is made, say "update my vault" so the new note gets added.

## See it as a galaxy

Open https://kyle-vault.vercel.app (log in to Vercel first; it's private). It rebuilds from this repo on every push. The graph view can be a galaxy, black hole, sun, brain or human body.

## What's inside

| Folder | What it holds |
|---|---|
| About me | profile and how Claude should work for you |
| How to make | the full recipe for Stickman, Retro low poly, In this town, Roblox showcase games |
| Videos made | one note per video: caption, notes, files, script piece by piece and full |
| Video niches, Videos and channels | your channels and campaigns |
| Roblox games, Websites and tools, School and group work, Older projects | one note per project |
| Build notes | Claude's working notes from each video build |
| code | the video renderers and render-queue scripts (no video, voice or photo files) |
| site | the vault website (Obsidian-style app); `site/build.mjs` packs the notes on every deploy |
