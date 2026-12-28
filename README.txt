# Groovzy Tech — Signature Animated Website

Responsive static corporate website built with HTML, CSS and vanilla JavaScript.

## Run locally (Windows PowerShell)

1. Install Node.js 18 or newer.
2. Open this project folder in VS Code.
3. Open Terminal > New Terminal.
4. Run:

```powershell
npm install
npm start
```

5. Open http://localhost:3000

Stop the server with `Ctrl + C`.

## Deploy on Render (recommended: Static Site)

1. Push the contents of this folder to a GitHub repository (the files `index.html`, `styles.css`, `script.js`, `assets/`, and `manifest.webmanifest` must be in the repository root).
2. In Render, choose **New + > Static Site** and connect that repository.
3. Use these settings:
   - Build Command: leave blank (or `npm install`)
   - Publish Directory: `.`
4. Click **Create Static Site**. Render will provide the public `onrender.com` URL after deployment finishes.

Do not select a Node Web Service if you are following the Static Site steps.

## Alternative: Render Web Service

If you select **Web Service**, use:
- Runtime: Node
- Build Command: `npm install`
- Start Command: `npm start`

`server.js` listens on Render's assigned `PORT` and on `0.0.0.0`.

## Project files

- `index.html` — page structure
- `styles.css` — responsive styling and animation
- `script.js` — navigation, reveal effects, particles and interactions
- `server.js` — simple Node static server for local/Web Service hosting
- `sw.js` — offline cache
- `manifest.webmanifest` — installable web app metadata

## Notes

- No React, Next.js, or build step is required.
- Google Fonts needs an internet connection; system fonts are used as fallback.
- Update the service-worker cache version when changing offline-cached assets.
