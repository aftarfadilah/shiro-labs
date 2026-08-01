# Shiro Labs

> AI & Technology Experiments

AI research and software development studio building tools that make technology feel intuitive — from candidate screening to creative experiments.

**Tech stack:** HTML · CSS · JavaScript — no build step, fully static.

---

## Sections

- **Experiments** — Cariin (AI screener), PawPrint (pet companion), ClinicOS (healthcare QA), Luminara (creative AI)
- **About** — Team background and mission
- **Contact** — Email, GitHub, LinkedIn

---

## Deploy

### Hostinger (recommended)

1. Connect your GitHub repo to Hostinger's Auto Deploy or push directly via FTP
2. Set root directory to `/public_html` (or domain root) and point to `index.html`
3. No build step needed — all three files are static

### Any static host

Upload `index.html`, `styles.css`, and `script.js` to any web root.

---

## Local preview

```bash
# Open directly in browser
open index.html

# Or serve via Python
python3 -m http.server 8080
# → http://localhost:8080
```
