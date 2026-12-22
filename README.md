# Bootcamp 45 · Komanda portalı

Static website (HTML + CSS + JavaScript, no build step).

## Structure
```
index.html        entry file
css/style.css     all styles
js/script.js      all logic (data, hub menu, pages, neural-network canvas)
assets/favicon.svg
.nojekyll         tells GitHub Pages to serve files as-is
```

## Deploy on GitHub Pages
1. Create a public repository and upload the **contents** of this folder (index.html must be at the repository root).
2. Settings → Pages → Build and deployment → Source: *Deploy from a branch* → Branch: `main`, folder `/ (root)` → Save.
3. After a minute the site is live at `https://<username>.github.io/<repository>/`.

## Notes
- All local paths are relative, so the site works from a sub-path (`/<repository>/`).
- Fonts (Plus Jakarta Sans) are loaded from Google Fonts, so the first load needs internet access.
- Student names and company name in the data are placeholders.
