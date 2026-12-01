# Vault Blueprint (public website)

This folder is the public site Vercel deploys to https://vault-blueprint.vercel.app (every push to main redeploys it). It holds only the app and the blank blueprint, none of Kyle's notes.

- `index.html`: the whole app (galaxy map, reader, editor, import/export, customizer). No build step.
- `blueprint.json`: the example/blank blueprint vault (templates, examples, note rules).

Anyone can open their own vault on the site (folder, .zip or .md files). It stays in their browser (IndexedDB); nothing is uploaded.
To see this vault on the site: download the repo as a .zip and choose **Vault → Choose a .zip**.
