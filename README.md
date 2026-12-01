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

Open the Vault Blueprint website (https://vault-blueprint.vercel.app), then **Vault → Choose a .zip** and pick this repo's .zip (GitHub → Code → Download ZIP). Your notes stay in your browser.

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
| blueprint-site | the public Vault Blueprint website that Vercel deploys (app + blank blueprint only, none of these notes) |
