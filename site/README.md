# Vault website

The vault as a 3D star map (same page as the private Claude artifact "Kyle's Vault").

- `index.html` + `notes.json`, `links.json`, `code.json`: the site. Host the folder anywhere (Vercel works) or run `python3 -m http.server` in it and open http://localhost:8000. Opening `index.html` straight from disk won't load the notes.
- `build_site_data.py`: rebuilds the three JSON files after notes change: `python3 build_site_data.py <vault folder> <this folder>`.
